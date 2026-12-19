import { useState } from 'react'
import { apiRequest } from '../../api'
import { usePortfolio } from '../../hooks/usePortfolio'

function ContactSection() {
  const { profile } = usePortfolio()
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submissionError, setSubmissionError] = useState('')
  const [submissionMessage, setSubmissionMessage] = useState('')

  async function handleSubmit(event) {
    event.preventDefault()
    const form = event.currentTarget
    const formData = new FormData(form)
    const payload = {
      name: String(formData.get('name') || ''),
      email: String(formData.get('email') || ''),
      message: String(formData.get('message') || ''),
    }

    setIsSubmitting(true)
    setSubmissionError('')
    setSubmissionMessage('')

    try {
      const result = await apiRequest('/contact', {
        method: 'POST',
        body: JSON.stringify(payload),
      })
      form.reset()
      setSubmissionMessage(result.message)
    } catch (error) {
      setSubmissionError(error.message)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="scroll-mt-24 py-10 sm:py-14">
      <div className="grid gap-8 lg:grid-cols-[1fr_0.95fr] lg:items-center lg:gap-12">
        <div>
          <span className="text-xs font-bold text-cyan-300">Get In Touch</span>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight sm:text-4xl">Contact Me</h1>
          <p className="mt-3 max-w-lg text-sm leading-6 text-slate-300">
            {profile.contactDescription}
          </p>

          <div className="mt-7 space-y-4">
            {profile.contactDetails.map(({ icon, title, detail, href }) => {
              const content = (
                <>
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-gradient-to-br from-violet-600 to-fuchsia-600 text-lg text-white shadow-[0_0_18px_rgba(139,92,246,0.3)]" aria-hidden="true">{icon}</span>
                  <span>
                    <span className="block text-sm font-semibold text-white">{title}</span>
                    <span className="mt-0.5 block text-xs text-slate-300">{detail}</span>
                  </span>
                </>
              )

              return href
                ? <a key={title} href={href} className="flex w-fit items-center gap-3 transition hover:text-cyan-200">{content}</a>
                : <div key={title} className="flex w-fit items-center gap-3">{content}</div>
            })}
          </div>

          <div className="mt-7 flex flex-wrap gap-3">
            {profile.socialLinks.map(({ label, icon, href }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                target={href.startsWith('https://') ? '_blank' : undefined}
                rel={href.startsWith('https://') ? 'noreferrer' : undefined}
                className="grid h-10 w-10 place-items-center rounded-full border border-blue-400/30 bg-[#0b1530]/90 text-sm font-semibold text-slate-200 shadow-[0_0_14px_rgba(37,99,235,0.1)] transition hover:border-cyan-300 hover:text-cyan-200"
              >
                {icon}
              </a>
            ))}
          </div>
        </div>

        <form onSubmit={handleSubmit} className="grid gap-3 rounded-2xl border border-blue-400/20 bg-[#0b1230]/80 p-4 shadow-[0_0_28px_rgba(37,99,235,0.1)] sm:p-5">
          <label className="sr-only" htmlFor="contact-name">Your Name</label>
          <input id="contact-name" name="name" required placeholder="Your Name" className="rounded-xl border border-white/5 bg-[#202b4d]/90 px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-300 focus:border-violet-400/70" />
          <label className="sr-only" htmlFor="contact-email">Your Email</label>
          <input id="contact-email" type="email" name="email" required placeholder="Your Email" className="rounded-xl border border-white/5 bg-[#202b4d]/90 px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-300 focus:border-violet-400/70" />
          <label className="sr-only" htmlFor="contact-message">Your Message</label>
          <textarea id="contact-message" name="message" required rows="4" placeholder="Your Message" className="resize-y rounded-xl border border-white/5 bg-[#202b4d]/90 px-4 py-3.5 text-sm text-white outline-none placeholder:text-slate-300 focus:border-violet-400/70" />
          {submissionError && <p role="alert" className="text-sm text-rose-300">{submissionError}</p>}
          {submissionMessage && <p role="status" className="text-sm text-emerald-300">{submissionMessage}</p>}
          <button type="submit" disabled={isSubmitting} className="mt-1 w-full rounded-xl bg-gradient-to-r from-violet-600 via-fuchsia-600 to-blue-500 px-5 py-3.5 text-sm font-bold text-white shadow-[0_0_22px_rgba(139,92,246,0.25)] transition hover:brightness-110 disabled:cursor-wait disabled:opacity-60">
            {isSubmitting ? 'Sending...' : 'Send Message'} <span aria-hidden="true">→</span>
          </button>
        </form>
      </div>
    </section>
  )
}

export default ContactSection