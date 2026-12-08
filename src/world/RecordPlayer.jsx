import { useEffect, useState, useSyncExternalStore } from 'react'
import { SONGS, getMusic, pause, selectSong, setVolume, subscribe, toggle } from './music'

/** The spinning record with its tonearm; small in the toolbar, big in the deck. */
const Turntable = ({ song, playing, size }) => (
  <span className={`turntable ${size}`} aria-hidden='true'>
    <span className={`vinyl ${playing ? 'is-spinning' : ''}`}>
      <span className='vinyl-label' style={{ background: song.label }}>{size === 'big' ? song.icon : ''}</span>
    </span>
    <span className={`tonearm ${playing ? 'is-on' : ''}`} />
  </span>
)

/** Record player: a toolbar button that opens a deck to play, pause, switch songs and set the volume. */
const RecordPlayer = ({ compact }) => {
  const music = useSyncExternalStore(subscribe, getMusic)
  const [open, setOpen] = useState(!compact)
  const song = SONGS[music.song]

  // leaving the island page stops the music
  useEffect(() => () => pause(), [])

  return (
    <div className={`record-player ${compact ? 'is-compact' : ''}`}>
      <button
        className='record-toggle'
        aria-expanded={open}
        aria-pressed={music.playing}
        onClick={() => setOpen((o) => !o)}
        title={open ? 'Hide the record player' : 'Open the record player'}
      >
        <Turntable song={song} playing={music.playing} size='small' />
        <span>{music.playing ? song.title : 'Music'}</span>
      </button>

      {open && (
        <div className='record-deck' role='group' aria-label='Record player'>
          <div className='deck-top'>
            <Turntable song={song} playing={music.playing} size='big' />
            <div className='deck-now'>
              <span className='deck-kicker'>{music.playing ? 'Now playing' : 'Paused'}</span>
              <strong>{song.title}</strong>
            </div>
            {compact && (
              <button className='deck-close' aria-label='Close the record player' onClick={() => setOpen(false)}>×</button>
            )}
          </div>

          <div className='deck-songs' role='radiogroup' aria-label='Song'>
            {SONGS.map((s, i) => (
              <button
                key={s.id}
                role='radio'
                aria-checked={music.song === i}
                onClick={() => (music.song === i ? toggle() : selectSong(i))}
              >
                <span aria-hidden='true'>{s.icon}</span> {s.title}
              </button>
            ))}
          </div>

          <div className='deck-transport'>
            <button aria-label='Previous song' onClick={() => selectSong(music.song - 1)}>⏮</button>
            <button className='deck-play' aria-label={music.playing ? 'Pause' : 'Play'} onClick={toggle}>
              {music.playing ? '⏸' : '▶'}
            </button>
            <button aria-label='Next song' onClick={() => selectSong(music.song + 1)}>⏭</button>
          </div>

          <label className='deck-volume'>
            <span aria-hidden='true'>{music.volume === 0 ? '🔇' : music.volume < 0.5 ? '🔉' : '🔊'}</span>
            <span className='sr-only'>Volume</span>
            <input
              type='range'
              min='0'
              max='100'
              value={Math.round(music.volume * 100)}
              onChange={(e) => setVolume(e.target.value / 100)}
              style={{ '--fill': `${music.volume * 100}%` }}
            />
            <span className='deck-volume-value'>{Math.round(music.volume * 100)}</span>
          </label>
        </div>
      )}
    </div>
  )
}

export default RecordPlayer
