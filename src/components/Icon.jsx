// Logo image, or a drawn badge (initials / emoji) when there is no logo file.
const Icon = ({ src, text, emoji, className = '', dark = false }) =>
  src ? (
    <img src={src} alt='' className={`${className} ${dark ? 'on-dark' : ''}`} />
  ) : (
    <span className={`${className} icon-badge ${emoji ? 'is-emoji' : ''}`} aria-hidden='true'>
      {emoji || text}
    </span>
  )

export default Icon
