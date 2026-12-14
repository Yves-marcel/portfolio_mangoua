import { m } from 'framer-motion'
import { BEYOND, SERVICES } from '../data'
import { EASE_OUT, Reveal, SplitText } from '../ui/motion'

export default function Expertise() {
  return (
    <section className="band light" id="expertise">
      <div className="wrap">
        <div className="sec-head split-head">
          <div>
            <Reveal as="span" className="kicker"><i />Expertise</Reveal>
            <SplitText text="Ce que j'apporte à vos *projets.*" />
          </div>
          <Reveal delay={0.2}>
            <p className="lead">Une couverture complète du cycle de vie logiciel : analyse, conception, développement, tests, déploiement et maintenance.</p>
          </Reveal>
        </div>

        <ul className="svc-list">
          {SERVICES.map(([t, d], i) => (
            <m.li
              key={t}
              className="svc"
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -5% 0px' }}
              transition={{ duration: 1, ease: EASE_OUT, delay: (i % 2) * 0.08 }}
            >
              <m.span className="svc-line" initial={{ scaleX: 0 }} whileInView={{ scaleX: 1 }} viewport={{ once: true }} transition={{ duration: 1.4, ease: EASE_OUT, delay: 0.1 }} />
              <span className="svc-n">0{i + 1}</span>
              <h3>{t}</h3>
              <p>{d}</p>
              <span className="svc-arrow" aria-hidden="true">↗</span>
            </m.li>
          ))}
        </ul>

        <div className="beyond">
          <Reveal className="beyond-head">
            <h3>Au-delà du code</h3>
            <p className="lead">Je pilote aussi les projets, je cadre les produits et j'accompagne les organisations dans leur transformation numérique.</p>
          </Reveal>
          <div className="beyond-cards">
            {BEYOND.map(([t, items], i) => (
              <Reveal key={t} delay={i * 0.12} className="bcard">
                <span className="bcard-n">{String(i + 1).padStart(2, '0')}</span>
                <h4>{t}</h4>
                <ul>{items.map(x => <li key={x}>{x}</li>)}</ul>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
