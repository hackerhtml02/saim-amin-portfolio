import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0)
  const [visible, setVisible] = useState(true)
  const shouldReduceMotion = useReducedMotion()

  useEffect(() => {
    if (shouldReduceMotion) {
      const t = setTimeout(() => {
        setProgress(100)
        setVisible(false)
        onComplete?.()
      }, 150)
      return () => clearTimeout(t)
    }

    const start = performance.now()
    const duration = 900
    let rafId

    const tick = (now) => {
      const elapsed = now - start
      const pct = Math.min(100, Math.round((elapsed / duration) * 100))
      setProgress(pct)
      if (pct < 100) {
        rafId = requestAnimationFrame(tick)
      } else {
        setTimeout(() => {
          setVisible(false)
          onComplete?.()
        }, 220)
      }
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [onComplete, shouldReduceMotion])

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="preloader"
          initial={{ opacity: 1 }}
          exit={{ y: '-100%', transition: { duration: 0.65, ease: [0.76, 0, 0.24, 1] } }}
          className="fixed inset-0 z-[100] flex flex-col justify-between bg-[var(--bg)] px-5 py-6 sm:px-12 sm:py-10"
          aria-hidden="true"
        >
          <div className="flex items-center justify-between text-[10px] tracking-[0.22em] text-[var(--muted)] uppercase sm:text-xs">
            <span>SAIM AMIN STUDIO</span>
            <span>PORTFOLIO // 2026</span>
          </div>

          <div className="my-auto flex flex-col gap-4">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45 }}
              className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl md:text-6xl"
            >
              SAIM AMIN<span className="text-[var(--accent-text)]">.</span>
            </motion.div>
            <div className="h-[1px] w-full max-w-md overflow-hidden bg-[var(--border)]">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          <div className="flex items-end justify-between gap-4">
            <span className="text-[10px] tracking-[0.18em] text-[var(--muted)] uppercase sm:text-xs">
              LOADING VISUAL EXPERIENCE
            </span>
            <span className="font-display text-2xl font-semibold tabular-nums text-[var(--ink)] sm:text-4xl">
              {String(progress).padStart(3, '0')}%
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
