import { useRef, useState } from 'react'
import { toast } from 'react-toastify'
import logo from '../assets/logo-footer.png'
import strands from '../assets/strands.webp'
import { profile } from '../data/content'
import { gsap, useGSAP, prefersReducedMotion, revealWords, revealFades } from '../lib/motion'
import { Display, Tag } from '../components/ui'

const empty = { fullname: '', email: '', message: '' }
const toastOptions = { position: 'bottom-left', autoClose: 2500, theme: 'dark' }
// The API requires a subject; this design has no field for one
const SUBJECT = 'Portfolio enquiry'

const Field = ({ label, children }) => (
  <label className="block">
    <span className="mb-2 block text-sm font-semibold">{label}</span>
    {children}
  </label>
)

const Contact = () => {
  const root = useRef(null)
  const [data, setData] = useState(empty)
  const [isSending, setIsSending] = useState(false)

  const handleChange = (e) => setData((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!data.fullname || !data.email || !data.message) {
      toast.error('Complete all fields', toastOptions)
      return
    }

    setIsSending(true)
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, subject: SUBJECT }),
      })
      const result = await res.json()
      if (res.ok && result.success) {
        toast.success('Message sent successfully', toastOptions)
        setData(empty)
      } else {
        toast.error(result.error || 'Failed to send message. Please try again.', toastOptions)
      }
    } catch {
      toast.error('Could not reach the server. Please try again later.', toastOptions)
    } finally {
      setIsSending(false)
    }
  }

  useGSAP(
    () => {
      revealWords(root.current)
      revealFades(root.current)
      if (prefersReducedMotion()) return
      gsap.fromTo(
        '.ct-bg',
        { yPercent: -8 },
        { yPercent: 8, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top bottom', end: 'bottom top', scrub: true } },
      )
      gsap.from('.ct-form', { y: 80, duration: 1, scrollTrigger: { trigger: '.ct-panel', start: 'top 75%' } })
    },
    { scope: root },
  )

  return (
    <section id="contact" ref={root} className="wrap py-16 md:py-20">
      <div className="ct-panel relative overflow-hidden rounded-xl bg-[#3a0f18] px-4 py-14 text-white sm:px-10 md:py-[72px] lg:px-28">
        <img src={strands} alt="" loading="lazy" className="ct-bg absolute inset-x-0 -top-[10%] h-[120%] w-full max-w-none object-cover" />
        <div className="relative grid items-center gap-14 md:grid-cols-[minmax(0,365px)_1fr] md:gap-16 lg:gap-36">
          <form onSubmit={handleSubmit} className="ct-form order-2 bg-white p-2.5 text-ink md:order-1">
            <div className="relative grid h-32 place-items-center overflow-hidden">
              <img src={strands} alt="" loading="lazy" className="absolute inset-0 h-full w-full object-cover brightness-75" />
              <img src={logo} alt={profile.name} loading="lazy" className="relative h-24 w-auto" />
            </div>
            <div className="flex flex-col gap-5 p-4 pt-8 md:p-5 md:pt-8">
              <h3 className="text-center text-xl font-semibold tracking-[-0.03em]">Reach Out to Me</h3>
              <Field label="Name">
                <input value={data.fullname} onChange={handleChange} className="field" placeholder="Jane Smith" type="text" name="fullname" autoComplete="name" />
              </Field>
              <Field label="Email">
                <input value={data.email} onChange={handleChange} className="field" placeholder="jane@company.com" type="email" name="email" autoComplete="email" />
              </Field>
              <Field label="Message">
                <textarea value={data.message} onChange={handleChange} className="field block h-[76px] resize-none" placeholder="Your message" name="message" data-lenis-prevent />
              </Field>
              <button type="submit" disabled={isSending} className="block-btn">
                {isSending ? 'Sending…' : 'Send message'}
              </button>
            </div>
          </form>

          <div className="order-1 md:order-2">
            <Tag className="mb-5">Start a project</Tag>
            <Display title="Let's build together" className="max-w-[6.4em]" />
            <div className="fade mt-12 md:mt-24">
              <svg viewBox="0 0 24 24" className="size-7 text-signal" aria-hidden="true">
                <path fill="currentColor" d="M12 0c1 7.500 4.500 11 12 12-7.500 1-11 4.500-12 12C11 16.500 7.500 13 0 12 7.500 11 11 7.500 12 0Z" />
              </svg>
              <h3 className="caps mt-5 text-lg">Results-driven solutions</h3>
              <p className="mt-2.5 max-w-xs text-[0.95rem] leading-relaxed text-white/85">
                Got a project in mind? Let's turn it into something impactful. I usually reply within a day.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
