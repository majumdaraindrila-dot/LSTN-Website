import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Mail, Newspaper, ArrowUpRight, Check } from 'lucide-react'
import { contact as c } from '../content/pages'
import { links, site } from '../content/site'
import PageHero from '../components/ui/PageHero'
import Reveal from '../components/ui/Reveal'
import Backdrop from '../components/ui/Backdrop'
import { LinkedInIcon, CircleIcon } from '../components/ui/Icon'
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
    { icon: <LinkedInIcon />, label: 'LinkedIn Germany', value: 'Berlin & Rhein-Main-Neckar', href: links.linkedinGermany },
    { icon: <LinkedInIcon />, label: 'LinkedIn Switzerland', value: 'Basel–Zürich', href: links.linkedinSwitzerland },
    { icon: <Newspaper aria-hidden="true" />, label: 'Newsletter', value: 'Event news by email', href: links.newsletter },
  ]

  return (
    <>
      <PageHero variant="image" {...c.hero} />

      <section id="contact-form" className="section section--light" aria-label="Contact form and details">
        <Backdrop src="/images/photos/events/roundtable-women.webp" tone="light" position="center 35%" />
        <div className="container">
          <Reveal className="ask" role="group" aria-labelledby="types-title">
            <h2 id="types-title">{c.types.title}</h2>
            <p className="lead">{c.types.text}</p>
            <div className="ask__panels">
              {c.types.cards.map((card) => (
                <button key={card.topic} type="button" aria-pressed={topic === card.topic} onClick={() => pick(card.topic)}>
                  <img src={card.image} alt="" loading="lazy" />
                  <span className="ask__label"><strong>{card.title}</strong><small>{card.text}</small></span>
                  <span className="ask__check" aria-hidden="true"><Check /></span>
                </button>
              ))}
            </div>
          </Reveal>
          <div className="contact-v2">
            {/* Left: form */}
            <div>
              <Reveal delay={0.05}>
                <ContactForm topic={topic} onTopicChange={setTopic} />
              </Reveal>
            </div>

            {/* Right: direct contact panel */}
            <div>
            <Reveal as="aside" className="contact-panel" delay={0.1} aria-labelledby="social-title">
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
            </Reveal>
            <Reveal className="media contact-photo" delay={0.15}>
              <img src="/images/photos/events/community-laughing.webp" alt="Members sharing a laugh at one of our events" loading="lazy" />
            </Reveal>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
