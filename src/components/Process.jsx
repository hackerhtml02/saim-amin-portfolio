import { useEffect, useRef } from 'react'
import { motion } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { processSteps } from '../data/services'

gsap.registerPlugin(ScrollTrigger)

export default function Process() {
  const sectionRef = useRef(null)
  const lineRef = useRef(null)

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced || !lineRef.current || !sectionRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        lineRef.current,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 70%',
            end: 'bottom 65%',
            scrub: 0.6,
          },
        }
      )
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      id="process"
      className="border-t border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-12 flex flex-col justify-between gap-4 sm:mb-16 sm:gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[var(--accent-text)] uppercase sm:mb-3">
              CREATIVE PROCESS
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
              FROM RAW FOOTAGE TO FINAL CUT.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--muted-strong)] sm:text-base">
            A structured five-stage workflow designed for clarity, creative precision, and
            consistent quality.
          </p>
        </motion.div>

        <div className="relative mb-10 hidden h-[1px] w-full bg-[var(--border)] lg:block">
          <div
            ref={lineRef}
            className="h-full origin-left bg-[var(--accent)]"
            style={{ transform: 'scaleX(0)' }}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-5">
          {processSteps.map((step, idx) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.55, delay: idx * 0.08 }}
              className="group relative flex flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors hover:border-[var(--border-strong)] sm:p-6"
            >
              <div>
                <div className="mb-5 flex items-center justify-between sm:mb-6">
                  <span className="font-display text-2xl font-semibold tabular-nums text-[var(--accent-text)] sm:text-3xl">
                    {step.number}
                  </span>
                  <span className="h-2 w-2 rounded-full bg-[var(--border-strong)] transition-colors group-hover:bg-[var(--accent)]" />
                </div>
                <h3 className="font-display text-base font-semibold tracking-tight text-[var(--ink)] sm:text-lg">
                  {step.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted-strong)] sm:mt-3">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
