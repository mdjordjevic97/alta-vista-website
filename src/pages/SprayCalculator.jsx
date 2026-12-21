import { useState } from 'react'
import { Helmet } from 'react-helmet-async'
import { ClipboardList, Download, Droplets, FlaskConical, Plus, Share2, Trash2 } from 'lucide-react'
import {
  ARI_PER_HA,
  DOSE_UNITS,
  dosePerHa,
  formatAmount,
  formatNumber,
  parseNumber,
  toHectares,
  waterLiters,
} from '../utils/dosage'
import { createPlanImage, downloadBlob } from '../utils/planImage'

const AREA_UNITS = [
  { value: 'ha', label: 'ha' },
  { value: 'ar', label: 'ar' },
]
const PER_AREA_OPTIONS = [
  { value: 'ha', label: 'po ha' },
  { value: 'ar', label: 'po aru' },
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
  return { total: formatAmount(perHa * areaHa, base), perHa: formatAmount(perHa, base).main }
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

function buildRows(areaHa, waterRate, chemicals) {
  const water = {
    id: 'water',
    name: 'Voda',
    detail: waterRate && `${formatNumber(waterRate)} l/ha`,
    main: waterRate && `${formatNumber(waterLiters(areaHa, waterRate))} l`,
    missing: 'Unesite l/ha za vodu',
  }
  return [water, ...chemicals.map((chemical, index) => {
    const result = calculateChemical(chemical, areaHa)
    return {
      id: chemical.id,
      name: chemical.name.trim() || `Preparat ${index + 1}`,
      detail: result && `${result.perHa}/ha`,
      main: result?.total.main,
      alt: result?.total.alt,
      missing: 'Unesite dozu',
      // Potpuno prazan preparat se izostavlja sa slike.
      blank: !chemical.name.trim() && !chemical.amount.trim(),
    }
  })]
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

function SaveButtons({ info, rows }) {
  const [error, setError] = useState('')
  const incomplete = rows.some(row => !row.main)

  const run = async action => {
    setError('')
    try {
      const now = new Date()
      const pad = number => String(number).padStart(2, '0')
      const [day, month, year] = [pad(now.getDate()), pad(now.getMonth() + 1), now.getFullYear()]
      const blob = await createPlanImage({
        info,
        dateText: `${day}.${month}.${year}.`,
        rows,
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

function ResultCard({ areaHa, waterRate, chemicals }) {
  const [parcelName, setParcelName] = useState('')
  const [job, setJob] = useState('')
  const rows = areaHa ? buildRows(areaHa, waterRate, chemicals) : []
  const info = [
    parcelName.trim() && `Parcela: ${parcelName.trim()}`,
    job.trim() && `Šta se radi: ${job.trim()}`,
    areaHa && `Površina: ${describeArea(areaHa)}`,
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
      {areaHa && (
        <>
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="Ime parcele (opciono)" value={parcelName} onChange={setParcelName} placeholder="npr. Njiva kod puta" />
            <TextField label="Šta se radi (opciono)" value={job} onChange={setJob} placeholder="npr. zaštita pšenice od korova" />
          </div>
          <SaveButtons info={info} rows={rows.filter(row => !row.blank)} />
        </>
      )}
    </Card>
  )
}

export default function SprayCalculator() {
  const [area, setArea] = useState('')
  const [areaUnit, setAreaUnit] = useState('ha')
  const [waterRate, setWaterRate] = useState('20')
  const [chemicals, setChemicals] = useState([newChemical(1)])

  const areaValue = parseNumber(area)
  const areaHa = areaValue && toHectares(areaValue, areaUnit)

  return (
    <>
      <Helmet>
        <title>Kalkulator prskanja | Alta Vista</title>
        <meta name="robots" content="noindex" />
      </Helmet>
      <div className="bg-gray-50 py-8 sm:py-12">
        <div className="mx-auto max-w-3xl space-y-6 px-4 sm:px-6">
          <h1 className="text-3xl font-bold text-gray-900">Kalkulator prskanja</h1>
          <Card icon={Droplets} title="Parcela i voda">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Površina parcele">
                <NumberInput label="Površina parcele" value={area} onChange={setArea} placeholder="npr. 3,5" />
                <UnitSelect label="Jedinica površine parcele" value={areaUnit} onChange={setAreaUnit} options={AREA_UNITS} />
              </Field>
              <Field label="Dron prska po hektaru">
                <NumberInput label="Litara po hektaru" value={waterRate} onChange={setWaterRate} placeholder="20" />
                <span className="flex h-12 w-20 shrink-0 items-center text-gray-600">l/ha</span>
              </Field>
            </div>
          </Card>
          <ChemicalsCard chemicals={chemicals} setChemicals={setChemicals} />
          <ResultCard areaHa={areaHa} waterRate={parseNumber(waterRate)} chemicals={chemicals} />
        </div>
      </div>
    </>
  )
}
