import { Play } from 'lucide-react'
import { events as c } from '../content/pages'
import { links } from '../content/site'
import { testimonials, cities, roundtableTopics, pastRoundtableHosts } from '../content/shared'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import Icon from '../components/ui/Icon'
import Backdrop from '../components/ui/Backdrop'
import { TestimonialCarousel } from '../components/ui/Testimonials'
import CtaBand from '../components/ui/CtaBand'

export default function Events() {
  return (
    <>
      {/* What it is */}
      <PageHero variant="image" {...c.hero} />

      <section className="section section--light" aria-labelledby="formats-title">
        <Backdrop src="/images/photos/events/bd-format-table.webp" tone="light" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.formats.eyebrow} title={<span id="formats-title">{c.formats.title}</span>} text={c.formats.text} layout="split" />
          <div className="grid grid--2">
            {c.formats.cards.map((card, i) => (
              <Reveal key={card.title} className="image-card" delay={i * 0.1}>
                <img src={card.image} alt="" loading="lazy" />
                <div className="image-card__body">
                  {card.badge && <span className="flag-badge">{card.badge}</span>}
                  <h3>{card.title}</h3>
                  <p>{card.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Outcome */}
      <section className="section section--deep" aria-labelledby="outcomes-title">
        <Backdrop src="/images/photos/events/backdrop-roundtable-night.webp" tone="dark" side="left" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.outcomes.eyebrow} title={<span id="outcomes-title">{c.outcomes.title}</span>} text={c.outcomes.text} layout="center" />
          <div className="grid grid--3">
            {c.outcomes.items.map((o, i) => (
              <Reveal key={o.title} className="card card--dark" delay={i * 0.08}>
                <span className="icon-badge icon-badge--lg"><Icon name={o.icon} /></span>
                <h3>{o.title}</h3>
                <p>{o.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal as="ul" className="format-line" aria-label="Event format">
            {c.outcomes.formatLine.map((f) => <li key={f}>{f}</li>)}
          </Reveal>
        </div>
      </section>

      {/* Roundtable topics */}
      <section className="section section--white" aria-labelledby="topics-title">
        <Backdrop src="/images/photos/events/roundtable-discussion.webp" tone="light" side="right" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.topics.eyebrow} title={<span id="topics-title">{c.topics.title}</span>} text={c.topics.text} layout="split" />
          <Reveal as="ul" className="topic-grid">
            {roundtableTopics.map((t, i) => (
              <li key={t.topic} className="topic">
                <span className="topic__num" aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
                <Icon name={t.icon} className="topic__icon" />
                <span>{t.topic}</span>
              </li>
            ))}
          </Reveal>
          <Reveal className="hosts mt-lg">
            <h3 className="logo-wall__title">{c.topics.pastHostsTitle}</h3>
            <ul className="hosts__list">
              {pastRoundtableHosts.map((h, i) => <li key={i} className={h.startsWith('[') ? 'is-placeholder' : ''}>{h}</li>)}
            </ul>
          </Reveal>
        </div>
      </section>

      {/* Where we meet */}
      <section className="section section--light" aria-labelledby="cities-title">
        <Backdrop src="/images/photos/events/bd-room-tables.webp" tone="light" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.cities.eyebrow} title={<span id="cities-title">{c.cities.title}</span>} text={c.cities.text} layout="split" />
          <div className="grid grid--4 city-grid">
            {cities.map((city, i) => (
              <Reveal key={city.city} className="city-card" delay={i * 0.08}>
                <div className="city-card__media">
                  {city.image ? <img src={city.image} alt="" loading="lazy" style={city.imagePosition ? { objectPosition: city.imagePosition } : undefined} /> : <img src="/images/textures/protein-wide.webp" alt="" loading="lazy" style={{ opacity: 0.5 }} />}
                </div>
                <span className="city-card__country">{city.country}</span>
                <h3>{city.city}</h3>
                <p>{city.text}</p>
                {city.credit && <a className="photo-credit" href={city.credit.href} target="_blank" rel="noopener noreferrer">{city.credit.text}</a>}
              </Reveal>
            ))}
            <Reveal className="city-card city-card--soon" delay={0.24}>
              <span className="city-card__plus" aria-hidden="true">+</span>
              <span className="city-card__country">Coming soon</span>
              <h3>{c.cities.comingSoon.title}</h3>
              <p>{c.cities.comingSoon.text}</p>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Proof: highlights */}
      <section className="section section--dark" aria-labelledby="highlights-title">
        <Backdrop src="/images/photos/events/speed-networking-room.webp" tone="dark" position="center 60%" />
        <div className="container">
          <SectionHead eyebrow={c.highlights.eyebrow} title={<span id="highlights-title">{c.highlights.title}</span>} text={c.highlights.text} layout="split" />
          <div className="gallery">
            {c.highlights.items.map((item, i) => {
              const videoUrl = item.video ? links.highlightVideos[item.video] : null
              return (
                <Reveal key={item.topic} className="gallery__item" delay={i * 0.06}>
                  <img src={item.image} alt="" loading="lazy" />
                  <span className="tag">{item.topic}</span>
                  <div>
                    <h3>{item.topic}</h3>
                    {item.video && (videoUrl ? (
                      <a className="btn btn--primary btn--sm" href={videoUrl} target="_blank" rel="noopener noreferrer">
                        <Play aria-hidden="true" /> Watch highlights<span className="visually-hidden">: {item.topic} (opens in a new tab)</span>
                      </a>
                    ) : (
                      <span className="btn btn--secondary btn--sm" aria-disabled="true"><Play aria-hidden="true" /> Highlight reel coming soon</span>
                    ))}
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Proof: testimonials */}
      <section className="section section--pink" aria-labelledby="testimonials-title">
        <Backdrop src="/images/photos/events/bd-tables-chatting.webp" tone="light" side="left" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.testimonials.eyebrow} title={<span id="testimonials-title">{c.testimonials.title}</span>} />
          <Reveal><TestimonialCarousel items={[testimonials.dennis, testimonials.julian, testimonials.rizgar, testimonials.paulina]} /></Reveal>
        </div>
      </section>

      {/* One CTA */}
      <CtaBand title={c.finalCta.title} text={c.finalCta.text} primary={c.finalCta.primary} backdrop="/images/photos/events/bd-cta-events.webp" photo="/images/photos/events/roundtable-circle.webp" />
    </>
  )
}
