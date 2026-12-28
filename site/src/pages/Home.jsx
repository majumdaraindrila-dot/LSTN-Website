import { home as c } from '../content/pages'
import { stats } from '../content/site'
import { testimonials, networkOrganizations, pillars, verticals } from '../content/shared'
import Cta from '../components/ui/Cta'
import Reveal from '../components/ui/Reveal'
import SectionHead from '../components/ui/SectionHead'
import StatCounter from '../components/ui/StatCounter'
import Backdrop from '../components/ui/Backdrop'
import { LogoMarquee } from '../components/ui/LogoWall'
import { QuoteCard } from '../components/ui/Testimonials'
import CtaBand from '../components/ui/CtaBand'
import Showcase from '../components/ui/Showcase'
import HubLine from '../components/ui/HubLine'
import PhraseRotator from '../components/ui/PhraseRotator'
import ConnectionLines from '../components/graphics/ConnectionLines'
import EcosystemGraphic from '../components/graphics/EcosystemGraphic'
import ConvergenceScene from '../components/graphics/ConvergenceScene'
import PhotoTunnel from '../components/graphics/PhotoTunnel'
import NetworkGlobe from '../components/graphics/NetworkGlobe'

/** Renders `text`, wrapping the first occurrence of `word` in <em> (lime). */
function Highlight({ text, word }) {
  if (!word || !text.includes(word)) return text
  const [a, ...b] = text.split(word)
  return <>{a}<em>{word}</em>{b.join(word)}</>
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
            <h1><Highlight text={c.hero.title} word={c.hero.highlight} /></h1>
            <p className="hero__headline">{c.hero.headline}</p>
            <PhraseRotator phrases={c.hero.phrases} full={c.hero.text} />
            <Cta cta={c.hero.primary} size="xl" />
          </div>
          <div className="hero__foot">
            <ul className="hero__tags" aria-label="Sectors">
              {verticals.map((v) => <li key={v}>{v}</li>)}
            </ul>
            <a href="#proof" className="scroll-cue"><span aria-hidden="true" />Scroll</a>
          </div>
        </div>
      </header>

      {/* PROOF — connection-based numbers */}
      <section id="proof" className="section section--pink metro" aria-labelledby="proof-title">
        <div className="metro__map" aria-hidden="true"><img src="/images/textures/metro-map.webp" alt="" /></div>
        <div className="container">
          <SectionHead title={<span id="proof-title">{c.proof.title}</span>} />
          <div className="stat-row stat-row--4 stat-row--stops">
            <StatCounter {...stats.reach} />
            <StatCounter {...stats.members} />
            <StatCounter {...stats.events} />
            <StatCounter {...stats.connections} />
          </div>
        </div>
      </section>

      {/* 3D: silos → helix → network, driven by scroll */}
      <ConvergenceScene content={c.convergence} />

      {/* WHY WE EXIST — intro, silos → convergence, then the people who make it work */}
      <section className="section section--deep" aria-labelledby="why-title">
        <Backdrop src="/images/photos/events/roundtable-group.webp" tone="dark" position="center 55%" />
        <div className="container">
          <SectionHead eyebrow={c.why.eyebrow} title={<span id="why-title">{c.why.title}</span>} text={c.why.text} layout="split" />
          <EcosystemGraphic />
          <Reveal className="infra">
            <img src={c.why.image} alt="Members deep in conversation around a roundtable" loading="lazy" />
            <div className="infra__text">
              <h3>{c.why.infraTitle}</h3>
              <p>{c.why.infraText}</p>
              <span className="infra__caption"><span className="why-photo__dot" aria-hidden="true" />{c.why.imageCaption}</span>
            </div>
          </Reveal>
        </div>
      </section>

      {/* WHAT WE DO */}
      <section className="section section--light" aria-labelledby="wwd-title">
        <Backdrop src="/images/photos/events/backdrop-conversation-group.webp" tone="light" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.whatWeDo.eyebrow} title={<span id="wwd-title">{c.whatWeDo.title}</span>} text={c.whatWeDo.text} layout="split" />
          <Showcase items={pillars} />
        </div>
      </section>

      {/* EVENTS — headline, photos, then the details */}
      <section className="section section--dark" aria-labelledby="events-title" style={{ overflow: 'hidden' }}>
        <div className="container">
          <SectionHead eyebrow={c.events.eyebrow} title={<span id="events-title">{c.events.title}</span>} text={c.events.text[0]} layout="split" />
        </div>
        <PhotoTunnel label={c.events.tunnelLabel} />
        <div className="container">
          <ul className="format-grid">
            {c.events.format.map((f, i) => (
              <Reveal as="li" key={f.title} delay={i * 0.08}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </Reveal>
            ))}
          </ul>
          <Cta cta={c.events.more} variant="link" />
        </div>
      </section>

      {/* PROOF — testimonials */}
      <section className="section section--pink" aria-labelledby="outcomes-title">
        <Backdrop src="/images/photos/events/bd-women-roundtable.webp" tone="light" side="left" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.outcomes.eyebrow} title={<span id="outcomes-title">{c.outcomes.title}</span>} text={c.outcomes.text} layout="split" />
          <div className="quote-trio">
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
          <h3 className="logo-wall__title">{c.network.orgsTitle}</h3>
        </div>
        <LogoMarquee logos={networkOrganizations.slice(0, 9)} />
        <LogoMarquee logos={networkOrganizations.slice(9)} reverse label="More organizations in our network" />
      </section>

      {/* COMMUNITY — three regions, no separate CTAs */}
      <section className="section section--deep" aria-labelledby="community-title">
        <Backdrop src="/images/photos/events/open-networking.webp" tone="dark" position="center 60%" />
        <div className="container">
          <div className="split">
            <Reveal>
              <p className="eyebrow">{c.community.eyebrow}</p>
              <h2 id="community-title">{c.community.title}</h2>
              <p className="lead">{c.community.text}</p>
              <HubLine />
              <div className="mt-lg"><Cta cta={c.community.more} variant="link" /></div>
            </Reveal>
            <Reveal delay={0.1}><NetworkGlobe /></Reveal>
          </div>
        </div>
      </section>

      {/* CAREERS — two audiences */}
      <section className="section section--light section--flush" aria-labelledby="careers-title">
        <div className="container">
          <SectionHead eyebrow={c.careers.eyebrow} title={<span id="careers-title">{c.careers.title}</span>} layout="split">
            <Cta cta={c.careers.more} variant="link" />
          </SectionHead>
        </div>
        <div className="diptych">
          {[c.careers.companies, c.careers.talent].map((a) => (
            <article key={a.title}>
              <img src={a.image} alt="" loading="lazy" />
              <Reveal><h3>{a.title}</h3><p>{a.text}</p></Reveal>
            </article>
          ))}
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
      <CtaBand title={c.finalCta.title} text={c.finalCta.text} primary={c.finalCta.primary} backdrop="/images/photos/events/bd-cta-home.webp" photo="/images/photos/events/speed-networking-room.webp" />
    </>
  )
}
