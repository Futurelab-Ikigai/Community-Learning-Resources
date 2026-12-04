// Draws a learner's certificate from scratch on a canvas in the platform's
// own design (no image template), so it carries the signed-in learner's name
// and re-brands automatically with the palette below.

const INK = '#111111'
const SECONDARY = '#4B5563'
const SILVER = '#EBEDF0'
const GOLD = '#F0D679'
const SKY = '#82C3FF'
const MINT = '#86DEB4'

const W = 1600
const H = 1130
const DISPLAY = "'Space Grotesk', 'Inter', 'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Oriya', 'Noto Sans Telugu', 'Noto Sans Gujarati', 'Noto Sans Bengali', system-ui, sans-serif"
const BODY = "'Inter', 'Noto Sans', 'Noto Sans Devanagari', system-ui, sans-serif"

function roundRect(ctx, x, y, w, h, r) {
  ctx.beginPath()
  ctx.moveTo(x + r, y)
  ctx.arcTo(x + w, y, x + w, y + h, r)
  ctx.arcTo(x + w, y + h, x, y + h, r)
  ctx.arcTo(x, y + h, x, y, r)
  ctx.arcTo(x, y, x + w, y, r)
  ctx.closePath()
}

function fill(ctx, color, ...rect) {
  roundRect(ctx, ...rect)
  ctx.fillStyle = color
  ctx.fill()
}

function fitText(ctx, text, maxWidth, size, minSize, weight, family) {
  let s = size
  ctx.font = `${weight} ${s}px ${family}`
  while (s > minSize && ctx.measureText(text).width > maxWidth) {
    s -= 2
    ctx.font = `${weight} ${s}px ${family}`
  }
  return s
}

function drawMark(ctx, x, y, size) {
  const u = size / 64
  fill(ctx, GOLD, x + 4 * u, y + 4 * u, 26 * u, 26 * u, 8 * u)
  fill(ctx, SKY, x + 34 * u, y + 4 * u, 26 * u, 26 * u, 13 * u)
  fill(ctx, MINT, x + 4 * u, y + 34 * u, 26 * u, 26 * u, 13 * u)
  fill(ctx, INK, x + 34 * u, y + 34 * u, 26 * u, 26 * u, 8 * u)
  ctx.strokeStyle = GOLD
  ctx.lineWidth = 3.2 * u
  ctx.lineCap = 'round'
  ctx.lineJoin = 'round'
  ctx.beginPath()
  ctx.moveTo(x + 41 * u, y + 47.5 * u)
  ctx.lineTo(x + 45 * u, y + 51.5 * u)
  ctx.lineTo(x + 53 * u, y + 43 * u)
  ctx.stroke()
}

function eyebrow(ctx, text, x, y, color = SECONDARY, align = 'left') {
  ctx.font = `700 18px ${BODY}`
  ctx.fillStyle = color
  ctx.textAlign = align
  if ('letterSpacing' in ctx) ctx.letterSpacing = '3px'
  ctx.fillText(text.toUpperCase(), x, y)
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'
}

async function ensureFonts() {
  if (!document.fonts?.load) return
  try {
    await Promise.all([
      document.fonts.load(`700 96px 'Space Grotesk'`),
      document.fonts.load(`400 24px 'Inter'`),
      document.fonts.load(`700 24px 'Inter'`),
    ])
  } catch { /* fall back to system fonts */ }
}

/**
 * Renders the certificate and resolves to a PNG blob.
 * @param {{ learnerName: string, title: string, hours?: number, date: string, credentialId: string }} details
 */
export async function renderCertificate({ learnerName, title, hours, date, credentialId }) {
  await ensureFonts()
  const canvas = document.createElement('canvas')
  canvas.width = W
  canvas.height = H
  const ctx = canvas.getContext('2d')

  // Silver ground with a White sheet
  ctx.fillStyle = SILVER
  ctx.fillRect(0, 0, W, H)
  fill(ctx, '#FFFFFF', 40, 40, W - 80, H - 80, 40)

  // Accent blocks, top right — echo the mark
  fill(ctx, GOLD, W - 300, 90, 92, 92, 26)
  fill(ctx, SKY, W - 196, 90, 92, 92, 46)
  fill(ctx, MINT, W - 300, 194, 92, 92, 46)
  roundRect(ctx, W - 196, 194, 92, 92, 26)
  ctx.strokeStyle = 'rgba(17,17,17,0.12)'
  ctx.lineWidth = 2
  ctx.stroke()

  // Brand
  drawMark(ctx, 110, 104, 72)
  ctx.textAlign = 'left'
  ctx.fillStyle = INK
  ctx.font = `700 30px ${DISPLAY}`
  ctx.fillText('Community Learning Resource', 200, 134)
  ctx.font = `400 20px ${BODY}`
  ctx.fillStyle = SECONDARY
  ctx.fillText('Self-paced learning for local leaders', 200, 166)

  // Heading
  eyebrow(ctx, 'Certificate of completion', 120, 380)
  ctx.font = `400 30px ${BODY}`
  ctx.fillStyle = SECONDARY
  ctx.fillText('This certifies that', 120, 440)

  // Learner name with a Gold marker band
  const nameSize = fitText(ctx, learnerName, W - 260, 112, 56, 700, DISPLAY)
  const nameWidth = ctx.measureText(learnerName).width
  const nameBase = 560
  ctx.fillStyle = GOLD
  ctx.fillRect(116, nameBase - nameSize * 0.34, nameWidth + 12, nameSize * 0.3)
  ctx.fillStyle = INK
  if ('letterSpacing' in ctx) ctx.letterSpacing = `${-nameSize * 0.035}px`
  ctx.fillText(learnerName, 120, nameBase)
  if ('letterSpacing' in ctx) ctx.letterSpacing = '0px'

  ctx.font = `400 30px ${BODY}`
  ctx.fillStyle = SECONDARY
  ctx.fillText('has successfully completed', 120, 640)

  fitText(ctx, title, W - 260, 52, 28, 700, DISPLAY)
  ctx.fillStyle = INK
  ctx.fillText(title, 120, 712)

  // Detail tiles
  const tiles = [
    { label: 'Duration', value: hours ? `${hours} ${hours === 1 ? 'hour' : 'hours'}` : 'Self-paced', color: SKY },
    { label: 'Completed on', value: date, color: MINT },
    { label: 'Certificate ID', value: credentialId, color: GOLD },
  ]
  const tileW = 330
  tiles.forEach((tile, i) => {
    const x = 120 + i * (tileW + 20)
    fill(ctx, tile.color, x, 800, tileW, 130, 26)
    eyebrow(ctx, tile.label, x + 28, 846, INK)
    ctx.fillStyle = INK
    ctx.textAlign = 'left'
    fitText(ctx, tile.value, tileW - 56, 30, 16, 700, DISPLAY)
    ctx.fillText(tile.value, x + 28, 898)
  })

  // Signature line
  const sx = W - 420
  ctx.strokeStyle = INK
  ctx.lineWidth = 2
  ctx.beginPath()
  ctx.moveTo(sx, 880)
  ctx.lineTo(W - 120, 880)
  ctx.stroke()
  ctx.font = `700 20px ${BODY}`
  ctx.fillStyle = INK
  ctx.textAlign = 'left'
  ctx.fillText('Programme Lead', sx, 914)
  ctx.font = `400 18px ${BODY}`
  ctx.fillStyle = SECONDARY
  ctx.fillText('Community Learning Resource', sx, 942)

  ctx.font = `400 18px ${BODY}`
  ctx.fillStyle = SECONDARY
  ctx.fillText('Verify this certificate with its ID at any time.', 120, 1020)

  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => (blob ? resolve(blob) : reject(new Error('Could not create the certificate'))), 'image/png')
  })
}

export function certificateDate(value) {
  return new Date(value ?? Date.now()).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })
}

export function downloadBlob(blob, filename) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 1000)
}
