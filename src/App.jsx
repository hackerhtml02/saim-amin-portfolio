import { useState } from 'react'
import { MotionConfig } from 'framer-motion'
import { useActiveSection } from './hooks/useActiveSection'
import { useTheme } from './hooks/useTheme'
import Preloader from './components/Preloader'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import VideoShowreel from './components/VideoShowreel'
import PortfolioGrid from './components/PortfolioGrid'
import Services from './components/Services'
import About from './components/About'
import Process from './components/Process'
import WhyWorkWithMe from './components/WhyWorkWithMe'
import Testimonials from './components/Testimonials'
import Contact from './components/Contact'
import Footer from './components/Footer'
import NotFound from './components/NotFound'

const SECTION_IDS = ['home', 'showreel', 'work', 'services', 'about', 'process', 'contact']

export default function App() {
  const [preloaderDone, setPreloaderDone] = useState(false)
  const activeSection = useActiveSection(SECTION_IDS)
  const { theme, toggleTheme } = useTheme()

  const pathname = typeof window !== 'undefined' ? window.location.pathname : '/'
  const isKnownRoute = pathname === '/' || pathname === '/index.html'

  if (!isKnownRoute) {
    return <NotFound />
  }

  return (
    <MotionConfig reducedMotion="user">
      {!preloaderDone && <Preloader onComplete={() => setPreloaderDone(true)} />}

      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <Navbar activeSection={activeSection} theme={theme} onToggleTheme={toggleTheme} />

        <main>
          <Hero />
          <VideoShowreel />
          <PortfolioGrid />
          <Services />
          <About />
          <Process />
          <WhyWorkWithMe />
          <Testimonials />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  )
}
