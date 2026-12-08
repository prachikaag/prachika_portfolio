import { useEffect, useRef } from 'react'
import { useFrame, useThree } from '@react-three/fiber'
import * as THREE from 'three'
import { clearanceAt, groundAt, walkable, BOUNDARY, SPAWN, STATIONS } from './worldData'
import { SantaSleigh, Team, Walker } from './Characters'

const NEAR = 4.5
const HOVER = 1.4 // how far above the tallest nearby block the sleigh flies
// The team reaches ~3.4 units ahead of the sleigh's centre: keep the sleigh and
// Rudolph's nose inside the same boundary the walker uses.
const SLEIGH_LIMIT = BOUNDARY - 2
const TEAM_REACH = 3.4
const inBounds = (x, z) => Math.hypot(x, z) <= BOUNDARY
const MODES = {
  sleigh: { speed: 7, zoom: 16 },
  walk: { speed: 4.5, zoom: 10 },
}

// nearest cell the walker can stand on, spiralling out from (x, z)
const nearestWalkable = (x, z) => {
  const cx = Math.round(x)
  const cz = Math.round(z)
  for (let r = 0; r <= 8; r++)
    for (let dx = -r; dx <= r; dx++)
      for (let dz = -r; dz <= r; dz++) {
        if (Math.max(Math.abs(dx), Math.abs(dz)) !== r) continue
        const g = groundAt(cx + dx, cz + dz)
        if (g && walkable(cx + dx, cz + dz, g.h)) return { x: cx + dx, z: cz + dz }
      }
  return SPAWN
}

/**
 * The player: Santa's sleigh (flies over everything) or the walking explorer
 * (stays on the ground, blocked by trees and buildings). Input comes from the
 * keyboard (WASD / arrows), a click/tap target, or the on-screen joystick.
 * `control` is a ref shared with the HUD: { target, teleport, yaw, zoom, entered, joy }.
 */
const Player = ({ control, mode, onNearStation }) => {
  const root = useRef()
  const legs = useRef([])
  const limbs = useRef([])
  const keys = useRef({})
  const state = useRef({ x: 0, z: 8, y: 4, heading: Math.PI, gallop: 0, speed: 0, near: null })
  const { camera } = useThree()

  // switching character: reset the camera distance and land somewhere sensible
  useEffect(() => {
    const s = state.current
    control.current.zoom = MODES[mode].zoom
    control.current.target = null
    s.speed = 0
    if (mode === 'walk') {
      const spot = nearestWalkable(s.x, s.z)
      s.x = spot.x
      s.z = spot.z
    }
  }, [mode, control])

  useEffect(() => {
    const typing = (e) => ['INPUT', 'TEXTAREA'].includes(e.target.tagName)
    const down = (e) => {
      if (typing(e)) return
      keys.current[e.code] = true
      if (e.code === 'KeyQ') control.current.yaw += Math.PI / 4
      if (e.code === 'KeyE') control.current.yaw -= Math.PI / 4
      if (e.code.startsWith('Arrow')) e.preventDefault()
    }
    const up = (e) => (keys.current[e.code] = false)
    const blur = () => (keys.current = {})
    window.addEventListener('keydown', down)
    window.addEventListener('keyup', up)
    window.addEventListener('blur', blur)
    return () => {
      window.removeEventListener('keydown', down)
      window.removeEventListener('keyup', up)
      window.removeEventListener('blur', blur)
    }
  }, [control])

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const s = state.current
    const ctl = control.current
    const t = clock.elapsedTime
    const walking = mode === 'walk'
    const SPEED = MODES[mode].speed

    if (ctl.teleport) {
      const spot = walking ? nearestWalkable(ctl.teleport.x, ctl.teleport.z) : ctl.teleport
      s.x = spot.x
      s.z = spot.z
      ctl.teleport = null
      ctl.target = null
    }

    // input -> desired direction (world space, relative to the camera)
    const k = keys.current
    const joy = ctl.joy || { x: 0, y: 0 }
    const ix = THREE.MathUtils.clamp((k.KeyD || k.ArrowRight ? 1 : 0) - (k.KeyA || k.ArrowLeft ? 1 : 0) + joy.x, -1, 1)
    const iz = THREE.MathUtils.clamp((k.KeyS || k.ArrowDown ? 1 : 0) - (k.KeyW || k.ArrowUp ? 1 : 0) + joy.y, -1, 1)
    let dx = 0
    let dz = 0
    let throttle = 1
    if (ctl.entered && (ix || iz)) {
      ctl.target = null
      const sin = Math.sin(ctl.yaw)
      const cos = Math.cos(ctl.yaw)
      dx = ix * cos + iz * sin
      dz = -ix * sin + iz * cos
      throttle = Math.min(1, Math.hypot(ix, iz))
    } else if (ctl.target) {
      // a click past the boundary means "go as far as you can that way"
      const tr = Math.hypot(ctl.target.x, ctl.target.z)
      const lim = walking ? BOUNDARY - 0.3 : SLEIGH_LIMIT
      if (tr > lim) ctl.target = { x: (ctl.target.x * lim) / tr, z: (ctl.target.z * lim) / tr }
      dx = ctl.target.x - s.x
      dz = ctl.target.z - s.z
      if (Math.hypot(dx, dz) < 0.3) {
        ctl.target = null
        dx = dz = 0
      }
    } else if (!ctl.entered && !walking) {
      // intro: Santa circles the Christmas tree on his own
      const a = t * 0.45 + 0.6
      dx = Math.sin(a) * 13 - s.x
      dz = Math.cos(a) * 13 - s.z
    }

    const len = Math.hypot(dx, dz)
    if (len > 0) {
      dx /= len
      dz /= len
    }
    let moving = false

    if (walking) {
      // ---- on foot: step directly, slide along obstacles ----
      if (len > 0) {
        const step = SPEED * throttle * dt
        const cur = groundAt(s.x, s.z)?.h ?? 2
        const tries = [
          [s.x + dx * step, s.z + dz * step],
          [s.x + dx * step, s.z],
          [s.x, s.z + dz * step],
        ]
        for (const [nx, nz] of tries) {
          if (nx === s.x && nz === s.z) continue
          // probe a little ahead so the body doesn't clip into blocks
          const px = nx + Math.sign(nx - s.x) * 0.3
          const pz = nz + Math.sign(nz - s.z) * 0.3
          if (inBounds(nx, nz) && walkable(px, pz, cur) && walkable(nx, nz, cur)) {
            moving = true
            s.x = nx
            s.z = nz
            break
          }
        }
        if (!moving) ctl.target = null
        let dh = Math.atan2(dx, dz) - s.heading
        dh = Math.atan2(Math.sin(dh), Math.cos(dh))
        s.heading += dh * Math.min(1, dt * 12)
      }
      const gy = groundAt(s.x, s.z)?.h ?? 2
      s.y += (gy - s.y) * Math.min(1, dt * 14)
    } else {
      // ---- sleigh: always travels the way it faces, so turns are smooth arcs ----
      s.speed += ((len > 0 ? SPEED * throttle : 0) - s.speed) * Math.min(1, dt * 4)
      if (len > 0) {
        let dh = Math.atan2(dx, dz) - s.heading
        dh = Math.atan2(Math.sin(dh), Math.cos(dh))
        s.heading += dh * Math.min(1, dt * 6)
      }
      s.x += Math.sin(s.heading) * s.speed * dt
      s.z += Math.cos(s.heading) * s.speed * dt
      const r = Math.hypot(s.x, s.z)
      if (r > SLEIGH_LIMIT) {
        s.x *= SLEIGH_LIMIT / r
        s.z *= SLEIGH_LIMIT / r
      }
      // and keep the reindeer out front inside the boundary too
      const hx = Math.sin(s.heading)
      const hz = Math.cos(s.heading)
      const reach = Math.hypot(s.x + hx * TEAM_REACH, s.z + hz * TEAM_REACH)
      if (reach > BOUNDARY) {
        s.x -= hx * (reach - BOUNDARY)
        s.z -= hz * (reach - BOUNDARY)
        s.speed *= 0.5
      }
      moving = s.speed > 0.5
      // fly over whatever is below the sleigh and the reindeer ahead of it
      const fx = s.x + Math.sin(s.heading) * 3
      const fz = s.z + Math.cos(s.heading) * 3
      const floor = Math.max(clearanceAt(s.x, s.z), clearanceAt(fx, fz)) + HOVER
      s.y += (floor - s.y) * Math.min(1, dt * (floor > s.y ? 6 : 2))
    }

    // animate limbs
    if (moving) s.gallop += dt * (walking ? 10 : 12)
    if (walking) {
      const swing = moving ? Math.sin(s.gallop) * 0.7 : 0
      const l = limbs.current
      if (l[0]) {
        l[0].rotation.x = swing
        l[1].rotation.x = -swing
        l[2].rotation.x = -swing
        l[3].rotation.x = swing
      }
    } else {
      legs.current.forEach((leg, i) => {
        if (leg) leg.rotation.x = moving ? Math.sin(s.gallop + (i % 2) * Math.PI + (i >= 4 ? 1 : 0)) * 0.8 : 0
      })
    }

    const g = root.current
    const bob = walking ? (moving ? Math.abs(Math.sin(s.gallop)) * 0.06 : 0) : Math.sin(t * 2) * 0.12
    g.position.set(s.x, s.y + bob, s.z)
    g.rotation.y = s.heading

    // camera
    let cx, cy, cz, lx, ly, lz
    const view = ctl.view || 'follow'
    if (ctl.entered && view === 'close') {
      // over-the-shoulder: camera swings round behind the character
      let dy = s.heading + Math.PI - ctl.yaw
      dy = Math.atan2(Math.sin(dy), Math.cos(dy))
      ctl.yaw += dy * Math.min(1, dt * 2.5)
      const dist = walking ? 4.5 : 7
      cx = s.x + Math.sin(ctl.yaw) * dist
      cz = s.z + Math.cos(ctl.yaw) * dist
      cy = s.y + (walking ? 2.6 : 3.8)
      lx = s.x - Math.sin(ctl.yaw) * 4
      ly = s.y + 1.6
      lz = s.z - Math.cos(ctl.yaw) * 4
    } else if (ctl.entered && view === 'overhead') {
      // bird's-eye, almost straight down
      const dist = ctl.zoom * 1.7
      cx = s.x + Math.sin(ctl.yaw) * 3
      cz = s.z + Math.cos(ctl.yaw) * 3
      cy = s.y + dist
      lx = s.x
      ly = s.y
      lz = s.z
    } else if (ctl.entered && view === 'island') {
      // the whole island, seen from the camera's compass direction
      const far = ctl.compact ? 64 : 48
      cx = Math.sin(ctl.yaw) * far
      cz = Math.cos(ctl.yaw) * far
      cy = ctl.compact ? 46 : 36
      lx = s.x * 0.3
      ly = 2
      lz = s.z * 0.3
    } else if (ctl.entered) {
      const dist = ctl.zoom
      cx = s.x + Math.sin(ctl.yaw) * dist
      cz = s.z + Math.cos(ctl.yaw) * dist
      cy = s.y + dist * (walking ? 0.8 : 0.95)
      lx = s.x
      ly = s.y + (walking ? 1.4 : 1)
      lz = s.z
    } else {
      // intro orbit; pulled back further on narrow (phone) screens
      const a = t * 0.06
      const orbit = ctl.compact ? 62 : 46
      cx = Math.sin(a) * orbit
      cz = Math.cos(a) * orbit
      cy = ctl.compact ? 44 : 30
      lx = 0
      ly = 2
      lz = 0
    }
    // don't let trees or buildings hide the character: lift the camera over them
    if (ctl.entered && view !== 'island') {
      const fromY = s.y + 1.4
      for (let i = 1; i <= 8; i++) {
        const f = i / 8
        const top = clearanceAt(s.x + (cx - s.x) * f, s.z + (cz - s.z) * f) + 0.6
        const lineY = fromY + (cy - fromY) * f
        if (top > lineY) cy = Math.max(cy, fromY + (top - fromY) / f)
      }
    }
    ctl.player = s

    const lerp = Math.min(1, dt * (ctl.entered ? 5 : 1.5))
    camera.position.x += (cx - camera.position.x) * lerp
    camera.position.y += (cy - camera.position.y) * lerp
    camera.position.z += (cz - camera.position.z) * lerp
    ctl.look = ctl.look || new THREE.Vector3(0, 0, 0)
    ctl.look.x += (lx - ctl.look.x) * lerp
    ctl.look.y += (ly - ctl.look.y) * lerp
    ctl.look.z += (lz - ctl.look.z) * lerp
    camera.lookAt(ctl.look)

    // nearest station (only once the visitor is exploring)
    let near = null
    if (ctl.entered)
      for (const st of STATIONS) {
        if (st.id === 'spawn') continue
        if (Math.hypot(st.x - s.x, st.z - s.z) < NEAR) near = st.id
      }
    if (near !== s.near) {
      s.near = near
      onNearStation(near)
    }
  })

  return (
    <group ref={root}>
      <group visible={mode === 'sleigh'} position={[0, 0, -1.2]} scale={0.9}>
        <SantaSleigh />
        <Team legs={legs} />
      </group>
      <group visible={mode === 'walk'}>
        <Walker limbs={limbs} />
      </group>
    </group>
  )
}

export default Player
