import { useRef } from 'react'
import { m, useScroll, useTransform } from 'framer-motion'
import { PROJECTS } from '../data'
import { Reveal, SplitText } from '../ui/motion'

function Card({ p, i, n, progress }) {
  const [key, title, desc, tags] = p
  const target = 1 - (n - 1 - i) * 0.04
  const scale = useTransform(progress, [i / n, 1], [1, target])
  const dim = useTransform(progress, [i / n, 1], [0, (n - 1 - i) * 0.12])
  const imgScale = useTransform(progress, [Math.max(0, (i - 1) / n), i / n + 0.001], [1.3, 1])

  return (
    <div className="pcard-wrap" style={{ top: `calc(12vh + ${i * 28}px)` }}>
      <m.article className="pcard" style={{ scale }}>
        <div className="pcard-txt">
          <span className="pcard-n">{String(i + 1).padStart(2, '0')} / {String(n).padStart(2, '0')}</span>
          <h3>{title}</h3>
          <p>{desc}</p>
          <div className="tags">{tags.map(t => <span key={t}>{t}</span>)}</div>
        </div>
        <div className="pcard-shot">
          <m.img style={{ scale: imgScale }} src={`shots/${key}.svg`} alt={`Illustration : ${title}`} width="640" height="360" loading="lazy" decoding="async" />
        </div>
        <m.span className="pcard-dim" style={{ opacity: dim }} aria-hidden="true" />
      </m.article>
    </div>
  )
}

export default function Projects() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  return (
    <section className="band proj" id="projets">
      <div className="wrap">
        <div className="sec-head split-head">
          <div>
            <Reveal as="span" className="kicker"><i />Projets</Reveal>
            <SplitText text="Des plateformes qui tournent en *production.*" />
          </div>
          <Reveal delay={0.2}>
            <p className="lead">Une sélection d'études de cas tirées de mes missions. Les visuels sont des illustrations ; les détails clients restent confidentiels.</p>
          </Reveal>
        </div>
        <div className="pstack" ref={ref}>
          {PROJECTS.map((p, i) => <Card key={p[0]} p={p} i={i} n={PROJECTS.length} progress={scrollYProgress} />)}
        </div>
      </div>
    </section>
  )
}
