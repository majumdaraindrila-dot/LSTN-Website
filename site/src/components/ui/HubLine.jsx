import Reveal from './Reveal'
import { cities } from '../../content/shared'

/** Our hubs as stops on a transit line (the map motif in the brand guide). City first, country underneath. */
export default function HubLine() {
  return (
    <Reveal as="ol" className="hubline">
      {cities.map((c, i) => (
        <li key={c.city} style={{ '--i': i }}>
          <strong>{c.city}</strong>
          <span>{c.country}</span>
        </li>
      ))}
      <li className="hubline__next" style={{ '--i': cities.length }}>
        <strong>Next stop: your city?</strong>
        <span>More coming online soon</span>
      </li>
    </Reveal>
  )
}
