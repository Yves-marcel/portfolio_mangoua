import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { AnimatePresence, m, useScroll, useSpring, useTransform } from 'framer-motion'
import { SITES } from '../data'
import { EASE_OUT, Reveal, SplitText, useLenis } from '../ui/motion'

function useDesktop() {
  const q = '(min-width: 1000px) and (prefers-reduced-motion: no-preference)'
  const [d, setD] = useState(() => typeof window !== 'undefined' && matchMedia(q).matches)
  useEffect(() => {
    const m = matchMedia(q)
    const f = () => setD(m.matches)
    m.addEventListener('change', f)
    return () => m.removeEventListener('change', f)
  }, [])
  return d
}

function SiteCard({ s, i, onOpen }) {
  return (
    <article className="site">
      <button type="button" className="site-shot" onClick={() => onOpen(i)} data-cursor="view" aria-label={`Agrandir la capture de ${s.name}`}>
        <span className="frame">
          <span className="fb"><i /><i /><i /><span>{s.host}</span></span>
          <span className="vp"><img src={s.img} alt={`Capture du site ${s.name}`} loading="lazy" width="800" height="500" /></span>
        </span>
      </button>
      <div className="info">
        <div className="info-top"><small>{s.cat}</small><span className="site-n">{String(i + 1).padStart(2, '0')}</span></div>
        <h3>{s.name}</h3>
        <p>{s.desc}</p>
        <a className="go" href={s.url} target="_blank" rel="noopener noreferrer">{s.host} <span>↗</span></a>
      </div>
    </article>
  )
}

function Lightbox({ index, setIndex }) {
  const lenis = useLenis()
  const closeRef = useRef(null)
  const boxRef = useRef(null)
  const lastFocus = useRef(null)
  const open = index !== null
  const s = open ? SITES[index] : null
  const n = SITES.length

  useEffect(() => {
    if (!open) return
    const step = d => setIndex(i => (i + d + n) % n)
    lastFocus.current = document.activeElement
    lenis?.stop(); document.documentElement.style.overflow = 'hidden'
    closeRef.current?.focus()
    const k = e => {
      if (e.key === 'Escape') setIndex(null)
      else if (e.key === 'ArrowLeft') step(-1)
      else if (e.key === 'ArrowRight') step(1)
      else if (e.key === 'Tab' && boxRef.current) {
        // keep keyboard focus inside the dialog
        const f = boxRef.current.querySelectorAll('button, a[href]')
        const first = f[0], last = f[f.length - 1]
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus() }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus() }
      }
    }
    window.addEventListener('keydown', k)
    return () => { window.removeEventListener('keydown', k); lenis?.start(); document.documentElement.style.overflow = ''; lastFocus.current?.focus?.() }
  }, [open, lenis, n, setIndex])
  const step = d => setIndex(i => (i + d + n) % n)

  return (
    <AnimatePresence>
      {open && (
        <m.div className="lb" role="dialog" aria-modal="true" aria-labelledby="lbT" key="lb">
          <m.div className="lb-bg" onClick={() => setIndex(null)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} />
          <m.div className="lb-box" ref={boxRef} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 40 }} transition={{ duration: 0.6, ease: EASE_OUT }}>
            <button ref={closeRef} className="ic x" type="button" aria-label="Fermer" onClick={() => setIndex(null)}>✕</button>
            <figure>
              <AnimatePresence mode="wait">
                <m.div key={index} className="frame" initial={{ opacity: 0, scale: 0.97, y: 10 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.98 }} transition={{ duration: 0.45, ease: EASE_OUT }}>
                  <span className="fb"><i /><i /><i /><span>{s.host}</span></span>
                  <span className="vp"><img src={s.img} alt={`Capture du site ${s.name}`} width="800" height="500" /></span>
                </m.div>
              </AnimatePresence>
            </figure>
            <div className="meta">
              <div><small>{s.cat}</small><h3 id="lbT">{s.name}</h3><p>{s.desc}</p></div>
              <div className="ctl">
                <span className="num">{index + 1} / {n}</span>
                <button className="ic" type="button" aria-label="Site précédent" onClick={() => step(-1)}>←</button>
                <button className="ic" type="button" aria-label="Site suivant" onClick={() => step(1)}>→</button>
                <a className="btn pri sm" href={s.url} target="_blank" rel="noopener noreferrer">Visiter le site ↗</a>
              </div>
            </div>
          </m.div>
        </m.div>
      )}
    </AnimatePresence>
  )
}

export default function Realisations() {
  const desktop = useDesktop()
  const section = useRef(null)
  const track = useRef(null)
  const [dist, setDist] = useState(0)
  const [idx, setIdx] = useState(null)

  useLayoutEffect(() => {
    if (!desktop) return
    const calc = () => setDist(Math.max(0, track.current.scrollWidth - window.innerWidth))
    calc()
    const ro = new ResizeObserver(calc)
    ro.observe(track.current)
    window.addEventListener('resize', calc)
    return () => { ro.disconnect(); window.removeEventListener('resize', calc) }
  }, [desktop])

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 })
  const x = useTransform(p, v => -v * dist)
  const bar = useTransform(p, [0, 1], [0, 1])

  const head = (
    <div className="real-head">
      <div>
        <Reveal as="span" className="kicker"><i />Réalisations</Reveal>
        <SplitText text="Des sites en ligne, pour de *vraies* entreprises." />
      </div>
      <Reveal delay={0.15} className="real-aside">
        <div className="count">10<span>sites &amp; applications en ligne</span></div>
        <p className="lead">SaaS, logistique, énergie, finance, immobilier, éducation. Cliquez sur une capture pour l'agrandir.</p>
      </Reveal>
    </div>
  )

  return (
    <>
      {desktop ? (
        <section className="real hz" id="realisations" ref={section} style={{ height: `calc(100vh + ${dist}px)` }}>
          <div className="hz-sticky">
            <m.div className="hz-track" ref={track} style={{ x }}>
              <div className="hz-intro">{head}</div>
              {SITES.map((s, i) => <SiteCard key={s.host} s={s} i={i} onOpen={setIdx} />)}
              <div className="hz-end" aria-hidden="true"><span>Et ce n'est<br />qu'un <em>début.</em></span></div>
            </m.div>
            <div className="hz-progress" aria-hidden="true"><m.i style={{ scaleX: bar }} /></div>
          </div>
        </section>
      ) : (
        <section className="band real" id="realisations">
          <div className="wrap">
            {head}
            <div className="sites">
              {SITES.map((s, i) => (
                <Reveal key={s.host} delay={(i % 2) * 0.1}><SiteCard s={s} i={i} onOpen={setIdx} /></Reveal>
              ))}
            </div>
          </div>
        </section>
      )}
      <Lightbox index={idx} setIndex={setIdx} />
    </>
  )
}
