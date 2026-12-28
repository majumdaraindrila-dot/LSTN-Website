import { ArrowUpRight, Compass } from 'lucide-react'
import { partners as c } from '../content/pages'
import { links } from '../content/site'
import { testimonials, pastSponsors, cities } from '../content/shared'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import Icon from '../components/ui/Icon'
import Backdrop from '../components/ui/Backdrop'
import { LogoWall } from '../components/ui/LogoWall'
import { TestimonialCarousel } from '../components/ui/Testimonials'
import CtaBand from '../components/ui/CtaBand'
import CompositionChart from '../components/graphics/CompositionChart'

// Region cards reuse the hub images from the Events page
const REGION_IMAGES = { berlin: cities[0], frankfurt: cities[1], basel: cities[2] }

export default function Partners() {
  return (
    <>
      {/* What it is */}
      <PageHero variant="image" {...c.hero} />

      {/* Who you'll reach */}
      <section className="section section--deep" aria-labelledby="aud-title">
        <Backdrop src="/images/photos/events/bd-bar-conversations.webp" tone="dark" side="left" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.audience.eyebrow} title={<span id="aud-title">{c.audience.title}</span>} text={c.audience.text} layout="split" />
          <Reveal>
            <CompositionChart rows={c.audience.composition} />
            <p className="chart-note">{c.audience.note}</p>
          </Reveal>
        </div>
      </section>

      {/* What you get */}
      <section className="section section--light" aria-labelledby="ben-title">
        <Backdrop src="/images/photos/events/backdrop-table-discussion.webp" tone="light" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.benefits.eyebrow} title={<span id="ben-title">{c.benefits.title}</span>} text={c.benefits.text} layout="split" />
          <div className="grid grid--4">
            {c.benefits.items.map((b, i) => (
              <Reveal key={b.title} className="card card--hover" delay={i * 0.06}>
                <span className="icon-badge icon-badge--lg"><Icon name={b.icon} /></span>
                <h3>{b.title}</h3>
                <p>{b.text}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="journey-note">
            <span className="journey-note__icon" aria-hidden="true"><Compass /></span>
            <p>{c.benefits.journey}</p>
          </Reveal>
        </div>
      </section>

      {/* Regions + decks */}
      <section className="section section--pink" aria-labelledby="spons-title">
        <Backdrop src="/images/photos/events/bd-pairs-room.webp" tone="light" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.sponsorship.eyebrow} title={<span id="spons-title">{c.sponsorship.title}</span>} text={c.sponsorship.text} layout="split" />
          <div className="grid grid--3">
            {c.sponsorship.regions.map((r, i) => {
              const deck = links.sponsorshipDecks[r.key]
              const img = REGION_IMAGES[r.key]
              return (
                <Reveal key={r.key} className="region-card2" delay={i * 0.08}>
                  <div className="region-card2__media">
                    <img src={img.image} alt="" loading="lazy" style={img.imagePosition ? { objectPosition: img.imagePosition } : undefined} />
                    <span className="city-card__country">{r.country}</span>
                    {img.credit && <a className="photo-credit photo-credit--corner" href={img.credit.href} target="_blank" rel="noopener noreferrer">{img.credit.text}</a>}
                  </div>
                  <div className="region-card2__body">
                    <h3>{r.title}</h3>
                    <p>{r.text}</p>
                    {deck && (
                      <a className="btn btn--dark btn--sm" href={deck} target="_blank" rel="noopener noreferrer">
                        {r.deckLabel} <ArrowUpRight aria-hidden="true" />
                        <span className="visually-hidden"> (opens in a new tab)</span>
                      </a>
                    )}
                  </div>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* Proof: companies + stories */}
      <section className="section section--white" aria-labelledby="sponsors-title">
        <Backdrop src="/images/photos/events/peer-conversation.webp" tone="light" side="right" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.sponsors.eyebrow} title={<span id="sponsors-title">{c.sponsors.title}</span>} />
          <Reveal><LogoWall logos={pastSponsors} /></Reveal>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="stories-title">
        <Backdrop src="/images/photos/events/open-networking.webp" tone="dark" side="left" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.stories.eyebrow} title={<span id="stories-title">{c.stories.title}</span>} />
          <Reveal><TestimonialCarousel items={[testimonials.rizgar, testimonials.paulina]} label="Partner success stories" /></Reveal>
        </div>
      </section>

      {/* One CTA */}
      <CtaBand title={c.finalCta.title} text={c.finalCta.text} primary={c.finalCta.primary} backdrop="/images/photos/events/bd-cta-partners.webp" photo="/images/photos/events/expert-roundtable.webp" />
    </>
  )
}
