import { motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Play } from 'lucide-react'
import { SITE_CONFIG } from '../data/services'

const HEADLINE_LINES = ['TURNING IDEAS INTO', 'VISUAL EXPERIENCES.']

export default function Hero() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-[var(--bg)] pt-24 pb-8 sm:pt-32 sm:pb-12"
    >
      {/* Subtle cinematic ambient backdrop */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
        <motion.div
          animate={{ scale: [1, 1.08, 1], opacity: [0.16, 0.24, 0.16] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-40 right-[-10%] h-[420px] w-[420px] rounded-full bg-[var(--accent)]/15 blur-[140px] sm:h-[520px] sm:w-[520px]"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1], opacity: [0.1, 0.18, 0.1] }}
          transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-48 left-[-10%] h-[380px] w-[380px] rounded-full bg-[var(--ink)]/5 blur-[140px] sm:h-[480px] sm:w-[480px]"
        />
        <div
          className="absolute inset-0 [mask-image:radial-gradient(ellipse_75%_65%_at_50%_40%,#000_60%,transparent_100%)]"
          style={{
            backgroundImage:
              'linear-gradient(to right, var(--grid-line) 1px, transparent 1px), linear-gradient(to bottom, var(--grid-line) 1px, transparent 1px)',
            backgroundSize: 'clamp(44px, 6vw, 80px) clamp(44px, 6vw, 80px)',
          }}
        />
      </div>

      <div className="relative z-10 mx-auto my-auto w-full max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Top bar: Role + Availability */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-4 sm:mb-8 sm:gap-4 sm:pb-5"
        >
          <p className="text-[11px] font-medium tracking-[0.18em] text-[var(--muted-strong)] uppercase sm:text-[13px] sm:tracking-[0.22em]">
            {SITE_CONFIG.name} — {SITE_CONFIG.role}
          </p>

          {SITE_CONFIG.availability.active && (
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--pill-bg)] px-3 py-1.5 sm:gap-2.5 sm:px-3.5">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
              </span>
              <span className="text-[10px] font-medium tracking-[0.14em] text-[var(--ink)] uppercase sm:text-[11px] sm:tracking-[0.16em]">
                {SITE_CONFIG.availability.label}
              </span>
            </div>
          )}
        </motion.div>

        {/* Oversized Editorial Heading - fluid clamp safe down to 320px */}
        <h1 className="font-display text-[clamp(2rem,8.4vw,6.75rem)] leading-[0.96] font-semibold tracking-[-0.035em] text-[var(--ink)]">
          {HEADLINE_LINES.map((line, i) => (
            <span key={line} className="block overflow-hidden pb-1">
              <motion.span
                initial={{ y: '105%', opacity: 0 }}
                animate={{ y: '0%', opacity: 1 }}
                transition={{
                  duration: 0.8,
                  delay: 0.25 + i * 0.12,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="block"
              >
                {i === 1 ? (
                  <>
                    VISUAL <span className="text-[var(--accent-text)]">EXPERIENCES.</span>
                  </>
                ) : (
                  line
                )}
              </motion.span>
            </span>
          ))}
        </h1>

        {/* Subheadline & CTAs */}
        <div className="mt-8 grid grid-cols-1 items-end gap-7 sm:mt-10 sm:gap-8 lg:grid-cols-12">
          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="max-w-xl text-sm leading-relaxed text-[var(--muted-strong)] sm:text-base md:text-lg lg:col-span-6"
          >
            I create powerful visual stories, engaging advertisements, and cinematic content that
            helps brands capture attention and connect with their audience.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
            className="flex flex-wrap items-center gap-3 sm:gap-4 lg:col-span-6 lg:justify-end"
          >
            <button
              type="button"
              onClick={() => scrollToSection('work')}
              className="group inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-3 rounded-full bg-[var(--accent)] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[var(--accent-ink)] uppercase transition-transform hover:scale-[1.02] active:scale-[0.99] sm:w-auto sm:px-7 sm:py-4"
            >
              <Play className="h-3.5 w-3.5 fill-current" />
              <span>EXPLORE MY WORK</span>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('contact')}
              className="group inline-flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--pill-bg)] px-6 py-3.5 text-xs font-semibold tracking-[0.16em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--ink)] sm:w-auto sm:px-7 sm:py-4"
            >
              <span>LET&apos;S WORK TOGETHER</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </motion.div>
        </div>
      </div>

      {/* Bottom Scroll Indicator & Discipline Tags */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.8 }}
        className="relative z-10 mx-auto mt-10 flex w-full max-w-7xl 2xl:max-w-[1440px] items-center justify-between px-4 sm:mt-12 sm:px-6 md:px-8 lg:px-12"
      >
        <div className="hidden items-center gap-4 text-[11px] tracking-[0.2em] text-[var(--muted)] uppercase md:flex lg:gap-6">
          <span>VIDEO EDITING</span>
          <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
          <span>CREATIVE ADS</span>
          <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
          <span>MOTION GRAPHICS</span>
          <span className="h-1 w-1 rounded-full bg-[var(--border-strong)]" />
          <span>COLOR GRADING</span>
        </div>

        <button
          type="button"
          onClick={() => scrollToSection('showreel')}
          className="ml-auto inline-flex min-h-[40px] cursor-pointer items-center gap-2.5 text-[11px] font-medium tracking-[0.22em] text-[var(--muted)] uppercase transition-colors hover:text-[var(--accent-text)]"
          aria-label="Scroll to showreel"
        >
          <span>SCROLL TO EXPLORE</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.span>
        </button>
      </motion.div>
    </section>
  )
}
