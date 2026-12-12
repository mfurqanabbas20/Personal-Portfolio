import { useRef } from 'react'
import { LuArrowUpRight } from 'react-icons/lu'
import face from '../assets/portrait-face.webp'
import standing from '../assets/portrait-standing.webp'
import { about, stats } from '../data/content'
import { gsap, useGSAP, prefersReducedMotion, revealWords, revealFades, countUp } from '../lib/motion'
import { Burst, Display, Tag } from '../components/ui'

const corners = ['-top-5 -left-5 -rotate-90', '-top-5 -right-5', '-bottom-5 -left-5 rotate-180', '-bottom-5 -right-5 rotate-90']

const About = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      revealWords(root.current)
      revealFades(root.current)
      countUp(root.current)
      if (prefersReducedMotion()) return
      gsap.to('.ab-burst', {
        rotate: 180,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true },
      })
      gsap.from('.ab-photo', {
        scale: 0.8,
        ease: 'none',
        scrollTrigger: { trigger: '.ab-photo', start: 'top bottom', end: 'center 55%', scrub: true },
      })
    },
    { scope: root },
  )

  return (
    <section id="about" ref={root} className="wrap pt-12 pb-24 md:pb-32">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <div>
          <Tag className="mb-4">Better digital products</Tag>
          <Display title={about.title} muted={about.muted} className="max-w-[7.6em]" />
        </div>
        <div className="hidden items-center justify-between md:flex md:w-[42.5%]">
          <Burst className="ab-burst size-24 text-[#d5d5d5]" width={1.9} />
          <div className="warm fade h-[200px] w-[168px]">
            <img src={face} alt="" className="h-full w-full object-cover object-top" />
          </div>
        </div>
      </div>

      <div className="mt-16 grid items-center gap-16 md:grid-cols-[57.5%_42.5%] md:gap-0">
        <div className="flex justify-center md:pr-12">
          <div className="ab-photo relative">
            <div className="warm h-[320px] w-[256px]">
              <img src={standing} alt="Furqan standing with hands clasped" className="h-full w-full object-cover object-top" loading="lazy" />
            </div>
            {corners.map((c) => (
              <LuArrowUpRight key={c} className={`absolute size-3 text-ink/70 ${c}`} aria-hidden="true" />
            ))}
          </div>
        </div>

        <div>
          <p className="caps fade max-w-[21rem] indent-11 text-base leading-[1.55] text-stone">{about.lead}</p>
          <dl className="mt-8 flex flex-col gap-2">
            {stats.map((s) => (
              <div key={s.label} className="fade grid grid-cols-[38%_minmax(0,1fr)] items-center bg-white py-6">
                <dt className="order-2 border-l border-ink/10 px-5 lg:px-9">
                  <span className="caps flex items-center gap-2 text-[1.05rem]">
                    <Burst className="size-4 text-signal" />
                    {s.label}
                  </span>
                  <span className="mt-2.5 block text-sm leading-relaxed text-stone">{s.text}</span>
                </dt>
                <dd className="order-1 text-center text-[clamp(2.75rem,4.4vw,4.25rem)] leading-none font-bold tracking-[-0.06em]">
                  <span data-count={s.end}>{s.end}</span>
                  {s.suffix}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}

export default About
