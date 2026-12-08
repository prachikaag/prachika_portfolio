import { experiences, skillGroups, education, profile } from '../constants'
import Icon from '../components/Icon'
import PageShell, { ContactRow } from '../components/PageShell'

const About = () => (
  <PageShell kicker='[ ABOUT ]' title={profile.name}>
    <p className='lede'>{profile.role} · based in {profile.location}</p>

    <div className='prose'>
      {profile.bio.map((p) => (
        <p key={p}>{p}</p>
      ))}
      <p className='badge'>★ {profile.highlight}</p>
    </div>

    <h2 className='section-title'>Experience</h2>
    <div className='stack'>
      {experiences.map((e) => (
        <article key={e.company_name} className='card'>
          <div className='card-head'>
            <Icon src={e.icon} text={e.iconText} className='card-icon' />
            <div>
              <h3>{e.title}</h3>
              <p className='muted'>{e.company_name} · {e.date}</p>
            </div>
          </div>
          <ul>
            {e.points.map((pt) => (
              <li key={pt}>{pt}</li>
            ))}
          </ul>
        </article>
      ))}
    </div>

    <h2 className='section-title'>Education</h2>
    <div className='grid-2'>
      {education.map((e) => (
        <article key={e.school_name} className='card card-head'>
          <Icon src={e.icon} className='card-icon' />
          <div>
            <h3>{e.program}</h3>
            <p className='muted'>{e.school_name} · {e.date}</p>
          </div>
        </article>
      ))}
    </div>

    <h2 className='section-title'>Toolbox</h2>
    <div className='skill-groups'>
      {skillGroups.map((g) => (
        <div key={g.name} className='skill-group'>
          <h3>{g.name}</h3>
          <div className='skills'>
            {g.items.map((item) => (
              <span key={item} className='skill'>{item}</span>
            ))}
          </div>
        </div>
      ))}
    </div>

    <h2 className='section-title'>Get in touch</h2>
    <ContactRow />
  </PageShell>
)

export default About
