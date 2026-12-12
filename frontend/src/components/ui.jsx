import { FaFacebookF, FaGithub, FaLinkedinIn, FaUpwork } from 'react-icons/fa6'
import { LuArrowUpRight } from 'react-icons/lu'

// Eight-ray burst used as the bullet mark throughout
export const Burst = ({ className = 'size-3 text-signal', width = 1.6 }) => (
  <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth={width} aria-hidden="true">
    {Array.from({ length: 8 }, (_, i) => (
      <path key={i} d="M12 9V1" transform={`rotate(${i * 45} 12 12)`} />
    ))}
  </svg>
)

export const Tag = ({ children, className = '' }) => (
  <p className={`caps inline-flex items-center gap-1.5 bg-chip px-2 py-1 text-xs text-ink ${className}`}>
    <Burst />
    {children}
  </p>
)

const words = (text, className) =>
  text?.split(' ').map((word, i) => (
    <span key={`${word}-${i}`}>
      <span className={`w ${className}`}>{word}</span>{' '}
    </span>
  ))

// Two-tone section heading; every word is animated separately (see revealWords)
export const Display = ({ title, muted, className = '' }) => (
  <h2 className={`display ${className}`}>
    {words(title, '')}
    {words(muted, 'text-stone')}
  </h2>
)

export const BarButton = ({ children, className = '', ...props }) => (
  <a className={`bar-btn ${className}`} {...props}>
    <span>{children}</span>
    <span className="box">
      <LuArrowUpRight className="size-4" />
    </span>
  </a>
)

const socialIcons = { GitHub: FaGithub, LinkedIn: FaLinkedinIn, Upwork: FaUpwork, Facebook: FaFacebookF }

export const SocialLinks = ({ items, className = '' }) => (
  <ul className={`flex items-center gap-2 ${className}`}>
    {items.map((s) => {
      const Icon = socialIcons[s.label]
      return (
        <li key={s.label}>
          <a
            href={s.href}
            target="_blank"
            rel="noreferrer"
            aria-label={s.label}
            className="grid size-10 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-signal"
          >
            <Icon className="size-4" />
          </a>
        </li>
      )
    })}
  </ul>
)
