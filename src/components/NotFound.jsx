import { ArrowLeft } from 'lucide-react'

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg)] px-6 text-center">
      <p className="text-xs font-medium tracking-[0.24em] text-[var(--accent-text)] uppercase">
        ERROR 404
      </p>
      <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[var(--ink)] sm:text-7xl">
        FRAME NOT FOUND.
      </h1>
      <p className="mt-4 max-w-md text-sm leading-relaxed text-[var(--muted-strong)]">
        The page you&apos;re looking for doesn&apos;t exist or has been moved. Return to the main
        portfolio reel.
      </p>
      <a
        href="/"
        className="mt-8 inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3.5 text-xs font-bold tracking-[0.16em] text-[var(--accent-ink)] uppercase transition-transform hover:scale-[1.02]"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>BACK TO PORTFOLIO</span>
      </a>
    </main>
  )
}
