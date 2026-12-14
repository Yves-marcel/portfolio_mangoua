import { Fragment, createContext, useContext, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import { animate, m, useInView, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'

export const EASE = [0.76, 0, 0.24, 1]
export const EASE_OUT = [0.16, 1, 0.3, 1]

/* ---------- Smooth scroll (Lenis) ---------- */
const LenisCtx = createContext(null)
export const useLenis = () => useContext(LenisCtx)

export function SmoothScroll({ children }) {
  const [lenis, setLenis] = useState(null)
  const reduce = useReducedMotion()
  useEffect(() => {
    if (reduce) return
    const l = new Lenis({ duration: 1.15, easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t)) })
    let id
    const raf = t => { l.raf(t); id = requestAnimationFrame(raf) }
    id = requestAnimationFrame(raf)
    setLenis(l)
    return () => { cancelAnimationFrame(id); l.destroy() }
  }, [reduce])
  return <LenisCtx.Provider value={lenis}>{children}</LenisCtx.Provider>
}

export function useScrollTo() {
  const lenis = useLenis()
  return (hash, e) => {
    const el = document.querySelector(hash)
    if (!el) return
    e?.preventDefault()
    if (lenis) lenis.scrollTo(el, { offset: hash === '#top' ? 0 : -20, duration: 1.6 })
    else el.scrollIntoView({ behavior: 'smooth' })
    history.replaceState(null, '', hash)
  }
}

/* ---------- Text split reveal (word by word, masked) ---------- */
// Words wrapped in *asterisks* get the accent colour.
export function SplitText({ text, as: Tag = 'h2', className = '', delay = 0, stagger = 0.045, once = true, start = true }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once, margin: '0px 0px -10% 0px' })
  const show = inView && start
  const words = text.split(' ')
  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={text.replace(/\*/g, '')}>
      {words.map((w, i) => {
        const accent = w.startsWith('*')
        const clean = w.replace(/\*/g, '')
        return (
          <Fragment key={i}>
            <span className="split-w" aria-hidden="true">
              <m.span
                className={accent ? 'accent' : undefined}
                initial={{ y: '110%', rotate: 4 }}
                animate={show ? { y: '0%', rotate: 0 } : {}}
                transition={{ duration: 1, ease: EASE_OUT, delay: delay + i * stagger }}
              >
                {clean}
              </m.span>
            </span>
            {i < words.length - 1 ? ' ' : null}
          </Fragment>
        )
      })}
    </Tag>
  )
}

/* ---------- Generic fade-up reveal ---------- */
export function Reveal({ children, delay = 0, y = 40, className, as = 'div', ...rest }) {
  const M = m[as]
  return (
    <M
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -8% 0px' }}
      transition={{ duration: 1.1, ease: EASE_OUT, delay }}
      {...rest}
    >
      {children}
    </M>
  )
}

/* ---------- Magnetic wrapper ---------- */
export function Magnetic({ children, strength = 0.35, className = '' }) {
  const ref = useRef(null)
  const x = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 })
  const y = useSpring(0, { stiffness: 200, damping: 15, mass: 0.3 })
  const move = e => {
    const r = ref.current.getBoundingClientRect()
    x.set((e.clientX - (r.left + r.width / 2)) * strength)
    y.set((e.clientY - (r.top + r.height / 2)) * strength)
  }
  const leave = () => { x.set(0); y.set(0) }
  return (
    <m.div ref={ref} className={`magnetic ${className}`} style={{ x, y }} onMouseMove={move} onMouseLeave={leave}>
      {children}
    </m.div>
  )
}

/* ---------- Button with rolling label ---------- */
export function RollButton({ href, children, variant = 'pri', onClick, external, icon = '→', ...rest }) {
  const props = external ? { target: '_blank', rel: 'noopener noreferrer' } : {}
  return (
    <Magnetic>
      <a className={`btn ${variant}`} href={href} onClick={onClick} data-cursor="hover" {...props} {...rest}>
        <span className="btn-fill" aria-hidden="true" />
        <span className="btn-roll">
          <span>{children}</span>
          <span aria-hidden="true">{children}</span>
        </span>
        {icon && <span className="btn-ic" aria-hidden="true">{icon}</span>}
      </a>
    </Magnetic>
  )
}

/* ---------- Animated counter ---------- */
export function Counter({ to, suffix = '' }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true })
  const mv = useMotionValue(0)
  const rounded = useTransform(mv, v => Math.round(v)) // rendered by Framer directly: no React re-render per frame
  useEffect(() => {
    if (!inView) return
    const c = animate(mv, to, { duration: 2.2, ease: EASE_OUT })
    return () => c.stop()
  }, [inView, to, mv])
  return <span ref={ref}><m.span>{rounded}</m.span><em>{suffix}</em></span>
}

/* ---------- Custom cursor ---------- */
export function Cursor() {
  const [enabled, setEnabled] = useState(false)
  const [state, setState] = useState('')
  const x = useMotionValue(-100), y = useMotionValue(-100)
  const sx = useSpring(x, { stiffness: 500, damping: 40, mass: 0.4 })
  const sy = useSpring(y, { stiffness: 500, damping: 40, mass: 0.4 })
  useEffect(() => {
    const mq = matchMedia('(hover: hover) and (pointer: fine)')
    if (!mq.matches || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setEnabled(true)
    document.documentElement.classList.add('has-cursor')
    const move = e => {
      x.set(e.clientX); y.set(e.clientY)
      const t = e.target.closest?.('[data-cursor]')
      setState(t ? t.dataset.cursor : (e.target.closest?.('a,button') ? 'hover' : ''))
    }
    window.addEventListener('pointermove', move, { passive: true })
    return () => { window.removeEventListener('pointermove', move); document.documentElement.classList.remove('has-cursor') }
  }, [x, y])
  if (!enabled) return null
  return (
    <>
      <m.div className="cursor-dot" style={{ x, y }} />
      <m.div className={`cursor ${state}`} style={{ x: sx, y: sy }}>
        <span>{state === 'view' ? 'Voir' : ''}</span>
      </m.div>
    </>
  )
}
