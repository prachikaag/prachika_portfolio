import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { flakeUrls } from '../world/snowflakes'
import { profile } from '../constants'

// Decorative snowfall for the flat pages: // xxsmall, xsmall, small, medium pixel snowflakes
const FLAKE_PX = [9, 13, 19, 27]

const Flakes = () => {
  const urls = useMemo(() => flakeUrls(), [])
  return (
    <div className='page-snow' aria-hidden='true'>
      {Array.from({ length: 40 }, (_, i) => {
        const px = FLAKE_PX[(i * 7) % FLAKE_PX.length]
        return (
          <i
            key={i}
            style={{
              left: `${(i * 37) % 100}%`,
              animationDelay: `${(i * 0.7) % 9}s`,
              animationDuration: `${8 + (i % 5) * 2 + (3 - FLAKE_PX.indexOf(px))}s`,
              width: `${px}px`,
              height: `${px}px`,
              backgroundImage: `url(${urls[i % urls.length]})`,
            }}
          />
        )
      })}
    </div>
  )
}

export const ContactRow = () => (
  <p className='contact-row'>
    <a href={`mailto:${profile.email}`}>Email</a>
    <span>·</span>
    <a href={profile.linkedin} target='_blank' rel='noopener noreferrer'>LinkedIn</a>
    <span>·</span>
    <a href={profile.github} target='_blank' rel='noopener noreferrer'>GitHub</a>
  </p>
)

const PageShell = ({ kicker, title, children }) => (
  <div className='page'>
    <Flakes />
    <section className='page-inner'>
      <p className='kicker'>{kicker}</p>
      <h1 className='page-title'>{title}</h1>
      {children}
      <footer className='colophon'>
        <Link to='/' className='pixel-btn'>🎄 Back to the island</Link>
        <p>
          Colophon — built with React, Three.js (react-three-fiber) and Tailwind. Every block, bulb and
          snowflake is generated in code. Type set in Pixelify Sans and Inter.
        </p>
      </footer>
    </section>
  </div>
)

export default PageShell
