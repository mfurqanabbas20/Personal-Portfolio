import { useRef } from 'react'
import { LuPlus } from 'react-icons/lu'
import { faqs } from '../data/content'
import { useGSAP, revealWords, revealFades } from '../lib/motion'
import { Display, Tag } from '../components/ui'

const Faq = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      revealWords(root.current)
      revealFades(root.current)
    },
    { scope: root },
  )

  return (
    <section id="faq" ref={root} className="wrap grid gap-10 py-16 md:grid-cols-[38%_1fr] md:py-24">
      <div>
        <Tag className="mb-4">FAQ</Tag>
        <Display title="Frequent" muted="questions" className="max-w-[5em]" />
      </div>
      <div className="flex flex-col gap-2">
        {faqs.map((f, i) => (
          <details key={f.q} name="faq" open={i === 0} className="faq fade bg-white">
            <summary className="caps flex cursor-pointer items-center justify-between gap-6 px-5 py-5 text-base transition-colors hover:text-[#c73b00] md:px-6">
              <h3>
                {i + 1}. {f.q}
              </h3>
              <LuPlus className="faq-plus size-5 shrink-0 transition-transform duration-300" aria-hidden="true" />
            </summary>
            <p className="max-w-[38rem] px-5 pb-6 text-[0.95rem] leading-relaxed text-stone md:px-6">{f.a}</p>
          </details>
        ))}
      </div>
    </section>
  )
}

export default Faq
