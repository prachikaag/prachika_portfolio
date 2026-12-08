import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import Scene from './Scene'
import StationPanel from './StationPanel'
import { STATIONS, SPAWN } from './worldData'
import { profile } from '../constants'
import { LIGHT_MODES } from './Festive'
import RecordPlayer from './RecordPlayer'
import Tour, { tourSeen } from './Tour'
import Joystick from './Joystick'
import Minimap from './Minimap'

const VIEWS = [
  { id: 'follow', icon: '🎥', label: 'Follow', hint: 'Behind and above you' },
  { id: 'close', icon: '👀', label: 'Close-up', hint: 'Over your shoulder' },
  { id: 'overhead', icon: '🦅', label: 'Overhead', hint: "Bird's-eye view" },
  { id: 'island', icon: '🏝', label: 'Beach', hint: 'The whole island from the beach' },
]
const COMPASS = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW']

// which way the camera is looking, as a compass point
const useFacing = (control) => {
  const [facing, setFacing] = useState('N')
  useEffect(() => {
    const id = setInterval(() => {
      // camera looks along (-sin yaw, -cos yaw); north is -z
      const deg = ((-control.current.yaw * 180) / Math.PI + 3600) % 360
      setFacing(COMPASS[Math.round(deg / 45) % 8])
    }, 150)
    return () => clearInterval(id)
  }, [control])
  return facing
}

const turn = (control, dir) => {
  control.current.yaw += (dir * Math.PI) / 4
}

// Camera angle guide: current view + facing, rotate buttons, view switcher
const CameraGuide = ({ control, view, setView, compact }) => {
  const facing = useFacing(control)
  const current = VIEWS.find((v) => v.id === view)
  const cycle = () => setView(VIEWS[(VIEWS.findIndex((v) => v.id === view) + 1) % VIEWS.length].id)
  if (compact)
    return (
      <div className='turn-buttons' role='toolbar' aria-label='Camera'>
        <button aria-label='Turn camera left' onClick={() => turn(control, 1)}>◀</button>
        <button aria-label={`Camera view: ${current.label}. Tap to switch`} onClick={cycle}>{current.icon}</button>
        <button aria-label='Turn camera right' onClick={() => turn(control, -1)}>▶</button>
      </div>
    )
  return (
    <div className='camera-guide' role='toolbar' aria-label='Camera'>
      <div className='camera-status'>
        <span className='camera-kicker'>[ CAMERA ]</span>
        <strong>{current.icon} {current.label}</strong>
        <span className='muted-light'>{current.hint} · facing {facing}</span>
      </div>
      <div className='camera-row'>
        <button aria-label='Turn camera left (Q)' title='Turn left (Q)' onClick={() => turn(control, 1)}>◀</button>
        <div className='camera-views'>
          {VIEWS.map((v) => (
            <button
              key={v.id}
              aria-pressed={view === v.id}
              title={`${v.label}: ${v.hint}`}
              onClick={() => setView(v.id)}
            >
              <span aria-hidden='true'>{v.icon}</span>
              <span className='sr-only'>{v.label}</span>
            </button>
          ))}
        </div>
        <button aria-label='Turn camera right (E)' title='Turn right (E)' onClick={() => turn(control, -1)}>▶</button>
      </div>
      <p className='camera-keys'><kbd>Q</kbd><kbd>E</kbd> turn · <kbd>C</kbd> switch view · <kbd>Scroll</kbd> zoom</p>
    </div>
  )
}

// Phones and small tablets: touch-first layout, always on foot
const COMPACT_QUERY = '(max-width: 760px), (pointer: coarse) and (max-width: 1024px)'
const useCompact = () => {
  const [compact, setCompact] = useState(() => window.matchMedia(COMPACT_QUERY).matches)
  useEffect(() => {
    const mq = window.matchMedia(COMPACT_QUERY)
    const on = () => setCompact(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [])
  return compact
}

const CHARACTERS = [
  {
    id: 'sleigh',
    emoji: '🛷',
    name: "Santa's sleigh",
    blurb: 'Fly over the whole island with Rudolph leading the way.',
    desktopOnly: true,
  },
  {
    id: 'walk',
    emoji: '🚶‍♀️',
    name: 'Explorer',
    blurb: 'Stroll the snowy walkways on foot and explore up close.',
  },
]

// Shown after "Take the reins": pick how to explore, based on the screen
const CharacterPicker = ({ compact, onPick, onBack }) => (
  <div className='picker' role='dialog' aria-label='Choose how to explore'>
    <p className='intro-kicker'>[ CHOOSE HOW TO EXPLORE ]</p>
    <div className='picker-options'>
      {CHARACTERS.map((c) => {
        const disabled = compact && c.desktopOnly
        const recommended = compact ? c.id === 'walk' : c.id === 'sleigh'
        return (
          <button key={c.id} className='picker-card' disabled={disabled} onClick={() => onPick(c.id)} title={`Choose ${c.name}`}>
            <span className='picker-emoji' aria-hidden='true'>{c.emoji}</span>
            <span className='picker-name'>{c.name}</span>
            <span className='picker-blurb'>{c.blurb}</span>
            {recommended && <span className='picker-tag'>{compact ? 'Best on your phone' : 'Recommended'}</span>}
            {disabled && <span className='picker-tag muted-tag'>Desktop only</span>}
          </button>
        )
      })}
    </div>
    <p className='intro-hint'>
      {compact ? 'Drag the joystick to walk · tap the ground to go there' : 'WASD / arrows to move · click to go there · switch any time'}
    </p>
    <button className='picker-back' onClick={onBack}>← Back</button>
  </div>
)

// Remember that the visitor already entered, so returning from a page skips the intro.
let enteredOnce = false

const MODE_LABEL = { twinkle: 'Twinkle', rainbow: 'Rainbow', chase: 'Chase', warm: 'Warm white' }

const HolidayControls = ({ fx, set, entered, compact, onTour }) => (
  <div className='holiday' role='toolbar' aria-label='Holiday controls'>
    <button aria-pressed={fx.snowing} onClick={() => set({ snowing: !fx.snowing })}>
      <span aria-hidden='true'>❄</span> {fx.snowing ? 'Stop snow' : 'Let it snow'}
    </button>
    <button aria-pressed={fx.lightsOn} onClick={() => set({ lightsOn: !fx.lightsOn })}>
      <span aria-hidden='true'>💡</span> {fx.lightsOn ? 'Lights off' : 'Light it up'}
    </button>
    <button
      disabled={!fx.lightsOn}
      onClick={() => set({ mode: (fx.mode + 1) % LIGHT_MODES.length })}
      title='Change the light show pattern'
    >
      <span aria-hidden='true'>✨</span> {MODE_LABEL[LIGHT_MODES[fx.mode]]}
    </button>
    <button aria-pressed={fx.night} onClick={() => set({ night: !fx.night })}>
      <span aria-hidden='true'>{fx.night ? '☀' : '🌙'}</span> {fx.night ? 'Day' : 'Night'}
    </button>
    {entered && (
      <button onClick={onTour} title='Show the controls tour again'>
        <span aria-hidden='true'>🧭</span> Tour
      </button>
    )}
    {entered && <RecordPlayer compact={compact} />}
  </div>
)

const World = () => {
  const [fx, setFx] = useState({ night: false, snowing: true, lightsOn: true, mode: 0 })
  const set = (patch) => setFx((f) => ({ ...f, ...patch }))
  const compact = useCompact()
  const control = useRef({ yaw: 0, zoom: 16, entered: enteredOnce, target: null, teleport: null, joy: null, view: 'island' })
  const [entered, setEntered] = useState(enteredOnce)
  const [picking, setPicking] = useState(false)
  const [chosen, setChosen] = useState(null)
  // visitors land in Beach view, looking at the whole island
  const [view, setViewState] = useState('island')
  const [touring, setTouring] = useState(false)
  const setView = (v) => {
    control.current.view = v
    setViewState(v)
  }
  // phones are always on foot; desktop defaults to the sleigh
  const mode = compact ? 'walk' : chosen || 'sleigh'
  control.current.compact = compact
  const [active, setActive] = useState(null)
  const [dismissed, setDismissed] = useState(null)

  const pick = (id) => {
    setChosen(id)
    setPicking(false)
    enter()
    if (!tourSeen()) setTouring(true)
  }

  const enter = () => {
    enteredOnce = true
    control.current.entered = true
    setEntered(true)
  }

  const onNearStation = useCallback((id) => {
    // tell Google Tag Manager which place the visitor reached
    if (id) (window.dataLayer = window.dataLayer || []).push({ event: 'station_open', station_id: id })
    setActive(id)
    setDismissed(null)
  }, [])

  const travel = (id) => {
    if (!control.current.entered) enter()
    const s = STATIONS.find((st) => st.id === id)
    control.current.teleport = id === 'spawn' ? SPAWN : { x: s.x, z: s.z + (s.z < 0 ? 1 : s.z > 0 ? -1 : 0) }
  }

  useEffect(() => {
    const onWheel = (e) => {
      if (!control.current.entered || e.target.closest('.station-panel')) return
      control.current.zoom = Math.min(28, Math.max(8, control.current.zoom + e.deltaY * 0.01))
    }
    const onKey = (e) => {
      if (!control.current.entered && e.code === 'Enter') setPicking(true)
      if (e.code === 'Escape') setDismissed(active)
      if (e.code === 'KeyC' && control.current.entered && !['INPUT', 'TEXTAREA'].includes(e.target.tagName)) {
        const i = VIEWS.findIndex((v) => v.id === (control.current.view || 'follow'))
        const next = VIEWS[(i + 1) % VIEWS.length].id
        control.current.view = next
        setViewState(next)
      }
    }
    window.addEventListener('wheel', onWheel, { passive: true })
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('wheel', onWheel)
      window.removeEventListener('keydown', onKey)
    }
  }, [active])

  const showPanel = entered && !touring && active && dismissed !== active

  return (
    <section className='world'>
      <Scene
        control={control}
        entered={entered}
        mode={mode}
        compact={compact}
        night={fx.night}
        snowing={fx.snowing}
        lightsOn={fx.lightsOn}
        lightMode={LIGHT_MODES[fx.mode]}
        active={active}
        onNearStation={onNearStation}
        onSelect={travel}
      />

      {!entered && picking && (
        <CharacterPicker compact={compact} onPick={pick} onBack={() => setPicking(false)} />
      )}

      {!entered && !picking && (
        <div className='intro'>
          <p className='intro-kicker'>[ MERRY CHRISTMAS · WELCOME TO MY ISLAND ]</p>
          <h1>{profile.name}</h1>
          <p className='intro-role'>{profile.role}</p>
          <p className='intro-copy'>
            Light the tree, make it snow, then fly Santa's sleigh or walk the snowy paths to find
            my story, experience, projects and how to reach me.
          </p>
          <button className='pixel-btn big' onClick={() => setPicking(true)}>🛷 Take the reins</button>
          <p className='intro-hint'>[ PRESS ENTER ] · or read the <Link to='/about'>plain version</Link></p>
        </div>
      )}

      {entered && (
        <>
          <div className='hud-dock'>
            <Minimap
              control={control}
              active={active}
              snowing={fx.snowing}
              compact={compact}
              onTravel={(p) => (control.current.target = p)}
              onStation={travel}
            />
            {!compact && (
              <>
                <CameraGuide control={control} view={view} setView={setView} />
                <div className='hud-help'>
                  <span><kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> {mode === 'sleigh' ? 'fly' : 'walk'} · <kbd>Click</kbd> go there</span>
                </div>
                <button className='mode-switch' onClick={() => setChosen(mode === 'sleigh' ? 'walk' : 'sleigh')}>
                  {mode === 'sleigh' ? '🚶‍♀️ Get out and walk' : '🛷 Ride the sleigh'}
                </button>
              </>
            )}
          </div>
          {compact && (
            <>
              <Joystick control={control} />
              <CameraGuide control={control} view={view} setView={setView} compact />
            </>
          )}
          <nav className='hud-travel' aria-label='Fast travel'>
            <span className='hud-travel-title'>Fast travel</span>
            {STATIONS.map((s) => (
              <button
                key={s.id}
                style={{ '--accent': s.color }}
                className={active === s.id ? 'is-active' : ''}
                onClick={() => travel(s.id)}
              >
                {s.label}
              </button>
            ))}
          </nav>
        </>
      )}

      <HolidayControls fx={fx} set={set} entered={entered} compact={compact} onTour={() => setTouring(true)} />

      {entered && touring && <Tour compact={compact} mode={mode} onClose={() => setTouring(false)} />}

      {showPanel && <StationPanel id={active} onClose={() => setDismissed(active)} />}
    </section>
  )
}

export default World
