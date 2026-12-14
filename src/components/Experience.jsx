import { useRef } from 'react'
import { m, useScroll, useSpring } from 'framer-motion'
import { JOBS } from '../data'
import { EASE_OUT, Reveal, SplitText } from '../ui/motion'

export default function Experience() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] })
  const fill = useSpring(scrollYProgress, { stiffness: 100, damping: 30 })

  return (
    <section className="band exp" id="parcours">
      <div className="wrap exp-grid">
        <div className="exp-side">
          <Reveal as="span" className="kicker"><i />Parcours</Reveal>
          <SplitText text="7 ans de missions, de la PME à la *fintech.*" />
          <Reveal delay={0.2}>
            <p className="lead">Indépendant, fintech, groupe panafricain, agences et PME : des contextes variés, une même exigence de qualité.</p>
          </Reveal>
        </div>

        <div className="tl" ref={ref}>
          <div className="tl-rail" aria-hidden="true"><m.i style={{ scaleY: fill }} /></div>
          {JOBS.map((j, i) => (
            <m.article
              key={j.date}
              className={`job ${j.now ? 'now' : ''}`}
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -12% 0px' }}
              transition={{ duration: 1, ease: EASE_OUT }}
            >
              <span className="job-dot" aria-hidden="true" />
              <div className="job-top">
                <time>{j.date}</time>
                {j.now && <span className="badge">En cours</span>}
              </div>
              <h3>{j.title}</h3>
              <p className="job-co">{j.company}</p>
              <ul>
                {j.items.map((x, k) => (
                  <m.li key={x}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.6, delay: 0.2 + k * 0.07 }}>{x}</m.li>
                ))}
              </ul>
              <span className="job-idx" aria-hidden="true">{String(JOBS.length - i).padStart(2, '0')}</span>
            </m.article>
          ))}
        </div>
      </div>
    </section>
  )
}
