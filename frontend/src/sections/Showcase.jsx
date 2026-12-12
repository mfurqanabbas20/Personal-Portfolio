import { useRef } from 'react'
import { LuArrowLeft, LuArrowRight, LuLock, LuRotateCw } from 'react-icons/lu'
import makhdoomak from '../assets/projects/makhdoomak.webp'
import fisar from '../assets/projects/fisar.webp'
import linkbridge from '../assets/projects/linkbridge.webp'
import silk from '../assets/silk.webp'
import { gsap, useGSAP, prefersReducedMotion } from '../lib/motion'

// Typing the line for a project loads that project in the preview window
const previews = [
  { name: 'Makhdoomak', stack: 'Expo', image: makhdoomak, url: 'makhdoomak.com' },
  { name: 'FiSAR', stack: 'Next.js + Django', image: fisar, url: 'fisar.co.uk' },
  { name: 'LinkBridge', stack: 'MERN + AI', image: linkbridge, url: 'linkbridgeweb.vercel.app' },
]

const line = (...parts) => parts.map(([text, color]) => ({ text, color }))
const tagColor = 'text-[#ff8a52]'
const textColor = 'text-[#ffd0a8]'
const code = [
  line(['export default function ', tagColor], ['Work() {']),
  line(['  return (', '']),
  line(['    <', ''], ['Projects', tagColor], ['>', '']),
  ...previews.map((p) => line(['      <', ''], ['Live ', tagColor], ['name=', ''], [`"${p.name}" `, textColor], ['stack=', ''], [`"${p.stack}"`, textColor], [' />', ''])),
  line(['    </', ''], ['Projects', tagColor], ['>', '']),
  line(['  )', '']),
  line(['}', '']),
]
const FIRST = 3 // index of the first project line

const Dots = () => (
  <span className="flex gap-1.5">
    {[0, 1, 2].map((i) => (
      <i key={i} className="size-2 rounded-full bg-current opacity-25 md:size-2.5" />
    ))}
  </span>
)

// A workspace that writes itself: editor on one side, the real sites on the other.
const Showcase = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      if (prefersReducedMotion()) return
      gsap.from('.sh-frame', {
        scale: 0.45,
        opacity: 0.5,
        ease: 'none',
        scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'top 15%', scrub: 0.4 },
      })

      // The silk drifts slower than the windows in front of it
      gsap.fromTo(
        '.sh-silk',
        { yPercent: -5 },
        { yPercent: 5, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )

      const lines = gsap.utils.toArray('.sh-line')
      const shots = gsap.utils.toArray('.sh-shot')
      const urls = gsap.utils.toArray('.sh-url')
      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 1.2,
        scrollTrigger: { trigger: root.current, start: 'top 75%', end: 'bottom top', toggleActions: 'play pause resume pause' },
      })
      const type = (el) => {
        const n = el.textContent.length
        tl.fromTo(el, { width: 0 }, { width: `${n}ch`, duration: n * 0.028, ease: `steps(${n})` })
      }

      tl.set(lines, { width: 0 })
      lines.forEach((el, i) => {
        type(el)
        const k = i - FIRST
        if (!shots[k]) return
        const at = tl.duration()
        tl.fromTo('.sh-load', { scaleX: 0, opacity: 1 }, { scaleX: 1, duration: 0.5, ease: 'power2.inOut' }, at)
          .set('.sh-load', { opacity: 0 })
          .set(urls, { autoAlpha: 0 }, at)
          .set(urls[k], { autoAlpha: 1 }, at)
          .set(shots, { autoAlpha: 0 }, at + 0.4)
          .fromTo(shots[k], { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.6 }, at + 0.4)
          // Scroll down the page that just loaded
          .fromTo(
            shots[k].firstElementChild,
            { y: 0 },
            { y: () => Math.min(0, shots[k].clientHeight - shots[k].firstElementChild.clientHeight), duration: 2.4, ease: 'power1.inOut' },
            at + 1.1,
          )
      })
    },
    { scope: root },
  )

  return (
    <section ref={root} className="wrap py-16 md:py-20" aria-hidden="true">
      <div
        className="sh-frame @container relative aspect-[4/5] overflow-hidden rounded-xl bg-[#c43a0c] md:aspect-[1.9/1]"
      >
        <img src={silk} alt="" loading="lazy" className="sh-silk absolute inset-0 h-full w-full scale-110 object-cover" />
        {/* Live preview */}
        <div className="absolute top-[5%] right-[5%] left-[5%] h-[56%] overflow-hidden rounded-lg bg-white shadow-[0_30px_80px_-10px_rgb(60_14_0/0.6)] md:top-[8%] md:left-[38%] md:h-[78%]">
          <div className="relative flex h-9 items-center gap-3 px-3 text-ink md:h-11 md:gap-4 md:px-4">
            <Dots />
            <span className="hidden gap-2 text-stone md:flex">
              <LuArrowLeft className="size-4" />
              <LuArrowRight className="size-4 opacity-40" />
              <LuRotateCw className="size-3.5" />
            </span>
            <span className="relative flex h-6 flex-1 items-center gap-1.5 rounded-full bg-chip px-3 text-[11px] text-stone md:h-7 md:text-[13px]">
              <LuLock className="size-3 shrink-0" />
              <span className="relative h-full flex-1">
                {previews.map((p, i) => (
                  <span key={p.url} className={`sh-url absolute inset-0 flex items-center truncate ${i ? 'invisible' : ''}`}>
                    {p.url}
                  </span>
                ))}
              </span>
            </span>
            <span className="sh-load absolute inset-x-0 bottom-0 h-0.5 origin-left bg-signal opacity-0" />
          </div>
          <div className="relative h-[calc(100%-36px)] overflow-hidden bg-chip md:h-[calc(100%-44px)]">
            {previews.map((p, i) => (
              <div key={p.name} className={`sh-shot absolute inset-0 ${i ? 'invisible' : ''}`}>
                <img src={p.image} alt="" loading="lazy" className="block min-h-full w-full object-cover object-[12%_0%]" />
              </div>
            ))}
          </div>
        </div>

        {/* Editor */}
        <div className="absolute right-[5%] bottom-[5%] left-[5%] overflow-hidden rounded-lg bg-[#17110d] text-[#f5ebe3] shadow-[0_30px_80px_-10px_rgb(40_8_0/0.8)] md:right-auto md:bottom-[9%] md:left-[4%] md:w-[43%]">
          <div className="flex items-center gap-3 border-b border-white/10 px-3 py-2.5 text-[11px] text-white/65 md:px-4 md:py-3 md:text-[13px]">
            <Dots />
            Work.jsx
          </div>
          <pre className="px-3 py-3 font-mono text-[clamp(8.7px,1.16cqw,14px)] leading-[1.75] md:px-4 md:py-4 md:leading-[1.9]">
            {code.map((parts, i) => (
              <span key={i} className="flex">
                <span className="w-[3ch] shrink-0 text-white/30 select-none">{i + 1}</span>
                <span className="sh-line inline-block overflow-hidden whitespace-pre">
                  {parts.map((p, k) => (
                    <span key={k} className={p.color}>
                      {p.text}
                    </span>
                  ))}
                </span>
              </span>
            ))}
          </pre>
        </div>
      </div>
    </section>
  )
}

export default Showcase
