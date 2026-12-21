export const ARI_PER_HA = 100

// Tečni preparati se svode na ml, praškasti na g.
export const DOSE_UNITS = {
  ml: { base: 'ml', factor: 1 },
  dl: { base: 'ml', factor: 100 },
  l: { base: 'ml', factor: 1000 },
  g: { base: 'g', factor: 1 },
  kg: { base: 'g', factor: 1000 },
}

const LARGE_UNIT = { ml: 'l', g: 'kg' }

// Prihvata i zarez i tačku kao decimalni separator. Vraća null ako unos nije pozitivan broj.
export function parseNumber(text) {
  const normalized = text.trim().replace(',', '.')
  if (!/^(\d+\.?\d*|\.\d+)$/.test(normalized)) return null
  const value = Number(normalized)
  return value > 0 ? value : null
}

export function toHectares(value, unit) {
  return unit === 'ar' ? value / ARI_PER_HA : value
}

export function waterLiters(areaHa, litersPerHa) {
  return areaHa * litersPerHa
}

// Doza "amount unit po perUnit" (ar ili ha) preračunata po hektaru, u osnovnoj jedinici (ml ili g).
export function dosePerHa({ amount, unit, perUnit }) {
  return (amount * DOSE_UNITS[unit].factor) / toHectares(1, perUnit)
}

export function formatNumber(value, maximumFractionDigits = 2) {
  return new Intl.NumberFormat('sr-Latn-RS', { maximumFractionDigits, useGrouping: false }).format(value)
}

// Vraća količinu u praktičnijoj jedinici (main) i u drugoj jedinici (alt).
export function formatAmount(baseValue, base) {
  const small = `${formatNumber(baseValue)} ${base}`
  const large = `${formatNumber(baseValue / 1000, 4)} ${LARGE_UNIT[base]}`
  return baseValue >= 1000 ? { main: large, alt: small } : { main: small, alt: large }
}

// Koliko punjenja treba; mala tolerancija da 100,0000001 l ne bi tražilo dodatni rezervoar.
export function tanksNeeded(totalLiters, capacityLiters) {
  return Math.max(1, Math.ceil(totalLiters / capacityLiters - 1e-9))
}

// Koliko punih punjenja staje i koliko ostaje za dopunu (0 ako se deli tačno).
export function splitIntoFullLoads(totalLiters, capacityLiters) {
  const full = Math.floor(totalLiters / capacityLiters + 1e-9)
  const remainder = totalLiters - full * capacityLiters
  return { full, remainder: remainder > 1e-6 ? remainder : 0 }
}
