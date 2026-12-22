import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { ClipboardList, Download, Droplets, FlaskConical, Plus, RotateCcw, Share2, Trash2 } from 'lucide-react'
import {
  ARI_PER_HA,
  DOSE_UNITS,
  dosePerHa,
  formatAmount,
  formatNumber,
  parseNumber,
  splitIntoFullLoads,
  tanksNeeded,
  toHectares,
  waterLiters,
} from '../utils/dosage'
import { createPlanImage, downloadBlob } from '../utils/planImage'
import { usePersistedState } from '../utils/usePersistedState'
import InstallButton from '../components/InstallButton'

const AREA_UNITS = [
  { value: 'ha', label: 'ha' },
  { value: 'ar', label: 'ar' },
]
const PER_AREA_OPTIONS = [
  { value: 'ha', label: 'po ha' },
  { value: 'ar', label: 'po aru' },
]
const DRONE_PRESETS = [
  { name: 'DJI Agras T100', capacity: 100 },
  { name: 'DJI Agras T50', capacity: 40 },
]
const MIX_MODES = [
  { value: 'drone', label: 'Direktno u dronu' },
  { value: 'mixer', label: 'U mešaču' },
]
const DOSE_UNIT_OPTIONS = Object.keys(DOSE_UNITS).map(unit => ({ value: unit, label: unit }))

const controlClass =
  'h-12 w-full min-w-0 rounded-xl border bg-white px-3 text-base text-gray-900 focus:outline-none focus:ring-2 focus:ring-primary-500'

function NumberInput({ value, onChange, label, placeholder }) {
  const invalid = value.trim() !== '' && parseNumber(value) === null
  return (
    <div className="flex-1 min-w-0">
      <input
        type="text"
        inputMode="decimal"
        autoComplete="off"
        aria-label={label}
        aria-invalid={invalid}
        value={value}
        placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        className={`${controlClass} ${invalid ? 'border-red-500' : 'border-gray-300'}`}
      />
      {invalid && <p className="mt-1 text-sm text-red-600">Unesite broj veći od 0</p>}
    </div>
  )
}

function UnitSelect({ value, onChange, options, label, width = 'w-20' }) {
  return (
    <div className={`${width} shrink-0`}>
      <select
        aria-label={label}
        value={value}
        onChange={e => onChange(e.target.value)}
        className={`${controlClass} border-gray-300`}
      >
        {options.map(option => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <p className="mb-1.5 text-sm font-medium text-gray-700">{label}</p>
      <div className="flex items-start gap-2">{children}</div>
    </div>
  )
}

function Card({ icon: Icon, title, children }) {
  return (
    <section className="rounded-2xl border border-gray-200 bg-white p-4 sm:p-6">
      <h2 className="mb-5 flex items-center gap-3 text-xl font-bold text-gray-900">
        <Icon size={24} className="shrink-0 text-primary-600" />
        {title}
      </h2>
      <div className="space-y-5">{children}</div>
    </section>
  )
}

function describeArea(ha) {
  return `${formatNumber(ha, 4)} ha (${formatNumber(ha * ARI_PER_HA)} ari)`
}

function ResultRow({ name, detail, main, alt, missing }) {
  return (
    <li className="flex items-start justify-between gap-4 py-3 last:pb-0">
      <div className="min-w-0">
        <p className="break-words font-semibold text-gray-900">{name}</p>
        {detail && <p className="text-sm text-gray-600">{detail}</p>}
      </div>
      {main ? (
        <div className="shrink-0 text-right">
          <p className="text-2xl font-bold text-primary-800">{main}</p>
          {alt && <p className="text-sm text-gray-600">= {alt}</p>}
        </div>
      ) : (
        <p className="shrink-0 text-sm text-gray-600">{missing}</p>
      )}
    </li>
  )
}

const newChemical = id => ({ id, name: '', amount: '', unit: 'ml', perUnit: 'ha' })

function calculateChemical(chemical, areaHa) {
  const amount = parseNumber(chemical.amount)
  if (!areaHa || !amount) return null
  const { base } = DOSE_UNITS[chemical.unit]
  const perHa = dosePerHa({ ...chemical, amount })
  const total = perHa * areaHa
  return { amount: total, base, total: formatAmount(total, base), perHa: formatAmount(perHa, base).main }
}

function ChemicalsCard({ chemicals, setChemicals }) {
  const update = (id, changes) =>
    setChemicals(list => list.map(c => (c.id === id ? { ...c, ...changes } : c)))
  const add = () =>
    setChemicals(list => [...list, newChemical(Math.max(...list.map(c => c.id)) + 1)])
  const remove = id => setChemicals(list => list.filter(c => c.id !== id))

  return (
    <Card icon={FlaskConical} title="Hemija">
      {chemicals.map((chemical, index) => {
        const label = `Preparat ${index + 1}`
        const set = key => value => update(chemical.id, { [key]: value })
        return (
          <div key={chemical.id} className="space-y-4 border-t border-gray-200 pt-5 first:border-t-0 first:pt-0">
            <div className="flex items-end gap-2">
              <label className="min-w-0 flex-1">
                <span className="mb-1.5 block text-sm font-medium text-gray-700">{label}</span>
                <input
                  type="text"
                  value={chemical.name}
                  placeholder="Ime hemije"
                  onChange={e => set('name')(e.target.value)}
                  className={`${controlClass} border-gray-300`}
                />
              </label>
              {chemicals.length > 1 && (
                <button
                  type="button"
                  onClick={() => remove(chemical.id)}
                  aria-label={`Ukloni: ${chemical.name.trim() || label}`}
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl text-gray-500 transition-colors hover:bg-red-50 hover:text-red-600"
                >
                  <Trash2 size={20} />
                </button>
              )}
            </div>
            <Field label="Doza sa deklaracije">
              <NumberInput label={`${label}: doza`} value={chemical.amount} onChange={set('amount')} placeholder="npr. 250" />
              <UnitSelect label={`${label}: jedinica doze`} value={chemical.unit} onChange={set('unit')} options={DOSE_UNIT_OPTIONS} />
              <UnitSelect label={`${label}: po hektaru ili aru`} value={chemical.perUnit} onChange={set('perUnit')} options={PER_AREA_OPTIONS} width="w-24" />
            </Field>
          </div>
        )
      })}

      <button
        type="button"
        onClick={add}
        className="flex h-12 w-full items-center justify-center gap-2 rounded-xl border border-primary-600 font-semibold text-primary-700 transition-colors hover:bg-primary-50"
      >
        <Plus size={20} />
        Dodaj hemiju
      </button>
    </Card>
  )
}

const canShareImages =
  typeof navigator.canShare === 'function' &&
  navigator.canShare({ files: [new File([], 'plan.png', { type: 'image/png' })] })

const amountInLiters = row => (row.base === 'l' ? row.amount : row.base === 'ml' ? row.amount / 1000 : 0)

// waterRate je ukupna količina tečnosti po hektaru (voda + hemija), pa se tečna hemija oduzima od vode.
function buildRows(areaHa, waterRate, chemicals) {
  const chemicalRows = chemicals.map((chemical, index) => {
    const result = calculateChemical(chemical, areaHa)
    return {
      id: chemical.id,
      name: chemical.name.trim() || `Preparat ${index + 1}`,
      detail: result && `${result.perHa}/ha`,
      main: result?.total.main,
      alt: result?.total.alt,
      amount: result?.amount,
      base: result?.base,
      missing: 'Unesite dozu',
      // Potpuno prazan preparat se izostavlja sa slike.
      blank: !chemical.name.trim() && !chemical.amount.trim(),
    }
  })
  const totalLiters = waterRate && waterLiters(areaHa, waterRate)
  const chemicalLiters = chemicalRows.reduce((sum, row) => sum + (row.main ? amountInLiters(row) : 0), 0)
  const water = totalLiters - chemicalLiters
  const waterRow = {
    id: 'water',
    name: 'Voda',
    base: 'l',
    missing: !waterRate ? 'Unesite normu' : 'Hemije ima više nego što je norma',
  }
  if (waterRate && water > 0) {
    Object.assign(waterRow, {
      amount: water,
      main: `${formatNumber(water)} l`,
      detail: chemicalLiters
        ? `norma ${formatNumber(waterRate)} l/ha, minus ${formatNumber(chemicalLiters)} l hemije`
        : `${formatNumber(waterRate)} l/ha`,
    })
  }
  return [waterRow, ...chemicalRows]
}

function scaleRows(rows, factor) {
  return rows.map(row => ({
    id: row.id,
    name: row.name,
    ...(row.base === 'l'
      ? { main: `${formatNumber(row.amount * factor)} l` }
      : formatAmount(row.amount * factor, row.base)),
  }))
}

// rows moraju biti potpuni. Vraća naslov, osnovne redove i grupe punjenja sa sadržajem.
function planLoads(rows, mixing, areaHa) {
  const totalLiters = rows.reduce((sum, row) => sum + amountInLiters(row), 0)
  const { mode, capacity } = mixing
  const inDrone = mode === 'drone'
  const load = (title, liters) => ({
    title,
    info: [`${formatNumber(liters)} l mešavine, pokriva ${describeArea((areaHa * liters) / totalLiters)}`],
    rows: scaleRows(rows, liters / totalLiters),
  })

  const info = [
    !inDrone
      ? `Kapacitet mešača: ${formatNumber(capacity)} l`
      : mixing.fillPercent < 100
        ? `Rezervoar drona: ${formatNumber(mixing.tankCapacity)} l, puni se ${mixing.fillPercent}% (${formatNumber(capacity)} l)`
        : `Kapacitet rezervoara drona: ${formatNumber(capacity)} l`,
  ]
  const groups = []
  if (inDrone) {
    // Dron se puni jednako da koncentracija bude ista u svakom rezervoaru.
    const count = tanksNeeded(totalLiters, capacity)
    if (count === 1) {
      info.push(`Sve staje u jedan rezervoar: ${formatNumber(totalLiters)} l`)
    } else {
      info.push(`Broj rezervoara: ${count}`)
      groups.push(load(`U svaki rezervoar (${count}×)`, totalLiters / count))
    }
  } else {
    // Mešač se puni do vrha koliko god puta može, pa se dospe ostatak.
    const { full, remainder } = splitIntoFullLoads(totalLiters, capacity)
    if (full === 0 || (full === 1 && !remainder)) {
      info.push(`Sve staje u jedan mešač: ${formatNumber(totalLiters)} l`)
    } else {
      info.push(`Broj punjenja: ${full + (remainder ? 1 : 0)}`)
      groups.push(load(full === 1 ? 'Pun mešač' : `Pun mešač (${full}×)`, capacity))
      if (remainder && mixing.droneLoad && remainder <= mixing.droneLoad + 1e-9) {
        // Mali ostatak je lakše umešati direktno u dronu nego ponovo puniti mešač.
        const refill = load('Dopuna: mešajte direktno u dronu', remainder)
        refill.info.push(`Staje u dron (${formatNumber(mixing.droneLoad)} l), mešač ne morate ponovo puniti.`)
        groups.push(refill)
      } else if (remainder) {
        groups.push(load('Dopuna (poslednje punjenje)', remainder))
      }
    }
  }
  if (rows.some(row => row.base === 'g')) info.push('Praškasti preparati nisu uračunati u zapreminu.')
  return { title: inDrone ? 'Po rezervoaru' : 'Mešač', info, groups }
}

function LoadSummary({ plan }) {
  const [capacityLine, mainLine, ...notes] = plan.info
  return (
    <div className="rounded-xl border border-primary-200 p-4" aria-live="polite">
      <p className="text-sm text-gray-700">{capacityLine}</p>
      <p className="mt-1 text-xl font-bold text-primary-800">{mainLine}</p>
      {plan.groups.map(group => (
        <div key={group.title} className="mt-4 border-t border-primary-200 pt-3">
          <p className="font-semibold text-gray-900">{group.title}</p>
          {group.info.map(line => <p key={line} className="text-sm text-gray-700">{line}</p>)}
          <ul className="divide-y divide-primary-100">
            {group.rows.map(row => <ResultRow key={row.id} {...row} />)}
          </ul>
        </div>
      ))}
      {notes.map(note => <p key={note} className="mt-2 text-sm text-gray-600">{note}</p>)}
    </div>
  )
}

function SegmentedControl({ label, value, onChange, options }) {
  return (
    <div role="group" aria-label={label} className="grid grid-cols-2 gap-1 rounded-xl bg-gray-100 p-1">
      {options.map(option => (
        <button
          key={option.value}
          type="button"
          aria-pressed={value === option.value}
          onClick={() => onChange(option.value)}
          className={`h-11 rounded-lg text-sm font-semibold transition-colors ${
            value === option.value ? 'bg-white text-primary-700 shadow-sm' : 'text-gray-600 hover:text-gray-900'
          }`}
        >
          {option.label}
        </button>
      ))}
    </div>
  )
}

function TextField({ label, value, onChange, placeholder }) {
  return (
    <label className="block min-w-0">
      <span className="mb-1.5 block text-sm font-medium text-gray-700">{label}</span>
      <input
        type="text"
        value={value}
        placeholder={placeholder}
        onChange={e => onChange(e.target.value)}
        className={`${controlClass} border-gray-300`}
      />
    </label>
  )
}

function SaveButtons({ sections, rows }) {
  const [error, setError] = useState('')
  const incomplete = rows.some(row => !row.main)

  const run = async action => {
    setError('')
    try {
      const now = new Date()
      const pad = number => String(number).padStart(2, '0')
      const [day, month, year] = [pad(now.getDate()), pad(now.getMonth() + 1), now.getFullYear()]
      const blob = await createPlanImage({
        dateText: `${day}.${month}.${year}.`,
        sections,
      })
      await action(blob, `alta-vista-plan-${year}-${month}-${day}.png`)
    } catch (e) {
      // AbortError: korisnik je sam zatvorio meni za deljenje.
      if (e.name !== 'AbortError') setError('Slika nije sačuvana. Pokušajte ponovo.')
    }
  }
  const share = (blob, fileName) =>
    navigator.share({ files: [new File([blob], fileName, { type: 'image/png' })] })

  return (
    <div>
      <div className="grid gap-3 sm:auto-cols-fr sm:grid-flow-col">
        <button
          type="button"
          disabled={incomplete}
          onClick={() => run(downloadBlob)}
          className="flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-primary-700 font-semibold text-white transition-colors hover:bg-primary-800 disabled:cursor-not-allowed disabled:bg-gray-200 disabled:text-gray-500"
        >
          <Download size={20} />
          Sačuvaj sliku
        </button>
        {canShareImages && (
          <button
            type="button"
            disabled={incomplete}
            onClick={() => run(share)}
            className="flex h-12 w-full shrink-0 items-center justify-center gap-2 rounded-xl border border-primary-600 font-semibold text-primary-700 transition-colors hover:bg-primary-50 disabled:cursor-not-allowed disabled:border-gray-300 disabled:text-gray-500"
          >
            <Share2 size={20} />
            Podeli
          </button>
        )}
      </div>
      {incomplete && <p className="mt-2 text-sm text-gray-600">Popunite sve doze da biste sačuvali sliku.</p>}
      {error && <p role="alert" className="mt-2 text-sm text-red-600">{error}</p>}
    </div>
  )
}

function ResultCard({ areaHa, waterRate, chemicals, mixing, parcelName, setParcelName, job, setJob }) {
  const rows = areaHa ? buildRows(areaHa, waterRate, chemicals) : []
  const info = [
    parcelName.trim() && `Parcela: ${parcelName.trim()}`,
    job.trim() && `Šta se radi: ${job.trim()}`,
    areaHa && `Površina: ${describeArea(areaHa)}`,
  ].filter(Boolean)
  const saveRows = rows.filter(row => !row.blank)
  const complete = areaHa && saveRows.every(row => row.main)
  const plan = complete && mixing.capacity && planLoads(saveRows, mixing, areaHa)
  const sections = [
    { title: 'Plan prskanja', info, rows: saveRows },
    plan && { title: plan.title, info: plan.info, rows: [] },
    ...(plan ? plan.groups : []),
  ].filter(Boolean)
  return (
    <Card icon={ClipboardList} title="Ukupno potrebno">
      <div className="rounded-xl bg-primary-50 p-4" aria-live="polite">
        <p className="text-sm text-gray-700">
          {areaHa ? `Za ${describeArea(areaHa)}` : 'Unesite površinu parcele.'}
        </p>
        {areaHa && (
          <ul className="mt-2 divide-y divide-primary-200">
            {rows.map(row => <ResultRow key={row.id} {...row} />)}
          </ul>
        )}
      </div>
      {plan && <LoadSummary plan={plan} />}
      {areaHa && !mixing.capacity && (
        <p className="text-sm text-gray-600">
          {mixing.mode === 'drone' ? 'Unesite kapacitet rezervoara drona' : 'Unesite kapacitet mešača'} da vidite podelu po punjenjima.
        </p>
      )}
      {areaHa && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Ime parcele (opciono)" value={parcelName} onChange={setParcelName} placeholder="npr. Njiva kod puta" />
            <TextField label="Šta se radi (opciono)" value={job} onChange={setJob} placeholder="npr. zaštita pšenice od korova" />
          </div>
          <SaveButtons sections={sections} rows={saveRows} />
        </>
      )}
    </Card>
  )
}

export default function SprayCalculator() {
  const [area, setArea] = usePersistedState('area', '')
  const [areaUnit, setAreaUnit] = usePersistedState('areaUnit', 'ha')
  const [waterRate, setWaterRate] = usePersistedState('waterRate', '20')
  const [chemicals, setChemicals] = usePersistedState('chemicals', [newChemical(1)])
  const [mixMode, setMixMode] = usePersistedState('mixMode', 'drone')
  const [droneCapacity, setDroneCapacity] = usePersistedState('droneCapacity', '100')
  const [mixerCapacity, setMixerCapacity] = usePersistedState('mixerCapacity', '')
  const [fillPercent, setFillPercent] = usePersistedState('fillPercent', 100)
  const [parcelName, setParcelName] = usePersistedState('parcelName', '')
  const [job, setJob] = usePersistedState('job', '')

  const areaValue = parseNumber(area)
  const areaHa = areaValue && toHectares(areaValue, areaUnit)
  const inDrone = mixMode === 'drone'
  const droneTank = parseNumber(droneCapacity)
  // Dron se puni do izabranog procenta; mešač uvek do vrha.
  const droneLoad = droneTank && (droneTank * fillPercent) / 100
  const mixing = inDrone
    ? { mode: mixMode, tankCapacity: droneTank, fillPercent, capacity: droneLoad }
    : { mode: mixMode, capacity: parseNumber(mixerCapacity), droneLoad }

  // Briše podatke o parceli i hemiji; podešavanja drona i mešača ostaju.
  const resetParcel = () => {
    if (!window.confirm('Obrisati unetu parcelu i hemiju i početi ispočetka?')) return
    setArea('')
    setChemicals([newChemical(1)])
    setParcelName('')
    setJob('')
  }

  return (
    <>
      <Helmet>
        <title>Kalkulator prskanja | Alta Vista</title>
        <meta name="description" content="Besplatan kalkulator prskanja dronom: koliko vode i hemije treba za vašu parcelu, podela po rezervoarima drona ili mešaču i plan koji čuvate kao sliku." />
        <meta property="og:title" content="Kalkulator prskanja | Alta Vista" />
        <link rel="canonical" href="https://dron-alta-vista.rs/kalkulator-prskanja" />
      </Helmet>
      <div className="bg-gray-50 py-8 sm:py-12">
        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
          <div>
            <div className="flex items-start justify-between gap-4">
              <h1 className="text-3xl font-bold text-gray-900">Kalkulator prskanja</h1>
              <button
                type="button"
                onClick={resetParcel}
                className="flex h-10 shrink-0 items-center gap-2 rounded-xl px-3 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100 hover:text-gray-900"
              >
                <RotateCcw size={18} />
                Nova parcela
              </button>
            </div>
            <p className="mt-2 text-gray-600">
              Izračunajte koliko vode i hemije treba za parcelu i kako da to podelite po rezervoarima drona ili mešaču. Unos se pamti na ovom uređaju.
            </p>
          </div>
          <InstallButton />
          <Card icon={Droplets} title="Parcela, voda i mešanje">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Površina parcele">
                <NumberInput label="Površina parcele" value={area} onChange={setArea} placeholder="npr. 3,5" />
                <UnitSelect label="Jedinica površine parcele" value={areaUnit} onChange={setAreaUnit} options={AREA_UNITS} />
              </Field>
              <Field label="Norma">
                <NumberInput label="Norma" value={waterRate} onChange={setWaterRate} placeholder="20" />
                <span className="flex h-12 w-20 shrink-0 items-center text-gray-600">l/ha</span>
              </Field>
            </div>
            <div>
              <p className="mb-1.5 text-sm font-medium text-gray-700">Gde mešate?</p>
              <SegmentedControl label="Gde mešate?" value={mixMode} onChange={setMixMode} options={MIX_MODES} />
            </div>
            <div>
              {!inDrone && (
                <div className="mb-5">
                  <Field label="Kapacitet mešača">
                    <NumberInput label="Kapacitet mešača" value={mixerCapacity} onChange={setMixerCapacity} placeholder="npr. 500" />
                    <span className="flex h-12 w-20 shrink-0 items-center text-gray-600">l</span>
                  </Field>
                </div>
              )}
              <Field label="Kapacitet rezervoara drona">
                <NumberInput label="Kapacitet rezervoara drona" value={droneCapacity} onChange={setDroneCapacity} placeholder="npr. 100" />
                <span className="flex h-12 w-20 shrink-0 items-center text-gray-600">l</span>
              </Field>
              {!inDrone && (
                <p className="mt-1 text-sm text-gray-600">Ako poslednja dopuna staje u dron, predložićemo da je umešate direktno u dronu.</p>
              )}
              <div className="mt-2 flex flex-wrap gap-2">
                {DRONE_PRESETS.map(preset => {
                  const active = parseNumber(droneCapacity) === preset.capacity
                  return (
                    <button
                      key={preset.name}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDroneCapacity(String(preset.capacity))}
                      className={`h-10 rounded-full border px-4 text-sm font-medium transition-colors ${
                        active
                          ? 'border-primary-600 bg-primary-50 text-primary-700'
                          : 'border-gray-300 text-gray-700 hover:border-primary-400'
                      }`}
                    >
                      {preset.name} ({preset.capacity} l)
                    </button>
                  )
                })}
              </div>
              <div className="mt-4">
                <label htmlFor="fill-percent" className="flex items-baseline justify-between text-sm font-medium text-gray-700">
                  Koliko punite rezervoar
                  <span className="text-base font-semibold text-primary-700">
                    {fillPercent}%{droneLoad ? ` = ${formatNumber(droneLoad)} l` : ''}
                  </span>
                </label>
                <input
                  id="fill-percent"
                  type="range"
                  min="10"
                  max="100"
                  step="5"
                  value={fillPercent}
                  onChange={e => setFillPercent(Number(e.target.value))}
                  className="mt-2 h-8 w-full cursor-pointer accent-primary-600"
                />
                <div className="flex justify-between text-xs text-gray-500">
                  <span>10%</span>
                  <span>100%</span>
                </div>
              </div>
            </div>
          </Card>
          <ChemicalsCard chemicals={chemicals} setChemicals={setChemicals} />
          <ResultCard
            areaHa={areaHa}
            waterRate={parseNumber(waterRate)}
            chemicals={chemicals}
            mixing={mixing}
            parcelName={parcelName}
            setParcelName={setParcelName}
            job={job}
            setJob={setJob}
          />
        </div>
      </div>
    </>
  )
}
