// Central GSAP + Lenis setup. Lenis drives the scroll, GSAP's ticker drives Lenis,
// and every Lenis scroll event updates ScrollTrigger so pinned/scrubbed
// animations stay perfectly in sync with the smoothed scroll position.
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import Lenis from 'lenis'

gsap.registerPlugin(ScrollTrigger, useGSAP)

gsap.defaults({ ease: 'power3.out', duration: 1 })

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches

// The prerendered hero stays hidden until its intro is about to run. Call this first:
// GSAP's from() reads the current opacity as the value to animate to.
export const endIntro = () => document.documentElement.classList.remove('intro')

let lenis = null
let tick = null

export function initLenis() {
  if (lenis) return lenis
  lenis = new Lenis({
    duration: 1.15,
    easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
    smoothWheel: !prefersReducedMotion(),
  })
  lenis.on('scroll', ScrollTrigger.update)
  tick = (time) => lenis.raf(time * 1000)
  gsap.ticker.add(tick)
  gsap.ticker.lagSmoothing(0)
  return lenis
}

export function destroyLenis() {
  if (!lenis) return
  gsap.ticker.remove(tick)
  lenis.destroy()
  lenis = null
}

export const getLenis = () => lenis

// Smooth-scroll to an in-page anchor (#about) or the top (0).
export function scrollToTarget(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target
  if (lenis) lenis.scrollTo(el ?? 0, { duration: 1.6 })
  else if (el?.scrollIntoView) el.scrollIntoView({ behavior: 'smooth' })
  else window.scrollTo({ top: 0, behavior: 'smooth' })
}

export { gsap, ScrollTrigger, useGSAP }

// Section headings: each word drifts in out of a heavy blur, one after another.
export function revealWords(scope) {
  if (!scope || prefersReducedMotion()) return
  gsap.utils.toArray(scope.querySelectorAll('.display')).forEach((el) => {
    gsap.from(el.querySelectorAll('.w'), {
      opacity: 0,
      x: -14,
      y: 18,
      filter: 'blur(14px)',
      stagger: 0.09,
      duration: 0.9,
      ease: 'power2.out',
      clearProps: 'filter,transform,opacity',
      scrollTrigger: { trigger: el, start: 'top 92%' },
    })
  })
}

// Quick opacity/rise for supporting copy marked with .fade
export function revealFades(scope) {
  if (!scope || prefersReducedMotion()) return
  gsap.utils.toArray(scope.querySelectorAll('.fade')).forEach((el) => {
    gsap.from(el, { opacity: 0, y: 18, duration: 0.8, scrollTrigger: { trigger: el, start: 'top 92%' } })
  })
}

// Numbers marked with data-count run up from zero when they enter.
export function countUp(scope) {
  if (!scope || prefersReducedMotion()) return
  gsap.utils.toArray(scope.querySelectorAll('[data-count]')).forEach((el) => {
    const state = { v: 0 }
    gsap.to(state, {
      v: Number(el.dataset.count),
      duration: 1.6,
      ease: 'power2.out',
      onUpdate: () => (el.textContent = Math.round(state.v)),
      scrollTrigger: { trigger: el, start: 'top 95%' },
    })
  })
}
