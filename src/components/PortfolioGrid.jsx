import { useState, useMemo, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Play, ArrowUpRight } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { useResolvedMedia } from '../hooks/useResolvedMedia'
import VideoModal from './VideoModal'

function PortfolioCard({ item, onSelect, spanClass }) {
  const previewRef = useRef(null)
  const [hovering, setHovering] = useState(false)
  const videoSrc = useResolvedMedia(item.video)
  const posterSrc = useResolvedMedia(item.poster)

  const handleMouseEnter = () => {
    setHovering(true)
    const v = previewRef.current
    if (v) {
      v.play().catch(() => {})
    }
  }

  const handleMouseLeave = () => {
    setHovering(false)
    const v = previewRef.current
    if (v) {
      v.pause()
      v.currentTime = 0
    }
  }

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={`group flex flex-col ${spanClass}`}
    >
      <button
        type="button"
        onClick={() => onSelect(item)}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className={`relative w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border)] bg-[#111111] text-left transition-colors duration-300 group-hover:border-[var(--border-strong)] ${
          item.orientation === 'portrait'
            ? 'aspect-[4/5] max-h-[440px] sm:max-h-[540px]'
            : 'aspect-video'
        }`}
        aria-label={`Watch ${item.title}`}
      >
        {posterSrc ? (
          <img
            src={posterSrc}
            alt={item.title}
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04] ${
              hovering ? 'opacity-0' : 'opacity-100'
            }`}
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-[#141414] text-xs tracking-[0.18em] text-[#8E8E93] uppercase">
            VIDEO PREVIEW
          </div>
        )}

        <video
          ref={previewRef}
          src={videoSrc}
          poster={posterSrc || undefined}
          muted
          loop
          playsInline
          preload="none"
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
            hovering ? 'opacity-100' : 'opacity-0'
          }`}
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-95" />

        <div className="pointer-events-none absolute top-3 right-3 left-3 flex items-center justify-between gap-2 sm:top-4 sm:right-4 sm:left-4">
          <span className="rounded-full border border-white/15 bg-[#080808]/75 px-2.5 py-1 text-[10px] font-semibold tracking-[0.16em] text-[#F5F5F3] uppercase backdrop-blur-md sm:px-3">
            {item.category}
          </span>
          <span className="rounded-full border border-white/15 bg-[#080808]/75 px-2.5 py-1 text-[10px] font-medium tabular-nums text-[#D4D4D8] backdrop-blur-md">
            {item.duration}
          </span>
        </div>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
          <span className="flex h-12 w-12 items-center justify-center rounded-full border border-white/25 bg-[#080808]/75 text-[#F5F5F3] backdrop-blur-md transition-all duration-300 group-hover:scale-110 group-hover:border-[#C8FF00] group-hover:bg-[#C8FF00] group-hover:text-[#080808] sm:h-14 sm:w-14">
            <Play className="ml-0.5 h-5 w-5 fill-current" />
          </span>
        </div>

        <div className="pointer-events-none absolute right-3 bottom-3 left-3 flex items-end justify-between gap-4 sm:right-4 sm:bottom-4 sm:left-4">
          <span className="font-display text-xs tracking-[0.2em] text-[#C8FF00]">
            PROJECT {item.number}
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-medium tracking-[0.14em] text-white/80 uppercase opacity-0 transition-opacity duration-300 group-hover:opacity-100">
            WATCH <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>

      <div className="mt-3.5 flex flex-col gap-1 sm:mt-4 sm:gap-1.5">
        <h3 className="font-display text-lg font-semibold tracking-tight text-[var(--ink)] transition-colors group-hover:text-[var(--accent-text)] sm:text-xl">
          {item.title}
        </h3>
        <p className="line-clamp-2 text-sm leading-relaxed text-[var(--muted)]">
          {item.description}
        </p>
      </div>
    </motion.article>
  )
}

export default function PortfolioGrid() {
  const { data } = useSiteData()
  const { portfolio, categories } = data
  const [activeCategory, setActiveCategory] = useState('ALL')
  const [selectedItem, setSelectedItem] = useState(null)

  const availableCategories = useMemo(() => {
    const present = new Set(portfolio.map((i) => i.category))
    const allCats = ['ALL', ...categories]
    return allCats.filter((cat) => cat === 'ALL' || present.has(cat))
  }, [portfolio, categories])

  const filteredItems = useMemo(() => {
    if (activeCategory === 'ALL') return portfolio
    return portfolio.filter((item) => item.category === activeCategory)
  }, [activeCategory, portfolio])

  const getSpanClass = (index, total) => {
    if (activeCategory !== 'ALL' || total <= 2) {
      return 'lg:col-span-6'
    }
    if (index === 0) return 'lg:col-span-7'
    if (index === 1) return 'lg:col-span-5'
    if (index === 2) return 'lg:col-span-6'
    if (index === 3) return 'lg:col-span-6'
    return 'lg:col-span-8 lg:col-start-3'
  }

  return (
    <section
      id="work"
      className="border-t border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 sm:gap-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[var(--accent-text)] uppercase sm:mb-3">
              SELECTED WORK
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
              CRAFTED FOR ATTENTION.
            </h2>
          </div>

          <div
            className="flex flex-wrap items-center gap-2"
            role="tablist"
            aria-label="Portfolio categories"
          >
            {availableCategories.map((cat) => {
              const isActive = activeCategory === cat
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(cat)}
                  className={`min-h-[38px] cursor-pointer rounded-full px-3.5 py-2 text-[10px] font-semibold tracking-[0.14em] uppercase transition-all sm:px-4 sm:text-[11px] sm:tracking-[0.16em] ${
                    isActive
                      ? 'bg-[var(--accent)] text-[var(--accent-ink)]'
                      : 'border border-[var(--border)] bg-[var(--pill-bg)] text-[var(--muted-strong)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                  }`}
                >
                  {cat}
                </button>
              )
            })}
          </div>
        </motion.div>

        <motion.div
          layout
          className="grid grid-cols-1 gap-x-6 gap-y-10 sm:gap-x-8 sm:gap-y-12 md:grid-cols-2 lg:grid-cols-12"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, idx) => (
              <PortfolioCard
                key={item.id}
                item={item}
                onSelect={setSelectedItem}
                spanClass={getSpanClass(idx, filteredItems.length)}
              />
            ))}
          </AnimatePresence>
        </motion.div>

        <div className="mt-12 flex justify-center border-t border-[var(--border)] pt-8 sm:mt-16 sm:pt-10">
          {activeCategory !== 'ALL' ? (
            <button
              type="button"
              onClick={() => setActiveCategory('ALL')}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-3 text-xs font-semibold tracking-[0.16em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent-text)] hover:text-[var(--accent-text)] sm:px-7 sm:py-3.5"
            >
              VIEW ALL PROJECTS ({portfolio.length})
            </button>
          ) : (
            <a
              href="#contact"
              onClick={(e) => {
                e.preventDefault()
                document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-strong)] px-6 py-3 text-center text-[11px] font-semibold tracking-[0.14em] text-[var(--ink)] uppercase transition-colors hover:border-[var(--accent-text)] hover:text-[var(--accent-text)] sm:px-7 sm:py-3.5 sm:text-xs sm:tracking-[0.16em]"
            >
              <span>REQUEST CUSTOM SHOWREEL OR AD PROJECT</span>
              <ArrowUpRight className="h-4 w-4 shrink-0" />
            </a>
          )}
        </div>
      </div>

      <VideoModal
        item={selectedItem}
        items={filteredItems}
        onClose={() => setSelectedItem(null)}
        onNavigate={(nextItem) => setSelectedItem(nextItem)}
      />
    </section>
  )
}
