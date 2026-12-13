import { useState } from 'react'
import { motion } from 'framer-motion'
import { MessageCircle, ArrowUpRight, CheckCircle2, AlertCircle, Send } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { buildWhatsAppUrl, formatContactToWhatsApp } from '../utils/whatsapp'

const PROJECT_TYPES = [
  'Video Editing',
  'Commercial Advertisement',
  'Social Media Reels / Shorts',
  'Motion Graphics',
  'Product Promotion',
  'Color Grading',
]

export default function Contact() {
  const { data } = useSiteData()
  const { contact } = data
  const visibleSocials = contact.socials.filter((s) => s.enabled !== false)

  const [form, setForm] = useState({
    name: '',
    email: '',
    projectType: PROJECT_TYPES[0],
    budget: '',
    description: '',
  })
  const [error, setError] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
    if (submitted) setSubmitted(false)
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!form.name.trim()) {
      setError('Please enter your full name.')
      return
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError('Please enter a valid email address.')
      return
    }
    if (!form.description.trim() || form.description.trim().length < 10) {
      setError('Please share a brief description of your project (at least 10 characters).')
      return
    }

    const url = formatContactToWhatsApp(form, contact.whatsappUrl)
    setSubmitted(true)
    window.open(url, '_blank', 'noopener,noreferrer')
  }

  const directWhatsapp = buildWhatsAppUrl(contact.defaultWhatsappMessage, contact.whatsappUrl)

  return (
    <section
      id="contact"
      className="border-t border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="flex flex-col justify-between lg:col-span-5"
          >
            <div>
              <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[var(--accent-text)] uppercase sm:mb-3">
                START A CONVERSATION
              </p>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
                HAVE A PROJECT IN MIND?
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--muted-strong)] sm:mt-5 sm:text-base md:text-lg">
                Let&apos;s create something that makes people stop scrolling.
              </p>

              <div className="mt-7 sm:mt-9">
                <a
                  href={directWhatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex min-h-[48px] w-full items-center justify-center gap-3 rounded-full bg-[var(--accent)] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[var(--accent-ink)] uppercase transition-transform hover:scale-[1.02] active:scale-[0.99] sm:w-auto sm:py-4"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>CHAT ON WHATSAPP</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
                <p className="mt-3 text-xs tracking-[0.14em] text-[var(--muted)]">
                  WHATSAPP DIRECT: {contact.whatsappNumber}
                </p>
              </div>
            </div>

            <div className="mt-10 space-y-5 border-t border-[var(--border)] pt-7 sm:mt-12 sm:pt-8">
              {contact.showEmail && contact.email && (
                <div>
                  <span className="block text-[11px] tracking-[0.18em] text-[var(--muted)] uppercase">
                    EMAIL
                  </span>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent-text)]"
                  >
                    {contact.email}
                  </a>
                </div>
              )}

              {visibleSocials.length > 0 && (
                <div>
                  <span className="block text-[11px] tracking-[0.18em] text-[var(--muted)] uppercase">
                    SOCIAL CHANNELS
                  </span>
                  <div className="mt-2 flex flex-wrap gap-2.5 sm:gap-3">
                    {visibleSocials.map((social) =>
                      social.url ? (
                        <a
                          key={social.id}
                          href={social.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-3.5 py-1.5 text-xs text-[var(--ink)] transition-colors hover:border-[var(--accent-text)] hover:text-[var(--accent-text)]"
                        >
                          <span>{social.platform}</span>
                          {social.username && (
                            <span className="text-[var(--muted)]">({social.username})</span>
                          )}
                          <ArrowUpRight className="h-3 w-3" />
                        </a>
                      ) : (
                        <span
                          key={social.id}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--pill-bg)] px-3 py-1.5 text-xs text-[var(--muted)]"
                        >
                          <span>{social.platform}:</span>
                          <span className="text-[var(--muted-strong)]">{social.username}</span>
                        </span>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="lg:col-span-7"
          >
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-8 lg:p-10"
            >
              <div className="mb-6 flex items-center justify-between gap-4 border-b border-[var(--border)] pb-4 sm:mb-8 sm:pb-5">
                <div>
                  <h3 className="font-display text-lg font-semibold text-[var(--ink)] sm:text-xl">
                    PROJECT BRIEF
                  </h3>
                  <p className="mt-1 text-xs text-[var(--muted)]">
                    Submitting formats your brief and opens WhatsApp directly.
                  </p>
                </div>
                <span className="hidden shrink-0 rounded-full border border-[var(--border)] px-3 py-1 text-[10px] tracking-[0.18em] text-[var(--accent-text)] uppercase sm:inline-block">
                  INSTANT WHATSAPP
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[var(--muted-strong)] uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Your full name"
                    className="min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--ink)] placeholder-[var(--muted)] outline-none transition-colors focus:border-[var(--accent-text)] sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[var(--muted-strong)] uppercase"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className="min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--ink)] placeholder-[var(--muted)] outline-none transition-colors focus:border-[var(--accent-text)] sm:text-sm"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-type"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[var(--muted-strong)] uppercase"
                  >
                    Project Type
                  </label>
                  <select
                    id="contact-type"
                    name="projectType"
                    value={form.projectType}
                    onChange={handleChange}
                    className="min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--ink)] outline-none transition-colors focus:border-[var(--accent-text)] sm:text-sm"
                  >
                    {PROJECT_TYPES.map((type) => (
                      <option key={type} value={type}>
                        {type}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-budget"
                    className="mb-2 block text-xs font-medium tracking-[0.14em] text-[var(--muted-strong)] uppercase"
                  >
                    Budget (Optional)
                  </label>
                  <input
                    id="contact-budget"
                    name="budget"
                    type="text"
                    value={form.budget}
                    onChange={handleChange}
                    placeholder="e.g. Flexible / Discuss on chat"
                    className="min-h-[44px] w-full rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--ink)] placeholder-[var(--muted)] outline-none transition-colors focus:border-[var(--accent-text)] sm:text-sm"
                  />
                </div>
              </div>

              <div className="mt-4 sm:mt-5">
                <label
                  htmlFor="contact-description"
                  className="mb-2 block text-xs font-medium tracking-[0.14em] text-[var(--muted-strong)] uppercase"
                >
                  Project Description *
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={4}
                  required
                  value={form.description}
                  onChange={handleChange}
                  placeholder="Tell me about your footage, target platform, style references, and timeline..."
                  className="w-full resize-none rounded-lg border border-[var(--border)] bg-[var(--bg)] px-4 py-3 text-base text-[var(--ink)] placeholder-[var(--muted)] outline-none transition-colors focus:border-[var(--accent-text)] sm:text-sm"
                />
              </div>

              {error && (
                <div
                  role="alert"
                  className="mt-4 flex items-center gap-2 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-xs text-red-500"
                >
                  <AlertCircle className="h-4 w-4 shrink-0" />
                  <span>{error}</span>
                </div>
              )}

              {submitted && (
                <div
                  role="status"
                  className="mt-4 flex items-center gap-2 rounded-lg border border-[var(--accent-text)]/35 bg-[var(--accent)]/15 px-4 py-3 text-xs text-[var(--accent-text)]"
                >
                  <CheckCircle2 className="h-4 w-4 shrink-0" />
                  <span>
                    Your project brief is ready — WhatsApp has been opened in a new tab.
                  </span>
                </div>
              )}

              <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:mt-7 sm:flex-row sm:items-center">
                <button
                  type="submit"
                  className="inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2.5 rounded-full bg-[var(--ink)] px-7 py-3.5 text-xs font-bold tracking-[0.16em] text-[var(--bg)] uppercase transition-colors hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] sm:w-auto"
                >
                  <Send className="h-3.5 w-3.5" />
                  <span>SEND VIA WHATSAPP</span>
                </button>
                <span className="text-[11px] text-[var(--muted)]">
                  Direct response via {contact.whatsappNumber}
                </span>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
