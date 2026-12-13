import { motion } from 'framer-motion'
import { Clapperboard, ArrowUpRight } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { useResolvedMedia } from '../hooks/useResolvedMedia'

export default function About() {
  const { data } = useSiteData()
  const { general } = data
  const portraitSrc = useResolvedMedia(general.aboutPortrait)

  return (
    <section
      id="about"
      className="border-t border-[var(--border)] bg-[var(--bg-alt)] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.7 }}
            className="mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none"
          >
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              {portraitSrc ? (
                <img
                  src={portraitSrc}
                  alt={general.name}
                  className="h-full w-full object-cover"
                />
              ) : (
                <>
                  <div
                    className="absolute inset-0"
                    style={{
                      background:
                        'radial-gradient(circle at 30% 25%, rgba(180,232,0,0.16), transparent 55%)',
                    }}
                  />
                  <div className="relative flex h-full flex-col justify-between p-5 sm:p-8">
                    <div className="flex items-center justify-between text-[10px] tracking-[0.2em] text-[var(--muted)] uppercase sm:text-[11px]">
                      <span>PROFILE PORTRAIT</span>
                      <span>{general.name}</span>
                    </div>

                    <div className="my-auto flex flex-col items-center text-center">
                      <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--pill-bg)] sm:h-20 sm:w-20">
                        <Clapperboard className="h-7 w-7 text-[var(--accent-text)] sm:h-8 sm:w-8" />
                      </div>
                      <p className="font-display text-lg font-medium text-[var(--ink)]">
                        {general.name}
                      </p>
                      <p className="mt-1 text-[11px] tracking-[0.16em] text-[var(--muted)] uppercase sm:text-xs">
                        {general.role}
                      </p>
                    </div>

                    <div className="border-t border-[var(--border)] pt-4 text-center text-[10px] tracking-[0.14em] text-[var(--muted)] sm:text-[11px]">
                      PORTRAIT PLACEHOLDER — UPLOAD IN ADMIN PANEL
                    </div>
                  </div>
                </>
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
            <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[var(--accent-text)] uppercase sm:mb-3">
              ABOUT {general.name}
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
              {general.aboutHeading}
            </h2>

            <p className="mt-6 text-sm leading-relaxed text-[var(--ink-secondary)] sm:mt-7 sm:text-base md:text-lg">
              {general.aboutBio}
            </p>

            <div className="mt-8 grid grid-cols-1 gap-6 border-t border-[var(--border)] pt-7 sm:mt-10 sm:grid-cols-2 sm:gap-8 sm:pt-8">
              <div>
                <h3 className="font-display text-xs font-semibold tracking-[0.16em] text-[var(--ink)] uppercase sm:text-sm">
                  EDITING PHILOSOPHY
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-strong)] sm:mt-3">
                  {general.aboutPhilosophy}
                </p>
              </div>
              <div>
                <h3 className="font-display text-xs font-semibold tracking-[0.16em] text-[var(--ink)] uppercase sm:text-sm">
                  CREATIVE APPROACH
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-strong)] sm:mt-3">
                  {general.aboutApproach}
                </p>
              </div>
            </div>

            <div className="mt-8 sm:mt-10">
              <a
                href="#contact"
                onClick={(e) => {
                  e.preventDefault()
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }}
                className="group inline-flex min-h-[40px] items-center gap-2 text-xs font-semibold tracking-[0.18em] text-[var(--accent-text)] uppercase"
              >
                <span>DISCUSS YOUR NEXT PROJECT</span>
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
