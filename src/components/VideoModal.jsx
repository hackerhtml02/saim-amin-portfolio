import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, ChevronLeft, ChevronRight, Volume2, VolumeX, Maximize } from 'lucide-react'
import { useResolvedMedia } from '../hooks/useResolvedMedia'

export default function VideoModal({ item, items, onClose, onNavigate }) {
  const videoRef = useRef(null)
  const [isMuted, setIsMuted] = useState(false)
  const videoSrc = useResolvedMedia(item?.video)
  const posterSrc = useResolvedMedia(item?.poster)

  useEffect(() => {
    if (!item) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight' && items.length > 1) {
        const idx = items.findIndex((p) => p.id === item.id)
        onNavigate(items[(idx + 1) % items.length])
      } else if (e.key === 'ArrowLeft' && items.length > 1) {
        const idx = items.findIndex((p) => p.id === item.id)
        onNavigate(items[(idx - 1 + items.length) % items.length])
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [item, items, onClose, onNavigate])

  const currentIndex = item ? items.findIndex((p) => p.id === item.id) : -1

  const handlePrev = (e) => {
    e.stopPropagation()
    if (items.length <= 1) return
    onNavigate(items[(currentIndex - 1 + items.length) % items.length])
  }

  const handleNext = (e) => {
    e.stopPropagation()
    if (items.length <= 1) return
    onNavigate(items[(currentIndex + 1) % items.length])
  }

  const toggleMute = () => {
    if (!videoRef.current) return
    videoRef.current.muted = !videoRef.current.muted
    setIsMuted(videoRef.current.muted)
  }

  const requestFullscreen = () => {
    const v = videoRef.current
    if (!v) return
    if (v.requestFullscreen) {
      v.requestFullscreen().catch(() => {})
    } else if (v.webkitEnterFullscreen) {
      v.webkitEnterFullscreen()
    }
  }

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          key="video-modal"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/90 p-3 backdrop-blur-xl sm:p-6 md:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/15 bg-[#111111] shadow-2xl sm:rounded-2xl"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 px-3.5 py-3 sm:px-6 sm:py-3.5">
              <div className="flex min-w-0 items-center gap-2 sm:gap-3">
                <span className="shrink-0 font-display text-xs font-semibold tracking-[0.2em] text-[#C8FF00]">
                  {item.number}
                </span>
                <span className="text-white/20">/</span>
                <h3 className="font-display truncate text-xs font-semibold text-[#F5F5F3] sm:text-base">
                  {item.title}
                </h3>
                <span className="hidden shrink-0 rounded-full border border-white/15 px-2.5 py-0.5 text-[10px] tracking-[0.16em] text-[#A1A1AA] uppercase sm:inline-block">
                  {item.category}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute video' : 'Mute video'}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#F5F5F3] transition-colors hover:border-white/30"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  onClick={requestFullscreen}
                  aria-label="Fullscreen video"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/10 bg-white/5 text-[#F5F5F3] transition-colors hover:border-white/30"
                >
                  <Maximize className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close modal"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/10 text-[#F5F5F3] transition-colors hover:bg-[#C8FF00] hover:text-[#080808]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="relative flex flex-1 items-center justify-center bg-black">
              <video
                key={item.id}
                ref={videoRef}
                src={videoSrc}
                poster={posterSrc || undefined}
                controls
                autoPlay
                muted={isMuted}
                playsInline
                className="max-h-[62dvh] w-full object-contain sm:max-h-[68dvh]"
              />
            </div>

            <div className="flex flex-col justify-between gap-3 border-t border-white/10 px-3.5 py-3.5 sm:flex-row sm:items-center sm:gap-4 sm:px-6 sm:py-4">
              <p className="max-w-2xl text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                {item.description}
              </p>

              {items.length > 1 && (
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous project"
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F3] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>PREV</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next project"
                    className="inline-flex min-h-[38px] cursor-pointer items-center gap-1 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-[#F5F5F3] transition-colors hover:border-[#C8FF00] hover:text-[#C8FF00]"
                  >
                    <span>NEXT</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
