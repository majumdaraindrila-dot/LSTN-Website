import { useCallback, useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import useInView from '../../lib/useInView'
import StageArt from './StageArt'

/**
 * A molecule you can spin: every item is a glossy sphere, bonded to the next.
 * Drag, swipe, use the arrows or pick a sphere to bring it to the front.
 * It makes one round by itself, then waits for the visitor.
 * items: [{ title, text, image | art, to?, cta? }]
 */
// Position by distance from the front: x (share of width), y (share of sphere size), scale, opacity
const SPOTS = [[0, 0, 1, 1], [0.3, 0.16, 0.58, 1], [0.445, -0.3, 0.36, 1], [0.56, 0.1, 0.2, 0]]
const spot = (d) => {
  const a = Math.min(Math.abs(d), 3)
  const i = Math.min(Math.floor(a), 2)
  const t = a - i
  const s = t * t * (3 - 2 * t)
  const [x, y, k, o] = SPOTS[i].map((v, n) => v + (SPOTS[i + 1][n] - v) * s)
  return { x: x * Math.sign(d), y, k, o }
}
const wrap = (d, n) => ((((d + n / 2) % n) + n) % n) - n / 2
const vars = (i, rot, n) => {
  const p = spot(wrap(i - rot, n))
  return { '--x': p.x.toFixed(4), '--y': p.y.toFixed(4), '--k': p.k.toFixed(4), opacity: p.o.toFixed(3), zIndex: Math.round(p.k * 100) }
}

export default function Molecule({ items, label }) {
  const n = items.length
  const [active, setActive] = useState(0)
  const [ref, inView] = useInView({ threshold: 0.3 })
  const stage = useRef(null)
  const balls = useRef([])
  const bonds = useRef([])
  const rot = useRef(0)
  const target = useRef(0)
  const raf = useRef(0)
  const drag = useRef(null)
  const auto = useRef(n)
  const hover = useRef(false)

  const paint = useCallback(() => {
    const el = stage.current
    if (!el) return
    const W = el.clientWidth
    const H = el.clientHeight
    const D = balls.current[0].offsetWidth
    const spread = parseFloat(getComputedStyle(el).getPropertyValue('--spread')) || 1
    const pts = items.map((_, i) => {
      const v = vars(i, rot.current, n)
      const b = balls.current[i]
      for (const k of ['--x', '--y', '--k']) b.style.setProperty(k, v[k])
      b.style.opacity = v.opacity
      b.classList.toggle('is-far', v['--k'] < 0.46) // small outer spheres carry their name on top
      b.style.zIndex = v.zIndex
      b.style.pointerEvents = v.opacity < 0.5 ? 'none' : ''
      return { x: W / 2 + v['--x'] * spread * W, y: H / 2 + v['--y'] * D, k: +v['--k'], o: +v.opacity, d: wrap(i - rot.current, n) }
    })
    bonds.current.forEach((g, i) => {
      const a = pts[i]
      const b = pts[(i + 1) % n]
      const far = Math.abs(a.d - b.d) > 1.5 // the pair that wraps around behind
      g.style.opacity = far ? 0 : Math.min(a.o, b.o)
      const w = D * 0.075 * (a.k + b.k)
      g.querySelectorAll('line').forEach((l, m) => {
        l.setAttribute('x1', a.x); l.setAttribute('y1', a.y - m * w * 0.18)
        l.setAttribute('x2', b.x); l.setAttribute('y2', b.y - m * w * 0.18)
        l.setAttribute('stroke-width', m ? w * 0.3 : w)
      })
    })
  }, [items, n])

  const run = useCallback(() => {
    cancelAnimationFrame(raf.current)
    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let last = performance.now()
    const step = (now = last) => {
      const ease = 1 - Math.exp(-Math.min(now - last, 100) / 170) // same speed on every screen
      last = now
      const gap = target.current - rot.current
      rot.current = still || Math.abs(gap) < 0.002 ? target.current : rot.current + gap * ease
      paint()
      if (rot.current !== target.current) raf.current = requestAnimationFrame(step)
    }
    if (still) step()
    else raf.current = requestAnimationFrame(step)
  }, [paint])

  const turnTo = useCallback((value) => {
    target.current = value
    setActive(((Math.round(value) % n) + n) % n)
    run()
  }, [n, run])

  const go = (value) => { auto.current = 0; turnTo(value) }

  useEffect(() => {
    paint()
    window.addEventListener('resize', paint)
    return () => { window.removeEventListener('resize', paint); cancelAnimationFrame(raf.current) }
  }, [paint])

  useEffect(() => {
    if (!inView || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => {
      if (auto.current <= 0) { clearInterval(id); return }
      if (hover.current || document.hidden) return
      auto.current -= 1
      turnTo(Math.round(target.current) + 1)
    }, 3600)
    return () => clearInterval(id)
  }, [inView, turnTo])

  const down = (e) => { if (e.button) return; drag.current = { x: e.clientX, from: rot.current, moved: false } }
  const move = (e) => {
    const g = drag.current
    if (!g) return
    const dx = e.clientX - g.x
    if (!g.moved && Math.abs(dx) < 8) return
    if (!g.moved) { g.moved = true; auto.current = 0; stage.current.setPointerCapture(e.pointerId) }
    rot.current = target.current = g.from - dx / (stage.current.clientWidth * 0.3)
    paint()
  }
  const up = () => {
    const g = drag.current
    drag.current = null
    if (g?.moved) { stage.current.dataset.dragged = '1'; setTimeout(() => { if (stage.current) delete stage.current.dataset.dragged }, 0); turnTo(Math.round(target.current)) }
  }

  return (
    <div className={`mol ${inView ? 'is-in' : ''}`} ref={ref} role="group" aria-label={label}
      onPointerEnter={(e) => { hover.current = e.pointerType === 'mouse' }} onPointerLeave={() => { hover.current = false }} onFocus={() => { auto.current = 0 }}>
      <div className="mol__stage" ref={stage} onPointerDown={down} onPointerMove={move} onPointerUp={up} onPointerCancel={up}>
        <svg className="mol__bonds" aria-hidden="true">
          {items.map((it, i) => <g key={it.title} ref={(el) => { bonds.current[i] = el }}><line /><line /></g>)}
        </svg>
        {items.map((it, i) => (
          <button key={it.title} type="button" ref={(el) => { balls.current[i] = el }} style={vars(i, 0, n)}
            className={`mol__ball ${i === active ? 'is-active' : ''} ${vars(i, active, n)['--k'] < 0.46 ? 'is-far' : ''}`} aria-pressed={i === active} aria-label={it.title}
            onClick={() => { if (!stage.current.dataset.dragged) go(Math.round(target.current) + Math.round(wrap(i - target.current, n))) }}>
            <span className="mol__sphere" style={{ '--i': i }}>
              <span className="mol__in">{it.art ? <StageArt kind={it.art} /> : <img src={it.image} alt="" loading="lazy" draggable="false" />}</span>
            </span>
            <span className="mol__name" aria-hidden="true">{it.title}</span>
          </button>
        ))}
      </div>
      <div className="mol__panel">
        <button type="button" className="mol__arrow" onClick={() => go(Math.round(target.current) - 1)} aria-label="Previous"><ArrowLeft aria-hidden="true" /></button>
        <div className="mol__texts" aria-live="polite">
          {items.map((it, i) => (
            <article key={it.title} className={i === active ? 'is-active' : ''}>
              <h3>{it.title}</h3>
              <p>{it.text}</p>
              {it.to && <Link to={it.to} className="btn btn--more btn--sm">{it.cta || 'Explore'}<span className="visually-hidden">: {it.title}</span> <ArrowRight aria-hidden="true" /></Link>}
            </article>
          ))}
        </div>
        <button type="button" className="mol__arrow" onClick={() => go(Math.round(target.current) + 1)} aria-label="Next"><ArrowRight aria-hidden="true" /></button>
      </div>
    </div>
  )
}
