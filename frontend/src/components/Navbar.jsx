import { useEffect, useRef, useState } from 'react'
import { LuPlus } from 'react-icons/lu'
import logo from '../assets/logo-footer.png'
import { navLinks, profile, socials } from '../data/content'
import { gsap, ScrollTrigger, useGSAP, getLenis, scrollToTarget, prefersReducedMotion, endIntro } from '../lib/motion'
import { SocialLinks } from './ui'

const Navbar = () => {
  const root = useRef(null)
  const bar = useRef(null)
  const menu = useRef(null)
  const toggle = useRef(null)
  const menuTl = useRef(null)
  const [open, setOpen] = useState(false)
  const [solid, setSolid] = useState(false)

  useGSAP(
    () => {
      endIntro()
      if (!prefersReducedMotion()) gsap.from('.nav-item', { opacity: 0, y: -16, stagger: 0.05, duration: 0.7, delay: 1.1 })

      // Slides away on the way down, returns on an orange bar on the way up
      const show = gsap.from(bar.current, { yPercent: -101, paused: true, duration: 0.45 }).progress(1)
      ScrollTrigger.create({
        start: 0,
        end: 'max',
        onUpdate: (self) => {
          const atTop = self.scroll() < 80
          if (atTop || self.direction === -1) show.play()
          else show.reverse()
          setSolid(!atTop)
        },
      })

      menuTl.current = gsap
        .timeline({ paused: true })
        .fromTo(menu.current, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.25, ease: 'none' })
        .from('.menu-link', { x: -24, opacity: 0, filter: 'blur(10px)', stagger: 0.05, duration: 0.5 }, 0.08)
        .from('.menu-plus', { rotate: -90, opacity: 0, stagger: 0.05, duration: 0.5 }, 0.12)
        .from('.menu-info > *', { y: 14, opacity: 0, stagger: 0.05, duration: 0.5 }, 0.15)
    },
    { scope: root },
  )

  // Only react to real toggles (StrictMode re-runs effects on mount)
  const wasOpen = useRef(open)
  useEffect(() => {
    if (wasOpen.current !== open) {
      wasOpen.current = open
      const lenis = getLenis()
      if (open) lenis?.stop()
      else lenis?.start()
      if (open) menuTl.current?.timeScale(1).play()
      else menuTl.current?.timeScale(2).reverse()
    }
    if (!open) return
    const onKey = (e) => {
      if (e.key !== 'Escape') return
      setOpen(false)
      toggle.current?.focus()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open])

  const go = (e, href) => {
    e.preventDefault()
    setOpen(false)
    // The open menu pauses Lenis, so resume before scrolling
    getLenis()?.start()
    scrollToTarget(href)
  }

  return (
    <div ref={root}>
      <header
        ref={bar}
        className={`fixed inset-x-0 top-0 z-50 text-white transition-colors duration-300 ${
          open ? 'bg-ink' : solid ? 'bg-signal' : 'bg-transparent'
        }`}
      >
        <nav className="wrap flex h-[72px] items-center justify-between" aria-label="Main">
          <a href="#home" onClick={(e) => go(e, '#home')} className="nav-item shrink-0">
            <img src={logo} alt={`${profile.name}, home`} width="462" height="425" className="h-14 w-auto" />
          </a>
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => go(e, link.href)}
              className={`nav-item hidden text-[0.95rem] font-medium tracking-[-0.02em] underline-offset-4 hover:underline md:block ${open ? 'md:invisible' : ''}`}
            >
              {link.label}
            </a>
          ))}
          <button
            ref={toggle}
            onClick={() => setOpen((v) => !v)}
            className="nav-item relative h-11 w-11"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-menu"
          >
            {[-4, 4].map((y, i) => (
              <span
                key={y}
                className="absolute top-1/2 left-0 h-0.5 w-full bg-current transition-transform duration-400"
                style={{ transform: open ? `rotate(${i ? -45 : 45}deg) scaleX(0.75)` : `translateY(${y}px)` }}
              />
            ))}
          </button>
        </nav>
      </header>

      <div
        id="site-menu"
        ref={menu}
        className="invisible fixed inset-0 z-40 overflow-y-auto bg-ink/95 pt-[72px] text-white opacity-0"
        data-lenis-prevent
      >
        <div className="wrap grid min-h-full gap-12 border-t border-white/10 py-12 md:grid-cols-[2fr_1fr] md:py-16">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href} className="flex items-center justify-between md:pr-16">
                <a
                  href={link.href}
                  onClick={(e) => go(e, link.href)}
                  className="menu-link display block py-1.5 transition-colors hover:text-signal"
                >
                  {link.label}
                </a>
                <LuPlus className="menu-plus size-6" aria-hidden="true" />
              </li>
            ))}
          </ul>
          <div className="menu-info flex flex-col gap-8 md:border-l md:border-white/10 md:pl-16">
            <p>
              <span className="mb-1.5 block text-sm text-white/65">Contact phone</span>
              <a href={profile.phoneHref} className="text-lg font-medium hover:text-signal">{profile.phone}</a>
            </p>
            <p>
              <span className="mb-1.5 block text-sm text-white/65">Contact mail</span>
              <a href={`mailto:${profile.email}`} className="text-lg font-medium break-all hover:text-signal">{profile.email}</a>
            </p>
            <p className="md:mt-auto">
              <span className="mb-1.5 block text-sm text-white/65">Current status</span>
              <span className="text-lg font-medium">Open to full-time roles</span>
            </p>
            <SocialLinks items={socials} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Navbar
