import { useMemo, useRef } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { Html, Stars } from '@react-three/drei'
import Blocks from './Blocks'
import Player from './Player'
import { Lights, Ornaments, Snow } from './Festive'
import { blocks, glowBlocks, STATIONS, PATH_Y } from './worldData'

const SKY = { day: '#a9d8f5', snowDay: '#a9cdee', night: '#141f4a', snowNight: '#252f57' }

// A few chunky clouds drifting across the island
const Clouds = ({ night, snowing }) => {
  const group = useRef()
  const clouds = useMemo(() => {
    const out = []
    for (let i = 0; i < 7; i++) {
      const cx = -40 + i * 13
      const cz = -30 + ((i * 17) % 60)
      const cells = []
      const w = 3 + (i % 3)
      for (let x = 0; x < w; x++) for (let z = 0; z < 2 + (i % 2); z++) cells.push([x * 2, 0, z * 2])
      cells.push([2, 1, 0])
      out.push({ cx, cz, y: 17 + (i % 3) * 2, cells })
    }
    return out
  }, [])
  useFrame((_, dt) => {
    group.current.children.forEach((c) => {
      c.position.x += dt * 0.8
      if (c.position.x > 50) c.position.x = -50
    })
  })
  return (
    <group ref={group}>
      {clouds.map((c, i) => (
        <group key={i} position={[c.cx, c.y, c.cz]}>
          {c.cells.map(([x, y, z], j) => (
            <mesh key={j} position={[x, y, z]}>
              <boxGeometry args={[2, 1, 2]} />
              <meshLambertMaterial color={night ? '#8b93b8' : snowing ? '#e4e8ef' : '#ffffff'} transparent opacity={0.85} />
            </mesh>
          ))}
        </group>
      ))}
    </group>
  )
}

const StationLabels = ({ active, onSelect }) =>
  STATIONS.filter((s) => s.id !== 'spawn').map((s) => (
    <Html key={s.id} position={[s.x, PATH_Y + 5, s.z]} center zIndexRange={[10, 0]}>
      <button
        className={`world-label ${active === s.id ? 'is-active' : ''}`}
        style={{ '--accent': s.color }}
        onClick={() => onSelect(s.id)}
      >
        {s.label}
      </button>
    </Html>
  ))

const Scene = ({ control, entered, mode, compact, night, snowing, lightsOn, lightMode, active, onNearStation, onSelect }) => {
  const sky = night ? (snowing ? SKY.snowNight : SKY.night) : snowing ? SKY.snowDay : SKY.day

  const handleGround = (e) => {
    if (!control.current.entered) return
    e.stopPropagation()
    control.current.target = { x: e.point.x, z: e.point.z }
  }

  return (
    <Canvas shadows dpr={compact ? [1, 1.5] : [1, 1.75]} camera={{ fov: 50, position: [40, 30, 40], near: 0.1, far: 300 }}>
      <color attach='background' args={[sky]} />
      <fog attach='fog' args={[sky, snowing ? 40 : 55, snowing ? 100 : 120]} />
      <hemisphereLight args={[night ? '#8fa2e8' : '#ffffff', night ? '#2c3560' : '#6f8f4f', night ? 1.5 : 1.0]} />
      <directionalLight
        position={night ? [-20, 30, -10] : [25, 40, 15]}
        intensity={night ? 1.1 : 1.6}
        color={night ? '#c4d2ff' : '#fff4dd'}
        castShadow
        shadow-mapSize={compact ? [1024, 1024] : [2048, 2048]}
        shadow-camera-left={-35}
        shadow-camera-right={35}
        shadow-camera-top={35}
        shadow-camera-bottom={-35}
        shadow-bias={-0.0005}
      />
      {night && <Stars radius={120} depth={40} count={2500} factor={4} fade />}

      <Blocks list={blocks} snowy={snowing} onPointerDown={handleGround} />
      <Blocks list={glowBlocks} glow />

      {/* sea */}
      <mesh rotation-x={-Math.PI / 2} position={[0, 0.7, 0]} receiveShadow onPointerDown={handleGround}>
        <planeGeometry args={[400, 400]} />
        <meshLambertMaterial color={night ? '#1b3a6b' : snowing ? '#5d93b8' : '#3d9be0'} transparent opacity={0.92} />
      </mesh>

      <Lights on={lightsOn} mode={lightMode} />
      <Ornaments />
      <Snow on={snowing} count={compact ? 1500 : 3500} />
      {entered && <StationLabels active={active} onSelect={onSelect} />}
      <Player control={control} mode={mode} onNearStation={onNearStation} />
    </Canvas>
  )
}

export default Scene
