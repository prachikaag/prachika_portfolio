// A tiny chiptune record player built on the Web Audio API, so no audio files
// are needed. Both carols are public domain. Songs loop until paused; pausing
// suspends the audio clock, so play picks up exactly where it stopped.

const F = {
  C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.0, A4: 440.0, B4: 493.88,
  C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.0,
  C3: 130.81, D3: 146.83, E3: 164.81, F3: 174.61, G3: 196.0, A3: 220.0, B2: 123.47, G2: 98.0,
}

// [note, beats]; null note = rest
const JINGLE_VERSE = [
  ['G4', 1], ['E5', 1], ['D5', 1], ['C5', 1], ['G4', 3], ['G4', 0.5], ['G4', 0.5],
  ['G4', 1], ['E5', 1], ['D5', 1], ['C5', 1], ['A4', 4],
  ['A4', 1], ['F5', 1], ['E5', 1], ['D5', 1], ['B4', 4],
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['E5', 4],
  ['G4', 1], ['E5', 1], ['D5', 1], ['C5', 1], ['G4', 3], ['G4', 0.5], ['G4', 0.5],
  ['G4', 1], ['E5', 1], ['D5', 1], ['C5', 1], ['A4', 3], ['A4', 1],
  ['A4', 1], ['F5', 1], ['E5', 1], ['D5', 1], ['G5', 1], ['G5', 1], ['G5', 1], ['G5', 1],
  ['A5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 2], ['G5', 2],
]
const CHORUS_START = [
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['E5', 1], ['E5', 2],
  ['E5', 1], ['G5', 1], ['C5', 1.5], ['D5', 0.5], ['E5', 4],
  ['F5', 1], ['F5', 1], ['F5', 1.5], ['F5', 0.5],
  ['F5', 1], ['E5', 1], ['E5', 1], ['E5', 0.5], ['E5', 0.5],
]
const JINGLE = [
  ...JINGLE_VERSE,
  ...CHORUS_START,
  ['E5', 1], ['D5', 1], ['D5', 1], ['E5', 1], ['D5', 2], ['G5', 2],
  ...CHORUS_START,
  ['G5', 1], ['G5', 1], ['F5', 1], ['D5', 1], ['C5', 4],
  [null, 2],
]

const SILENT = [
  ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
  ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
  ['D5', 2], ['D5', 1], ['B4', 3],
  ['C5', 2], ['C5', 1], ['G4', 3],
  ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1],
  ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
  ['A4', 2], ['A4', 1], ['C5', 1.5], ['B4', 0.5], ['A4', 1],
  ['G4', 1.5], ['A4', 0.5], ['G4', 1], ['E4', 3],
  ['D5', 2], ['D5', 1], ['F5', 1.5], ['D5', 0.5], ['B4', 1],
  ['C5', 3], ['E5', 3],
  ['C5', 1], ['G4', 1], ['E4', 1], ['G4', 1.5], ['F4', 0.5], ['D4', 1],
  ['C4', 6],
  [null, 3],
]
// a soft bass note on the first beat of each 3/4 bar
const SILENT_BASS = [
  'C3', 'C3', 'C3', 'C3', 'G2', 'G2', 'C3', 'C3', 'F3', 'F3', 'C3', 'C3', 'F3',
  'F3', 'C3', 'C3', 'G2', 'G2', 'C3', 'C3', 'C3', 'G2', 'C3', 'C3', null,
]

export const SONGS = [
  { id: 'jingle', title: 'Jingle Bells', icon: '🔔', label: '#d8283a', beat: 0.24, wave: 'square', notes: JINGLE },
  { id: 'silent', title: 'Silent Night', icon: '🌙', label: '#2f5fd0', beat: 0.4, wave: 'triangle', notes: SILENT, bass: SILENT_BASS, bar: 3 },
]

// --- state, shared with the React record player ------------------------------
let state = { song: 0, playing: false, volume: 0.6 }
const listeners = new Set()
const emit = (patch) => {
  state = { ...state, ...patch }
  listeners.forEach((fn) => fn(state))
}
export const getMusic = () => state
export const subscribe = (fn) => {
  listeners.add(fn)
  return () => listeners.delete(fn)
}

// --- audio -----------------------------------------------------------------------
let ctx
let master
let track = null // { gain, timer }

const level = (v) => 0.22 * v * v // gentle curve, quiet at the bottom of the slider

const audio = () => {
  if (!ctx) {
    ctx = new (window.AudioContext || window.webkitAudioContext)()
    master = ctx.createGain()
    master.gain.value = level(state.volume)
    master.connect(ctx.destination)
  }
  return ctx
}

const tone = (out, freq, wave, t, dur, peak) => {
  const osc = ctx.createOscillator()
  const env = ctx.createGain()
  osc.type = wave
  osc.frequency.value = freq
  env.gain.setValueAtTime(0.0001, t)
  env.gain.exponentialRampToValueAtTime(peak, t + 0.015)
  env.gain.exponentialRampToValueAtTime(0.0001, t + dur)
  osc.connect(env).connect(out)
  osc.start(t)
  osc.stop(t + dur + 0.02)
}

/** Schedules notes a little ahead of the clock, looping the song forever. */
const startTrack = (song) => {
  const gain = ctx.createGain()
  gain.connect(master)
  let i = 0
  let bar = 0
  let beatInBar = 0
  let t = ctx.currentTime + 0.08
  const pump = () => {
    while (t < ctx.currentTime + 0.4) {
      const [note, len] = song.notes[i]
      const dur = len * song.beat
      if (note) tone(gain, F[note], song.wave, t, dur * 0.92, song.wave === 'square' ? 0.5 : 0.9)
      if (song.bass && beatInBar === 0) {
        const b = song.bass[bar % song.bass.length]
        if (b) tone(gain, F[b], 'sine', t, song.beat * song.bar * 0.95, 0.5)
      }
      beatInBar += len
      while (beatInBar >= (song.bar || 4)) {
        beatInBar -= song.bar || 4
        bar++
      }
      t += dur
      i++
      if (i >= song.notes.length) {
        i = 0
        bar = 0
        beatInBar = 0
      }
    }
  }
  pump()
  track = { gain, timer: setInterval(pump, 100) }
}

const stopTrack = () => {
  if (!track) return
  clearInterval(track.timer)
  const { gain } = track
  gain.gain.setTargetAtTime(0, ctx.currentTime, 0.03)
  setTimeout(() => gain.disconnect(), 200)
  track = null
}

export const play = () => {
  audio()
  if (!track) startTrack(SONGS[state.song])
  ctx.resume()
  emit({ playing: true })
}

export const pause = () => {
  if (ctx) ctx.suspend()
  emit({ playing: false })
}

export const toggle = () => (state.playing ? pause() : play())

/** Switch songs; the new one starts from the top and plays. */
export const selectSong = (index) => {
  const song = (index + SONGS.length) % SONGS.length
  if (ctx) stopTrack()
  emit({ song })
  play()
}

export const setVolume = (v) => {
  emit({ volume: v })
  if (master) master.gain.setTargetAtTime(level(v), ctx.currentTime, 0.05)
}
