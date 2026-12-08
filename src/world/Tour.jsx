import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'

const DONE_KEY = 'island-tour-done'
export const tourSeen = () => {
  try {
    return localStorage.getItem(DONE_KEY) === '1'
  } catch {
    return false
  }
}
const markSeen = () => {
  try {
    localStorage.setItem(DONE_KEY, '1')
  } catch {
    /* private mode: the tour just shows again next time */
  }
}

const desktopSteps = (mode) => [
  {
    title: 'Welcome to the island!',
    text: 'Want a 30-second tour of the controls? You can skip it, or jump straight to the plain text version of my portfolio.',
  },
  {
    target: '.camera-guide',
    title: 'Camera',
    text: 'You start in Beach view, looking at the whole island. Pick Follow, Close-up, Overhead or Beach here. ◀ ▶ (or Q / E) turn the camera, C cycles views and the scroll wheel zooms.',
  },
  {
    target: '.hud-dock .minimap',
    title: 'Map',
    text: 'The red arrow is you. Click a pin to head to that place, or click anywhere on the map to go there.',
  },
  {
    target: '.hud-help',
    title: mode === 'sleigh' ? 'Flying' : 'Walking',
    text: 'Move with W A S D or the arrow keys, or click the ground in the world to go there. Get close to a place and its card opens.',
  },
  {
    target: '.mode-switch',
    title: 'Sleigh or on foot',
    text: "Switch between flying Santa's sleigh and walking the snowy paths.",
  },
  {
    target: '.hud-travel',
    title: 'Fast travel',
    text: 'Jump straight to About Me, Experience, Projects, Education or Contact.',
  },
  {
    target: '.holiday',
    title: 'Holiday switches',
    text: 'Turn the snow and lights on or off, change the light show, and switch between day and night.',
  },
  {
    target: '.record-player',
    title: 'Record player',
    text: 'Play or pause, switch between Jingle Bells and Silent Night, and set the volume.',
  },
  {
    title: "You're all set!",
    text: 'Explore away. You can replay this tour any time with the 🧭 Tour button.',
  },
]

const phoneSteps = () => [
  desktopSteps()[0],
  { target: '.joystick', title: 'Walking', text: 'Drag the stick to walk, or tap the ground to go there. Get close to a place and its card opens.' },
  { target: '.turn-buttons', title: 'Camera', text: 'You start in Beach view. ◀ ▶ turn the camera; the middle button switches views.' },
  { target: '.minimap-mini', title: 'Map', text: 'Tap the map to open it big, then tap a place to go there.' },
  { target: '.hud-travel', title: 'Fast travel', text: 'Jump straight to any place. Swipe for more.' },
  { target: '.holiday', title: 'Holiday switches', text: 'Snow, lights, light shows and day or night. Swipe the row for more.' },
  { target: '.record-toggle', title: 'Record player', text: 'Open the record player to play, pause, switch songs and set the volume.' },
  { title: "You're all set!", text: 'Explore away. You can replay this tour from the 🧭 Tour button in the top row.' },
]

const PAD = 8
const GAP = 14

/** Step-by-step tour that spotlights each control, with skip and plain-view exits. */
const Tour = ({ compact, mode, onClose }) => {
  const steps = compact ? phoneSteps() : desktopSteps(mode)
  const [i, setI] = useState(0)
  const [rect, setRect] = useState(null)
  const [pos, setPos] = useState(null)
  const card = useRef()
  const step = steps[i]
  const last = i === steps.length - 1

  const close = () => {
    markSeen()
    onClose()
  }

  // find and measure the highlighted control
  useLayoutEffect(() => {
    const measure = () => {
      const el = step.target && document.querySelector(step.target)
      if (!el) return setRect(null)
      const r = el.getBoundingClientRect()
      setRect({ left: r.left - PAD, top: r.top - PAD, width: r.width + PAD * 2, height: r.height + PAD * 2 })
    }
    const el = step.target && document.querySelector(step.target)
    el?.scrollIntoView?.({ block: 'nearest', inline: 'center' })
    measure()
    const late = setTimeout(measure, 250) // after any scroll settles
    window.addEventListener('resize', measure)
    return () => {
      clearTimeout(late)
      window.removeEventListener('resize', measure)
    }
  }, [step.target])

  // place the card beside the highlight (or above/below it on phones)
  useLayoutEffect(() => {
    const c = card.current
    if (!c) return
    const w = c.offsetWidth
    const h = c.offsetHeight
    const W = window.innerWidth
    const H = window.innerHeight
    if (!rect) return setPos({ left: (W - w) / 2, top: (H - h) / 2 })
    const clampTop = (t) => Math.min(Math.max(t, 12), H - h - 12)
    const clampLeft = (l) => Math.min(Math.max(l, 12), W - w - 12)
    if (!compact && rect.left + rect.width + GAP + w < W - 12) {
      return setPos({ left: rect.left + rect.width + GAP, top: clampTop(rect.top) })
    }
    if (!compact && rect.left - GAP - w > 12) {
      return setPos({ left: rect.left - GAP - w, top: clampTop(rect.top) })
    }
    const below = rect.top + rect.height + GAP
    const top = below + h < H - 12 ? below : rect.top - GAP - h
    setPos({ left: clampLeft(rect.left + rect.width / 2 - w / 2), top: clampTop(top) })
  }, [rect, i, compact])

  useEffect(() => {
    const onKey = (e) => e.code === 'Escape' && close()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className='tour' role='dialog' aria-modal='true' aria-labelledby='tour-title'>
      <div
        className={`tour-spot ${rect ? '' : 'is-empty'}`}
        style={rect ? { left: rect.left, top: rect.top, width: rect.width, height: rect.height } : undefined}
      />
      <div
        ref={card}
        className='tour-card'
        style={pos ? { left: pos.left, top: pos.top } : { visibility: 'hidden' }}
      >
        <p className='tour-count'>{i === 0 ? 'Quick tour' : `${i} / ${steps.length - 1}`}</p>
        <h2 id='tour-title'>{step.title}</h2>
        <p>{step.text}</p>
        {i === 0 ? (
          <div className='tour-actions'>
            <button className='pixel-btn' onClick={() => setI(1)} autoFocus>Start the tour</button>
            <button className='tour-text-btn' onClick={close}>Skip</button>
            <Link className='tour-text-btn' to='/about' onClick={markSeen}>Plain text view</Link>
          </div>
        ) : (
          <>
            <div className='tour-actions'>
              <button className='tour-text-btn' onClick={() => setI(i - 1)}>Back</button>
              <button className='pixel-btn' onClick={() => (last ? close() : setI(i + 1))} autoFocus>
                {last ? "Let's go" : 'Next'}
              </button>
            </div>
            {!last && (
              <div className='tour-exits'>
                <button className='tour-text-btn' onClick={close}>Skip tour</button>
                <span aria-hidden='true'>·</span>
                <Link className='tour-text-btn' to='/about' onClick={markSeen}>Plain text view</Link>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}

export default Tour
