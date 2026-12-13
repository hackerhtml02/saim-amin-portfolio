import { ArrowUp, ArrowUpRight, Lock } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { buildWhatsAppUrl } from '../utils/whatsapp'

const FOOTER_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'work', label: 'Work' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export default function Footer({ onOpenAdmin }) {
  const { data } = useSiteData()

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const scrollToSection = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  const whatsappHref = buildWhatsAppUrl(
    data.contact.defaultWhatsappMessage,
    data.contact.whatsappUrl
  )

  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)] py-10 sm:py-16">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="flex flex-col justify-between gap-8 border-b border-[var(--border)] pb-8 sm:pb-10 md:flex-row md:items-center">
          <div>
            <p className="font-display text-xl font-bold tracking-tight text-[var(--ink)]">
              {data.general.name}
              <span className="text-[var(--accent-text)]">.</span>
            </p>
            <p className="mt-1 text-xs tracking-[0.18em] text-[var(--muted)] uppercase">
              {data.general.role}
            </p>
          </div>

          <nav className="flex flex-wrap items-center gap-5 sm:gap-6" aria-label="Footer Navigation">
            {FOOTER_LINKS.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault()
                  scrollToSection(link.id)
                }}
                className="text-xs font-medium tracking-[0.16em] text-[var(--muted-strong)] uppercase transition-colors hover:text-[var(--ink)]"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <a
            href={whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] w-fit items-center gap-1.5 rounded-full border border-[var(--border-strong)] px-4 py-2 text-xs font-semibold tracking-[0.14em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent-text)] hover:text-[var(--accent-text)]"
          >
            <span>WHATSAPP</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:mt-8 sm:flex-row sm:items-center">
          <p className="text-xs text-[var(--muted)]">
            &copy; 2026 {data.general.name}. All Rights Reserved.
          </p>

          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={onOpenAdmin}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-[11px] font-medium tracking-[0.16em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--ink)]"
            >
              <Lock className="h-3 w-3" />
              <span>ADMIN</span>
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex min-h-[36px] cursor-pointer items-center gap-2 text-xs font-medium tracking-[0.18em] text-[var(--muted-strong)] uppercase transition-colors hover:text-[var(--accent-text)]"
            >
              <span>BACK TO TOP</span>
              <ArrowUp className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  )
}
