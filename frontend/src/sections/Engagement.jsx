import { useRef, useState } from 'react'
import { BsLightningFill } from 'react-icons/bs'
import { LuArrowUpRight, LuClock, LuGitBranch, LuRefreshCw } from 'react-icons/lu'
import { engagement } from '../data/content'
import { gsap, useGSAP, prefersReducedMotion, revealWords, revealFades, scrollToTarget } from '../lib/motion'
import { BarButton, Display, Tag } from '../components/ui'

const options = Object.keys(engagement)
const rowIcons = [LuClock, LuRefreshCw, LuGitBranch]

const Engagement = () => {
  const root = useRef(null)
  const [option, setOption] = useState(options[0])
  const plan = engagement[option]

  useGSAP(
    () => {
      revealWords(root.current)
      revealFades(root.current)
      if (prefersReducedMotion()) return
      gsap.from('.en-grid', {
        scale: 0.85,
        ease: 'none',
        scrollTrigger: { trigger: '.en-grid', start: 'top bottom', end: 'top 45%', scrub: 0.4 },
      })
    },
    { scope: root },
  )

  // Swap copy with a short fade whenever the toggle changes
  useGSAP(
    () => {
      if (!prefersReducedMotion()) gsap.fromTo('.en-swap', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.02 })
    },
    { dependencies: [option], scope: root },
  )

  return (
    <section ref={root} className="wrap py-20 md:py-28">
      <div className="grid gap-6 md:grid-cols-[17%_1fr]">
        <div>
          <Tag>Work with me</Tag>
        </div>
        <Display title="Simple plans for" muted="every need" className="max-w-[7.2em]" />
      </div>

      <div className="mt-12 flex justify-end md:mt-16">
        <div className="fade flex bg-chip p-2" role="group" aria-label="Type of engagement">
          {options.map((o) => (
            <button
              key={o}
              onClick={() => setOption(o)}
              aria-pressed={o === option}
              className={`caps px-2.5 py-1.5 text-[0.95rem] transition-colors duration-300 ${o === option ? 'bg-ink text-white' : 'text-ink/80 hover:text-ink'}`}
            >
              {o}
            </button>
          ))}
        </div>
      </div>

      <div className="en-grid mt-8 grid gap-4 text-white md:grid-cols-[34%_1fr]">
        <div className="flex min-h-[380px] flex-col rounded-xl bg-coal p-6 md:p-8">
          <p className="caps self-start bg-white/20 px-2 py-1 text-sm">Complete package</p>
          <h3 key={option} className="en-swap mt-4 text-2xl leading-tight font-semibold tracking-[-0.04em] uppercase">{plan.name}</h3>
          <dl className="mt-auto pt-10">
            {plan.rows.map(([label, value], i) => {
              const Icon = rowIcons[i]
              return (
                <div key={label} className="flex items-center justify-between gap-4 border-b border-white/15 py-3.5 text-sm last:border-0 last:pb-0">
                  <dt className="caps flex items-center gap-2">
                    <Icon className="size-4 text-white/70" /> {label}
                  </dt>
                  <dd className="en-swap text-white/85">{value}</dd>
                </div>
              )
            })}
          </dl>
        </div>

        <div className="flex flex-col rounded-xl bg-coal p-6 md:p-8">
          <div className="grid gap-8 sm:grid-cols-[1fr_auto]">
            <div>
              <p className="caps inline-block bg-white/20 px-2 py-1 text-sm">Custom quote</p>
              <p className="en-swap mt-5 text-[clamp(2.5rem,4.8vw,4.25rem)] leading-none font-semibold tracking-[-0.06em]">
                {plan.price}
                <span className="ml-2 text-base font-medium tracking-[-0.02em]">{plan.unit}</span>
              </p>
            </div>
            <ul className="flex flex-col gap-3 text-sm font-medium lg:pr-12">
              {plan.features.map((f) => (
                <li key={f} className="en-swap flex items-center gap-3">
                  <LuArrowUpRight className="size-3.5 shrink-0 text-signal" />
                  {f}
                </li>
              ))}
            </ul>
          </div>
          <BsLightningFill className="mt-12 size-5 text-signal" aria-hidden="true" />
          <h4 className="caps mt-5 text-lg">Clear scope first</h4>
          <p className="mt-2 max-w-xs text-sm leading-relaxed text-white/75">
            We agree on scope, timeline and price before any work begins.
          </p>
          <BarButton
            href="#contact"
            onClick={(e) => {
              e.preventDefault()
              scrollToTarget('#contact')
            }}
            className="mt-8 w-full !py-2 !text-base"
          >
            Get started
          </BarButton>
        </div>
      </div>
    </section>
  )
}

export default Engagement
