// Plays the "Jingle Bells" chorus (public domain) as a little chiptune
// using the Web Audio API, so no audio files are needed.
const N = { C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99 }
const TUNE = [
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
]

let ctx
let playing = null

export const playJingle = (onEnd) => {
  ctx = ctx || new (window.AudioContext || window.webkitAudioContext)()
  if (playing) {
    playing.disconnect()
    playing = null
    return false
  }
  const out = ctx.createGain()
  out.gain.value = 0.12
  out.connect(ctx.destination)
  playing = out
  const beat = 0.26
  let t = ctx.currentTime + 0.05
  TUNE.forEach(([note, len]) => {
    const osc = ctx.createOscillator()
    const env = ctx.createGain()
    osc.type = 'square'
    osc.frequency.value = N[note]
    env.gain.setValueAtTime(0.0001, t)
    env.gain.exponentialRampToValueAtTime(1, t + 0.01)
    env.gain.exponentialRampToValueAtTime(0.0001, t + len * beat * 0.95)
    osc.connect(env).connect(out)
    osc.start(t)
    osc.stop(t + len * beat)
    t += len * beat
  })
  const total = (t - ctx.currentTime) * 1000
  setTimeout(() => {
    if (playing === out) {
      playing = null
      onEnd?.()
    }
  }, total)
  return true
}
