/**
 * Site-wide motion, started once on the client (see main.jsx):
 *  • a thin lime scroll-progress bar at the top of the page
 *  • gentle 3D tilt (with a soft light sheen) on cards, following the mouse
 *  • subtle depth/parallax on hero photos while scrolling
 * Everything is skipped for visitors who prefer reduced motion, and the tilt
 * only runs on devices with a real mouse (not on touch screens).
 */

const TILT_SELECTOR = [
  '.f3d', '.orb__float', '.versus__card', '.person__photo', '.gallery__item',
].join(',')
const MAX_TILT = 6 // degrees

export function initMotion() {
  if (typeof window === 'undefined') return
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches

  // 1. Scroll progress bar
  const bar = document.createElement('div')
  bar.className = 'scroll-progress'
  bar.setAttribute('aria-hidden', 'true')
  document.body.appendChild(bar)

  let ticking = false
  const onScroll = () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`
      if (!reduce) {
        // 3. Hero depth: photo drifts slower than the page, copy lifts slightly
        const y = window.scrollY
        if (y < window.innerHeight * 1.2) {
          document.querySelectorAll('.hero, .page-hero--image').forEach((h) => {
            const media = h.querySelector('.hero__media')
            const content = h.querySelector('.hero__content')
            if (media) media.style.transform = `translate3d(0, ${y * 0.25}px, 0)`
            if (content) {
              content.style.transform = `translate3d(0, ${y * -0.08}px, 0)`
              content.style.opacity = String(Math.max(0.35, 1 - y / (window.innerHeight * 1.1)))
            }
          })
        }
      }
      ticking = false
    })
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()

  if (reduce || !window.matchMedia('(hover: hover) and (pointer: fine)').matches) return

  // Home hero: photo and lines shift slightly with the mouse
  document.addEventListener('pointermove', (e) => {
    const hero = e.target.closest?.('.hero, .page-hero--image')
    if (!hero) return
    hero.style.setProperty('--mx', (e.clientX / window.innerWidth - 0.5).toFixed(3))
    hero.style.setProperty('--my', (e.clientY / window.innerHeight - 0.5).toFixed(3))
  }, { passive: true })

  // 2. 3D tilt via event delegation (works for elements added later, e.g. after navigation)
  let active = null
  const reset = (el) => {
    el.style.transform = ''
    el.style.removeProperty('--tilt-x')
    el.style.removeProperty('--tilt-y')
    el.classList.remove('is-tilting')
  }
  document.addEventListener('pointermove', (e) => {
    const el = e.target.closest?.(TILT_SELECTOR)
    if (active && active !== el) { reset(active); active = null }
    if (!el) return
    active = el
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.classList.add('is-tilting')
    el.style.transform = `perspective(900px) rotateX(${(-py * MAX_TILT).toFixed(2)}deg) rotateY(${(px * MAX_TILT).toFixed(2)}deg) translateZ(0)`
    el.style.setProperty('--tilt-x', `${((px + 0.5) * 100).toFixed(1)}%`)
    el.style.setProperty('--tilt-y', `${((py + 0.5) * 100).toFixed(1)}%`)
  }, { passive: true })
  document.addEventListener('pointerleave', () => { if (active) { reset(active); active = null } })
}
