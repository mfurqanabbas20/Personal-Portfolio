import { useEffect, useRef, useState } from 'react'
import { LuArrowUpRight, LuPlus, LuX } from 'react-icons/lu'
import { profile, projects } from '../data/content'
import { gsap, useGSAP, getLenis, prefersReducedMotion, revealWords } from '../lib/motion'
import { BarButton, Burst, Display, Tag } from '../components/ui'
import Cover from '../components/Cover'

// Two cards with air between them, then a pair that fills the row at equal height
const layout = [
  { title: 'Makhdoomak', className: 'md:w-[38%]', ratio: 'aspect-[7/8]' },
  { title: 'FiSAR', className: 'md:w-[27.5%]', ratio: 'aspect-[7/8]' },
  { title: 'LinkBridge', className: 'md:w-[36%]', ratio: 'aspect-[7/8] md:aspect-auto md:h-[clamp(290px,38vw,470px)]' },
  { title: 'Food Delivery Shop', className: 'md:w-[61%]', ratio: 'aspect-[3/2] md:aspect-auto md:h-[clamp(290px,38vw,470px)]' },
].map((slot) => ({ ...slot, project: projects.find((p) => p.title === slot.title) }))

const Details = ({ project, onClose }) => {
  const ref = useRef(null)

  useEffect(() => {
    const dialog = ref.current
    const lenis = getLenis()
    dialog.showModal()
    lenis?.stop()
    return () => {
      dialog.close()
      lenis?.start()
    }
  }, [])

  return (
    <dialog
      ref={ref}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === ref.current && onClose()}
      aria-labelledby="project-title"
      data-lenis-prevent
      className="project-dialog max-h-[90svh] w-[min(900px,calc(100vw-32px))] max-w-none overflow-y-auto bg-white p-3 text-ink"
    >
      <div className="relative h-52 overflow-hidden md:h-80">
        <img src={project.wide} alt="" className="h-full w-full object-cover object-top" />
        <button
          onClick={onClose}
          aria-label="Close project"
          className="absolute top-3 right-3 grid size-11 place-items-center bg-ink text-white transition-colors hover:bg-signal"
        >
          <LuX className="size-5" />
        </button>
      </div>
      <div className="p-4 md:p-8">
        <Tag>{project.category}</Tag>
        <h3 id="project-title" className="mt-4 text-4xl leading-none font-semibold tracking-[-0.05em] uppercase md:text-5xl">
          {project.title}
        </h3>
        <p className="mt-5 max-w-2xl leading-relaxed text-stone">{project.description}</p>
        {project.highlights && (
          <ul className="mt-6 flex flex-col gap-3 text-[0.95rem]">
            {project.highlights.map((h) => (
              <li key={h} className="flex gap-3">
                <LuArrowUpRight className="mt-1 size-4 shrink-0 text-signal" />
                {h}
              </li>
            ))}
          </ul>
        )}
        <ul className="mt-6 flex flex-wrap gap-2">
          {project.stack.map((t) => (
            <li key={t} className="bg-chip px-2 py-1.5 text-[0.8rem] font-medium">
              {t}
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-wrap gap-3">
          {project.live && (
            <BarButton href={project.live} target="_blank" rel="noreferrer">
              Live site
            </BarButton>
          )}
          {project.github && (
            <BarButton href={project.github} target="_blank" rel="noreferrer">
              Source code
            </BarButton>
          )}
        </div>
      </div>
    </dialog>
  )
}

const Projects = () => {
  const root = useRef(null)
  const cursor = useRef(null)
  const [selected, setSelected] = useState(null)

  useGSAP(
    () => {
      revealWords(root.current)
      if (prefersReducedMotion()) return

      gsap.utils.toArray('.pj-card').forEach((card) => {
        gsap.from(card, {
          scale: 0.78,
          ease: 'none',
          scrollTrigger: { trigger: card, start: 'top bottom', end: 'top 35%', scrub: 0.4 },
        })
      })

      // Round "+" that trails the pointer over project images
      if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return
      gsap.set(cursor.current, { scale: 0 })
      const x = gsap.quickTo(cursor.current, 'x', { duration: 0.35 })
      const y = gsap.quickTo(cursor.current, 'y', { duration: 0.35 })
      let shown = false
      const show = (on) => {
        if (on === shown) return
        shown = on
        gsap.to(cursor.current, { scale: on ? 1 : 0, duration: 0.3 })
      }
      const move = (e) => {
        x(e.clientX)
        y(e.clientY)
        show(Boolean(e.target.closest('.pj-card')))
      }
      const hide = () => show(false)
      const el = root.current
      el.addEventListener('pointermove', move)
      el.addEventListener('pointerleave', hide)
      return () => {
        el.removeEventListener('pointermove', move)
        el.removeEventListener('pointerleave', hide)
      }
    },
    { scope: root },
  )

  return (
    <section id="projects" ref={root} className="wrap py-20 md:py-28">
      <Tag className="mb-4">Portfolio</Tag>
      <Display title="My" muted="projects." className="max-w-[5em]" />

      <div className="mt-14 flex flex-col gap-14 md:flex-row md:flex-wrap md:items-start md:justify-between md:gap-x-4 md:gap-y-24">
        {layout.map(({ project, className, ratio }) => (
          <button
            key={project.title}
            onClick={() => setSelected(project)}
            className={`pj-card group block w-full bg-white p-2.5 text-left md:p-3.5 ${className}`}
            aria-label={`View ${project.title} details`}
          >
            <span className={`block overflow-hidden ${ratio}`}>
              <Cover project={project} />
            </span>
            <span className="mt-3 flex items-center justify-between gap-3 bg-chip px-2.5 py-2 text-[0.95rem] font-medium tracking-[-0.03em] text-stone">
              <span className="caps flex items-center gap-2 transition-colors group-hover:text-[#c73b00]">
                <Burst className="size-3.5 text-signal" />
                {project.title}
              </span>
              {project.tag}
            </span>
          </button>
        ))}
      </div>

      <div className="mt-16 flex">
        <BarButton href={`https://github.com/${profile.githubUser}`} target="_blank" rel="noreferrer">
          All projects
        </BarButton>
      </div>

      <div ref={cursor} className="pointer-events-none fixed top-0 left-0 z-30 hidden [@media(hover:hover)]:block" aria-hidden="true">
        <span className="absolute grid size-14 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white/40 text-white backdrop-blur-sm">
          <LuPlus className="size-5" />
        </span>
      </div>

      {selected && <Details project={selected} onClose={() => setSelected(null)} />}
    </section>
  )
}

export default Projects
