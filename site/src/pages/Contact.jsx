import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, Newspaper, ArrowUpRight, MapPin } from 'lucide-react'
import { contact as c } from '../content/pages'
import { links, site } from '../content/site'
import { cities } from '../content/shared'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import Icon, { LinkedInIcon, CircleIcon } from '../components/ui/Icon'
import ContactForm from '../components/sections/ContactForm'

const TOPICS = ['general', 'partnerships', 'community', 'events', 'careers']

export default function Contact() {
  const [params] = useSearchParams()
  const [topic, setTopic] = useState(null)

  // Preselect topic from ?topic=… (after mount, so pre-rendered HTML matches)
  useEffect(() => {
    const t = params.get('topic')
    if (t && TOPICS.includes(t)) setTopic(t)
  }, [params])

  const pick = (t) => {
    setTopic(t)
    setTimeout(() => document.getElementById('cf-name')?.focus({ preventScroll: false }), 50)
  }

  const channels = [
    { icon: <CircleIcon />, label: 'Global community', value: 'Join us on Circle', href: links.circle },
    { icon: <LinkedInIcon />, label: 'LinkedIn — Germany', value: 'Berlin & Frankfurt Rhein-Main', href: links.linkedinGermany },
    { icon: <LinkedInIcon />, label: 'LinkedIn — Switzerland', value: 'Basel–Zürich', href: links.linkedinSwitzerland },
    { icon: <Newspaper aria-hidden="true" />, label: 'Newsletter', value: 'Event news by email', href: links.newsletter },
  ]

  return (
    <>
      <PageHero variant="image" {...c.hero} />

      <section id="contact-form" className="section section--light" aria-label="Contact form and details">
        <div className="container">
          <div className="contact-v2">
            {/* Left: topic picker + form */}
            <div>
              <Reveal className="topic-picker" role="group" aria-labelledby="types-title">
                <h2 id="types-title" className="topic-picker__title">{c.types.title}</h2>
                <p className="topic-picker__text">{c.types.text}</p>
                <div className="topic-picker__chips">
                  {c.types.cards.map((card) => (
                    <button key={card.topic} type="button" className="topic-chip" aria-pressed={topic === card.topic} onClick={() => pick(card.topic)}>
                      <Icon name={card.icon} />
                      <span><strong>{card.title}</strong><small>{card.text}</small></span>
                    </button>
                  ))}
                </div>
              </Reveal>
              <Reveal delay={0.05}>
                <ContactForm topic={topic} onTopicChange={setTopic} />
              </Reveal>
            </div>

            {/* Right: direct contact panel */}
            <Reveal as="aside" className="contact-panel" delay={0.1} aria-labelledby="social-title">
              <img className="contact-panel__art" src="/images/textures/protein-cluster.webp" alt="" aria-hidden="true" loading="lazy" />
              <h2 id="social-title">{c.social.title}</h2>
              <p className="contact-panel__text">{c.social.text}</p>

              <a className="contact-panel__email" href={`mailto:${site.email}`}>
                <Mail aria-hidden="true" />
                <span>{site.email}</span>
              </a>

              <ul className="contact-panel__channels">
                {channels.map((ch) => (
                  <li key={ch.label}>
                    <a href={ch.href} target="_blank" rel="noopener noreferrer">
                      <span className="contact-panel__icon">{ch.icon}</span>
                      <span className="contact-panel__label"><small>{ch.label}</small><strong>{ch.value}</strong></span>
                      <ArrowUpRight aria-hidden="true" className="contact-panel__arrow" />
                      <span className="visually-hidden"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>

              <div className="contact-panel__block">
                <h3>{c.next.title}</h3>
                <ol className="contact-steps">
                  {c.next.steps.map((s) => <li key={s}>{s}</li>)}
                </ol>
              </div>

              <div className="contact-panel__block">
                <h3>{c.hubsTitle}</h3>
                <ul className="contact-hubs">
                  {cities.map((city) => <li key={city.city}><MapPin aria-hidden="true" />{city.city}</li>)}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  )
}
