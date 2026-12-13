import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowUpRight, Menu, X, Sun, Moon } from 'lucide-react'
import { buildWhatsAppUrl } from '../utils/whatsapp'
import { useSiteData } from '../context/SiteDataContext'

const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Navbar({ activeSection, theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { data } = useSiteData()
  const whatsappHref = buildWhatsAppUrl(
    data.contact.defaultWhatsappMessage,
    data.contact.whatsappUrl
  )

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [mobileOpen])

  const handleNavClick = (id) => {
    setMobileOpen(false)
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const isDark = theme === 'dark'

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'border-b border-[var(--border)] bg-[var(--glass)] backdrop-blur-xl py-3 sm:py-3.5'
            : 'bg-transparent py-4 sm:py-5'
        }`}
      >
        <div className="mx-auto flex max-w-7xl 2xl:max-w-[1440px] items-center justify-between gap-2 px-4 sm:px-6 md:px-8 lg:px-12">
          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault()
              handleNavClick('home')
            }}
            className="shrink-0 font-display text-base font-bold tracking-tight text-[var(--ink)] sm:text-xl"
          >
            {data.general.name}<span className="text-[var(--accent-text)]">.</span>
          </a>

          <nav className="hidden items-center gap-6 lg:gap-8 md:flex" aria-label="Primary Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeSection === link.id
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault()
                    handleNavClick(link.id)
                  }}
                  className={`relative text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                    isActive
                      ? 'text-[var(--ink)]'
                      : 'text-[var(--muted)] hover:text-[var(--ink)]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-dot"
                      className="absolute -bottom-1.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-[var(--accent)]"
                    />
                  )}
                </a>
              )
            })}
          </nav>

          <div className="flex items-center gap-2 sm:gap-3">
            {/* Theme Toggle Button (Always accessible on Desktop & Mobile) */}
            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-10 cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--pill-bg)] px-3 text-xs font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent-text)]"
            >
              {isDark ? (
                <Sun className="h-4 w-4 text-[var(--accent-text)]" />
              ) : (
                <Moon className="h-4 w-4 text-[var(--ink)]" />
              )}
              <span className="hidden text-[11px] tracking-[0.12em] uppercase sm:inline">
                {isDark ? 'LIGHT' : 'DARK'}
              </span>
            </button>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group hidden items-center gap-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--pill-bg)] px-4 py-2.5 text-xs font-semibold tracking-[0.14em] text-[var(--ink)] uppercase transition-all hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] md:inline-flex"
            >
              <span>LET&apos;S TALK</span>
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--pill-bg)] text-[var(--ink)] md:hidden"
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between overflow-y-auto bg-[var(--bg)] px-5 pt-24 pb-8 backdrop-blur-2xl sm:px-8 md:hidden"
          >
            <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
              {NAV_LINKS.map((link, idx) => {
                const isActive = activeSection === link.id
                return (
                  <motion.a
                    key={link.id}
                    href={`#${link.id}`}
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.05 * idx }}
                    onClick={(e) => {
                      e.preventDefault()
                      handleNavClick(link.id)
                    }}
                    className={`flex items-baseline justify-between border-b border-[var(--border)] pb-3.5 font-display text-2xl font-semibold tracking-tight sm:text-3xl ${
                      isActive ? 'text-[var(--accent-text)]' : 'text-[var(--ink)]'
                    }`}
                  >
                    <span>{link.label}</span>
                    <span className="text-xs font-normal tracking-[0.2em] text-[var(--muted)]">
                      0{idx + 1}
                    </span>
                  </motion.a>
                )
              })}
            </nav>

            <div className="mt-8 space-y-4">
              <a
                href={whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[var(--accent-ink)] uppercase"
              >
                <span>LET&apos;S TALK ON WHATSAPP</span>
                <ArrowUpRight className="h-4 w-4" />
              </a>
              <p className="text-center text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase">
                SAIM AMIN — VIDEO EDITOR &amp; AD SPECIALIST
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
