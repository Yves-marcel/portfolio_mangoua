import { useEffect, useState } from 'react'
import { AnimatePresence, m, useMotionValueEvent, useScroll, useSpring } from 'framer-motion'
import { NAV, LINKS } from '../data'
import { EASE, EASE_OUT, RollButton, useLenis, useScrollTo } from '../ui/motion'

export default function Nav({ ready }) {
  const { scrollY, scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const [hidden, setHidden] = useState(false)
  const [solid, setSolid] = useState(false)
  const [open, setOpen] = useState(false)
  const go = useScrollTo()
  const lenis = useLenis()

  useMotionValueEvent(scrollY, 'change', v => {
    const prev = scrollY.getPrevious() ?? 0
    setHidden(v > prev && v > 400 && !open)
    setSolid(v > 40)
  })

  useEffect(() => {
    if (open) lenis?.stop(); else lenis?.start()
    const k = e => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, lenis])

  const click = (h, e) => { setOpen(false); setTimeout(() => go(h), open ? 500 : 0); e.preventDefault() }

  return (
    <>
      <m.div className="progress" style={{ scaleX: progress }} />
      <m.nav
        className={`nav ${solid ? 'solid' : ''}`}
        aria-label="Navigation principale"
        initial={{ y: -100 }}
        animate={{ y: ready && !hidden ? 0 : -100 }}
        transition={{ duration: 0.8, ease: EASE_OUT }}
      >
        <div className="wrap nav-in">
          <a className="logo" href="#top" onClick={e => click('#top', e)}>
            <span>Yves-Marcel</span><b>.</b>
          </a>
          <div className="links">
            {NAV.slice(0, 5).map(([l, h]) => (
              <a key={h} href={h} onClick={e => click(h, e)} className="ulink">{l}</a>
            ))}
          </div>
          <div className="nav-cta">
            <RollButton href="#contact" onClick={e => click('#contact', e)} icon="">Me contacter</RollButton>
          </div>
          <button className={`burger ${open ? 'x' : ''}`} onClick={() => setOpen(o => !o)} aria-expanded={open} aria-label="Menu">
            <i /><i />
          </button>
        </div>
      </m.nav>

      <AnimatePresence>
        {open && (
          <m.div
            className="menu"
            initial={{ clipPath: 'inset(0 0 100% 0)' }}
            animate={{ clipPath: 'inset(0 0 0% 0)' }}
            exit={{ clipPath: 'inset(0 0 100% 0)' }}
            transition={{ duration: 0.8, ease: EASE }}
          >
            <div className="wrap menu-in">
              <ul>
                {NAV.map(([l, h], i) => (
                  <li key={h}>
                    <m.a
                      href={h}
                      onClick={e => click(h, e)}
                      initial={{ y: '110%' }}
                      animate={{ y: 0 }}
                      exit={{ y: '110%' }}
                      transition={{ duration: 0.7, ease: EASE_OUT, delay: 0.25 + i * 0.05 }}
                    >
                      <small>0{i + 1}</small>{l}
                    </m.a>
                  </li>
                ))}
              </ul>
              <m.div className="menu-foot" initial={{ opacity: 0 }} animate={{ opacity: 1, transition: { delay: 0.6 } }} exit={{ opacity: 0 }}>
                <a href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
                <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn ↗</a>
                <a href={LINKS.github} target="_blank" rel="noopener noreferrer">GitHub ↗</a>
              </m.div>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </>
  )
}
