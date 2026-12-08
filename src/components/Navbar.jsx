import { NavLink, useLocation } from 'react-router-dom'

const LINKS = [
  ['/about', 'About'],
  ['/projects', 'Projects'],
  ['/contact', 'Contact'],
]

const Navbar = () => {
  const onWorld = useLocation().pathname === '/'
  return (
    <header className={`nav ${onWorld ? 'nav-world' : ''}`}>
      <NavLink to='/' className='nav-logo' aria-label='Home: the island'>
        <span className='logo-block'>PA</span>
        <span className='logo-text'>Prachika's Island</span>
      </NavLink>
      <nav className='nav-links'>
        {LINKS.map(([to, label]) => (
          <NavLink key={to} to={to} className={({ isActive }) => (isActive ? 'is-active' : '')}>
            {label}
          </NavLink>
        ))}
      </nav>
      <div className='garland' aria-hidden='true'>
        {Array.from({ length: 28 }, (_, i) => <i key={i} />)}
      </div>
    </header>
  )
}

export default Navbar
