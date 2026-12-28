import { useEffect, useRef } from 'react'

/**
 * Two curved walls of event photos turning around the viewer in opposite
 * directions (CSS 3D). Scrolling gives it a push; drag or swipe to spin it.
 * Still for visitors who prefer reduced motion. Paused when off-screen.
 */
const TILES = Array.from({ length: 14 }, (_, i) => `/images/photos/ring/${String(i + 1).padStart(2, '0')}.webp`)
const STEP = 360 / TILES.length

export default function PhotoTunnel({ label }) {
  const wrap = useRef(null)
  const top = useRef(null)
  const bottom = useRef(null)

  useEffect(() => {
    const el = wrap.current
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let angle = 0, push = 0, raf = 0, visible = false, dragging = false
    let prev = 0, lastX = 0, lastY = window.scrollY

    const paint = () => {
      top.current.style.transform = `rotateY(${angle}deg)`
      bottom.current.style.transform = `rotateY(${-angle + STEP / 2}deg)`
    }
    const loop = (now) => {
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now
      if (!dragging) angle += (3.5 + push) * dt
      push *= Math.pow(0.04, dt)
      paint()
      raf = visible ? requestAnimationFrame(loop) : 0
    }
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      lastY = window.scrollY
      if (visible && !raf && !reduce) { prev = performance.now(); raf = requestAnimationFrame(loop) }
    })
    const onScroll = () => {
      const y = window.scrollY
      if (visible) push = Math.max(-45, Math.min(45, push + (y - lastY) * 0.08))
      lastY = y
    }
    const down = (e) => { dragging = true; lastX = e.clientX; push = 0; el.setPointerCapture?.(e.pointerId) }
    const move = (e) => {
      if (!dragging) return
      const d = (e.clientX - lastX) * 0.08
      lastX = e.clientX; angle += d; push = Math.max(-60, Math.min(60, d * 40)); paint()
    }
    const up = () => { dragging = false }

    paint()
    io.observe(el)
    if (!reduce) window.addEventListener('scroll', onScroll, { passive: true })
    el.addEventListener('pointerdown', down); el.addEventListener('pointermove', move)
    el.addEventListener('pointerup', up); el.addEventListener('pointercancel', up)
    return () => {
      visible = false; cancelAnimationFrame(raf); io.disconnect(); window.removeEventListener('scroll', onScroll)
      el.removeEventListener('pointerdown', down); el.removeEventListener('pointermove', move)
      el.removeEventListener('pointerup', up); el.removeEventListener('pointercancel', up)
    }
  }, [])

  const row = (ref, cls, shift) => (
    <div ref={ref} className={`tunnel__row ${cls}`}>
      {TILES.map((_, i) => TILES[(i + shift) % TILES.length]).map((src, i) => (
        <img key={src} src={src} alt="" loading="lazy" draggable="false" width="600" height="400" style={{ '--a': `${i * STEP}deg` }} />
      ))}
    </div>
  )
  return (
    <div ref={wrap} className="tunnel" role="img" aria-label={label}>
      <div className="tunnel__scene">
        {row(top, 'tunnel__row--top', 0)}
        {row(bottom, 'tunnel__row--bottom', 6)}
      </div>
    </div>
  )
}
