import { profile } from '../constants'
import PageShell from '../components/PageShell'

const Contact = () => (
  <PageShell kicker='[ LIGHTHOUSE ]' title='Get in touch'>
    <p className='lede'>
      Have a question, an opportunity, or just want to say happy holidays? My inbox is always open.
    </p>
    <div className='contact-actions'>
      <a className='pixel-btn big' href={`mailto:${profile.email}`}>✉ {profile.email}</a>
      <a className='pixel-btn big alt' href={profile.linkedin} target='_blank' rel='noopener noreferrer'>
        Connect on LinkedIn ↗
      </a>
      <a className='pixel-btn big alt' href={profile.github} target='_blank' rel='noopener noreferrer'>
        See my GitHub ↗
      </a>
    </div>
  </PageShell>
)

export default Contact
