import { useRef, useState } from 'react'

const RADIUS = 44

// On-screen thumb stick for touch screens. Writes { x, y } in -1..1 to control.current.joy.
const Joystick = ({ control }) => {
  const base = useRef()
  const [knob, setKnob] = useState({ x: 0, y: 0 })
  const pointer = useRef(null)

  const move = (e) => {
    const r = base.current.getBoundingClientRect()
    let x = e.clientX - (r.left + r.width / 2)
    let y = e.clientY - (r.top + r.height / 2)
    const d = Math.hypot(x, y)
    if (d > RADIUS) {
      x = (x / d) * RADIUS
      y = (y / d) * RADIUS
    }
    setKnob({ x, y })
    control.current.joy = { x: x / RADIUS, y: y / RADIUS }
  }
  const end = () => {
    pointer.current = null
    setKnob({ x: 0, y: 0 })
    control.current.joy = null
  }

  return (
    <div
      ref={base}
      className='joystick'
      aria-label='Movement joystick'
      onPointerDown={(e) => {
        pointer.current = e.pointerId
        e.currentTarget.setPointerCapture(e.pointerId)
        move(e)
      }}
      onPointerMove={(e) => pointer.current === e.pointerId && move(e)}
      onPointerUp={end}
      onPointerCancel={end}
    >
      <div className='joystick-knob' style={{ transform: `translate(${knob.x}px, ${knob.y}px)` }} />
    </div>
  )
}

export default Joystick
