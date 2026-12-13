import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Film, Megaphone, Smartphone, Sparkles, Layers, Palette, Plus, Minus } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'

const ICON_MAP = {
  Film,
  Megaphone,
  Smartphone,
  Sparkles,
  Layers,
  Palette,
}

export default function Services() {
  const { data } = useSiteData()
  const servicesList = data.services
  const [expandedId, setExpandedId] = useState(servicesList[0]?.id || '01')

  const toggleService = (id) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section
      id="services"
      className="border-t border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col justify-between gap-4 sm:mb-14 sm:gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[var(--accent-text)] uppercase sm:mb-3">
              CAPABILITIES
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
              WHAT I BRING TO THE SCREEN.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--muted-strong)] sm:text-base">
            Focused creative production built to capture attention, elevate brand perception, and
            deliver polished visual stories.
          </p>
        </motion.div>

        <div className="border-t border-[var(--border)]">
          {servicesList.map((service) => {
            const Icon = ICON_MAP[service.iconName] || Film
            const isOpen = expandedId === service.id

            return (
              <div
                key={service.id}
                className="group border-b border-[var(--border)] transition-colors hover:bg-[var(--pill-bg)]"
              >
                <button
                  type="button"
                  onClick={() => toggleService(service.id)}
                  aria-expanded={isOpen}
                  className="flex w-full cursor-pointer items-start justify-between gap-4 py-6 text-left sm:items-center sm:gap-6 sm:py-8 lg:py-9"
                >
                  <div className="flex flex-1 flex-col gap-2.5 sm:flex-row sm:items-center sm:gap-8 lg:gap-10">
                    <span className="font-display text-xl font-semibold tabular-nums text-[var(--muted)] transition-colors group-hover:text-[var(--accent-text)] sm:w-16 sm:text-3xl">
                      {service.id}
                    </span>

                    <div className="flex-1">
                      <div className="flex items-center gap-2.5 sm:gap-3">
                        <Icon className="h-4 w-4 shrink-0 text-[var(--accent-text)]" />
                        <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--ink)] sm:text-2xl lg:text-3xl">
                          {service.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 max-w-2xl text-sm text-[var(--muted-strong)] sm:mt-2 sm:text-base">
                        {service.short}
                      </p>
                    </div>
                  </div>

                  <span
                    className={`mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      isOpen
                        ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]'
                        : 'border-[var(--border-strong)] text-[var(--ink)] group-hover:border-[var(--ink)]'
                    }`}
                  >
                    {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-7 sm:pl-24 lg:pl-26 sm:pb-8">
                        <p className="max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
                          {service.details}
                        </p>
                        <div className="mt-4 flex flex-wrap gap-2 sm:mt-5">
                          {service.deliverables.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1.5 text-[10px] font-medium tracking-[0.12em] text-[var(--muted-strong)] uppercase sm:px-3.5 sm:text-[11px]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
