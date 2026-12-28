import { MapPin } from 'lucide-react'
import { about as c } from '../content/pages'
import { founders, chapterLeads, volunteers, ambassadors } from '../content/shared'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import Frame3D from '../components/ui/Frame3D'
import Reveal from '../components/ui/Reveal'
import Backdrop from '../components/ui/Backdrop'
import { LinkedInIcon } from '../components/ui/Icon'
import ScrollText from '../components/ui/ScrollText'
import CtaBand from '../components/ui/CtaBand'

const initials = (n) => { const w = n.replace(/-/g, ' ').split(' ').filter(Boolean); return (w[0][0] + (w.length > 1 ? w[w.length - 1][0] : '')).toUpperCase() }

function Avatar({ person, size }) {
  return (
    <span className={`crew-avatar ${size === 'lg' ? 'crew-avatar--lg' : ''}`} aria-hidden="true">
      {person.image ? <img src={person.image} alt="" loading="lazy" /> : initials(person.name)}
    </span>
  )
}

function InLink({ person }) {
  return (
    <a className="crew-in" href={person.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${person.name} on LinkedIn (opens in a new tab)`}>
      <LinkedInIcon width={15} height={15} />
    </a>
  )
}

function CrewTile({ person }) {
  return (
    <li className="crew-tile">
      <Avatar person={person} />
      <strong>{person.name}</strong>
      <InLink person={person} />
    </li>
  )
}

function CrewGroup({ id, group, count, children }) {
  return (
    <div className="crew-group" aria-labelledby={`crew-${id}`}>
      <Reveal className="crew-group__head">
        <h3 id={`crew-${id}`}>{group.title} <span className="crew-group__count">{count}</span></h3>
        <p>{group.text}</p>
      </Reveal>
      {children}
    </div>
  )
}

export default function About() {
  return (
    <>
      <PageHero variant="image" eyebrow={c.hero.eyebrow} title={c.hero.title} text={c.hero.text} image={c.hero.image} imagePosition={c.hero.imagePosition} />

      {/* Mission & vision — the heart of the page */}
      <section className="section section--deep mission" aria-label="Mission and vision">
        <img className="mission__art" src="/images/textures/protein-coil.webp" alt="" aria-hidden="true" loading="lazy" />
        <div className="container">
          <div className="mission__part">
            <h2>{c.mission.title}</h2>
            <ScrollText>{c.mission.text}</ScrollText>
          </div>
          <div className="mission__part mission__part--right">
            <h2>{c.vision.title}</h2>
            <ScrollText>{c.vision.text}</ScrollText>
          </div>
        </div>
      </section>

      <section className="section section--light" aria-label="Why we started">
        <Backdrop src="/images/photos/events/bd-one-to-one-talks.webp" tone="light" position="center 35%" />
        <div className="container">
          {/* Why we started — short */}
          <div className="split">
            <Reveal>
              <Frame3D ratio="4 / 3"><img src={c.story.image} alt="Two professionals in a focused 1:1 conversation at one of our events" loading="lazy" /></Frame3D>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">{c.story.eyebrow}</p>
              <h2 style={{ fontSize: 'var(--fs-2xl)' }}>{c.story.title}</h2>
              {c.story.text.map((t) => <p key={t} className="lead">{t}</p>)}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="section section--white" aria-labelledby="team-title">
        <Backdrop src="/images/photos/events/bd-roundtable-lights.webp" tone="light" side="right" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.team.eyebrow} title={<span id="team-title">{c.team.title}</span>} text={c.team.text} layout="split" />
          <div className="founders">
            {founders.map((f, i) => (
              <Reveal key={f.name} className="person" delay={i * 0.1}>
                <div className="person__photo"><img src={f.image} alt={`Portrait of ${f.name}`} loading="lazy" /></div>
                <div>
                  <h3>{f.name}</h3>
                  <p className="person__role">{f.role}</p>
                  <p>{f.bio}</p>
                  {f.linkedin ? (
                    <a className="btn btn--more btn--sm" href={f.linkedin} target="_blank" rel="noopener noreferrer">
                      <LinkedInIcon width={16} height={16} /> LinkedIn profile<span className="visually-hidden"> of {f.name} (opens in a new tab)</span>
                    </a>
                  ) : (
                    <p className="person__todo">[Placeholder: LinkedIn profile URL]</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

        </div>
      </section>

      {/* Volunteers and Ambassadors: chapter leads, volunteers, ambassadors */}
      <section className="section section--light" aria-labelledby="crew-title">
        <Backdrop src="/images/photos/events/pairs-networking-room.webp" tone="light" position="center 60%" />
        <div className="container">
          <SectionHead eyebrow={c.crew.eyebrow} title={<span id="crew-title">{c.crew.title}</span>} text={c.crew.text} layout="split" />
          <Reveal as="figure" className="crew-photo">
            <Frame3D ratio="21 / 9"><img src="/images/photos/events/team-berlin-2026.webp" alt="Our Berlin volunteer team in purple LSTN shirts at an event booth" loading="lazy" /></Frame3D>
            <figcaption>{c.crew.photoCaption}</figcaption>
          </Reveal>

          <CrewGroup id="leads" group={c.crew.groups.leads} count={chapterLeads.length}>
            <Reveal as="ul" className="crew-leads">
              {chapterLeads.map((m) => (
                <li key={m.name} className="crew-lead">
                  <Avatar person={m} size="lg" />
                  <strong>{m.name}</strong>
                  <span className="crew-lead__hub"><MapPin aria-hidden="true" />{m.hub}</span>
                  <InLink person={m} />
                </li>
              ))}
            </Reveal>
          </CrewGroup>

          <CrewGroup id="volunteers" group={c.crew.groups.volunteers} count={volunteers.length}>
            <Reveal as="ul" className="crew-grid">
              {volunteers.map((m) => <CrewTile key={m.name} person={m} />)}
            </Reveal>
          </CrewGroup>

          <CrewGroup id="ambassadors" group={c.crew.groups.ambassadors} count={ambassadors.length}>
            <Reveal as="ul" className="crew-grid crew-grid--4">
              {ambassadors.map((m) => <CrewTile key={m.name} person={m} />)}
            </Reveal>
          </CrewGroup>
        </div>
      </section>

      <CtaBand title={c.finalCta.title} text={c.finalCta.text} primary={c.finalCta.primary} backdrop="/images/photos/events/bd-cta-about.webp" photo="/images/photos/events/roundtable-company-table.webp" />
    </>
  )
}
