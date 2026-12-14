import { useState } from 'react'
import { LazyMotion, MotionConfig, domAnimation } from 'framer-motion'
import { Cursor, SmoothScroll } from './ui/motion'
import Preloader from './components/Preloader'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Marquee from './components/Marquee'
import About from './components/About'
import Expertise from './components/Expertise'
import Experience from './components/Experience'
import Realisations from './components/Realisations'
import Projects from './components/Projects'
import { Stack, Education } from './components/Stack'
import Contact from './components/Contact'

export default function App() {
  // Skip the intro for reduced-motion users and on repeat visits in the same session.
  const [ready, setReady] = useState(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return true
    try { return sessionStorage.getItem('intro-seen') === '1' } catch { return false }
  })
  const done = () => {
    try { sessionStorage.setItem('intro-seen', '1') } catch { /* storage unavailable */ }
    setReady(true)
  }

  return (
    <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        {!ready && <Preloader onDone={done} />}
        <Cursor />
        <div className="grain" aria-hidden="true" />
        <Nav ready={ready} />
        <main>
          <Hero ready={ready} />
          <Marquee />
          <About />
          <Expertise />
          <Experience />
          <Realisations />
          <Projects />
          <Stack />
          <Education />
        </main>
        <Contact />
      </SmoothScroll>
    </MotionConfig>
    </LazyMotion>
  )
}
