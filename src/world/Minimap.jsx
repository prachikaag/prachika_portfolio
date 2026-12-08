import { useEffect, useMemo, useRef, useState } from 'react'
import { groundCells, STATIONS, RADIUS, BOUNDARY } from './worldData'

const SPAN = RADIUS + 4 // world units from centre to map edge
const COLORS = { grass: '#4f9a3c', sand: '#e6d49a', path: '#c9c2b2', plank: '#a87a45' }

// world (x, z) -> map percentage (x right, z down: north is up)
const pct = (v) => ((v + SPAN) / (SPAN * 2)) * 100

const MapBody = ({ control, active, image, onTravel, onStation, labels, live }) => {
  const box = useRef()
  const marker = useRef()
  const cone = useRef()

  // follow the player and camera every frame without re-rendering React
  useEffect(() => {
    if (!live) return
    let raf
    const tick = () => {
      const ctl = control.current
      const p = ctl.player
      if (p && marker.current) {
        marker.current.style.left = `${pct(p.x)}%`
        marker.current.style.top = `${pct(p.z)}%`
        marker.current.style.transform = `translate(-50%, -50%) rotate(${Math.PI - p.heading}rad)`
        // the camera looks along (-sin yaw, -cos yaw); on the map that is this angle
        cone.current.style.left = `${pct(p.x)}%`
        cone.current.style.top = `${pct(p.z)}%`
        cone.current.style.transform = `translate(-50%, -100%) rotate(${-ctl.yaw}rad)`
      }
      raf = requestAnimationFrame(tick)
    }
    tick()
    return () => cancelAnimationFrame(raf)
  }, [control, live])

  const onClick = (e) => {
    if (!onTravel) return
    const r = box.current.getBoundingClientRect()
    onTravel({
      x: ((e.clientX - r.left) / r.width) * SPAN * 2 - SPAN,
      z: ((e.clientY - r.top) / r.height) * SPAN * 2 - SPAN,
    })
  }

  const ring = (BOUNDARY / SPAN) * 100

  return (
    <div className='minimap-body' ref={box} onClick={onClick}>
      <img src={image} alt='' className='minimap-terrain' draggable={false} />
      <span className='minimap-bounds' style={{ width: `${ring}%`, height: `${ring}%` }} />
      <span className='minimap-north'>N</span>
      {STATIONS.map((s) => (
        <button
          key={s.id}
          className={`minimap-station ${active === s.id ? 'is-active' : ''} ${s.z > 6 ? 'label-below' : ''}`}
          style={{ left: `${pct(s.x)}%`, top: `${pct(s.z)}%`, '--accent': s.color }}
          onClick={(e) => {
            e.stopPropagation()
            onStation(s.id)
          }}
          aria-label={`Travel to ${s.label}`}
          title={s.label}
        >
          <span className='pin' aria-hidden='true'>{s.icon}</span>
          {labels && <span className='pin-label'>{s.label}</span>}
        </button>
      ))}
      <span ref={cone} className='minimap-cone' />
      <span ref={marker} className='minimap-player' />
    </div>
  )
}

/**
 * Top-down island map: destination pins with labels, the boundary, the player,
 * and a cone showing which way the camera is looking. Click a pin to travel
 * there, or anywhere inside the boundary to head that way. On phones the small
 * map opens a large one.
 */
const Minimap = ({ control, active, snowing, compact, onTravel, onStation }) => {
  const [open, setOpen] = useState(false)

  // paint the terrain once (and again when snow settles) into an image
  const image = useMemo(() => {
    const n = SPAN * 2 + 1
    const c = document.createElement('canvas')
    c.width = c.height = n
    const g = c.getContext('2d')
    groundCells.forEach(({ x, z, kind, h }) => {
      g.fillStyle = snowing && kind !== 'path' && kind !== 'plank' ? '#e9eef8' : COLORS[kind] || '#4f9a3c'
      g.globalAlpha = 0.75 + Math.min(h, 6) * 0.04
      g.fillRect(x + SPAN, z + SPAN, 1, 1)
    })
    return c.toDataURL()
  }, [snowing])

  if (!compact)
    return (
      <div className='minimap' role='group' aria-label='Island map'>
        <MapBody control={control} active={active} image={image} onTravel={onTravel} onStation={onStation} labels live />
      </div>
    )

  return (
    <>
      <div className='minimap minimap-mini' role='button' tabIndex={0} onClick={() => setOpen(true)} onKeyDown={(e) => e.key === 'Enter' && setOpen(true)} aria-label='Open island map'>
        <MapBody control={control} active={active} image={image} onStation={() => setOpen(true)} live={!open} />
        <span className='minimap-expand' aria-hidden='true'>⤢</span>
      </div>
      {open && (
        <div className='map-sheet' role='dialog' aria-label='Island map'>
          <div className='map-sheet-head'>
            <span>[ ISLAND MAP ] · tap a place to go there</span>
            <button onClick={() => setOpen(false)} aria-label='Close map'>✕</button>
          </div>
          <div className='minimap minimap-large'>
            <MapBody
              control={control}
              active={active}
              image={image}
              labels
              live
              onTravel={(p) => {
                onTravel(p)
                setOpen(false)
              }}
              onStation={(id) => {
                onStation(id)
                setOpen(false)
              }}
            />
          </div>
        </div>
      )}
    </>
  )
}

export default Minimap
