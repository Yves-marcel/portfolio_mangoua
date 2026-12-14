import { useRef } from 'react'
import { m, useScroll, useTransform } from 'framer-motion'
import { EASE, Reveal, SplitText } from '../ui/motion'

const STATEMENT = "Développeur Full Stack Senior avec 7 ans d'expérience, je conçois des applications web modernes et évolutives — de l'analyse des processus métier à la mise en production."
const HIGHLIGHT = new Set(['7', 'ans', "d'expérience,", 'production.'])

function Word({ children, progress, range, accent }) {
  const opacity = useTransform(progress, range, [0.14, 1])
  return <m.span style={{ opacity }} className={accent ? 'accent' : undefined}>{children} </m.span>
}

function ScrollText({ text }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.85', 'end 0.45'] })
  const words = text.split(' ')
  return (
    <p className="big" ref={ref} aria-label={text}>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} accent={HIGHLIGHT.has(w)}>{w}</Word>
        ))}
      </span>
    </p>
  )
}

export default function About() {
  const pic = useRef(null)
  const { scrollYProgress } = useScroll({ target: pic, offset: ['start end', 'end start'] })
  const imgY = useTransform(scrollYProgress, [0, 1], ['-12%', '12%'])

  return (
    <section className="band about" id="apropos">
      <div className="wrap">
        <div className="sec-head">
          <Reveal as="span" className="kicker"><i />À propos</Reveal>
          <SplitText text="Un développeur qui part *toujours* du besoin." />
        </div>

        <div className="about-grid">
          <m.figure
            ref={pic}
            className="portrait"
            initial={{ clipPath: 'inset(100% 0% 0% 0% round 28px)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0% round 28px)' }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.4, ease: EASE }}
          >
            <m.img
              src="images/profil-lg.webp"
              loading="lazy"
              decoding="async"
              alt="Yves-Marcel Mangoua en costume"
              width="420"
              height="525"
              style={{ y: imgY, scale: 1.14 }}
            />
            <figcaption><b>Yves-Marcel Mangoua</b>Full Stack &amp; Analyste Développeur · Abidjan</figcaption>
          </m.figure>

          <div className="about-copy">
            <ScrollText text={STATEMENT} />
            <Reveal>
              <p className="lead">
                Expertise en Frontend Engineering et architecture d'interfaces (Vue.js, Angular, React, TypeScript), avec une solide maîtrise du
                backend Laravel, de la conception d'API REST, de la modélisation de bases de données et de l'optimisation des performances. Mon
                profil d'analyste développeur me permet de dialoguer avec les équipes métier et de traduire leurs besoins en solutions techniques fiables.
              </p>
            </Reveal>
            <div className="facts">
              <Reveal delay={0.1}>
                <h3>Soft skills</h3>
                <div className="chips">{['Rigueur', 'Autonomie', "Esprit d'équipe", 'Adaptabilité', 'Communication', 'Organisation'].map(c => <span key={c}>{c}</span>)}</div>
              </Reveal>
              <Reveal delay={0.2}>
                <h3>Langues &amp; centres d'intérêt</h3>
                <div className="chips">{['Français', 'Anglais', 'Intelligence artificielle', 'Entrepreneuriat numérique', 'Veille technologique'].map(c => <span key={c}>{c}</span>)}</div>
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
