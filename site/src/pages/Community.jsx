import { Zap, Search, Hand, Briefcase, Megaphone, MessagesSquare, Users, Repeat, BadgeCheck, Heart, Sparkles } from 'lucide-react'
import { community as c } from '../content/pages'
import { stats, links } from '../content/site'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import Backdrop from '../components/ui/Backdrop'
import { LinkedInIcon } from '../components/ui/Icon'
import Placeholder from '../components/ui/Placeholder'
import StatCounter from '../components/ui/StatCounter'
import CtaBand from '../components/ui/CtaBand'
import Points from '../components/ui/Points'
import HubLine from '../components/ui/HubLine'
import PhotoStack from '../components/graphics/PhotoStack'
import NetworkGlobe from '../components/graphics/NetworkGlobe'

const PLATFORM_ICONS = { zap: Zap, search: Search, hand: Hand, briefcase: Briefcase, megaphone: Megaphone, forum: MessagesSquare }
const TRIBE_ICONS = [Users, Repeat, BadgeCheck, Heart, Sparkles]

export default function Community() {
  return (
    <>
      {/* What it is */}
      <PageHero variant="image" {...c.hero} />

      {/* Platform — moved up: the virtual home, 24/7 */}
      <section className="section section--dark" aria-labelledby="platform-title" style={{ overflow: 'hidden' }}>
        <Backdrop src="/images/photos/events/roundtable-company-table.webp" tone="dark" position="center 60%" />
        <div className="container">
          <SectionHead eyebrow={c.platform.eyebrow} title={<span id="platform-title">{c.platform.title}</span>} text={c.platform.text} layout="split" />
          <div className="platform">
            <Reveal className="platform__visual">
              <div className="laptop">
                <div className="laptop__screen laptop__screen--shot">
                  {c.platform.screenshot ? (
                    <img src={c.platform.screenshot} alt="Inside our Circle community: the Introduce Yourself space, with Member Central, Community Forum, Careers and Matchmaking Hub in the sidebar" loading="lazy" />
                  ) : (
                    <Placeholder label="Authentic screenshot of our Circle community" />
                  )}
                </div>
                <div className="laptop__base" aria-hidden="true" />
              </div>
              {c.platform.callouts.map((co, i) => {
                const I = PLATFORM_ICONS[co.icon]
                return (
                  <div key={co.title} className={`callout callout--${co.pos}`} style={{ animationDelay: `${i * -2}s` }} aria-hidden="true">
                    <span className="callout__icon"><I /></span>
                    <span><strong>{co.title}</strong><small>{co.text}</small></span>
                  </div>
                )
              })}
            </Reveal>
            <Reveal as="ul" className="space-list" delay={0.1}>
              {c.platform.features.map((f) => {
                const I = PLATFORM_ICONS[f.icon]
                return (
                  <li key={f.title}>
                    <span className="space-list__icon" aria-hidden="true"><I /></span>
                    <div><h3>{f.title}</h3><p>{f.text}</p></div>
                  </li>
                )
              })}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Why a community — the tribe */}
      <section className="section section--light" aria-labelledby="tribe-title">
        <Backdrop src="/images/photos/events/community-laughing.webp" tone="light" side="right" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.tribe.eyebrow} title={<span id="tribe-title">{c.tribe.title}</span>} text={c.tribe.text} layout="split" />
          <Reveal as="ul" className="tribe">
            {c.tribe.pillars.map((p, i) => {
              const I = TRIBE_ICONS[i]
              return (
                <li key={p.title} className="orb" style={{ '--i': i }}>
                  <div className="orb__pop">
                    <div className="orb__float">
                      <span className="orb__ball" aria-hidden="true" />
                      <div className="orb__text">
                        <span className="orb__icon" aria-hidden="true"><I /></span>
                        <h3>{p.title}</h3>
                        <p>{p.text}</p>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </Reveal>
        </div>
      </section>

      {/* Outcome — level up */}
      <section className="section section--deep" aria-labelledby="outcomes-title">
        <Backdrop src="/images/photos/events/bd-group-booth.webp" tone="dark" side="left" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.outcomes.eyebrow} title={<span id="outcomes-title">{c.outcomes.title}</span>} text={c.outcomes.text} layout="split" />
          <Points items={c.outcomes.items} layout="rows" />
        </div>
      </section>

      {/* Where we meet */}
      <section className="section section--white" aria-labelledby="hubs-title">
        <Backdrop src="/images/photos/events/bd-crowd-listening.webp" tone="light" position="center 35%" />
        <div className="container">
          <div className="split">
            <Reveal className="globe-wrap"><NetworkGlobe /></Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">{c.hubs.eyebrow}</p>
              <h2 id="hubs-title">{c.hubs.title}</h2>
              <p className="lead">{c.hubs.text}</p>
              <HubLine />
              <div className="follow-row">
                <span className="follow-row__label">Follow your hub</span>
                <a href={links.linkedinGermany} target="_blank" rel="noopener noreferrer" className="follow-chip"><LinkedInIcon /> Germany<span className="visually-hidden"> on LinkedIn (opens in a new tab)</span></a>
                <a href={links.linkedinSwitzerland} target="_blank" rel="noopener noreferrer" className="follow-chip"><LinkedInIcon /> Switzerland<span className="visually-hidden"> on LinkedIn (opens in a new tab)</span></a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Proof */}
      <section className="section section--pink" aria-label="Proof">
        <Backdrop src="/images/photos/events/table-conversations.webp" tone="light" side="full" position="center 40%" />
        <div className="container">
          <div className="split proof-split">
            <div className="stat-row stat-row--stack">
              <StatCounter {...stats.activeMembers} />
              <StatCounter {...stats.events} />
            </div>
            <PhotoStack photos={c.photos} />
          </div>
        </div>
      </section>

      {/* One CTA */}
      <CtaBand title={c.finalCta.title} text={c.finalCta.text} primary={c.finalCta.primary} backdrop="/images/photos/events/bd-cta-community.webp" photo="/images/photos/events/pairs-networking-room.webp" />
    </>
  )
}
