import { useRef } from 'react'
import { m, useMotionValue, useScroll, useSpring, useTransform } from 'framer-motion'
import { LINKS, STATS } from '../data'
import { Counter, EASE_OUT, RollButton, SplitText, useScrollTo } from '../ui/motion'

const CODE = [
  ['c', '// Initie un paiement Mobile Money'],
  ['', '<k>public function</k> <f>store</f>(PaymentRequest <v>$request</v>)'],
  ['', '{'],
  ['', '    <v>$payment</v> = Payment::<f>create</f>(<v>$request</v>-><f>validated</f>());'],
  ['', ''],
  ['', '    <v>$provider</v> = <v>$this</v>->gateways-><f>resolve</f>('],
  ['', '        <v>$request</v>->operator <c>// wave | orange | moov | mtn</c>'],
  ['', '    );'],
  ['', ''],
  ['', '    <k>return</k> <k>new</k> <f>PaymentResource</f>('],
  ['', '        <v>$provider</v>-><f>charge</f>(<v>$payment</v>)'],
  ['', '    );'],
  ['', '}'],
]
// Parse the light markup once into [className, text] tokens, rendered as React text nodes (no innerHTML).
const tokenize = ([kind, src]) => {
  if (kind === 'c') return [['c', src]]
  const out = []
  const re = /<([kfvc])>(.*?)<\/\1>/g
  let last = 0, m
  while ((m = re.exec(src))) {
    if (m.index > last) out.push(['', src.slice(last, m.index)])
    out.push([m[1], m[2]])
    last = re.lastIndex
  }
  if (last < src.length) out.push(['', src.slice(last)])
  return out
}
const LINES = CODE.map(tokenize)

const OPS = [['Wave', 86, '#1dc8f2'], ['Orange Money', 71, '#ff7a1a'], ['MTN MoMo', 54, '#ffcb05'], ['Moov Money', 38, '#3d8bff']]

export default function Hero({ ready }) {
  const ref = useRef(null)
  const go = useScrollTo()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const yText = useTransform(scrollYProgress, [0, 1], ['0%', '30%'])
  const yVis = useTransform(scrollYProgress, [0, 1], ['0%', '-12%'])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  // mouse parallax
  const mx = useMotionValue(0), my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 60, damping: 20 }), sy = useSpring(my, { stiffness: 60, damping: 20 })
  const l1x = useTransform(sx, v => v * -12), l1y = useTransform(sy, v => v * -12)
  const l2x = useTransform(sx, v => v * 26), l2y = useTransform(sy, v => v * 26)
  const l3x = useTransform(sx, v => v * 40), l3y = useTransform(sy, v => v * 40)
  const rotY = useTransform(sx, v => v * 6), rotX = useTransform(sy, v => v * -6)
  const onMove = e => {
    const r = ref.current.getBoundingClientRect()
    mx.set((e.clientX - r.left) / r.width - 0.5)
    my.set((e.clientY - r.top) / r.height - 0.5)
  }

  const appear = (d = 0) => ({
    initial: { opacity: 0, y: 30 },
    animate: ready ? { opacity: 1, y: 0 } : {},
    transition: { duration: 1.2, ease: EASE_OUT, delay: d },
  })

  return (
    <header className="hero" id="top" ref={ref} onMouseMove={onMove}>
      <div className="hero-grid" aria-hidden="true" />
      <m.div className="hero-glow" aria-hidden="true" style={{ x: l3x, y: l3y }} />

      <div className="wrap hero-in">
        <m.div className="hero-copy" style={{ y: yText, opacity: fade }}>
          <m.div className="avail" {...appear(0.1)}>
            <i />Disponible pour de nouvelles missions
          </m.div>
          <SplitText
            as="h1"
            start={ready}
            delay={0.2}
            stagger={0.06}
            text="Je conçois des applications web *robustes,* du besoin métier jusqu'au code."
          />
          <m.div className="who" {...appear(0.9)}>
            <div className="who-img"><img src="images/profil-sm.webp" alt="Portrait de Yves-Marcel Mangoua" width="72" height="72" fetchpriority="high" /></div>
            <p>
              <strong>Yves-Marcel Mangoua</strong> — Développeur Full Stack Senior &amp; Analyste Développeur à Abidjan.
              7 ans à transformer des processus métier en plateformes web performantes, sécurisées et évolutives.
            </p>
          </m.div>
          <m.div className="cta" {...appear(1.05)}>
            <RollButton href="#realisations" onClick={e => go('#realisations', e)}>Voir mes réalisations</RollButton>
            <RollButton href={LINKS.github} variant="ghost" external icon="↗">GitHub</RollButton>
            <RollButton href={LINKS.linkedin} variant="ghost" external icon="↗">LinkedIn</RollButton>
          </m.div>
        </m.div>

        <m.div
          className="vis"
          style={{ y: yVis, rotateX: rotX, rotateY: rotY }}
          aria-label="Aperçu d'un contrôleur Laravel et d'un dashboard de transactions"
          role="img"
        >
          <m.div
            className="win"
            style={{ x: l1x, y: l1y }}
            initial={{ opacity: 0, y: 60, clipPath: 'inset(100% 0 0 0 round 18px)' }}
            animate={ready ? { opacity: 1, y: 0, clipPath: 'inset(0% 0 0 0 round 18px)' } : {}}
            transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.5 }}
          >
            <div className="bar"><i /><i /><i /><span>app/Http/Controllers/PaymentController.php</span></div>
            <div className="code">
              {LINES.map((l, i) => (
                <m.div
                  key={i}
                  initial={{ opacity: 0, x: -10 }}
                  animate={ready ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 1 + i * 0.07 }}
                >
                  <u>{i + 1}</u>{l.map(([c, t], k) => (c ? <span key={k} className={c}>{t}</span> : t))}
                </m.div>
              ))}
            </div>
          </m.div>

          <m.div className="win dash" style={{ x: l2x, y: l2y }}
            initial={{ opacity: 0, y: 80 }} animate={ready ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 1.3, ease: EASE_OUT, delay: 1.1 }}>
            <div className="bar"><i /><i /><i /><span>dashboard / transactions</span></div>
            <div className="body">
              <h4>Volume traité aujourd'hui</h4>
              <div className="amt">12,4 M FCFA<span className="up">+8,2 %</span></div>
              <div className="rows">
                {OPS.map(([n, p, c], i) => (
                  <div key={n}>
                    <span>{n}</span>
                    <s><m.i style={{ background: c }} initial={{ width: 0 }} animate={ready ? { width: `${p}%` } : {}} transition={{ duration: 1.4, ease: EASE_OUT, delay: 1.6 + i * 0.12 }} /></s>
                    <em>{p}%</em>
                  </div>
                ))}
              </div>
            </div>
          </m.div>

          <m.div className="okp" style={{ x: l3x, y: l3y }}
            initial={{ opacity: 0, scale: 0.6 }} animate={ready ? { opacity: 1, scale: 1 } : {}}
            transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 2.2 }}>
            <div className="tick"><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="#04122a" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"><path d="M3 8.5l3.2 3L13 4.5" /></svg></div>
            <div><b>Paiement confirmé</b><span>Webhook reçu · 184 ms</span></div>
          </m.div>
        </m.div>
      </div>

      <div className="wrap">
        <m.div className="stats" {...appear(1.3)}>
          {STATS.map(([n, s, l]) => (
            <div key={l}><b><Counter to={ready ? n : 0} suffix={s} /></b><span>{l}</span></div>
          ))}
        </m.div>
      </div>

      <m.a href="#apropos" className="scroll-hint" onClick={e => go('#apropos', e)} {...appear(1.6)} aria-label="Défiler vers le bas">
        <span>Scroll</span><i />
      </m.a>
    </header>
  )
}
