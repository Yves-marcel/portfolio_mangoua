import { useRef } from 'react'
import { m, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, useReducedMotion } from 'framer-motion'
import { MARQUEE } from '../data'

const wrap = (min, max, v) => { const r = max - min; return ((((v - min) % r) + r) % r) + min }

function Row({ base = -2.5, items, outline }) {
  const x = useMotionValue(0)
  const reduce = useReducedMotion()
  const { scrollY } = useScroll()
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 })
  const factor = useTransform(vel, [-1000, 0, 1000], [-2.5, 0, 2.5], { clamp: false })
  const skew = useTransform(vel, [-2000, 2000], [8, -8])
  const dir = useRef(1)
  const pct = useTransform(x, v => `${wrap(-50, 0, v)}%`)

  useAnimationFrame((t, d) => {
    if (reduce) return
    const f = factor.get()
    if (f < -0.05) dir.current = -1; else if (f > 0.05) dir.current = 1
    x.set(x.get() + base * dir.current * (d / 1000) * (1 + Math.abs(f)))
  })

  const list = [...items, ...items]
  return (
    <div className="mq-row">
      <m.div className={`mq-track ${outline ? 'outline' : ''}`} style={{ x: pct, skewX: skew }}>
        {[0, 1].map(k => (
          <span className="mq-set" key={k} aria-hidden={k === 1}>
            {list.map((w, i) => <span key={i} className="mq-item">{w}<i>✦</i></span>)}
          </span>
        ))}
      </m.div>
    </div>
  )
}

export default function Marquee() {
  return (
    <section className="marquee" aria-label="Technologies">
      <Row items={MARQUEE} base={-1.2} />
      <Row items={[...MARQUEE].reverse()} base={1.2} outline />
    </section>
  )
}
