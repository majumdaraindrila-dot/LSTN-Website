import Icon from './Icon'
import Reveal from './Reveal'

/** Open, box-free points. layout 'line' = stops along a drawn line, 'rows' = full-width rows. */
export default function Points({ items, layout = 'line' }) {
  return (
    <Reveal as="ul" className={`points points--${layout}`} style={{ '--n': items.length }}>
      {items.map((p, i) => (
        <li key={p.title} style={{ '--i': i }}>
          <span className="points__icon" aria-hidden="true"><Icon name={p.icon} /></span>
          <h3>{p.title}</h3>
          <p>{p.text}</p>
        </li>
      ))}
    </Reveal>
  )
}
