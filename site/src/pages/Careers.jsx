import { Check, Minus, UserRound, Building2, FlaskConical, Cpu, HeartPulse } from 'lucide-react'
import { careers as c } from '../content/pages'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import Icon3D from '../components/ui/Icon3D'
import Frame3D from '../components/ui/Frame3D'
import Reveal from '../components/ui/Reveal'
import Backdrop from '../components/ui/Backdrop'
import Cta from '../components/ui/Cta'
import Points from '../components/ui/Points'
import Icon from '../components/ui/Icon'

function Benefits({ items }) {
  return (
    <ul className="benefit-list benefit-list--3d mt-lg">
      {items.map((b, i) => (
        <li key={b.title} style={{ '--i': i }}>
          <span className="icon-badge"><Icon name={b.icon} /></span>
          <div><h3>{b.title}</h3><p>{b.text}</p></div>
        </li>
      ))}
    </ul>
  )
}

/* Visual for the "Hiring?" panel: shortlist cards floating in 3D (illustration) */
function ShortlistVisual() {
  const rows = ['Senior Data Scientist', 'Clinical Ops Lead', 'ML Engineer, Biotech']
  return (
    <div className="deal" aria-hidden="true">
      <div className="deal__stack">
        {rows.map((role, i) => (
          <div key={role} className="deal__card" style={{ '--i': i }}>
            <span className="deal__face"><UserRound /></span>
            <b>{role}</b>
            <span className="deal__ok"><Check /> Introduced</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/* Visual for the "Looking?" panel: companies circling around you in 3D */
function MatchVisual() {
  return (
    <div className="orbit3" aria-hidden="true">
      <div className="orbit3__ring">
        {[Building2, FlaskConical, Cpu, HeartPulse].map((Ic, i) => (
          <span key={i} className="orbit3__arm" style={{ '--a': `${i * 90}deg` }}><span className="orbit3__node"><Ic /></span></span>
        ))}
      </div>
      <span className="orbit3__you"><UserRound /><b>You</b></span>
    </div>
  )
}

export default function Careers() {
  return (
    <>
      {/* What it is */}
      <PageHero variant="image" eyebrow={c.hero.eyebrow} title={c.hero.title} text={c.hero.text} image={c.hero.image} />

      {/* Why — community-based recruitment on the LEFT */}
      <section className="section section--light" aria-labelledby="why-title">
        <Backdrop src="/images/photos/events/bd-table-laptop.webp" tone="light" side="right" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.why.eyebrow} title={<span id="why-title">{c.why.title}</span>} text={c.why.text} layout="split" />
          <div className="versus">
            {c.why.audiences.map((aud, i) => (
              <Reveal key={aud.title} className="versus__wrap" delay={i * 0.1}>
                <div className={`versus__card ${i === 0 ? 'versus__card--dark' : ''}`}>
                <span className="versus__icon"><Icon3D name={i === 0 ? 'search' : 'briefcase'} /></span>
                <h3>{aud.title}</h3>
                <ul>
                  {aud.community.map((t, n) => (
                    <li key={t}>
                      <span className="versus__old"><Minus aria-hidden="true" /><span className="visually-hidden">The usual way: </span>{aud.traditional[n]}</span>
                      <strong><Check aria-hidden="true" /><span className="visually-hidden">With our community: </span>{t}</strong>
                    </li>
                  ))}
                </ul>
                <p className="versus__key" aria-hidden="true"><span><Minus />The usual way</span><span><Check />With our community</span></p>
                </div>
              </Reveal>
            ))}
          </div>
          <p className="compare__note">{c.why.note}</p>
        </div>
      </section>

      {/* Outcome for companies (prioritized) */}
      <section className="section section--white" aria-labelledby="co-title">
        <Backdrop src="/images/photos/events/bd-hiring-table.webp" tone="light" position="center 35%" />
        <div className="container">
          <div className="split">
            <Reveal>
              <Frame3D ratio="4 / 5"><img src={c.companies.image} alt="A hiring team meeting candidates at one of our events" loading="lazy" /></Frame3D>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">{c.companies.eyebrow}</p>
              <h2 id="co-title">{c.companies.title}</h2>
              <p className="lead">{c.companies.text}</p>
              <Benefits items={c.companies.benefits} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Outcome for professionals */}
      <section className="section section--pink" aria-labelledby="pro-title">
        <Backdrop src="/images/photos/events/bd-booth-talks.webp" tone="light" position="center 35%" />
        <div className="container">
          <div className="split split--reverse">
            <Reveal>
              <Frame3D ratio="16 / 15"><img src={c.professionals.image} alt="Two professionals talking across a table at one of our events" loading="lazy" /></Frame3D>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">{c.professionals.eyebrow}</p>
              <h2 id="pro-title">{c.professionals.title}</h2>
              <p className="lead">{c.professionals.text}</p>
              <Benefits items={c.professionals.benefits} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* Career community */}
      <section className="section section--deep" aria-labelledby="res-title">
        <Backdrop src="/images/photos/events/circle-community-talk.webp" tone="dark" side="left" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.resources.eyebrow} title={<span id="res-title">{c.resources.title}</span>} text={c.resources.text} layout="center" />
          <div className="points-3d"><Points items={c.resources.items} /></div>
        </div>
      </section>

      {/* Final: one CTA per audience */}
      <section className="section section--light section--flush" aria-labelledby="final-title">
        <Backdrop src="/images/photos/events/speed-networking-focus.webp" tone="light" side="full" position="center 40%" />
        <div className="container">
          <Reveal><h2 id="final-title" className="center" style={{ maxWidth: '20ch', marginInline: 'auto', marginBottom: '2.5rem', fontSize: 'var(--fs-2xl)' }}>{c.finalCta.title}</h2></Reveal>
        </div>
          <div className="dual-cta">
            <Reveal className="dual-cta__panel dual-cta__panel--dark">
              <ShortlistVisual />
              <h3>{c.finalCta.companies.title}</h3>
              <p>{c.finalCta.companies.text}</p>
              <Cta cta={c.finalCta.companies.cta} variant="primary" />
            </Reveal>
            <Reveal className="dual-cta__panel dual-cta__panel--lime" delay={0.1}>
              <MatchVisual />
              <h3>{c.finalCta.professionals.title}</h3>
              <p>{c.finalCta.professionals.text}</p>
              <Cta cta={c.finalCta.professionals.cta} variant="dark" />
            </Reveal>
          </div>
      </section>
    </>
  )
}
