import { skills } from '../data/content'

// "Trusted by" strip layout, running the tech stack instead
const Stack = () => (
  <section className="wrap grid items-center gap-6 py-12 md:grid-cols-[1fr_2.6fr] md:py-16" aria-label="Technologies">
    <p className="caps text-[0.95rem] leading-tight">
      Building with
      <br />
      modern tools
    </p>
    <div className="loop-host overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_12%,#000_88%,transparent)]">
      <div className="loop" style={{ '--loop': '45s' }}>
        {[0, 1].map((copy) => (
          <ul key={copy} className="flex items-center" aria-hidden={copy === 1}>
            {skills.map((s) => (
              <li key={s.name} className="flex items-center gap-2.5 pr-14 text-lg font-semibold tracking-[-0.03em] whitespace-nowrap text-ink/65">
                <img src={s.icon} alt="" className="h-6 w-6 object-contain grayscale" />
                {s.name}
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  </section>
)

export default Stack
