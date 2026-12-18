import { useEffect, useRef, useState } from 'react'
import useInView from '../../lib/useInView'

const fmt = (n) => n.toLocaleString('en-US')

/**
 * Animated number: counts up from 0 when it scrolls into view, with an
 * underline that draws in. The final value is rendered on the server (and is
 * always available to screen readers), so it is readable without JavaScript.
 */
export default function StatCounter({ value, suffix = '', label }) {
  const [ref, inView] = useInView({ threshold: 0.35 })
  const [display, setDisplay] = useState(value)
  const started = useRef(false)
  const reduce = useRef(false)

  // On the client, reset to 0 so the count-up is visible when scrolled to
  useEffect(() => {
    reduce.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (!reduce.current) setDisplay(0)
  }, [])

  useEffect(() => {
    if (!inView || started.current || reduce.current) return
    started.current = true
    const dur = 1800
    const t0 = performance.now()
    let raf
    const tick = (t) => {
      const p = Math.min(1, (t - t0) / dur)
      const eased = 1 - Math.pow(1 - p, 4)
      setDisplay(Math.round(value * eased))
      if (p < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    // Let the animation finish even if the component re-renders
    return () => { if (!started.current) cancelAnimationFrame(raf) }
  }, [inView, value])

  return (
    <div className={`stat ${inView ? 'is-counting' : ''}`} ref={ref}>
      <div className="stat__value">
        <span className="visually-hidden">{fmt(value)}{suffix}</span>
        <span aria-hidden="true" className="stat__num">{fmt(display)}</span>
        {suffix && <span aria-hidden="true" className="stat__suffix">{suffix}</span>}
      </div>
      <span className="stat__line" aria-hidden="true" />
      <p className="stat__label">{label}</p>
    </div>
  )
}
