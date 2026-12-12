import { useRef } from 'react'
import { LuArrowUpRight } from 'react-icons/lu'
import portrait from '../assets/portrait-cutout.webp'
import face from '../assets/portrait-face.webp'
import { hero, profile, projects } from '../data/content'
import { gsap, useGSAP, prefersReducedMotion, scrollToTarget } from '../lib/motion'
import { Burst } from '../components/ui'
import Cover from '../components/Cover'

const jump = (target) => (e) => {
  e.preventDefault()
  scrollToTarget(target)
}

const rows = ['top-[72px]', 'top-[34%]', 'top-[66%]']

// Hairline grid with small + marks where the lines cross
const Grid = () => (
  <div className="absolute inset-0" aria-hidden="true">
    {rows.map((top) => (
      <span key={top} className={`hero-h absolute inset-x-0 h-px bg-white/10 ${top}`} />
    ))}
    <div className="wrap h-full">
      <div className="relative h-full">
        {['left-0', 'left-1/3', 'left-2/3', 'left-full'].map((left) => (
          <span key={left} className={`hero-v absolute inset-y-0 w-px bg-white/[0.08] ${left}`}>
            {rows.map((top) => (
              <span key={top} className={`absolute left-0 ${top}`}>
                <span className="absolute -left-[5px] h-px w-[11px] bg-white/35" />
                <span className="absolute -top-[5px] h-[11px] w-px bg-white/35" />
              </span>
            ))}
          </span>
        ))}
      </div>
    </div>
  </div>
)

const Hero = () => {
  const root = useRef(null)
  const featured = projects[0]

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap
        .timeline({ defaults: { ease: 'power2.out' } })
        .from('.hero-v', { scaleY: 0, transformOrigin: 'top', stagger: 0.06, duration: 0.8 }, 0)
        .from('.hero-h', { scaleX: 0, transformOrigin: 'left', stagger: 0.06, duration: 0.8 }, 0.1)
        .from('.hero-letter', { opacity: 0, x: -18, filter: 'blur(14px)', stagger: 0.05, duration: 0.7 }, 0.45)
        .from('.hero-word', { opacity: 0, filter: 'blur(8px)', stagger: 0.04, duration: 0.5 }, 0.6)
        .from('.hero-ghost', { opacity: 0, scale: 0.6, transformOrigin: '50% 0%', duration: 0.9 }, 0.8)
        .from('.hero-photo', { opacity: 0, y: 50, duration: 0.8 }, 0.9)
        .from('.hero-card', { opacity: 0, y: 24, duration: 0.6 }, 1)
        .from('.hero-cta', { opacity: 0, x: 60, duration: 0.6 }, 1.1)
    },
    { scope: root },
  )

  return (
    <section
      id="home"
      ref={root}
      className="relative h-svh max-h-[1000px] min-h-[640px] overflow-hidden text-white"
      style={{ background: 'linear-gradient(to top, #e0561f 0%, transparent 22%), linear-gradient(80deg, #ab3a1a 0%, #c9481e 50%, #ea5a22 100%)' }}
    >
      <Grid />

      <div className="wrap absolute inset-x-0 top-[78px]">
        <div className="@container">
          <p
            className="hero-ghost text-center text-[25cqw] leading-[0.86] font-extrabold tracking-[-0.06em] whitespace-nowrap text-white/[0.09] uppercase select-none"
            aria-hidden="true"
          >
            {profile.first}
          </p>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 flex h-[80%] justify-center md:h-[92%]">
        <img
          src={portrait}
          alt={profile.name}
          width="1200"
          height="1327"
          fetchPriority="high"
          className="hero-photo h-full w-auto max-w-none -translate-x-[9%] md:-translate-x-[6%]"
        />
      </div>
      {/* Keeps the name readable over the shirt */}
      <div className="absolute inset-x-0 bottom-0 h-[46%] bg-gradient-to-t from-[#d9521f] from-15% to-transparent md:h-[28%] md:from-[#d9521f]/75 md:from-0%" />

      <div className="wrap absolute inset-0">
        <div className="relative h-full">
          <p className="caps absolute top-[calc(34%+14px)] left-0 hidden w-64 text-[0.95rem] leading-[1.5] md:block">
            {hero.tagline.split(' ').map((word, i) => (
              <span key={i}>
                <span className="hero-word inline-block">{word}</span>{' '}
              </span>
            ))}
          </p>

          <a
            href="#projects"
            onClick={jump('#projects')}
            className="hero-card group absolute top-[calc(34%+6px)] right-0 hidden w-[200px] bg-white p-3.5 text-ink lg:block"
          >
            <span className="block aspect-[7/8] overflow-hidden">
              <Cover project={featured} />
            </span>
            <span className="mt-2.5 flex items-center justify-between gap-2 bg-chip px-2 py-2 text-[0.75rem] font-medium tracking-[-0.02em] text-stone">
              <span className="flex items-center gap-1.5 group-hover:text-[#c73b00]">
                <Burst /> {featured.title}
              </span>
              {featured.tag}
            </span>
          </a>

          <div className="absolute inset-x-0 bottom-5 flex flex-col gap-4 md:bottom-7 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="hero-word text-xl font-semibold tracking-[-0.04em]">©{new Date().getFullYear()}</p>
              <h1 className="text-[clamp(4.5rem,11.4vw,10.5rem)] leading-[0.82] font-extrabold tracking-[-0.055em] uppercase md:-ml-1">
                <span className="sr-only">
                  {profile.name}, {profile.role}
                </span>
                <span aria-hidden="true" className="block whitespace-nowrap">
                  {[...profile.first].map((c, i) => (
                    <span key={i} className="hero-letter inline-block">
                      {c}
                    </span>
                  ))}
                </span>
              </h1>
            </div>

            <a
              href="#contact"
              onClick={jump('#contact')}
              className="hero-cta group flex w-full max-w-[325px] gap-3 bg-ink p-2.5 text-white md:mb-1"
            >
              <span className="w-20 shrink-0 overflow-hidden bg-[#f06a1e]">
                <img src={face} alt="" className="h-[88px] w-full object-cover object-top" />
              </span>
              <span className="flex min-w-0 flex-1 flex-col py-0.5">
                <span className="flex items-center justify-between text-sm">
                  Let's talk
                  <Burst className="size-3.5 text-white/70 transition-transform duration-700 group-hover:rotate-180" />
                </span>
                <span className="mt-auto flex items-end justify-between">
                  <span className="text-sm leading-snug">
                    <span className="block font-bold">{profile.first}</span>
                    <span className="text-white/75">{profile.role}</span>
                  </span>
                  <span className="grid size-8 place-items-center bg-white text-ink transition-colors group-hover:bg-signal group-hover:text-white">
                    <LuArrowUpRight className="size-4" />
                  </span>
                </span>
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
