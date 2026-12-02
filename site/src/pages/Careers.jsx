import { Check, Minus } from 'lucide-react'
import { careers as c } from '../content/pages'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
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

export default function Careers() {
  return (
    <>
      {/* What it is */}
      <PageHero
        variant="split"
        eyebrow={c.hero.eyebrow}
        title={c.hero.title}
        text={c.hero.text}
        visual={
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', alignItems: 'center' }}>
            <div className="media" style={{ aspectRatio: '3 / 4' }}><img src={c.hero.imageA} alt="Professionals meeting at a speed-networking evening" fetchPriority="high" /></div>
            <div className="media" style={{ aspectRatio: '3 / 4', marginTop: '3rem' }}><img src={c.hero.imageB} alt="A team in discussion at a roundtable" /></div>
          </div>
        }
      />

      {/* Why — community-based recruitment on the LEFT */}
      <section className="section section--light" aria-labelledby="why-title">
        <div className="container">
          <SectionHead eyebrow={c.why.eyebrow} title={<span id="why-title">{c.why.title}</span>} text={c.why.text} layout="split" />
          <Reveal className="compare">
            <div className="compare__col compare__col--lstn">
              <h3>Community-based recruitment</h3>
              <ul>{c.why.community.map((t) => <li key={t}><Check aria-hidden="true" />{t}</li>)}</ul>
            </div>
            <div className="compare__col compare__col--muted">
              <h3>Traditional recruitment</h3>
              <ul>{c.why.traditional.map((t) => <li key={t}><Minus aria-hidden="true" />{t}</li>)}</ul>
            </div>
          </Reveal>
          <p className="compare__note">{c.why.note}</p>
        </div>
      </section>

      {/* Outcome for companies (prioritized) */}
      <section className="section section--white" aria-labelledby="co-title">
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
        <div className="container">
          <div className="split split--reverse">
            <Reveal className="media media--duotone" style={{ aspectRatio: '4 / 5' }}>
              <img src={c.professionals.image} alt="Two professionals in conversation" loading="lazy" />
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
        <div className="container">
          <Reveal><h2 id="final-title" className="center" style={{ maxWidth: '20ch', marginInline: 'auto', marginBottom: '2.5rem', fontSize: 'var(--fs-2xl)' }}>{c.finalCta.title}</h2></Reveal>
          <div className="dual-cta">
            <Reveal className="dual-cta__panel dual-cta__panel--dark">
              <h3>{c.finalCta.companies.title}</h3>
              <p>{c.finalCta.companies.text}</p>
              <Cta cta={c.finalCta.companies.cta} variant="primary" />
            </Reveal>
            <Reveal className="dual-cta__panel dual-cta__panel--lime" delay={0.1}>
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
