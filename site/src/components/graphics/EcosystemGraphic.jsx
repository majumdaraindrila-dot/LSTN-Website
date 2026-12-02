import { HeartPulse, Brain, Dna, Pill, MonitorSmartphone, UsersRound, BrainCircuit, RefreshCcw, ArrowLeftRight, Infinity as InfinityIcon } from 'lucide-react'
import Reveal from '../ui/Reveal'

function CellIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" {...props}>
      <path d="M12 3.5c2.2 0 2.9 1.3 4.6 1.9 1.8.7 3.4 1.4 3.4 3.9 0 2 1 2.6 1 4.2 0 2.6-2.2 3.4-3.5 4.7-1.4 1.5-2.4 2.8-5.5 2.8s-4.2-1.4-5.6-2.8C5 16.9 3 16.1 3 13.5c0-1.6 1-2.2 1-4.2 0-2.5 1.6-3.2 3.4-3.9 1.7-.6 2.4-1.9 4.6-1.9Z" />
      <circle cx="12" cy="12.5" r="2.4" />
      <circle cx="8" cy="9" r="1" /><circle cx="16" cy="9" r="1" /><circle cx="8" cy="16" r="1" /><circle cx="16" cy="16" r="1" />
    </svg>
  )
}

const silos = [
  { label: 'Cancer', Icon: CellIcon },
  { label: 'Cardiovascular Disease', Icon: HeartPulse },
  { label: 'Neurodegenerative Disease', Icon: Brain },
  { label: 'Metabolic Disease', Icon: RefreshCcw },
]
/** Three streams that feed into each other, then merge into one learning system. */
const streams = [
  { title: 'Science', items: 'Biotech · Pharma', icons: [Dna, Pill] },
  { title: 'Technology', items: 'Health Tech · AI', icons: [MonitorSmartphone, BrainCircuit] },
  { title: 'Data', items: 'Patient & real-world data', icons: [UsersRound] },
]

/**
 * Web version of the ecosystem graphic: disease & technology silos →
 * three streams (science, technology, data) feeding into each other → one learning system.
 */
export default function EcosystemGraphic() {
  return (
    <div className="eco">
      <Reveal className="eco__panel">
        <div className="eco__head">
          <span className="eco__step">01</span>
          <div>
            <h3>From disease and technology silos…</h3>
            <p>Chronic diseases share major underlying pathways (e.g. aging), but the ecosystems tackling them remain fragmented and siloed. They cannot be solved by one technology, company, or treatment alone.</p>
          </div>
        </div>
        <ul className="eco__silos" role="list">
          {silos.map(({ label, Icon }) => (
            <li key={label}>
              <Icon className="eco__icon" />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </Reveal>

      <div className="eco__arrow" aria-hidden="true">
        <svg viewBox="0 0 24 60" fill="none"><path d="M12 0v52m0 0-8-8m8 8 8-8" stroke="currentColor" strokeWidth="2" strokeDasharray="4 5" /></svg>
      </div>

      <Reveal className="eco__panel eco__panel--glow" delay={0.1}>
        <div className="eco__head">
          <span className="eco__step">02</span>
          <div>
            <h3>…to convergence and cures</h3>
            <p>Silos fragment data, obscure insights, and lose value between boundaries. The future of medicine will be based on integrated, continuously learning systems to enable better prevention and eventual cures.</p>
          </div>
        </div>
        <div className="eco__streams">
          {streams.map((st, i) => (
            <div key={st.title} className="eco__stream-wrap">
              {i > 0 && (
                <span className="eco__link" aria-hidden="true" title="Feeds into each other">
                  <ArrowLeftRight />
                </span>
              )}
              <div className="eco__stream">
                <span className="eco__stream-icons" aria-hidden="true">
                  {st.icons.map((I, k) => <I key={k} strokeWidth={1.6} />)}
                </span>
                <strong>{st.title}</strong>
                <span>{st.items}</span>
              </div>
            </div>
          ))}
        </div>
        <svg className="eco__funnel" viewBox="0 0 300 90" preserveAspectRatio="none" aria-hidden="true">
          {['M50 0 C50 50 150 40 150 90', 'M150 0 L150 90', 'M250 0 C250 50 150 40 150 90'].map((d) => (
            <g key={d}>
              <path d={d} fill="none" stroke="rgba(150,242,0,.35)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
              <path d={d} fill="none" stroke="#96F200" strokeWidth="2.5" className="eco__flow" vectorEffect="non-scaling-stroke" />
            </g>
          ))}
        </svg>
        <div className="eco__system">
          <span className="eco__system-icon" aria-hidden="true"><InfinityIcon strokeWidth={1.6} /></span>
          <div>
            <strong>One continuously learning health system</strong>
            <span>Better prevention today. Cures tomorrow.</span>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
