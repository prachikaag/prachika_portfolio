// Pixel-art snowflakes: eight-armed white flakes on a 13×13 grid, each with
// its own branches, tips and centre. Used as textures for the 3D snow and as
// images for the falling snow on the flat pages.

const N = 13
const C = 6 // centre pixel

const ORTHO = [[0, -1], [1, 0], [0, 1], [-1, 0]]
const DIAG = [[1, 1], [1, -1], [-1, 1], [-1, -1]]

const draw = ({ ortho = 6, diag = 5, vAt = [], vLen = 1, tip = 'none', diagTicks = [], center = 'dot' }) => {
  const on = new Set()
  const set = (x, y) => {
    if (x >= 0 && y >= 0 && x < N && y < N) on.add(`${x},${y}`)
  }
  set(C, C)
  ORTHO.forEach(([dx, dy]) => {
    const px = -dy
    const py = dx
    for (let k = 1; k <= ortho; k++) set(C + dx * k, C + dy * k)
    // V-shaped branches opening outwards
    vAt.forEach((k) => {
      for (let j = 1; j <= vLen; j++) {
        set(C + dx * (k + j) + px * j, C + dy * (k + j) + py * j)
        set(C + dx * (k + j) - px * j, C + dy * (k + j) - py * j)
      }
    })
    if (tip === 'arrow') {
      set(C + dx * (ortho - 1) + px, C + dy * (ortho - 1) + py)
      set(C + dx * (ortho - 1) - px, C + dy * (ortho - 1) - py)
    } else if (tip === 'bar') {
      set(C + dx * ortho + px, C + dy * ortho + py)
      set(C + dx * ortho - px, C + dy * ortho - py)
    }
  })
  DIAG.forEach(([dx, dy]) => {
    for (let k = 1; k <= diag; k++) set(C + dx * k, C + dy * k)
    diagTicks.forEach((k) => {
      set(C + dx * (k + 1), C + dy * k)
      set(C + dx * k, C + dy * (k + 1))
    })
  })
  if (center === 'ring') {
    for (let dx = -1; dx <= 1; dx++) for (let dy = -1; dy <= 1; dy++) set(C + dx, C + dy)
    on.delete(`${C},${C}`)
  } else if (center === 'diamond') {
    for (let dx = -2; dx <= 2; dx++)
      for (let dy = -2; dy <= 2; dy++) if (Math.abs(dx) + Math.abs(dy) <= 2) set(C + dx, C + dy)
  } else if (center === 'checker') {
    for (let dx = -2; dx <= 2; dx++)
      for (let dy = -2; dy <= 2; dy++) if ((dx + dy) % 2 === 0) set(C + dx, C + dy)
  }
  return on
}

/** Ten patterns, after the reference sheet. */
export const FLAKE_PATTERNS = [
  draw({ ortho: 6, diag: 5, vAt: [3], tip: 'bar', center: 'dot' }),
  draw({ ortho: 6, diag: 4, vAt: [2], vLen: 2, tip: 'arrow', center: 'dot' }),
  draw({ ortho: 5, diag: 5, diagTicks: [2], tip: 'arrow', center: 'ring' }),
  draw({ ortho: 6, diag: 3, vAt: [3], tip: 'none', center: 'diamond' }),
  draw({ ortho: 6, diag: 5, vAt: [1, 3], tip: 'arrow', center: 'checker' }),
  draw({ ortho: 6, diag: 4, diagTicks: [1, 3], tip: 'bar', center: 'checker' }),
  draw({ ortho: 6, diag: 4, vAt: [2], tip: 'arrow', diagTicks: [2], center: 'dot' }),
  draw({ ortho: 5, diag: 5, vAt: [1], vLen: 2, tip: 'none', center: 'ring' }),
  draw({ ortho: 6, diag: 4, vAt: [3], tip: 'arrow', center: 'diamond' }),
  draw({ ortho: 6, diag: 5, vAt: [2], tip: 'bar', diagTicks: [3], center: 'ring' }),
]

/** A 15×15 canvas (one pixel of padding) with the flake drawn in white. */
export const flakeCanvas = (pattern) => {
  const cv = document.createElement('canvas')
  cv.width = cv.height = N + 2
  const g = cv.getContext('2d')
  g.fillStyle = '#ffffff'
  pattern.forEach((p) => {
    const [x, y] = p.split(',').map(Number)
    g.fillRect(x + 1, y + 1, 1, 1)
  })
  return cv
}

let urls
/** Data URLs for every pattern (cached; browser only). */
export const flakeUrls = () => (urls ??= FLAKE_PATTERNS.map((p) => flakeCanvas(p).toDataURL()))
