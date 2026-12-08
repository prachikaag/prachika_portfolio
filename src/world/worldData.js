// Deterministic voxel island: terrain, walkways, trees and the stations
// that hold portfolio content. Everything is generated once at import time.

export const RADIUS = 26
export const PATH_Y = 2 // walkways and plazas sit on this ground height

// Small deterministic hash -> [0, 1)
const hash = (x, z, seed = 0) => {
  const s = Math.sin(x * 127.1 + z * 311.7 + seed * 74.7) * 43758.5453
  return s - Math.floor(s)
}

const C = {
  grass: '#6cbf4b',
  grassDark: '#5aa83f',
  dirt: '#8b5e3c',
  sand: '#e6d49a',
  stone: '#9a9a94',
  path: '#b9b2a2',
  plank: '#b9874f',
  plankDark: '#8a6237',
  trunk: '#6b4a2b',
  leaf: '#2f7d3b',
  leafLight: '#3b9146',
  pine: '#1f6b3a',
  pineLight: '#2a8048',
  roof: '#c0503a',
  roofDark: '#9c3c2b',
  white: '#f2efe6',
  glass: '#9fd8ff',
}

export const STATIONS = [
  { id: 'spawn', label: 'Town Square', icon: '🎄', x: 0, z: 0, color: '#f2c14e' },
  { id: 'about', label: 'About Me', icon: '🏠', x: 0, z: -15, color: '#ff8a5b' },
  { id: 'experience', label: 'Experience', icon: '💼', x: -16, z: 0, color: '#5b8cff' },
  { id: 'projects', label: 'Projects', icon: '🛠', x: 16, z: 0, color: '#b06bff' },
  { id: 'education', label: 'Education', icon: '🎓', x: -10, z: 13, color: '#2fb5a3' },
  { id: 'contact', label: 'Contact', icon: '💌', x: 10, z: 13, color: '#ff5d8f' },
]

// Explorers can't wander further from the centre than just past the outermost
// destinations (they sit ~16 units out), so nobody drifts off toward the shore.
export const BOUNDARY = 19

const key = (x, z) => `${x},${z}`

// --- ground ----------------------------------------------------------------
const ground = new Map() // "x,z" -> { h, kind }
const pathCells = new Set()
const plazaCells = new Set()

// walkway from spawn to each station, 3 tiles wide
const markPath = (x0, z0, x1, z1) => {
  const steps = Math.max(Math.abs(x1 - x0), Math.abs(z1 - z0))
  for (let i = 0; i <= steps; i++) {
    const x = Math.round(x0 + ((x1 - x0) * i) / steps)
    const z = Math.round(z0 + ((z1 - z0) * i) / steps)
    for (let dx = -1; dx <= 1; dx++)
      for (let dz = -1; dz <= 1; dz++) pathCells.add(key(x + dx, z + dz))
  }
}
STATIONS.forEach((s) => {
  if (s.id !== 'spawn') markPath(0, 0, s.x, s.z)
  const r = s.id === 'spawn' ? 6 : 4
  for (let dx = -r; dx <= r; dx++)
    for (let dz = -r; dz <= r; dz++)
      if (dx * dx + dz * dz <= r * r + 1) plazaCells.add(key(s.x + dx, s.z + dz))
})

// a little clearing for the snowman, on the town square's front-left edge
export const SNOWMAN = { x: -6, z: 3 }
for (let dx = -2; dx <= 2; dx++)
  for (let dz = -2; dz <= 2; dz++) plazaCells.add(key(SNOWMAN.x + dx, SNOWMAN.z + dz))

// flat foundations under station buildings
const PADS = [
  [-4, 4, -22, -16],
  [-23, -19, -7, 5],
  [17, 24, -4, 4],
  [-15, -7, 15, 19],
  [12, 16, 15, 19],
]
const onPad = (x, z) => PADS.some(([x0, x1, z0, z1]) => x >= x0 && x <= x1 && z >= z0 && z <= z1)

for (let x = -RADIUS - 4; x <= RADIUS + 4; x++) {
  for (let z = -RADIUS - 4; z <= RADIUS + 4; z++) {
    const wobble = Math.sin(x * 0.35) * 0.06 + Math.cos(z * 0.3) * 0.06
    const d = Math.hypot(x, z) / RADIUS + wobble
    if (d > 1) continue // water
    const n =
      Math.sin(x * 0.27) * Math.cos(z * 0.23) * 1.2 +
      Math.sin((x + z) * 0.13) * 0.8 +
      hash(x, z) * 0.5
    let h = Math.max(1, Math.min(6, Math.floor(1.5 + (1 - d) * 2.5 + n)))
    let kind = d > 0.88 ? 'sand' : 'grass'
    if (d > 0.88) h = 1
    const k = key(x, z)
    if (onPad(x, z)) {
      h = PATH_Y
      kind = 'grass'
    }
    if (plazaCells.has(k)) {
      h = PATH_Y
      kind = 'plank'
    } else if (pathCells.has(k)) {
      h = PATH_Y
      kind = 'path'
    }
    ground.set(k, { h, kind })
  }
}

export const groundAt = (x, z) => ground.get(key(Math.round(x), Math.round(z)))

// --- blocks ----------------------------------------------------------------
// lit blocks: { x, y, z, color }   glow blocks: same, rendered unlit
export const blocks = []
export const glowBlocks = []
export const blocked = new Set() // columns the player cannot enter
// Christmas lights: { x, y, z (centre), size, phase, color? (fixed colour) }
export const leds = []
// small lit (non-glowing) decorations: tree ornaments, the snowman's face and arms
export const ornaments = []
const trim = (x, y, z, size, color, shiny = false) => ornaments.push({ x, y, z, size, color, shiny })
const led = (x, y, z, size = 0.32, color) => leds.push({ x, y, z, size, phase: leds.length, color })

const jitter = (hex, x, y, z, amt = 0.06) => ({ hex, shade: 1 - amt + hash(x, z, y) * amt * 2 })
const put = (x, y, z, hex, amt) => blocks.push({ x, y, z, ...jitter(hex, x, y, z, amt) })
const glow = (x, y, z, hex) => glowBlocks.push({ x, y, z, hex, shade: 1 })

ground.forEach(({ h, kind }, k) => {
  const [x, z] = k.split(',').map(Number)
  for (let y = 0; y < h; y++) {
    const top = y === h - 1
    let c = C.dirt
    if (kind === 'sand') c = C.sand
    else if (top && kind === 'grass') c = hash(x, z, 3) > 0.5 ? C.grass : C.grassDark
    else if (top && kind === 'path') c = hash(x, z, 5) > 0.75 ? C.stone : C.path
    else if (top && kind === 'plank') c = (x + z) % 2 === 0 ? C.plank : C.plankDark
    else if (y < h - 3) c = C.stone
    put(x, y, z, c, top ? 0.08 : 0.04)
  }
})

const occupy = (x, z) => blocked.add(key(x, z))

// trees
ground.forEach(({ h, kind }, k) => {
  const [x, z] = k.split(',').map(Number)
  if (kind !== 'grass' || hash(x, z, 9) > 0.045) return
  for (let dx = -2; dx <= 2; dx++)
    for (let dz = -2; dz <= 2; dz++) {
      const kk = key(x + dx, z + dz)
      if (pathCells.has(kk) || plazaCells.has(kk) || blocked.has(kk)) return
    }
  const trunk = 2
  for (let y = 0; y < trunk; y++) put(x, h + y, z, C.trunk)
  const radii = [2, 1, 1, 0]
  const tall = hash(x, z, 2) > 0.5
  if (tall) radii.splice(1, 0, 1)
  radii.forEach((r, i) => {
    for (let dx = -r; dx <= r; dx++)
      for (let dz = -r; dz <= r; dz++) {
        if (r === 2 && Math.abs(dx) === 2 && Math.abs(dz) === 2) continue
        put(x + dx, h + trunk + i, z + dz, hash(dx + i, dz, x) > 0.5 ? C.pine : C.pineLight, 0.1)
      }
  })
  occupy(x, z)
})

// lanterns along walkways (glow at night)
STATIONS.forEach((s) => {
  if (s.id === 'spawn') return
  const len = Math.hypot(s.x, s.z)
  const nx = -s.z / len
  const nz = s.x / len
  // string lights along both walkway edges
  for (let t = 7; t < len - 4; t += 1.4) {
    ;[-1, 1].forEach((side) => {
      const bx = (s.x * t) / len + nx * 1.75 * side
      const bz = (s.z * t) / len + nz * 1.75 * side
      led(bx, PATH_Y + 0.2, bz, 0.26)
    })
  }
  for (let t = 8; t < len - 4; t += 5) {
    const px = Math.round((s.x * t) / len + nx * 2.2)
    const pz = Math.round((s.z * t) / len + nz * 2.2)
    const g = groundAt(px, pz)
    if (!g || pathCells.has(key(px, pz))) continue
    put(px, g.h, pz, C.plankDark)
    glow(px, g.h + 1, pz, '#ffd27a')
    occupy(px, pz)
  }
})

// --- station structures ------------------------------------------------------
const Y = PATH_Y

const box = (x0, x1, y0, y1, z0, z1, hex, hollow = false) => {
  for (let x = x0; x <= x1; x++)
    for (let z = z0; z <= z1; z++)
      for (let y = y0; y <= y1; y++) {
        const edge = x === x0 || x === x1 || z === z0 || z === z1
        if (hollow && !edge) continue
        put(x, y, z, hex)
      }
}

// About: cottage north of its plaza, door facing south
{
  const cx = 0
  const cz = -19
  for (let x = cx - 3; x <= cx + 3; x++)
    for (let z = cz - 2; z <= cz + 2; z++)
      for (let y = Y; y <= Y + 3; y++) {
        const corner = Math.abs(x - cx) === 3 && Math.abs(z - cz) === 2
        const wall = Math.abs(x - cx) === 3 || Math.abs(z - cz) === 2
        const door = x === cx && z === cz + 2 && y <= Y + 1
        const window_ = Math.abs(x - cx) === 2 && z === cz + 2 && y === Y + 2
        if (!wall || door || window_) continue
        put(x, y, z, corner ? C.plankDark : C.white)
      }
  for (let i = 0; i < 4; i++) box(cx - 4 + i, cx + 4 - i, Y + 4 + i, Y + 4 + i, cz - 3, cz + 3, i % 2 ? C.roofDark : C.roof)
  glow(cx - 2, Y + 2, cz + 2, '#ffe6a3')
  glow(cx + 2, Y + 2, cz + 2, '#ffe6a3')
  for (let x = cx - 3; x <= cx + 3; x++) for (let z = cz - 2; z <= cz + 2; z++) occupy(x, z)
}

// Experience: rising towers, one per role (career staircase)
{
  // oldest role first (shortest), most recent (AirOps) tallest
  const heights = [3, 5, 7, 9]
  const colors = ['#9db8ff', '#7aa2ff', '#5b8cff', '#3d6fe6']
  heights.forEach((hgt, i) => {
    const x = -21
    const z = 4 - i * 3
    box(x - 1, x, Y, Y + hgt - 1, z - 1, z, colors[i])
    glow(x - 1, Y + hgt, z - 1, '#cfe0ff')
    for (let dx = -1; dx <= 0; dx++) for (let dz = -1; dz <= 0; dz++) occupy(x + dx, z + dz)
  })
}

// Projects: workshop pavilion with a glowing pedestal per project
{
  const cx = 21
  const cz = 0
  ;[[-3, -3], [-3, 3], [2, -3], [2, 3]].forEach(([dx, dz]) => {
    for (let y = Y; y < Y + 4; y++) put(cx + dx, y, cz + dz, C.plankDark)
    occupy(cx + dx, cz + dz)
  })
  box(cx - 3, cx + 2, Y + 4, Y + 4, cz - 3, cz + 3, '#7b4fd6')
  // one glowing pedestal per project
  ;[[-1, -1, '#ff5d5d'], [-1, 1, '#d36bff'], [1, -1, '#4fd1c5'], [1, 1, '#ffd23f']].forEach(([dx, dz, c]) => {
    put(cx + dx, Y, cz + dz, C.stone)
    glow(cx + dx, Y + 1, cz + dz, c)
    occupy(cx + dx, cz + dz)
  })
}

// Education: two banner poles
{
  ;[[-14, 17, '#57068c'], [-9, 18, '#1d4fa3']].forEach(([x, z, c]) => {
    for (let y = Y; y < Y + 6; y++) put(x, y, z, C.stone)
    box(x + 1, x + 2, Y + 3, Y + 5, z, z, c)
    glow(x, Y + 6, z, '#fff3b0')
    occupy(x, z)
  })
}

// Contact: lighthouse
{
  const cx = 14
  const cz = 17
  for (let y = Y; y < Y + 8; y++) box(cx - 1, cx + 1, y, y, cz - 1, cz + 1, y % 2 ? C.white : '#e24b4b', true)
  for (let x = cx - 1; x <= cx + 1; x++) for (let z = cz - 1; z <= cz + 1; z++) glow(x, Y + 8, z, '#fff1a8')
  box(cx - 1, cx + 1, Y + 9, Y + 9, cz - 1, cz + 1, '#e24b4b')
  put(cx, Y + 10, cz, '#e24b4b')
  for (let x = cx - 1; x <= cx + 1; x++) for (let z = cz - 1; z <= cz + 1; z++) occupy(x, z)
}

// spawn: the big LED Christmas tree, a star on top and presents around it
export const TREE_TOP = Y + 12
{
  put(0, Y, 0, C.trunk)
  const layers = 11
  for (let i = 0; i < layers; i++) {
    const y = Y + 1 + i
    // stacked cones: radius shrinks with height, with a little flare every 3 layers
    const r = 3.6 * (1 - i / layers) + (i % 3 === 0 ? 0.5 : 0) + 0.3
    const ri = Math.ceil(r)
    for (let x = -ri; x <= ri; x++)
      for (let z = -ri; z <= ri; z++) {
        const d = Math.hypot(x, z)
        if (d > r) continue
        put(x, y, z, hash(x, z, y) > 0.45 ? C.pine : C.pineLight, 0.12)
        // only a light dusting of snow, so the greenery and ornaments still show
        if (hash(x, z, y + 300) > 0.25) blocks[blocks.length - 1].noSnow = true
        if (i < 2) occupy(x, z)
        // bulbs on the outer surface of each layer
        if (d > r - 1 && d > 0.5 && hash(x, z, y + 40) < 0.42) {
          const push = 0.55 / d
          led(x + x * push, y + 0.5, z + z * push, 0.34)
        }
      }
  }
  // star: a chunky plus shape that always glows gold when the lights are on
  const sy = TREE_TOP
  led(0, sy + 0.5, 0, 1.0, '#ffd23f')
  ;[[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1]].forEach(([dx, dy, dz]) =>
    led(dx * 0.75, sy + 0.5 + dy * 0.75, dz * 0.75, 0.55, '#ffe680')
  )
  // ornaments: shiny baubles hanging between the bulbs
  const BAUBLES = ['#e02a3a', '#ffcf3a', '#2f6fe0', '#c9d3e0', '#b23ad1', '#ff7a1a']
  for (let i = 0; i < layers - 1; i++) {
    const y = Y + 1 + i
    const r = 3.6 * (1 - i / layers) + (i % 3 === 0 ? 0.5 : 0) + 0.3
    const ri = Math.ceil(r)
    for (let x = -ri; x <= ri; x++)
      for (let z = -ri; z <= ri; z++) {
        const d = Math.hypot(x, z)
        if (d > r || d <= r - 1 || d < 0.5) continue
        if (hash(x, z, y + 40) < 0.42 || hash(x, z, y + 90) > 0.38) continue
        const push = 0.62 / d
        const c = BAUBLES[Math.floor(hash(x, z, y + 7) * BAUBLES.length)]
        trim(x + x * push, y + 0.25, z + z * push, 0.42, c, true)
        // gold cap on top of each bauble
        trim(x + x * push, y + 0.5, z + z * push, 0.16, '#e8c25a', true)
      }
  }
  // spiral garland of bulbs wrapping the tree
  for (let a = 0; a < Math.PI * 8; a += 0.32) {
    const f = a / (Math.PI * 8)
    const y = Y + 1.3 + f * (layers - 1.5)
    const r = 3.6 * (1 - (y - Y - 1) / layers) + 1.0
    led(Math.cos(a) * r, y, Math.sin(a) * r, 0.24)
  }
  // presents
  ;[
    [-3, -4, '#d7263d', '#ffd23f'],
    [3, -4, '#1b998b', '#f4f1de'],
    [-4, -3, '#3d5af1', '#ff9f1c'],
    [4, -3, '#b5179e', '#f4f1de'],
    [-4, 3, '#2a9d8f', '#e63946'],
    [4, 3, '#e63946', '#ffd23f'],
  ].forEach(([x, z, c, ribbon], i) => {
    put(x, Y, z, c, 0.02)
    if (i % 2 === 0) put(x, Y + 1, z, ribbon, 0.02)
    occupy(x, z)
  })
}

// a snowman beside the tree, facing the square: three snowballs, a red scarf,
// coal eyes and buttons, a carrot nose and stick arms
{
  const { x: sx, z: sz } = SNOWMAN
  const SNOW = '#f6f8fc'
  // bottom ball: rounded 3×3, two blocks tall
  for (let dx = -1; dx <= 1; dx++)
    for (let dz = -1; dz <= 1; dz++) {
      if (Math.abs(dx) + Math.abs(dz) < 2) put(sx + dx, Y, sz + dz, SNOW, 0.03)
      put(sx + dx, Y + 1, sz + dz, SNOW, 0.03)
      occupy(sx + dx, sz + dz)
    }
  // middle ball
  ;[[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dz]) => put(sx + dx, Y + 2, sz + dz, SNOW, 0.03))
  // scarf
  ;[[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([dx, dz]) => {
    put(sx + dx, Y + 3, sz + dz, '#d8283a', 0.04)
    blocks[blocks.length - 1].noSnow = true
  })
  trim(sx + 0.75, Y + 2.6, sz + 1.45, 0.3, '#d8283a')
  trim(sx + 0.75, Y + 2.2, sz + 1.45, 0.3, '#2e9d4a')
  // head
  put(sx, Y + 4, sz, SNOW, 0.03)
  const fz = sz + 0.52 // front face of the head (faces +z, toward the square)
  trim(sx - 0.22, Y + 4.12, fz, 0.13, '#1b1b22')
  trim(sx + 0.22, Y + 4.12, fz, 0.13, '#1b1b22')
  trim(sx, Y + 3.9, fz + 0.25, 0.16, '#ff8a1e')
  trim(sx, Y + 3.9, fz + 0.45, 0.12, '#ff8a1e')
  // buttons down the front
  trim(sx, Y + 2.5, sz + 1.52, 0.16, '#2e9d4a')
  trim(sx, Y + 1.6, sz + 1.52, 0.16, '#1b1b22')
  trim(sx, Y + 1.1, sz + 1.52, 0.16, '#1b1b22')
  // stick arms reaching out sideways and up
  ;[-1, 1].forEach((side) => {
    for (let k = 0; k < 4; k++) trim(sx + side * (1.6 + k * 0.28), Y + 2.4 + k * 0.22, sz, 0.17, '#6b4a2b')
    trim(sx + side * 2.3, Y + 3.25, sz, 0.15, '#6b4a2b')
  })
}

// string lights along building edges
{
  // cottage eaves (roof starts at Y+4, z from -22 to -16)
  for (let x = -4; x <= 4; x += 0.8) {
    led(x, Y + 3.9, -15.6, 0.26)
    led(x, Y + 3.9, -22.4, 0.26)
  }
  // lighthouse rings
  for (let a = 0; a < Math.PI * 2; a += 0.45) {
    ;[3, 6].forEach((dy) => led(14 + Math.cos(a) * 1.75, Y + dy + 0.5, 17 + Math.sin(a) * 1.75, 0.24))
  }
  // pavilion roof edge
  for (let z = -3.4; z <= 3.4; z += 0.8) led(17.4, Y + 4.1, z, 0.26)
  // experience towers: a bulb on each corner going up
  ;[[-21, 4, 3], [-21, 1, 5], [-21, -2, 7], [-21, -5, 9]].forEach(([x, z, hgt]) => {
    for (let y = 0; y < hgt; y += 1) led(x + 0.6, Y + y + 0.5, z + 0.6, 0.22)
  })
}

export const SPAWN = { x: 0, z: 6 }

// Can the player stand in this cell, coming from a cell of height fromH?
export const walkable = (x, z, fromH) => {
  const g = groundAt(x, z)
  if (!g) return false
  if (blocked.has(key(Math.round(x), Math.round(z)))) return false
  return g.h - fromH <= 1
}

// --- snow cover ------------------------------------------------------------------
{
  const filled = new Set(blocks.map((b) => `${b.x},${b.y},${b.z}`))
  blocks.forEach((b) => {
    const k = key(b.x, b.z)
    const walkway = (pathCells.has(k) || plazaCells.has(k)) && b.y === PATH_Y - 1
    b.snow = !walkway && !b.noSnow && !filled.has(`${b.x},${b.y + 1},${b.z}`)
  })
}

// --- flight ceiling for the sleigh ---------------------------------------------
// tallest solid block in each column, so the sleigh can lift over trees and buildings
const tops = new Map()
;[...blocks, ...glowBlocks].forEach((b) => {
  const k = key(b.x, b.z)
  tops.set(k, Math.max(tops.get(k) ?? 0, b.y + 1))
})
tops.set(key(0, 0), TREE_TOP + 1.5)
export const FLY_LIMIT = 40
/** Highest surface within one block of (x, z); water counts as 0.7. */
export const clearanceAt = (x, z) => {
  const cx = Math.round(x)
  const cz = Math.round(z)
  let h = 0.7
  for (let dx = -1; dx <= 1; dx++)
    for (let dz = -1; dz <= 1; dz++) h = Math.max(h, tops.get(key(cx + dx, cz + dz)) ?? 0)
  return h
}

// flat list of ground cells, for drawing the minimap
export const groundCells = [...ground].map(([k, v]) => {
  const [x, z] = k.split(',').map(Number)
  return { x, z, ...v }
})
