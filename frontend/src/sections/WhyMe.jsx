import { useRef } from 'react'
import { BsLightningFill } from 'react-icons/bs'
import cutout from '../assets/portrait-cutout.webp'
import face from '../assets/portrait-face.webp'
import { profile, why } from '../data/content'
import { gsap, useGSAP, revealWords, countUp } from '../lib/motion'
import { Burst, Display, Tag } from '../components/ui'

const Metric = ({ data, className }) => (
  <div className={`flex min-h-[260px] flex-col bg-white p-7 ${className}`}>
    <h3 className="caps flex items-center gap-2 text-base">
      <Burst className="size-4 text-signal" />
      {data.label}
    </h3>
    <p className="mt-auto text-[clamp(3rem,4.6vw,4.25rem)] leading-none font-bold tracking-[-0.06em]">
      <span data-count={data.end}>{data.end}</span>
      {data.suffix}
    </p>
    <p className="mt-5 text-sm leading-relaxed text-stone">{data.text}</p>
  </div>
)

const WhyMe = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      revealWords(root.current)
      countUp(root.current)
      const mm = gsap.matchMedia()
      // Side cards begin tucked behind the centre card and slide out
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const out = (target, x, start, end) =>
          gsap.from(target, { x, opacity: 0, ease: 'none', scrollTrigger: { trigger: '.wy-grid', start, end, scrub: 0.4 } })
        out('.wy-l1', 170, 'top 95%', 'top 50%')
        out('.wy-r1', -170, 'top 95%', 'top 50%')
        out('.wy-l2', 170, 'top 65%', 'top 20%')
        out('.wy-r2', -170, 'top 65%', 'top 20%')
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="wrap overflow-x-clip py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-[21%_1fr]">
        <div>
          <Tag>Why work with me</Tag>
        </div>
        <Display title="Focused on code" muted="that delivers results" className="max-w-[9em]" />
      </div>

      <div className="wy-grid mt-14 grid gap-4 sm:grid-cols-2 md:mt-20 lg:grid-cols-[26%_1fr_35.5%] lg:grid-rows-[280px_auto]">
        <Metric data={why.experience} className="wy-l1" />
        <Metric data={why.companies} className="wy-l2 lg:col-start-1 lg:row-start-2" />

        <div
          className="relative z-10 flex min-h-[440px] flex-col p-7 sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-span-2 lg:row-start-1"
          style={{
            background:
              'radial-gradient(60% 22% at 88% 14%, #c9a06a88, transparent), radial-gradient(45% 16% at 92% 46%, #ff9a5c, transparent), radial-gradient(70% 30% at 80% 100%, #a78bcf99, transparent), linear-gradient(180deg, #cfe6ea, #e6eef2 55%, #dcdcea)',
          }}
        >
          <ul className="flex" aria-hidden="true">
            {why.techIcons.map((icon, i) => (
              <li key={i} className="grid size-10 place-items-center border border-white bg-white p-1.5">
                <img src={icon} alt="" className="max-h-full object-contain" />
              </li>
            ))}
          </ul>
          <p className="mt-3 text-[0.95rem] font-medium text-ink/70">{why.techLabel}</p>
          <blockquote className="mt-auto text-lg leading-[1.45] font-medium tracking-[-0.02em] text-ink/80">“{why.quote}”</blockquote>
          <div className="mt-6 flex items-center gap-3">
            <span className="size-11 overflow-hidden bg-[#f06a1e]">
              <img src={face} alt="" className="h-full w-full object-cover object-top" />
            </span>
            <p className="text-sm leading-snug">
              <span className="block font-bold">{profile.name}</span>
              <span className="text-ink/70">{profile.role}</span>
            </p>
          </div>
        </div>

        <div
          className="wy-r1 relative min-h-[300px] overflow-hidden lg:col-start-3 lg:min-h-0 lg:row-start-1"
          style={{ background: 'linear-gradient(180deg, #d98aa0 0%, #ee8f74 45%, #f7a04b 75%, #8d4a3c 100%)' }}
        >
          <img
            src={cutout}
            alt=""
            loading="lazy"
            className="absolute bottom-0 left-1/2 h-[112%] w-auto max-w-none -translate-x-[59%] translate-y-[16%] mix-blend-multiply brightness-90 contrast-125 grayscale"
          />
        </div>

        <div className="wy-r2 flex flex-col justify-end bg-white p-7 lg:col-start-3 lg:row-start-2">
          <BsLightningFill className="mb-auto size-6 text-signal" aria-hidden="true" />
          <h3 className="caps mt-8 text-base">{why.fast.label}</h3>
          <p className="mt-3 text-sm leading-relaxed text-stone">{why.fast.text}</p>
        </div>
      </div>
    </section>
  )
}

export default WhyMe
