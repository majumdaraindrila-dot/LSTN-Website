import { MapPin, Check, Newspaper } from 'lucide-react'
import { community as c } from '../content/pages'
import { stats, links } from '../content/site'
import { cities, testimonials } from '../content/shared'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import Icon, { LinkedInIcon } from '../components/ui/Icon'
import Placeholder from '../components/ui/Placeholder'
import StatCounter from '../components/ui/StatCounter'
import { QuoteCard } from '../components/ui/Testimonials'
import CtaBand from '../components/ui/CtaBand'
import NetworkGlobe from '../components/graphics/NetworkGlobe'

export default function Community() {
  return (
    <>
      {/* What it is */}
      <PageHero variant="image" {...c.hero} />

      {/* Why you should care */}
      <section className="section section--light" aria-labelledby="why-title">
        <div className="container">
          <div className="split">
            <Reveal>
              <p className="eyebrow">{c.why.eyebrow}</p>
              <h2 id="why-title">{c.why.title}</h2>
              <p className="lead">{c.why.text}</p>
            </Reveal>
            <Reveal as="ul" className="check-list" delay={0.1}>
              {c.why.points.map((p) => (
                <li key={p.title}>
                  <span className="check-list__icon" aria-hidden="true"><Check /></span>
                  <div><h3>{p.title}</h3><p>{p.text}</p></div>
                </li>
              ))}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="section section--deep" aria-labelledby="outcomes-title">
        <div className="container">
          <SectionHead eyebrow={c.outcomes.eyebrow} title={<span id="outcomes-title">{c.outcomes.title}</span>} text={c.outcomes.text} layout="split" />
          <div className="grid grid--2">
            {c.outcomes.items.map((o, i) => (
              <Reveal key={o.title} className="card card--dark outcome-card" delay={(i % 2) * 0.08}>
                <span className="icon-badge icon-badge--lg"><Icon name={o.icon} /></span>
                <div>
                  <h3>{o.title}</h3>
                  <p>{o.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Where we meet — three hubs, no separate CTAs */}
      <section className="section section--white" aria-labelledby="hubs-title">
        <div className="container">
          <div className="split">
            <Reveal className="globe-wrap"><NetworkGlobe /></Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">{c.hubs.eyebrow}</p>
              <h2 id="hubs-title">{c.hubs.title}</h2>
              <p className="lead">{c.hubs.text}</p>
              <ul className="region-list region-list--light">
                {cities.map((city) => (
                  <li key={city.city}>
                    <MapPin aria-hidden="true" />
                    <span><strong>{city.city}</strong><small>{city.country}</small></span>
                  </li>
                ))}
              </ul>
              <div className="follow-row">
                <span className="follow-row__label">Follow your hub</span>
                <a href={links.linkedinGermany} target="_blank" rel="noopener noreferrer" className="follow-chip"><LinkedInIcon /> Germany<span className="visually-hidden"> on LinkedIn (opens in a new tab)</span></a>
                <a href={links.linkedinSwitzerland} target="_blank" rel="noopener noreferrer" className="follow-chip"><LinkedInIcon /> Switzerland<span className="visually-hidden"> on LinkedIn (opens in a new tab)</span></a>
                <a href={links.newsletter} target="_blank" rel="noopener noreferrer" className="follow-chip"><Newspaper aria-hidden="true" /> Newsletter<span className="visually-hidden"> (opens in a new tab)</span></a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="section section--pink section--tight" aria-label="Proof">
        <div className="container">
          <div className="split">
            <div className="stat-row stat-row--stack">
              <StatCounter {...stats.followers} />
              <StatCounter {...stats.connections} />
            </div>
            <Reveal><QuoteCard t={testimonials.julian} /></Reveal>
          </div>
        </div>
      </section>

      {/* Platform features — lower on the page */}
      <section className="section section--dark" aria-labelledby="platform-title" style={{ overflow: 'hidden' }}>
        <div className="container">
          <SectionHead eyebrow={c.platform.eyebrow} title={<span id="platform-title">{c.platform.title}</span>} text={c.platform.text} layout="split" />
          <div className="split" style={{ gridTemplateColumns: '1.4fr 1fr' }}>
            <Reveal className="laptop">
              <div className="laptop__screen">
                {c.platform.screenshot ? (
                  <img src={c.platform.screenshot} alt="Our community on the Circle platform" loading="lazy" />
                ) : (
                  <Placeholder label="Authentic screenshot of our Circle community" hint="Set community.platform.screenshot in content/pages.js" />
                )}
              </div>
              <div className="laptop__base" aria-hidden="true" />
            </Reveal>
            <Reveal delay={0.1}>
              <ul className="feature-list">
                {c.platform.features.map((f) => (
                  <li key={f.title}>
                    <span className="feature-list__dot" aria-hidden="true" />
                    <div><h3>{f.title}</h3><p>{f.text}</p></div>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      {/* One CTA */}
      <CtaBand title={c.finalCta.title} text={c.finalCta.text} primary={c.finalCta.primary} />
    </>
  )
}
