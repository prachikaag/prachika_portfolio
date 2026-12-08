import { useLayoutEffect, useMemo, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'
import { leds, ornaments, TREE_TOP } from './worldData'
import { FLAKE_PATTERNS, flakeCanvas } from './snowflakes'

const PALETTE = ['#ff3b3b', '#2ee86b', '#ffd23f', '#3fa7ff', '#ffffff', '#ff5ad1'].map((h) => new THREE.Color(h))
const OFF = new THREE.Color('#3a3f4a')

export const LIGHT_MODES = ['twinkle', 'rainbow', 'chase', 'warm']

/** Every Christmas bulb on the island, animated as one instanced mesh. */
export const Lights = ({ on, mode }) => {
  const ref = useRef()
  const fixed = useMemo(() => leds.map((l) => (l.color ? new THREE.Color(l.color) : null)), [])
  const level = useRef(on ? 1 : 0)
  const tmp = useMemo(() => new THREE.Color(), [])
  const warm = useMemo(() => new THREE.Color('#ffc46b'), [])

  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    leds.forEach((l, i) => {
      m.makeScale(l.size, l.size, l.size).setPosition(l.x, l.y, l.z)
      ref.current.setMatrixAt(i, m)
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.computeBoundingSphere()
  }, [])

  useFrame(({ clock }, dt) => {
    // lights come on in a quick cascade from the bottom of the tree up
    level.current = on ? Math.min(1, level.current + dt * 0.8) : Math.max(0, level.current - dt * 2)
    const t = clock.elapsedTime
    const lv = level.current
    leds.forEach((l, i) => {
      const reveal = THREE.MathUtils.clamp(lv * 1.4 - (l.y / (TREE_TOP + 2)) * 0.4, 0, 1)
      if (fixed[i]) {
        // star: gentle pulse
        tmp.copy(fixed[i]).multiplyScalar(0.85 + Math.sin(t * 2.5) * 0.15)
      } else if (mode === 'rainbow') {
        tmp.setHSL(((l.y * 0.07 + l.x * 0.02 - t * 0.25) % 1 + 1) % 1, 0.95, 0.6)
      } else if (mode === 'chase') {
        const c = PALETTE[(Math.floor(t * 4) + i) % 3]
        const blink = (Math.floor(t * 4) + i) % 2 === 0 ? 1 : 0.25
        tmp.copy(c).multiplyScalar(blink)
      } else if (mode === 'warm') {
        tmp.copy(warm).multiplyScalar(0.75 + Math.sin(t * 1.5 + l.phase) * 0.25)
      } else {
        // twinkle: each bulb its own colour, sparkling at its own pace
        const tw = 0.55 + 0.45 * Math.sin(t * (2 + (l.phase % 5)) + l.phase * 1.7)
        tmp.copy(PALETTE[l.phase % PALETTE.length]).multiplyScalar(tw)
      }
      tmp.lerp(OFF, 1 - reveal)
      ref.current.setColorAt(i, tmp)
    })
    ref.current.instanceColor.needsUpdate = true
  })

  return (
    <>
      <instancedMesh ref={ref} args={[null, null, leds.length]}>
        <boxGeometry args={[1, 1, 1]} />
        <meshBasicMaterial toneMapped={false} />
      </instancedMesh>
      {/* the tree casts a warm glow on the square when lit */}
      <pointLight position={[0, TREE_TOP - 4, 0]} distance={22} intensity={on ? 40 : 0} color='#ffcf7a' />
    </>
  )
}

/** Tree baubles and the snowman's details: small lit cubes, always visible. */
export const Ornaments = () => {
  const shiny = useRef()
  const matte = useRef()
  const groups = useMemo(() => [ornaments.filter((o) => o.shiny), ornaments.filter((o) => !o.shiny)], [])
  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    const c = new THREE.Color()
    ;[shiny, matte].forEach((ref, gi) => {
      groups[gi].forEach((o, i) => {
        m.makeScale(o.size, o.size, o.size).setPosition(o.x, o.y, o.z)
        ref.current.setMatrixAt(i, m)
        ref.current.setColorAt(i, c.set(o.color))
      })
      ref.current.instanceMatrix.needsUpdate = true
      if (ref.current.instanceColor) ref.current.instanceColor.needsUpdate = true
      ref.current.computeBoundingSphere()
    })
  }, [groups])
  return (
    <>
      <instancedMesh ref={shiny} args={[null, null, groups[0].length]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial metalness={0.35} roughness={0.25} emissive='#222' />
      </instancedMesh>
      <instancedMesh ref={matte} args={[null, null, groups[1].length]} castShadow>
        <boxGeometry args={[1, 1, 1]} />
        <meshStandardMaterial roughness={0.8} />
      </instancedMesh>
    </>
  )
}

const AREA = 70
const HEIGHT = 32

// xxsmall → medium; most flakes are small, a few big ones drift past the camera
const SIZES = [
  { name: 'xxsmall', size: 0.26, share: 0.34, fall: 1.0 },
  { name: 'xsmall', size: 0.4, share: 0.3, fall: 1.15 },
  { name: 'small', size: 0.6, share: 0.22, fall: 1.3 },
  { name: 'medium', size: 0.9, share: 0.14, fall: 1.5 },
]

const useFlakeTextures = () =>
  useMemo(
    () =>
      FLAKE_PATTERNS.map((p) => {
        const tex = new THREE.CanvasTexture(flakeCanvas(p))
        tex.magFilter = THREE.NearestFilter
        tex.colorSpace = THREE.SRGBColorSpace
        return tex
      }),
    []
  )

/** One batch of flakes sharing a pattern and a size. */
const FlakeBatch = ({ on, count, size, fall, map, seed }) => {
  const ref = useRef()
  const mat = useRef()
  const { positions, speed } = useMemo(() => {
    const positions = new Float32Array(count * 3)
    const speed = new Float32Array(count)
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * AREA
      positions[i * 3 + 1] = Math.random() * HEIGHT
      positions[i * 3 + 2] = (Math.random() - 0.5) * AREA
      speed[i] = (0.9 + Math.random() * 1.3) * fall
    }
    return { positions, speed }
  }, [count, fall])

  useFrame(({ clock }, rawDt) => {
    const dt = Math.min(rawDt, 0.05)
    const target = on ? 0.95 : 0
    mat.current.opacity += (target - mat.current.opacity) * Math.min(1, dt * 1.5)
    ref.current.visible = mat.current.opacity > 0.01
    if (!ref.current.visible) return
    const t = clock.elapsedTime
    const a = ref.current.geometry.attributes.position.array
    for (let i = 0; i < count; i++) {
      let y = a[i * 3 + 1] - speed[i] * dt
      if (y < 0.5) y = HEIGHT
      a[i * 3 + 1] = y
      a[i * 3] += Math.sin(t * 0.8 + i + seed) * dt * 0.45
      a[i * 3 + 2] += Math.cos(t * 0.6 + i * 0.5 + seed) * dt * 0.35
    }
    ref.current.geometry.attributes.position.needsUpdate = true
  })

  return (
    <points ref={ref} frustumCulled={false}>
      <bufferGeometry>
        <bufferAttribute attach='attributes-position' count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial ref={mat} map={map} size={size} transparent opacity={0} depthWrite={false} />
    </points>
  )
}

/** Falling snow: pixel-art snowflakes in four sizes and ten patterns. */
export const Snow = ({ on, count = 3500 }) => {
  const textures = useFlakeTextures()
  return SIZES.flatMap((s, si) =>
    textures.map((map, pi) => (
      <FlakeBatch
        key={`${s.name}-${pi}`}
        on={on}
        map={map}
        size={s.size}
        fall={s.fall}
        seed={si * 10 + pi}
        count={Math.max(4, Math.round((count * s.share) / textures.length))}
      />
    ))
  )
}
