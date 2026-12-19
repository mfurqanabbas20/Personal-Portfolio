import { useRef } from 'react'
import { LuArrowUpRight, LuFileText } from 'react-icons/lu'
import cv from '../assets/Muhammad_Furqan_Abbas_CV.pdf'
import { navLinks, profile, socials } from '../data/content'
import { gsap, useGSAP, prefersReducedMotion, revealFades, scrollToTarget } from '../lib/motion'

const Footer = () => {
  const root = useRef(null)

  useGSAP(
    () => {
      revealFades(root.current)
      if (!prefersReducedMotion())
        gsap.from('.ft-mark', { opacity: 0, duration: 1.2, ease: 'none', scrollTrigger: { trigger: '.ft-mark', start: 'top 98%' } })
    },
    { scope: root },
  )

  return (
    <footer ref={root} className="overflow-hidden pt-16 md:pt-24">
      <div className="wrap">
        <div className="grid items-start gap-12 md:grid-cols-[1fr_42.5%]">
          <div className="fade">
            <p className="max-w-[30rem] text-xl leading-[1.4] font-medium tracking-[-0.03em] text-stone">
              Focused on crafting clean and reliable software that blends performance, usability and functionality to{' '}
              <span className="text-ink">help products grow</span> with their users.
            </p>
            <a href={profile.phoneHref} className="mt-12 block w-fit text-sm text-stone hover:text-[#c73b00]">{profile.phone}</a>
            <a href={`mailto:${profile.email}`} className="mt-2 block w-fit text-xl font-semibold tracking-[-0.03em] break-all hover:text-[#c73b00]">
              {profile.email}
            </a>
          </div>

          <div className="fade bg-white p-6">
            <h2 className="text-xl font-semibold tracking-[-0.03em]">Resume</h2>
            <p className="mt-2 text-sm text-stone">My experience, projects and skills.</p>
            <p className="field mt-4 flex items-center justify-between gap-3 text-stone">
              <span className="truncate">Muhammad_Furqan_Abbas_CV.pdf</span> <LuFileText className="size-4 shrink-0" aria-hidden="true" />
            </p>
            <a href={cv} download="Muhammad_Furqan_Abbas_CV.pdf" className="block-btn mt-4 block">
              Download CV
            </a>
          </div>
        </div>

        <div className="mt-24 grid items-end gap-14 md:mt-32 md:grid-cols-[38%_1fr]">
          <div className="fade grid grid-cols-2 gap-6 text-[0.95rem] font-medium">
            <nav aria-label="Footer">
              <p className="mb-3 text-sm font-normal text-stone">Navigation</p>
              <ul>
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => {
                        e.preventDefault()
                        scrollToTarget(link.href)
                      }}
                      className="block py-1 transition-colors hover:text-[#c73b00]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div>
              <p className="mb-3 text-sm font-normal text-stone">Social</p>
              <ul>
                {socials.map((s) => (
                  <li key={s.label}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="flex max-w-32 items-center justify-between py-1 transition-colors hover:text-[#c73b00]">
                      {s.label} <LuArrowUpRight className="size-4" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <p className="ft-mark flex items-start justify-end font-mark text-[clamp(4.5rem,13.2vw,12.5rem)] leading-[0.95] font-bold tracking-[-0.055em] select-none max-md:justify-start" aria-hidden="true">
            {profile.first}
            <span className="ml-[0.06em] text-[0.42em] leading-none">©</span>
          </p>
        </div>
      </div>

      <p className="mt-14 bg-ink px-5 py-5 text-center text-sm text-white">
        © {new Date().getFullYear()} {profile.name}
      </p>
    </footer>
  )
}

export default Footer
