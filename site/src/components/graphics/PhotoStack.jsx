import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import useInView from '../../lib/useInView'

/**
 * 3D deck of event photos. The front card flies to the back every few seconds;
 * click, swipe or use the button to go through them yourself (that stops the
 * automatic shuffle). Still for visitors who prefer reduced motion.
 * photos: [{ src, alt }]
 */
export default function PhotoStack({ photos }) {
  const n = photos.length
  const [front, setFront] = useState(0)
  const [leaving, setLeaving] = useState(-1)
  const [manual, setManual] = useState(false)
  const hover = useRef(false)
  const startX = useRef(null)
  const timer = useRef(0)
  const [ref, inView] = useInView({ threshold: 0.3 })

  const next = () => {
    setLeaving(front)
    setFront((front + 1) % n)
    clearTimeout(timer.current)
    timer.current = setTimeout(() => setLeaving(-1), 420)
  }
  useEffect(() => {
    if (!inView || manual || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => { if (!hover.current && !document.hidden) next() }, 3400)
    return () => clearInterval(id)
  })
  useEffect(() => () => clearTimeout(timer.current), [])
  const go = () => { setManual(true); next() }

  return (
    <div className={`deck ${inView ? 'is-in' : ''}`} ref={ref} role="group" aria-label="Photos from our events"
      onPointerEnter={() => { hover.current = true }} onPointerLeave={() => { hover.current = false }}>
      <div className="deck__scene" onClick={go}
        onTouchStart={(e) => { startX.current = e.touches[0].clientX }}
        onTouchEnd={(e) => { if (Math.abs(e.changedTouches[0].clientX - startX.current) > 40) go() }}>
        {photos.map((p, i) => {
          const pos = (i - front + n) % n
          return (
            <img key={p.src} src={p.src} alt={p.alt} loading="lazy" draggable="false" aria-hidden={pos !== 0}
              className={i === leaving ? 'is-leaving' : ''}
              style={{ '--p': Math.min(pos, 4), '--tilt': `${[0, 5, -4, 7, -6][Math.min(pos, 4)]}deg`, zIndex: i === leaving ? n + 1 : n - pos, opacity: pos > 4 ? 0 : 1 }} />
          )
        })}
      </div>
      <button type="button" className="deck__next" onClick={go}>Next photo <ArrowRight aria-hidden="true" /></button>
    </div>
  )
}
