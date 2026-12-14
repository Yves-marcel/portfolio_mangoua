import { useEffect, useRef, useState } from 'react'
import { m, useScroll, useTransform } from 'framer-motion'
import { LINKS } from '../data'
import { Magnetic, Reveal, SplitText, useScrollTo } from '../ui/motion'

function Clock() {
  const fmt = () => new Intl.DateTimeFormat('fr-FR', { hour: '2-digit', minute: '2-digit', timeZone: 'Africa/Abidjan' }).format(new Date())
  const [t, setT] = useState(fmt)
  useEffect(() => { const id = setInterval(() => setT(fmt()), 15000); return () => clearInterval(id) }, [])
  return <>{t} GMT</>
}

export default function Contact() {
  const ref = useRef(null)
  const go = useScrollTo()
  const [copied, setCopied] = useState('')
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] })
  const y = useTransform(scrollYProgress, [0, 1], ['-30%', '0%'])
  const rot = useTransform(scrollYProgress, [0, 1], [120, 0])

  const copy = async () => {
    try { await navigator.clipboard.writeText(LINKS.email); setCopied('Adresse copiée ✓') }
    catch { setCopied('Ctrl+C pour copier') }
    setTimeout(() => setCopied(''), 2500)
  }

  return (
    <section className="contact" id="contact" ref={ref}>
      <m.div className="contact-in wrap" style={{ y }}>
        <div className="contact-top">
          <Reveal as="span" className="kicker"><i />Contact</Reveal>
          <SplitText as="h2" className="giant" text="Construisons votre prochain *projet* ensemble." stagger={0.07} />
        </div>

        <div className="contact-row">
          <div className="contact-line" />
          <Magnetic strength={0.25} className="round-wrap">
            <a className="round" href={`mailto:${LINKS.email}`} data-cursor="hover">
              <m.svg viewBox="0 0 200 200" style={{ rotate: rot }} aria-hidden="true">
                <defs><path id="circ" d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0" /></defs>
                <text><textPath href="#circ" textLength="486">ÉCRIVEZ-MOI · DISCUTONS DE VOTRE PROJET · </textPath></text>
              </m.svg>
              <span>Écrire<br />un email</span>
            </a>
          </Magnetic>
        </div>

        <div className="ways">
          <div className="way">
            <small>Email</small>
            <b>{LINKS.email}</b>
            <button type="button" className="copy" onClick={copy}>{copied || "Copier l'adresse"}</button>
          </div>
          <a className="way" href={LINKS.whatsapp.url} target="_blank" rel="noopener noreferrer"><small>WhatsApp</small><b className="ulink">{LINKS.whatsapp.label} ↗</b></a>
          <a className="way" href={LINKS.linkedin} target="_blank" rel="noopener noreferrer"><small>LinkedIn</small><b className="ulink">yvesmarcel-mangoua ↗</b></a>
          <a className="way" href={LINKS.github} target="_blank" rel="noopener noreferrer"><small>GitHub</small><b className="ulink">Yves-marcel ↗</b></a>
          <div className="way"><small>Localisation · <Clock /></small><b>Cocody, Abidjan — Côte d'Ivoire</b></div>
        </div>
      </m.div>

      <footer>
        <div className="wrap foot-in">
          <span>© 2026 Yves-Marcel Mangoua — Développeur Full Stack &amp; Analyste Développeur</span>
          <a href="#top" onClick={e => go('#top', e)} className="ulink">Haut de page ↑</a>
        </div>
      </footer>
    </section>
  )
}
