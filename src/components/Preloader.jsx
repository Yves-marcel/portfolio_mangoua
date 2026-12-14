import { useEffect, useState } from 'react'
import { animate, m } from 'framer-motion'
import { EASE } from '../ui/motion'

const WORDS = ['Analyse', 'Conception', 'Développement', 'Déploiement', 'Yves-Marcel']

export default function Preloader({ onDone }) {
  const [n, setN] = useState(0)
  const [w, setW] = useState(0)
  const [exit, setExit] = useState(false)

  useEffect(() => {
    document.documentElement.style.overflow = 'hidden'
    const c = animate(0, 100, {
      duration: 2.4,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: v => { setN(Math.round(v)); setW(Math.min(WORDS.length - 1, Math.floor(v / (100 / WORDS.length)))) },
      onComplete: () => setTimeout(() => setExit(true), 250),
    })
    return () => c.stop()
  }, [])

  return (
    <m.div
      className="preloader"
      initial={{ y: 0 }}
      animate={exit ? { y: '-100%' } : { y: 0 }}
      transition={{ duration: 1.1, ease: EASE }}
      onAnimationComplete={() => { if (exit) { document.documentElement.style.overflow = ''; onDone() } }}
      aria-hidden="true"
    >
      <div className="pl-word">
        <m.span key={w} initial={{ y: '100%', opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}>
          <i />{WORDS[w]}
        </m.span>
      </div>
      <div className="pl-bottom">
        <span className="pl-label">Portfolio — 2026</span>
        <span className="pl-num">{String(n).padStart(3, '0')}</span>
      </div>
      <div className="pl-bar"><m.i style={{ scaleX: n / 100 }} /></div>
      <m.svg className="pl-curve" viewBox="0 0 1000 100" preserveAspectRatio="none">
        <m.path
          fill="#060a1f"
          initial={{ d: 'M0 0 L1000 0 L1000 0 Q500 0 0 0 Z' }}
          animate={exit ? { d: 'M0 0 L1000 0 L1000 0 Q500 100 0 0 Z' } : {}}
          transition={{ duration: 1.1, ease: EASE }}
        />
      </m.svg>
    </m.div>
  )
}
