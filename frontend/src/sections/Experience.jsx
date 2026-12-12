import { useRef } from 'react'
import { experience } from '../data/content'
import { useGSAP, revealWords, revealFades } from '../lib/motion'
import { Burst, Display, Tag } from '../components/ui'

// One column per bullet point, alternating which half carries the company name
const columns = experience.flatMap((job) => job.description.map((text) => ({ job, text })))

const Badge = ({ job }) => (
  <div className="flex items-center gap-3 bg-white p-6">
    <img src={job.logo} alt="" className="size-11 shrink-0 object-contain" loading="lazy" />
    <p className="text-sm leading-snug">
      <span className="block text-[0.95rem] font-bold">{job.name}</span>
      <span className="text-stone">{job.role}</span>
    </p>
  </div>
)

const Note = ({ job, text }) => (
  <div className="flex flex-1 flex-col bg-white p-6">
    <p className="flex items-center justify-between text-sm font-medium text-[#c73b00]">
      {job.date}
      <Burst className="size-3.5 text-signal" />
    </p>
    <p className="mt-auto pt-16 text-[1.05rem] leading-[1.45] font-medium tracking-[-0.02em]">{text}</p>
  </div>
)

const Experience = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      revealWords(root.current)
      revealFades(root.current)
    },
    { scope: root },
  )

  return (
    <section id="experience" ref={root} className="overflow-hidden py-16 md:py-20">
      <div className="wrap flex flex-wrap items-end justify-between gap-8">
        <div>
          <Tag className="mb-4">Experience</Tag>
          <Display title="Where I" muted="have worked" className="max-w-[7em]" />
        </div>
        <p className="caps fade max-w-[21rem] indent-11 text-base leading-[1.55] text-stone">
          The teams and products that shaped how I build software today.
        </p>
      </div>

      <div className="loop-host fade mt-12">
        <div className="loop" style={{ '--loop': '60s' }}>
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex" aria-hidden={copy === 1}>
              {columns.map(({ job, text }, i) => (
                <li key={text} className="mr-4 flex h-[400px] w-[300px] flex-col gap-3 md:w-[340px]">
                  {i % 2 === 0 && <Badge job={job} />}
                  <Note job={job} text={text} />
                  {i % 2 === 1 && <Badge job={job} />}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
