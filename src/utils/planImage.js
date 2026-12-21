const WIDTH = 1080
const PADDING = 64
const NAME_WIDTH = 560
const AMOUNT_WIDTH = WIDTH - 2 * PADDING - NAME_WIDTH - 32
const NAME_LINE = 46
const INFO_LINE = 46
const BAND_TOP = 208
const FONT = 'Inter, system-ui, sans-serif'

const font = (weight, size) => `${weight} ${size}px ${FONT}`

function loadLogo() {
  return new Promise((resolve, reject) => {
    const image = new Image(112, 112)
    image.onload = () => resolve(image)
    image.onerror = () => reject(new Error('Logo nije učitan'))
    image.src = '/favicon.svg'
  })
}

// Lomi tekst na redove; reč duža od reda se deli po slovima.
function wrapText(ctx, text, maxWidth) {
  const lines = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    const candidate = line ? `${line} ${word}` : word
    if (ctx.measureText(candidate).width <= maxWidth) {
      line = candidate
      continue
    }
    if (line) lines.push(line)
    line = ''
    for (const char of word) {
      if (line && ctx.measureText(line + char).width > maxWidth) {
        lines.push(line)
        line = ''
      }
      line += char
    }
  }
  if (line) lines.push(line)
  return lines
}

// info: redovi teksta ispod naslova; rows: [{ name, detail, main, alt }]
export async function createPlanImage({ info, dateText, rows }) {
  const [logo] = await Promise.all([
    loadLogo(),
    ...[400, 600, 700].map(weight =>
      // Bez interneta na njivi slika se pravi sa sistemskim fontom.
      document.fonts.load(font(weight, 32), 'Aačćžšđ').catch(() => {})),
  ])

  const canvas = document.createElement('canvas')
  const ctx = canvas.getContext('2d')

  ctx.font = font(600, 36)
  const layout = rows.map(row => {
    const lines = wrapText(ctx, row.name, NAME_WIDTH)
    return { ...row, lines, height: Math.max(lines.length * NAME_LINE + 44, 100) + 48 }
  })

  ctx.font = font(400, 34)
  const infoLines = info.flatMap(line => wrapText(ctx, line, WIDTH - 2 * PADDING))
  const bandHeight = 104 + infoLines.length * INFO_LINE
  const rowsTop = BAND_TOP + bandHeight + 32
  canvas.width = WIDTH
  canvas.height = rowsTop + layout.reduce((sum, row) => sum + row.height, 0) + 40

  const text = (value, x, y, style, color, align = 'left', maxWidth) => {
    ctx.font = style
    ctx.fillStyle = color
    ctx.textAlign = align
    ctx.fillText(value, x, y, maxWidth)
  }
  const right = WIDTH - PADDING

  ctx.fillStyle = '#ffffff'
  ctx.fillRect(0, 0, canvas.width, canvas.height)

  ctx.drawImage(logo, PADDING, 48, 112, 112)
  text('Alta', PADDING + 136, 100, font(700, 52), '#16a34a')
  const brandWidth = ctx.measureText('Alta ').width
  text('Vista', PADDING + 136 + brandWidth, 100, font(700, 52), '#111827')
  text('Prskanje useva dronom', PADDING + 136, 146, font(400, 32), '#4b5563')
  text(dateText, right, 100, font(400, 32), '#4b5563', 'right')

  ctx.fillStyle = '#f0fdf4'
  ctx.fillRect(0, BAND_TOP, WIDTH, bandHeight)
  text('Plan prskanja', PADDING, BAND_TOP + 64, font(700, 44), '#111827')
  infoLines.forEach((line, i) =>
    text(line, PADDING, BAND_TOP + 116 + i * INFO_LINE, font(400, 34), '#374151'))

  let y = rowsTop
  layout.forEach((row, index) => {
    if (index > 0) {
      ctx.fillStyle = '#e5e7eb'
      ctx.fillRect(PADDING, y, WIDTH - 2 * PADDING, 2)
    }
    row.lines.forEach((line, i) =>
      text(line, PADDING, y + 60 + i * NAME_LINE, font(600, 36), '#111827'))
    text(row.detail, PADDING, y + 60 + row.lines.length * NAME_LINE, font(400, 30), '#4b5563')
    text(row.main, right, y + 66, font(700, 52), '#166534', 'right', AMOUNT_WIDTH)
    if (row.alt) text(`= ${row.alt}`, right, y + 108, font(400, 30), '#4b5563', 'right', AMOUNT_WIDTH)
    y += row.height
  })

  return new Promise((resolve, reject) =>
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('Slika nije napravljena'))), 'image/png'))
}

export function downloadBlob(blob, fileName) {
  const url = URL.createObjectURL(blob)
  const link = document.createElement('a')
  link.href = url
  link.download = fileName
  document.body.append(link)
  link.click()
  link.remove()
  setTimeout(() => URL.revokeObjectURL(url), 60_000)
}
