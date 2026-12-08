import { useLayoutEffect, useRef } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

const SNOW = new THREE.Color('#f3f7ff')

// Renders a list of { x, y, z, hex, shade, snow? } as one instanced mesh.
// Block (x, y, z) fills the unit cube whose bottom face sits at height y.
// With `snowy`, blocks flagged `snow` fade to white over a few seconds.
const Blocks = ({ list, glow = false, snowy = false, onPointerDown }) => {
  const ref = useRef()
  const amount = useRef(snowy ? 1 : 0)
  const base = useRef([])

  const paint = () => {
    const c = new THREE.Color()
    const a = amount.current
    list.forEach((b, i) => {
      c.copy(base.current[i])
      if (b.snow && a > 0) c.lerp(SNOW, a * (0.92 + (b.shade - 1) * 0.5))
      ref.current.setColorAt(i, c)
    })
    ref.current.instanceColor.needsUpdate = true
  }

  useLayoutEffect(() => {
    const m = new THREE.Matrix4()
    base.current = list.map((b) => new THREE.Color(b.hex).multiplyScalar(b.shade))
    list.forEach((b, i) => {
      m.setPosition(b.x, b.y + 0.5, b.z)
      ref.current.setMatrixAt(i, m)
    })
    ref.current.instanceMatrix.needsUpdate = true
    ref.current.computeBoundingSphere()
    paint()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [list])

  useFrame((_, dt) => {
    const target = snowy ? 1 : 0
    if (amount.current === target) return
    const step = dt / 4 // ~4 s to fully settle or melt
    amount.current = target > amount.current
      ? Math.min(target, amount.current + step)
      : Math.max(target, amount.current - step * 2)
    paint()
  })

  return (
    <instancedMesh
      ref={ref}
      args={[null, null, list.length]}
      castShadow={!glow}
      receiveShadow={!glow}
      onPointerDown={onPointerDown}
    >
      <boxGeometry args={[1, 1, 1]} />
      {glow ? <meshBasicMaterial toneMapped={false} /> : <meshLambertMaterial />}
    </instancedMesh>
  )
}

export default Blocks
