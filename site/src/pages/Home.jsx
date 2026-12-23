import { Link } from 'react-router-dom'
import { MapPin, ArrowRight, Building2, UserRound, Plus } from 'lucide-react'
import { home as c } from '../content/pages'
import { stats } from '../content/site'
import { testimonials, networkOrganizations, pillars, verticals, cities } from '../content/shared'
import Cta from '../components/ui/Cta'
import Reveal from '../components/ui/Reveal'
import SectionHead from '../components/ui/SectionHead'
import StatCounter from '../components/ui/StatCounter'
import Icon from '../components/ui/Icon'
import Backdrop from '../components/ui/Backdrop'
import { LogoWall } from '../components/ui/LogoWall'
import { QuoteCard } from '../components/ui/Testimonials'
import CtaBand from '../components/ui/CtaBand'
import ConnectionLines from '../components/graphics/ConnectionLines'
import EcosystemGraphic from '../components/graphics/EcosystemGraphic'
import NetworkGlobe from '../components/graphics/NetworkGlobe'

/** Renders `text`, wrapping the first occurrence of `word` in <em> (lime). */
function Highlight({ text, word }) {
  if (!word || !text.includes(word)) return text
  const [a, ...b] = text.split(word)
  return <>{a}<em>{word}</em>{b.join(word)}</>
}

/** Card that links to a page when `to` is set (navigation, not a CTA button). */
function PillarCard({ p, delay }) {
  const inner = (
    <>
      <span className="pillar__num" aria-hidden="true" />
      <span className="icon-badge"><Icon name={p.icon} /></span>
      <h3>{p.title}</h3>
      <p>{p.text}</p>
      {p.to && <ArrowRight className="card__arrow" aria-hidden="true" />}
    </>
  )
  return (
    <Reveal className="pillar-cell" delay={delay}>
      {p.to ? <Link to={p.to} className="card card--hover card--link pillar">{inner}</Link> : <div className="card pillar">{inner}</div>}
    </Reveal>
  )
}

export default function Home() {
  return (
    <>
      {/* HERO — what it is + the one CTA */}
      <header className="hero">
        <div className="hero__media" aria-hidden="true">
          {c.hero.video ? (
            <video src={c.hero.video} poster={c.hero.image} autoPlay muted loop playsInline />
          ) : (
            <img src={c.hero.image} alt="" fetchPriority="high" style={{ objectPosition: c.hero.imagePosition }} />
          )}
        </div>
        <ConnectionLines className="hero__lines" animated />
        <div className="container">
          <div className="hero__content">
            <p className="eyebrow">{c.hero.eyebrow}</p>
            <h1><Highlight text={c.hero.title} word={c.hero.highlight} /></h1>
            <p className="hero__headline">{c.hero.headline}</p>
            <p className="lead">{c.hero.text}</p>
            <Cta cta={c.hero.primary} />
          </div>
          <div className="hero__foot">
            <ul className="hero__tags" aria-label="Sectors">
              {verticals.map((v) => <li key={v} className="tag">{v}</li>)}
            </ul>
            <a href="#proof" className="scroll-cue"><span aria-hidden="true" />Scroll</a>
          </div>
        </div>
      </header>

      {/* PROOF — connection-based numbers */}
      <section id="proof" className="section section--white section--tight" aria-labelledby="proof-title">
        <Backdrop src="/images/photos/events/speed-networking-table.webp" tone="light" side="full" position="center 40%" />
        <div className="container">
          <Reveal>
            <h2 id="proof-title" style={{ fontSize: 'var(--fs-2xl)', maxWidth: '22ch' }}>{c.proof.title}</h2>
          </Reveal>
          <div className="stat-row stat-row--4 mt-lg">
            <StatCounter {...stats.reach} />
            <StatCounter {...stats.members} />
            <StatCounter {...stats.events} />
            <StatCounter {...stats.connections} />
          </div>
        </div>
      </section>

      {/* WHY WE EXIST */}
      <section className="section section--deep" aria-labelledby="why-title" style={{ overflow: 'hidden' }}>
        <img src="/images/textures/protein-strand.webp" alt="" aria-hidden="true" loading="lazy" style={{ position: 'absolute', right: '-10%', top: '-4%', width: 'min(900px, 80%)', opacity: 0.14, zIndex: -1, pointerEvents: 'none' }} />
        <div className="container">
          <div className="split split--top">
            <Reveal className="sticky-col">
              <p className="eyebrow">{c.why.eyebrow}</p>
              <h2 id="why-title">{c.why.title}</h2>
              <p className="lead">{c.why.text}</p>
              <div className="mt-lg" style={{ paddingTop: '1.75rem', borderTop: '1px solid var(--line-on-dark)' }}>
                <h3 style={{ color: 'var(--lime-500)', fontSize: 'var(--fs-2xl)' }}>{c.why.infraTitle}</h3>
                <p className="lead">{c.why.infraText}</p>
              </div>
              {c.why.image && (
                <figure className="why-photo">
                  <img src={c.why.image} alt="Members deep in conversation around a roundtable" loading="lazy" />
                  <figcaption><span className="why-photo__dot" aria-hidden="true" />{c.why.imageCaption}</figcaption>
                </figure>
              )}
            </Reveal>
            <EcosystemGraphic />
          </div>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section section--light" aria-labelledby="wwd-title">
        <Backdrop src="/images/photos/events/backdrop-conversation-group.webp" tone="light" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.whatWeDo.eyebrow} title={<span id="wwd-title">{c.whatWeDo.title}</span>} text={c.whatWeDo.text} layout="split" />
          <div className="grid grid--3 pillar-grid">
            {pillars.map((p, i) => <PillarCard key={p.title} p={p} delay={(i % 3) * 0.08} />)}
          </div>
        </div>
      </section>

      {/* EVENTS — outcome first */}
      <section className="section section--dark" aria-labelledby="events-title" style={{ overflow: 'hidden' }}>
        <div className="container">
          <div className="split split--top">
            <div>
              <Reveal>
                <p className="eyebrow">{c.events.eyebrow}</p>
                <h2 id="events-title">{c.events.title}</h2>
                {c.events.text.map((t) => <p key={t} className="lead">{t}</p>)}
              </Reveal>
              <Reveal className="mt-lg" delay={0.1}>
                <ul className="feature-list">
                  {c.events.format.map((f) => (
                    <li key={f.title}>
                      <span className="feature-list__dot feature-list__dot--lime" aria-hidden="true" />
                      <div>
                        <h3 className="feature-list__title">{f.title}</h3>
                        <p>{f.text}</p>
                      </div>
                    </li>
                  ))}
                </ul>
                <div className="mt-lg"><Cta cta={c.events.more} variant="link" /></div>
              </Reveal>
            </div>
            <Reveal className="collage sticky-col" delay={0.15}>
              <div className="media"><img src={c.events.images[0]} alt="Participants at a speed-networking evening in Berlin" loading="lazy" /></div>
              <div className="media"><img src={c.events.images[1]} alt="An expert-led roundtable discussion" loading="lazy" /></div>
              <div className="media media--duotone"><img src={c.events.images[2]} alt="Two participants in a 1:1 conversation" loading="lazy" /></div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PROOF — testimonials */}
      <section className="section section--pink" aria-labelledby="outcomes-title">
        <Backdrop src="/images/photos/events/bd-women-roundtable.webp" tone="light" side="left" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.outcomes.eyebrow} title={<span id="outcomes-title">{c.outcomes.title}</span>} text={c.outcomes.text} layout="split" />
          <div className="grid grid--3">
            {[testimonials.dennis, testimonials.julian, testimonials.rizgar].map((t, i) => (
              <Reveal key={t.name} delay={i * 0.08}><QuoteCard t={t} /></Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* THE NETWORK — one logo wall */}
      <section className="section section--white" aria-labelledby="network-title">
        <Backdrop src="/images/photos/events/bd-room-wide.webp" tone="light" side="right" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.network.eyebrow} title={<span id="network-title">{c.network.title}</span>} layout="split" text={c.network.text}>
            <ul className="cluster" style={{ listStyle: 'none', padding: 0, margin: '1rem 0 0' }}>
              {verticals.map((v) => <li key={v} className="tag">{v}</li>)}
            </ul>
          </SectionHead>
          <Reveal><LogoWall title={c.network.orgsTitle} logos={networkOrganizations} /></Reveal>
        </div>
      </section>

      {/* COMMUNITY — three regions, no separate CTAs */}
      <section className="section section--deep" aria-labelledby="community-title">
        <div className="container">
          <div className="split">
            <Reveal>
              <p className="eyebrow">{c.community.eyebrow}</p>
              <h2 id="community-title">{c.community.title}</h2>
              <p className="lead">{c.community.text}</p>
              <ul className="region-list">
                {cities.map((city) => (
                  <li key={city.city}>
                    <MapPin aria-hidden="true" />
                    <span><strong>{city.city}</strong><small>{city.country}</small></span>
                  </li>
                ))}
                <li className="region-list__more">
                  <Plus aria-hidden="true" />
                  <span><strong>More coming online soon</strong><small>New hubs on the way</small></span>
                </li>
              </ul>
              <div className="mt-lg"><Cta cta={c.community.more} variant="link" /></div>
            </Reveal>
            <Reveal delay={0.1}><NetworkGlobe /></Reveal>
          </div>
        </div>
      </section>

      {/* CAREERS — two audiences */}
      <section className="section section--light" aria-labelledby="careers-title">
        <Backdrop src="/images/photos/events/mentor-conversation.webp" tone="light" side="left" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.careers.eyebrow} title={<span id="careers-title">{c.careers.title}</span>} layout="split">
            <Cta cta={c.careers.more} variant="link" />
          </SectionHead>
          <div className="grid grid--2">
            <Reveal className="audience-card audience-card--dark">
              <span className="icon-badge"><Building2 aria-hidden="true" strokeWidth={1.6} /></span>
              <h3>{c.careers.companies.title}</h3>
              <p>{c.careers.companies.text}</p>
            </Reveal>
            <Reveal className="audience-card" delay={0.1}>
              <span className="icon-badge"><UserRound aria-hidden="true" strokeWidth={1.6} /></span>
              <h3>{c.careers.talent.title}</h3>
              <p>{c.careers.talent.text}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* PARTNERS */}
      <section className="section section--dark" aria-labelledby="partners-title" style={{ overflow: 'hidden' }}>
        <Backdrop src="/images/photos/events/bd-big-table.webp" tone="dark" side="right" position="center 35%" />
        <div className="container">
          <Reveal className="partners-teaser">
            <div>
              <p className="eyebrow">{c.partners.eyebrow}</p>
              <h2 id="partners-title">{c.partners.title}</h2>
            </div>
            <div>
              <p className="lead">{c.partners.text}</p>
              <Cta cta={c.partners.more} variant="link" />
            </div>
          </Reveal>
        </div>
      </section>

      {/* ONE CTA */}
      <CtaBand title={c.finalCta.title} text={c.finalCta.text} primary={c.finalCta.primary} backdrop="/images/photos/events/bd-cta-home.webp" />
    </>
  )
}
