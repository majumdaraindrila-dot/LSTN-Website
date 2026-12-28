import { useEffect, useRef } from 'react'

/** Large statement whose words light up one by one as you scroll. Fully lit without JS or with reduced motion. */
export default function ScrollText({ children }) {
  const ref = useRef(null)
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const el = ref.current
    const words = [...el.children]
    let raf = 0
    const paint = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = window.innerHeight
      const p = (vh * 0.88 - r.top) / (r.height + vh * 0.3)
      words.forEach((w, i) => w.classList.toggle('is-lit', p * words.length >= i + 0.5))
    }
    const on = () => { if (!raf) raf = requestAnimationFrame(paint) }
    el.classList.add('is-live'); paint()
    window.addEventListener('scroll', on, { passive: true }); window.addEventListener('resize', on)
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', on); window.removeEventListener('resize', on) }
  }, [])
  return <p className="scroll-text" ref={ref}>{children.split(' ').map((w, i) => <span key={i}>{w} </span>)}</p>
}
