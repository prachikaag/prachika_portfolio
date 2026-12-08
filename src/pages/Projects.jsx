import { projects } from '../constants'
import PageShell from '../components/PageShell'
import Icon from '../components/Icon'

const Projects = () => (
  <PageShell kicker='[ WORKSHOP ]' title='Projects'>
    <p className='lede'>AI agents and apps I've built. In the 3D world, each one is a glowing pedestal in the workshop.</p>
    <div className='grid-2'>
      {projects.map((p) => (
        <article key={p.name} className='card project'>
          <div className='card-head'>
            <Icon src={p.iconUrl} emoji={p.emoji} className='card-icon' dark />
            <div>
              <h3>{p.name}</h3>
              {p.date && <p className='muted'>{p.date}</p>}
            </div>
          </div>
          <p>{p.description}</p>
          <div className='stack-tags'>
            {p.stack.map((t) => (
              <span key={t} className='chip'>{t}</span>
            ))}
          </div>
          <div className='card-links'>
            {p.liveLink && <a href={p.liveLink} target='_blank' rel='noopener noreferrer'>Live site ↗</a>}
            {p.githubLink && <a href={p.githubLink} target='_blank' rel='noopener noreferrer'>Source ↗</a>}
          </div>
        </article>
      ))}
    </div>
  </PageShell>
)

export default Projects
