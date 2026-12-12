import { useEffect, useRef, useState } from 'react'
import { services } from '../data/content'
import { gsap, useGSAP, prefersReducedMotion, revealWords } from '../lib/motion'
import { Burst, Display, Tag } from '../components/ui'
import ServiceArt from '../components/ServiceArt'

// Auto-advancing media box with clickable dots
const Slides = ({ slides, title }) => {
  const [active, setActive] = useState(0)

  useEffect(() => {
    if (prefersReducedMotion()) return
    const id = setInterval(() => setActive((i) => (i + 1) % slides.length), 3500)
    return () => clearInterval(id)
  }, [active, slides.length])

  return (
    <div className="sv-media relative aspect-[4/3] w-full overflow-hidden bg-[#c8451a]">
      {slides.map((slide, i) => (
        <div
          key={i}
          aria-hidden={i !== active}
          className={`absolute inset-0 transition-opacity duration-700 ${i === active ? 'opacity-100' : 'opacity-0'}`}
        >
          <ServiceArt slide={slide} />
        </div>
      ))}
      <div className="absolute bottom-1 left-1/2 flex -translate-x-1/2 bg-white px-1 shadow-md">
        {slides.map((_, i) => (
          <button key={i} onClick={() => setActive(i)} aria-label={`${title}: image ${i + 1}`} aria-pressed={i === active} className="p-1.5">
            <span className={`block size-2.5 transition-colors ${i === active ? 'bg-signal' : 'bg-chip'}`} />
          </button>
        ))}
      </div>
    </div>
  )
}

const Services = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      revealWords(root.current)
      if (prefersReducedMotion()) return
      gsap.utils.toArray('.sv-media').forEach((el) => {
        gsap.from(el, {
          scale: 0.6,
          opacity: 0.2,
          ease: 'none',
          scrollTrigger: { trigger: el.parentElement, start: 'top 95%', end: 'top 50%', scrub: 0.4 },
        })
      })
    },
    { scope: root },
  )

  return (
    <section id="services" ref={root} className="wrap py-16 md:py-20">
      <div className="grid gap-6 md:grid-cols-[21%_1fr]">
        <div>
          <Tag>My services</Tag>
        </div>
        <Display title="Powerful web" muted="services for your product" className="max-w-[8.4em]" />
      </div>

      <ul className="mt-16 md:mt-24">
        {services.map((s, i) => (
          <li
            key={s.title}
            className="group grid gap-y-6 border-t border-ink/10 py-8 transition-colors duration-500 hover:border-signal/50 md:grid-cols-[19.2%_1fr_34%]"
          >
            <p className="flex items-center gap-2 self-start text-base">
              <Burst className="size-4 text-signal" />
              {String(i + 1).padStart(3, '0')}
            </p>
            <div className="md:pr-10">
              <h3 className="text-[1.85rem] leading-tight font-semibold tracking-[-0.045em] uppercase transition-colors duration-300 group-hover:text-signal">
                {s.title}
              </h3>
              <p className="mt-2.5 max-w-sm text-[0.95rem] leading-relaxed text-stone">{s.text}</p>
              <ul className="mt-5 flex max-w-sm flex-wrap gap-2">
                {s.tags.map((t) => (
                  <li key={t} className="bg-chip px-2 py-1.5 text-[0.8rem] font-medium">
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <Slides slides={s.slides} title={s.title} />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default Services
