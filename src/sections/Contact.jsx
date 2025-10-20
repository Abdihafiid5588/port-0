import React, { useEffect, useRef, useState } from 'react'

export default function Contact(){
  const [values, setValues] = useState({ name: '', email: '', message: '', website: '' }) // website is honeypot
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const [cooldown, setCooldown] = useState(false)
  const liveRef = useRef(null)

  useEffect(() => {
    if (sent) {
      liveRef.current?.focus()
    }
  }, [sent])

  const validate = () => {
    const e = {}
    if (!values.name.trim()) e.name = 'Please enter your name.'
    if (!values.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) e.email = 'Please enter a valid email.'
    if (!values.message.trim()) e.message = 'Please enter a message.'
    return e
  }

  const handleChange = (ev) => {
    const { name, value } = ev.target
    setValues(v => ({ ...v, [name]: value }))
  }

  const handleSubmit = (ev) => {
    ev.preventDefault()
    if (cooldown) return
    const e = validate()
    setErrors(e)
    if (Object.keys(e).length > 0) return
    if (values.website) return // honeypot triggered

    // mailto fallback
    const subject = encodeURIComponent('Portfolio contact from ' + values.name)
    const body = encodeURIComponent(values.message + '\n\n' + 'Reply to: ' + values.email)
    window.location.href = `mailto:hello@example.com?subject=${subject}&body=${body}`

    setSent(true)
    setCooldown(true)
    setTimeout(() => setCooldown(false), 3000)
  }

  return (
    <div className="container mx-auto px-6 md:pl-28">
      <h2 className="font-heading text-3xl">Contact</h2>
      <p className="mt-2 text-muted">Have a project in mind or just want to say hi? I’d love to hear from you.</p>

      <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-8">
        <form onSubmit={handleSubmit} noValidate className="p-6 rounded-2xl bg-surface ring-1 ring-white/10">
          <div className="sr-only">
            <label htmlFor="website">Website</label>
            <input id="website" name="website" type="text" value={values.website} onChange={handleChange} tabIndex={-1} autoComplete="off" />
          </div>

          <div className="grid grid-cols-1 gap-4">
            <div>
              <label htmlFor="name" className="block text-sm mb-1">Name</label>
              <input id="name" name="name" type="text" value={values.name} onChange={handleChange}
                     aria-invalid={!!errors.name} aria-describedby={errors.name ? 'err-name' : undefined}
                     className="w-full rounded-md bg-bg border border-white/10 px-3 py-2 focus-ring" />
              {errors.name && <p id="err-name" className="text-accent text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
              <label htmlFor="email" className="block text-sm mb-1">Email</label>
              <input id="email" name="email" type="email" value={values.email} onChange={handleChange}
                     aria-invalid={!!errors.email} aria-describedby={errors.email ? 'err-email' : undefined}
                     className="w-full rounded-md bg-bg border border-white/10 px-3 py-2 focus-ring" />
              {errors.email && <p id="err-email" className="text-accent text-sm mt-1">{errors.email}</p>}
            </div>
            <div>
              <label htmlFor="message" className="block text-sm mb-1">Message</label>
              <textarea id="message" name="message" rows="5" value={values.message} onChange={handleChange}
                        aria-invalid={!!errors.message} aria-describedby={errors.message ? 'err-message' : undefined}
                        className="w-full rounded-md bg-bg border border-white/10 px-3 py-2 focus-ring" />
              {errors.message && <p id="err-message" className="text-accent text-sm mt-1">{errors.message}</p>}
            </div>
            <div>
              <button type="submit" disabled={cooldown} className="glint-btn rounded-xl px-5 py-3 bg-neon/10 text-neon border border-neon/30 shadow-neon focus-ring disabled:opacity-50">Send</button>
            </div>
          </div>
        </form>

        <div>
          <div tabIndex={-1} ref={liveRef} aria-live="polite" className="p-6 rounded-2xl bg-surface ring-1 ring-white/10 min-h-[120px]">
            {sent ? (
              <p>Thanks! Your email client should have opened with a pre-filled message. If not, you can email me at <a className="underline" href="mailto:hello@example.com">hello@example.com</a>.</p>
            ) : (
              <p className="text-muted">I typically reply within 1–2 business days.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}
