import { useRef, useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Volume2, VolumeX, Maximize } from 'lucide-react'
import { useSiteData } from '../context/SiteDataContext'
import { useResolvedMedia } from '../hooks/useResolvedMedia'

function formatTime(seconds) {
  if (!seconds || Number.isNaN(seconds)) return '0:00'
  const mins = Math.floor(seconds / 60)
  const secs = Math.floor(seconds % 60)
  return `${mins}:${String(secs).padStart(2, '0')}`
}

export default function VideoShowreel() {
  const { data } = useSiteData()
  const { general } = data
  const videoSrc = useResolvedMedia(general.showreelVideo)
  const posterSrc = useResolvedMedia(general.showreelPoster)

  const containerRef = useRef(null)
  const videoRef = useRef(null)
  const [isPlaying, setIsPlaying] = useState(false)
  const [isMuted, setIsMuted] = useState(true)
  const [progress, setProgress] = useState(0)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [isHovered, setIsHovered] = useState(false)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const onTimeUpdate = () => {
      setCurrentTime(video.currentTime)
      if (video.duration) {
        setProgress((video.currentTime / video.duration) * 100)
      }
    }

    const onLoadedMetadata = () => {
      setDuration(video.duration || 0)
    }

    const onEnded = () => {
      setIsPlaying(false)
    }

    video.addEventListener('timeupdate', onTimeUpdate)
    video.addEventListener('loadedmetadata', onLoadedMetadata)
    video.addEventListener('ended', onEnded)
    return () => {
      video.removeEventListener('timeupdate', onTimeUpdate)
      video.removeEventListener('loadedmetadata', onLoadedMetadata)
      video.removeEventListener('ended', onEnded)
    }
  }, [])

  const togglePlay = () => {
    const video = videoRef.current
    if (!video) return
    if (video.paused) {
      video.play().catch(() => {})
      setIsPlaying(true)
    } else {
      video.pause()
      setIsPlaying(false)
    }
  }

  const toggleMute = () => {
    const video = videoRef.current
    if (!video) return
    video.muted = !video.muted
    setIsMuted(video.muted)
  }

  const handleSeek = (e) => {
    const video = videoRef.current
    if (!video || !video.duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width))
    video.currentTime = ratio * video.duration
  }

  const handleFullscreen = () => {
    const el = containerRef.current
    if (!el) return
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {})
    } else if (el.requestFullscreen) {
      el.requestFullscreen().catch(() => {})
    } else if (videoRef.current?.webkitEnterFullscreen) {
      videoRef.current.webkitEnterFullscreen()
    }
  }

  return (
    <section
      id="showreel"
      className="border-t border-[var(--border)] bg-[var(--bg)] py-16 sm:py-24 lg:py-32"
    >
      <div className="mx-auto max-w-7xl 2xl:max-w-[1440px] px-4 sm:px-6 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
          className="mb-8 flex flex-col justify-between gap-4 sm:mb-12 sm:gap-6 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-2 text-xs font-medium tracking-[0.22em] text-[var(--accent-text)] uppercase sm:mb-3">
              FEATURED SHOWREEL
            </p>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-[var(--ink)] sm:text-5xl lg:text-6xl">
              {general.showreelTitle}
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--muted-strong)] sm:text-base">
            {general.showreelDescription}
          </p>
        </motion.div>

        <motion.div
          ref={containerRef}
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.8 }}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="group relative aspect-video w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[#080808] sm:rounded-2xl"
        >
          <video
            ref={videoRef}
            src={videoSrc}
            poster={posterSrc}
            muted={isMuted}
            playsInline
            preload="metadata"
            onClick={togglePlay}
            className="h-full w-full cursor-pointer object-cover"
          />

          {/* Center Play Overlay when paused */}
          {!isPlaying && (
            <button
              type="button"
              onClick={togglePlay}
              aria-label="Play showreel"
              className="absolute inset-0 flex cursor-pointer items-center justify-center bg-black/35 transition-colors hover:bg-black/25"
            >
              <span className="flex h-14 w-14 items-center justify-center rounded-full border border-white/25 bg-[#080808]/75 text-[#F5F5F3] backdrop-blur-md transition-transform duration-300 group-hover:scale-110 group-hover:border-[#C8FF00] group-hover:text-[#C8FF00] sm:h-20 sm:w-20 lg:h-24 lg:w-24">
                <Play className="ml-0.5 h-5 w-5 fill-current sm:ml-1 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
              </span>
            </button>
          )}

          {/* Custom Controls Bar */}
          <div
            className={`absolute right-0 bottom-0 left-0 bg-gradient-to-t from-black/90 via-black/55 to-transparent px-3 pt-8 pb-3 transition-opacity duration-300 sm:px-6 sm:pt-12 sm:pb-5 ${
              isPlaying && !isHovered ? 'opacity-0 sm:group-hover:opacity-100' : 'opacity-100'
            }`}
          >
            {/* Interactive Progress Bar */}
            <div
              role="slider"
              tabIndex={0}
              aria-label="Video progress"
              aria-valuemin={0}
              aria-valuemax={100}
              aria-valuenow={Math.round(progress)}
              onClick={handleSeek}
              className="mb-2.5 h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-white/20 sm:mb-3.5"
            >
              <div
                className="h-full bg-[#C8FF00] transition-all duration-100"
                style={{ width: `${progress}%` }}
              />
            </div>

            <div className="flex items-center justify-between gap-2 sm:gap-4">
              <div className="flex items-center gap-2 sm:gap-4">
                <button
                  type="button"
                  onClick={togglePlay}
                  aria-label={isPlaying ? 'Pause showreel' : 'Play showreel'}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-[#F5F5F3] transition-colors hover:bg-[#C8FF00] hover:text-[#080808]"
                >
                  {isPlaying ? (
                    <Pause className="h-4 w-4 fill-current" />
                  ) : (
                    <Play className="ml-0.5 h-4 w-4 fill-current" />
                  )}
                </button>

                <button
                  type="button"
                  onClick={toggleMute}
                  aria-label={isMuted ? 'Unmute showreel' : 'Mute showreel'}
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-[#F5F5F3] transition-colors hover:bg-white/20"
                >
                  {isMuted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
                </button>

                <span className="text-[11px] font-medium tabular-nums text-[#D4D4D8] sm:text-xs">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden text-[11px] tracking-[0.18em] text-[#A1A1AA] uppercase sm:inline">
                  REEL PREVIEW — SAIM AMIN
                </span>
                <button
                  type="button"
                  onClick={handleFullscreen}
                  aria-label="Toggle fullscreen"
                  className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/10 text-[#F5F5F3] transition-colors hover:bg-white/20"
                >
                  <Maximize className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
