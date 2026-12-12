import { useRef } from 'react'
import { process } from '../data/content'
import { gsap, useGSAP, prefersReducedMotion, revealWords } from '../lib/motion'
import { Display, Tag } from '../components/ui'

// Four-point star, asterisk, outlined clover, solid cross
const icons = [
  <path key="a" fill="currentColor" d="M12 0c1 7.5 4.500 11 12 12-7.500 1-11 4.500-12 12C11 16.500 7.500 13 0 12 7.500 11 11 7.500 12 0Z" />,
  <path key="b" stroke="currentColor" strokeWidth="5" d="M12 1v22M2.500 6.500l19 11M21.500 6.500l-19 11" />,
  <path key="c" fill="none" stroke="currentColor" strokeWidth="2.500" d="M8.500 8.500V5.500a3.500 3.500 0 0 1 7 0v3h3a3.500 3.500 0 0 1 0 7h-3v3a3.500 3.500 0 0 1-7 0v-3h-3a3.500 3.500 0 0 1 0-7z" />,
  <path key="d" fill="currentColor" d="M7 1h10v6h6v10h-6v6H7v-6H1V7h6z" />,
]

const Process = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      revealWords(root.current)
      const mm = gsap.matchMedia()
      // Cards start at staggered heights and settle into one row
      mm.add('(min-width: 768px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.utils.toArray('.pr-card').forEach((card, i) => {
          gsap.from(card, {
            y: i % 2 ? 190 : 90,
            ease: 'none',
            scrollTrigger: { trigger: '.pr-grid', start: 'top bottom', end: 'top 40%', scrub: 0.4 },
          })
        })
      })
      if (!prefersReducedMotion())
        gsap.from('.pr-icon', {
          rotate: -180,
          scale: 0,
          stagger: 0.1,
          duration: 0.9,
          scrollTrigger: { trigger: '.pr-grid', start: 'top 75%' },
        })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="wrap py-16 md:py-24">
      <div className="text-center">
        <Tag className="mb-4">My process</Tag>
        <Display title="A process" muted="that works" className="mx-auto max-w-[6.2em]" />
      </div>
      <ol className="pr-grid mt-14 grid gap-4 sm:grid-cols-2 md:mt-24 lg:grid-cols-4">
        {process.map((step, i) => (
          <li key={step.title} className="pr-card flex min-h-[260px] flex-col bg-ink p-7 text-white lg:min-h-[332px]">
            <svg viewBox="0 0 24 24" className="pr-icon size-7 text-signal" fill="none" aria-hidden="true">
              {icons[i]}
            </svg>
            <h3 className="caps mt-6 text-xl font-semibold">{step.title}</h3>
            <p className="mt-auto text-sm leading-[1.6] text-white/75">{step.text}</p>
          </li>
        ))}
      </ol>
    </section>
  )
}

export default Process
