import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Plus } from 'lucide-react'
import Reveal from './Reveal'
import Frame3D from './Frame3D'
import StageArt from '../graphics/StageArt'

/**
 * Large interactive list beside one changing photo or animated visual.
 * Hover, focus or tap a row to open it. items: [{ title, text, image | art, to? }]
 */
export default function Showcase({ items, flip = false }) {
  const [active, setActive] = useState(0)
  return (
    <Reveal className={`show ${flip ? 'show--flip' : ''}`}>
      <Frame3D ratio="6 / 5" className="show__stage">
        {items.map((it, i) => (it.art
          ? <StageArt key={it.title} kind={it.art} className={i === active ? 'is-active' : ''} />
          : <img key={it.title} src={it.image} alt="" loading="lazy" className={i === active ? 'is-active' : ''} />
        ))}
      </Frame3D>
      <ul className="show__list">
        {items.map((it, i) => (
          <li key={it.title} className={i === active ? 'is-active' : ''} onPointerEnter={(e) => e.pointerType === 'mouse' && setActive(i)}>
            <h3>
              <button type="button" aria-expanded={i === active} onClick={() => setActive(i)} onFocus={() => setActive(i)}>
                {it.title}<Plus aria-hidden="true" />
              </button>
            </h3>
            <div className="show__body">
              <div>
                {it.art
                  ? <StageArt kind={it.art} className="show__inline" />
                  : <img className="show__inline" src={it.image} alt="" loading="lazy" />}
                <p>{it.text}</p>
                {it.to && <Link to={it.to} className="btn btn--more btn--sm">{it.cta || 'Explore'}<span className="visually-hidden">: {it.title}</span> <ArrowRight aria-hidden="true" /></Link>}
              </div>
            </div>
          </li>
        ))}
      </ul>
    </Reveal>
  )
}
