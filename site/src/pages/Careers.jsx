import { Check, Minus, UserRound, Building2, FlaskConical, Cpu, HeartPulse, Sparkles } from 'lucide-react'
import { careers as c } from '../content/pages'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import Backdrop from '../components/ui/Backdrop'
import Cta from '../components/ui/Cta'
import Icon from '../components/ui/Icon'

function Benefits({ items }) {
  return (
    <ul className="benefit-list mt-lg">
      {items.map((b) => (
        <li key={b.title}>
          <span className="icon-badge"><Icon name={b.icon} /></span>
          <div><h3>{b.title}</h3><p>{b.text}</p></div>
        </li>
      ))}
    </ul>
  )
}

/* Visual for the "Hiring?" card: a mini shortlist with match scores */
function ShortlistVisual() {
  const rows = [['Senior Data Scientist', 96], ['Clinical Ops Lead', 91], ['ML Engineer, Biotech', 88]]
  return (
    <div className="cta-visual cta-visual--shortlist" aria-hidden="true">
      <span className="cta-visual__tag"><Sparkles /> Your shortlist</span>
      {rows.map(([role, pct], i) => (
        <div key={role} className="shortlist-row" style={{ '--i': i }}>
          <span className="shortlist-row__avatar"><UserRound /></span>
          <span className="shortlist-row__role">{role}</span>
          <span className="shortlist-row__match">{pct}% match</span>
        </div>
      ))}
    </div>
  )
}

/* Visual for the "Looking?" card: you at the centre, matched to companies */
function MatchVisual() {
  const nodes = [[Building2, 14, 22], [FlaskConical, 86, 20], [Cpu, 12, 80], [HeartPulse, 88, 78]]
  return (
    <div className="cta-visual cta-visual--match" aria-hidden="true">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none">
        {nodes.map(([, x, y], i) => <line key={i} x1="50" y1="50" x2={x} y2={y} style={{ '--i': i }} />)}
      </svg>
      <span className="match-node match-node--you"><UserRound /><b>You</b></span>
      {nodes.map(([Ic, x, y], i) => (
        <span key={i} className="match-node" style={{ left: `${x}%`, top: `${y}%`, '--i': i }}><Ic /></span>
      ))}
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
          <div className="compare-duo">
            {c.why.audiences.map((aud, i) => (
              <Reveal key={aud.title} className="compare-card" delay={i * 0.1}>
                <h3 className="compare-card__title">{aud.title}</h3>
                <div className="compare-card__cols">
                  <div className="compare-card__col compare-card__col--lstn">
                    <span className="compare-card__label">With our community</span>
                    <ul>{aud.community.map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}</ul>
                  </div>
                  <div className="compare-card__col">
                    <span className="compare-card__label">The usual way</span>
                    <ul>{aud.traditional.map((t) => <li key={t}><Minus aria-hidden="true" />{t}</li>)}</ul>
                  </div>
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
            <Reveal className="media" style={{ aspectRatio: '4 / 5' }}>
              <img src={c.companies.image} alt="A hiring team meeting candidates at one of our events" loading="lazy" />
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
            <Reveal className="media" style={{ aspectRatio: '16 / 15' }}>
              <img src={c.professionals.image} alt="Two professionals talking across a table at one of our events" loading="lazy" />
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
          <div className="grid grid--3">
            {c.resources.items.map((r, i) => (
              <Reveal key={r.title} className="card card--dark center" delay={i * 0.08} style={{ alignItems: 'center' }}>
                <span className="icon-badge icon-badge--lg"><Icon name={r.icon} /></span>
                <h3>{r.title}</h3>
                <p>{r.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Final: one CTA per audience */}
      <section className="section section--light section--tight" aria-labelledby="final-title">
        <Backdrop src="/images/photos/events/speed-networking-focus.webp" tone="light" side="full" position="center 40%" />
        <div className="container">
          <Reveal><h2 id="final-title" className="center" style={{ maxWidth: '20ch', marginInline: 'auto', marginBottom: '2.5rem', fontSize: 'var(--fs-2xl)' }}>{c.finalCta.title}</h2></Reveal>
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
        </div>
      </section>
    </>
  )
}
