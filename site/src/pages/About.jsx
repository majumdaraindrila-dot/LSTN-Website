import { Target, Telescope, MapPin } from 'lucide-react'
import { about as c } from '../content/pages'
import { founders, team } from '../content/shared'
import PageHero from '../components/ui/PageHero'
import SectionHead from '../components/ui/SectionHead'
import Reveal from '../components/ui/Reveal'
import Backdrop from '../components/ui/Backdrop'
import { LinkedInIcon } from '../components/ui/Icon'
import CtaBand from '../components/ui/CtaBand'

const initials = (n) => n.split(' ').map((p) => p[0]).slice(0, 2).join('')

export default function About() {
  return (
    <>
      <PageHero variant="image" eyebrow={c.hero.eyebrow} title={c.hero.title} text={c.hero.text} image={c.hero.image} imagePosition={c.hero.imagePosition} />

      {/* Mission & vision — the heart of the page */}
      <section className="section section--light" aria-label="Mission and vision">
        <Backdrop src="/images/photos/events/bd-one-to-one-talks.webp" tone="light" position="center 35%" />
        <div className="container">
          <div className="grid grid--2">
            <Reveal className="mv-panel mv-panel--dark">
              <span className="icon-badge icon-badge--lg"><Target aria-hidden="true" strokeWidth={1.6} /></span>
              <h2>{c.mission.title}</h2>
              <p>{c.mission.text}</p>
            </Reveal>
            <Reveal className="mv-panel mv-panel--pink" delay={0.1}>
              <span className="icon-badge icon-badge--lg"><Telescope aria-hidden="true" strokeWidth={1.6} /></span>
              <h2>{c.vision.title}</h2>
              <p>{c.vision.text}</p>
            </Reveal>
          </div>

          {/* Why we started — short */}
          <div className="split mt-xl">
            <Reveal className="media" style={{ aspectRatio: '4 / 3' }}>
              <img src={c.story.image} alt="Two professionals in a focused 1:1 conversation at one of our events" loading="lazy" />
            </Reveal>
            <Reveal delay={0.1}>
              <p className="eyebrow">{c.story.eyebrow}</p>
              <h2 style={{ fontSize: 'var(--fs-2xl)' }}>{c.story.title}</h2>
              {c.story.text.map((t) => <p key={t} className="lead">{t}</p>)}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Founders & team */}
      <section className="section section--white" aria-labelledby="team-title">
        <Backdrop src="/images/photos/events/bd-roundtable-lights.webp" tone="light" side="right" position="center 35%" />
        <div className="container">
          <SectionHead eyebrow={c.team.eyebrow} title={<span id="team-title">{c.team.title}</span>} text={c.team.text} layout="split" />
          <div className="grid grid--2">
            {founders.map((f, i) => (
              <Reveal key={f.name} className="person" delay={i * 0.1}>
                <div className="person__photo"><img src={f.image} alt={`Portrait of ${f.name}`} loading="lazy" /></div>
                <div>
                  <h3>{f.name}</h3>
                  <p className="person__role">{f.role}</p>
                  <p>{f.bio}</p>
                  {f.linkedin ? (
                    <a className="link-arrow" href={f.linkedin} target="_blank" rel="noopener noreferrer">
                      <LinkedInIcon width={16} height={16} /> LinkedIn profile<span className="visually-hidden"> of {f.name} (opens in a new tab)</span>
                    </a>
                  ) : (
                    <p className="person__todo">[Placeholder: LinkedIn profile URL]</p>
                  )}
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-xl roster-head">
            <h3 className="logo-wall__title">{c.team.volunteersTitle}</h3>
            {c.team.volunteersNote && <p className="roster-head__note">{c.team.volunteersNote}</p>}
          </Reveal>
          <Reveal as="ul" className="roster">
            {team.map((m, i) => (
              <li key={i} className={`roster__item ${m.placeholder ? 'is-placeholder' : ''}`}>
                <span className="roster__avatar">
                  {m.image ? <img src={m.image} alt="" loading="lazy" /> : initials(m.name)}
                </span>
                <span className="roster__text">
                  <strong>{m.name}</strong>
                  <small>{m.role}{m.hub && <> · <MapPin aria-hidden="true" />{m.hub}</>}</small>
                </span>
                {m.linkedin && (
                  <a className="roster__in" href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`${m.name} on LinkedIn (opens in a new tab)`}>
                    <LinkedInIcon width={16} height={16} />
                  </a>
                )}
              </li>
            ))}
          </Reveal>
        </div>
      </section>

      <CtaBand title={c.finalCta.title} text={c.finalCta.text} primary={c.finalCta.primary} backdrop="/images/photos/events/bd-cta-about.webp" />
    </>
  )
}
