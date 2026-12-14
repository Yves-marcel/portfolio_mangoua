import { m } from 'framer-motion'
import { STACK, CERTS } from '../data'
import { EASE_OUT, Reveal, SplitText } from '../ui/motion'

export function Stack() {
  return (
    <section className="band stk" id="stack">
      <div className="wrap">
        <div className="sec-head split-head">
          <div>
            <Reveal as="span" className="kicker"><i />Stack technique</Reveal>
            <SplitText text="Les outils de mon *quotidien.*" />
          </div>
          <Reveal delay={0.2}><p className="lead">En surbrillance, les technologies que j'utilise le plus en production.</p></Reveal>
        </div>
        <div className="cats">
          {STACK.map(([t, items], i) => (
            <Reveal key={t} delay={(i % 3) * 0.1} className="cat" data-cursor="hover">
              <h3>{t}<span>{String(items.length).padStart(2, '0')}</span></h3>
              <div className="chips">
                {items.map((x, k) => (
                  <m.span
                    key={x}
                    className={x[0] === '*' ? 'main' : undefined}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, ease: EASE_OUT, delay: 0.2 + k * 0.04 }}
                  >
                    {x.replace('*', '')}
                  </m.span>
                ))}
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}

export function Education() {
  return (
    <section className="band light edu" id="formation">
      <div className="wrap edu-grid">
        <div>
          <Reveal as="span" className="kicker"><i />Formation</Reveal>
          <SplitText text="Une base solide, entretenue en *continu.*" />
          <Reveal delay={0.2}>
            <p className="lead">Diplômé en développement d'applications, je complète ma pratique par des certifications sur les bonnes pratiques et les principes d'architecture.</p>
          </Reveal>
        </div>
        <div>
          <Reveal className="diploma">
            <small>Diplôme</small>
            <h3>BTS Informatique — option Développeur d'Application</h3>
            <p>ESt-LOKO, Abidjan</p>
          </Reveal>
          <ul className="cert">
            {CERTS.map(([t, o], i) => (
              <m.li key={t}
                initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.8, ease: EASE_OUT, delay: i * 0.06 }}>
                <span className="cert-n">{String(i + 1).padStart(2, '0')}</span><b>{t}</b><span>{o}</span>
              </m.li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
