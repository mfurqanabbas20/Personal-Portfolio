import { useEffect, useLayoutEffect } from 'react'
import { ToastContainer } from 'react-toastify'
import { initLenis, destroyLenis, ScrollTrigger } from '../lib/motion'
import Navbar from '../components/Navbar'
import Hero from '../sections/Hero'
import Stack from '../sections/Stack'
import About from '../sections/About'
import Services from '../sections/Services'
import Projects from '../sections/Projects'
import Process from '../sections/Process'
import WhyMe from '../sections/WhyMe'
import Showcase from '../sections/Showcase'
import Experience from '../sections/Experience'
import Engagement from '../sections/Engagement'
import Faq from '../sections/Faq'
import Contact from '../sections/Contact'
import Footer from '../sections/Footer'

const Home = () => {
  useLayoutEffect(() => {
    if ('scrollRestoration' in history) history.scrollRestoration = 'manual'
    window.scrollTo(0, 0)
  }, [])

  // Smooth scroll lives for the lifetime of the page
  useEffect(() => {
    initLenis()
    // Fonts and late images change layout, so re-measure every ScrollTrigger once they land
    const refresh = () => ScrollTrigger.refresh()
    document.fonts?.ready.then(refresh)
    window.addEventListener('load', refresh)
    return () => {
      window.removeEventListener('load', refresh)
      destroyLenis()
    }
  }, [])

  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Stack />
        <About />
        <Services />
        <Projects />
        <Process />
        <WhyMe />
        <Showcase />
        <Experience />
        <Engagement />
        <Faq />
        <Contact />
      </main>
      <Footer />
      <ToastContainer />
    </>
  )
}

export default Home
