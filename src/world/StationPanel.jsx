import { Link } from 'react-router-dom'
import { experiences, education, projects, profile, skillGroups } from '../constants'
import { STATIONS } from './worldData'
import Icon from '../components/Icon'

const Body = ({ id }) => {
  switch (id) {
    case 'about':
      return (
        <>
          <p className='panel-lead'>{profile.role} · {profile.location}</p>
          {profile.bio.map((p) => (
            <p key={p}>{p}</p>
          ))}
          <p className='panel-tag'>★ {profile.highlight}</p>
          <div className='panel-chips'>
            {skillGroups.flatMap((g) => g.items).slice(0, 14).map((s) => (
              <span key={s} className='chip'>{s}</span>
            ))}
          </div>
          <Link to='/about' className='panel-link'>Read the full story →</Link>
        </>
      )
    case 'experience':
      return (
        <>
          <p className='panel-lead'>Each tower is a role, and the tallest is the most recent.</p>
          {experiences.map((e) => (
            <div key={e.company_name} className='panel-item'>
              <Icon src={e.icon} text={e.iconText} className='panel-icon' />
              <div>
                <h4>{e.title}</h4>
                <p className='muted'>{e.company_name} · {e.date}</p>
                <p>{e.points[0]}</p>
              </div>
            </div>
          ))}
          <Link to='/about' className='panel-link'>Full experience →</Link>
        </>
      )
    case 'projects':
      return (
        <>
          <p className='panel-lead'>Each glowing pedestal is a project.</p>
          {projects.map((p) => (
            <div key={p.name} className='panel-item'>
              <Icon src={p.iconUrl} emoji={p.emoji} className='panel-icon' dark />
              <div>
                <h4>{p.name}</h4>
                <p className='muted'>{p.stack.join(' · ')}</p>
                <p>{p.description.split(': ')[0].split('. ')[0].replace(/\.$/, '')}.</p>
                <div className='panel-row'>
                  {p.liveLink && <a href={p.liveLink} target='_blank' rel='noopener noreferrer'>Live ↗</a>}
                  {p.githubLink && <a href={p.githubLink} target='_blank' rel='noopener noreferrer'>Code ↗</a>}
                </div>
              </div>
            </div>
          ))}
          <Link to='/projects' className='panel-link'>All projects →</Link>
        </>
      )
    case 'education':
      return education.map((e) => (
        <div key={e.school_name} className='panel-item'>
          <Icon src={e.icon} className='panel-icon' />
          <div>
            <h4>{e.program}</h4>
            <p className='muted'>{e.school_name} · {e.date}</p>
          </div>
        </div>
      ))
    case 'contact':
      return (
        <>
          <p className='panel-lead'>The lighthouse is always on. Say hi!</p>
          <div className='panel-actions'>
            <a className='pixel-btn' href={`mailto:${profile.email}`}>✉ Email me</a>
            <a className='pixel-btn alt' href={profile.linkedin} target='_blank' rel='noopener noreferrer'>LinkedIn ↗</a>
            <a className='pixel-btn alt' href={profile.github} target='_blank' rel='noopener noreferrer'>GitHub ↗</a>
          </div>
        </>
      )
    default:
      return null
  }
}

const StationPanel = ({ id, onClose }) => {
  const station = STATIONS.find((s) => s.id === id)
  if (!station) return null
  return (
    <aside className='station-panel' style={{ '--accent': station.color }} aria-live='polite'>
      <header>
        <span className='panel-kicker'>[ YOU FOUND ]</span>
        <h3>{station.label}</h3>
        <button className='panel-close' onClick={onClose} aria-label='Close panel'>✕</button>
      </header>
      <div className='panel-body'>
        <Body id={id} />
      </div>
    </aside>
  )
}

export default StationPanel
