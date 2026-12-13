import { motion } from 'framer-motion'
import { whyWorkWithMe } from '../data/services'

export default function WhyWorkWithMe() {
  return (
    <section className="border-t border-[var(--border)] bg-[var(--bg-alt)] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-4 lg:sticky lg:top-28 lg:self-start"
          >
            <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[var(--accent-text)] uppercase sm:mb-3">
              WHY WORK WITH ME
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-4xl lg:text-5xl">
              BUILT FOR IMPACT, NOT TEMPLATES.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--muted-strong)] sm:mt-5 sm:text-base">
              Every project is crafted around your brand identity, audience psychology, and platform
              requirements.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--border)] sm:grid-cols-2 lg:col-span-8">
            {whyWorkWithMe.map((item, idx) => (
              <motion.div
                key={item.index}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.05 }}
                className="flex flex-col justify-between bg-[var(--bg-alt)] p-6 transition-colors hover:bg-[var(--surface)] sm:p-8"
              >
                <span className="font-display text-xs font-semibold tracking-[0.2em] text-[var(--accent-text)]">
                  {item.index}
                </span>
                <div className="mt-6 sm:mt-8">
                  <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--ink)] sm:text-xl">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--muted-strong)] sm:mt-2.5">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
