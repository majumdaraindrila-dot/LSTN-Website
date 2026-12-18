import { Children, cloneElement, isValidElement } from 'react'
import Reveal from './Reveal'

/**
 * Splits a heading into words so they can rise in one after another when the
 * section scrolls into view. Accepts a string or an element whose child is a
 * string (e.g. <span id="...">Title</span>). The full text stays in the DOM,
 * so it is readable without JavaScript and by screen readers.
 */
export function SplitWords({ children }) {
  const split = (text) =>
    text.split(/(\s+)/).map((w, i) =>
      /^\s+$/.test(w) ? w : (
        <span className="word" key={i} style={{ '--w': i / 2 }}>
          <span className="word__inner">{w}</span>
        </span>
      ),
    )
  if (typeof children === 'string') return split(children)
  if (isValidElement(children) && typeof children.props.children === 'string') {
    return cloneElement(children, {}, split(children.props.children))
  }
  return Children.map(children, (c) => c)
}

/** Eyebrow + title + intro text. layout: 'left' | 'center' | 'split' */
export default function SectionHead({ eyebrow, title, text, layout = 'left', as: H = 'h2', children }) {
  const texts = Array.isArray(text) ? text : text ? [text] : []
  const heading = <H className="split-heading"><SplitWords>{title}</SplitWords></H>
  if (layout === 'split') {
    return (
      <Reveal className="section-head section-head--split">
        <div>
          {eyebrow && <p className="eyebrow">{eyebrow}</p>}
          {heading}
        </div>
        <div className="section-head__aside">
          {texts.map((t) => <p className="lead" key={t}>{t}</p>)}
          {children}
        </div>
      </Reveal>
    )
  }
  return (
    <Reveal className={`section-head ${layout === 'center' ? 'section-head--center' : ''}`}>
      {eyebrow && <p className="eyebrow">{eyebrow}</p>}
      {heading}
      {texts.map((t) => <p className="lead" key={t}>{t}</p>)}
      {children}
    </Reveal>
  )
}
