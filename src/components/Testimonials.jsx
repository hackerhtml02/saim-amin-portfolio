import { useSiteData } from '../context/SiteDataContext'

export default function Testimonials() {
  const { data } = useSiteData()
  if (!data.showTestimonials || !data.testimonials.length) return null

  return (
    <section className="border-t border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4 sm:mb-12">
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[var(--accent-text)] uppercase sm:mb-3">
              CLIENT FEEDBACK
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl">
              WORDS FROM COLLABORATORS.
            </h2>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {data.testimonials.map((item) => (
            <blockquote
              key={item.id}
              className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
            >
              <p className="text-base leading-relaxed text-[var(--ink-secondary)]">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 border-t border-[var(--border)] pt-4 text-xs tracking-[0.14em] text-[var(--muted)] uppercase">
                <strong className="text-[var(--ink)]">{item.author}</strong> — {item.role}
              </footer>
            </blockquote>
          ))}
        </div>
      </div>
    </section>
  )
}
