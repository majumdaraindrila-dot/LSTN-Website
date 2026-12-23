import { useEffect, useRef } from 'react'
import { LAND } from './landDots'

/**
 * 3D spinning globe (canvas): lit, dotted continents, a see-through far side,
 * our three hubs at their real locations and arcs lifted above the surface to
 * members around the world. Drag to spin. Decorative: the
 * hub names are also listed as text next to it. Pauses when off-screen and is
 * static for visitors who prefer reduced motion.
 */
const HUBS = [
  { name: 'Berlin', lat: 52.52, lon: 13.4 },
  { name: 'Rhein-Main-Neckar', lat: 49.8, lon: 8.6 },
  { name: 'Basel–Zürich', lat: 47.47, lon: 8.0 },
]
const NODES = [
  [51.5, -0.12], [59.33, 18.07], [48.14, 11.58], [48.86, 2.35], [42.36, -71.06], [37.77, -122.42],
  [40.71, -74.0], [32.08, 34.78], [1.35, 103.82], [55.68, 12.57], [41.39, 2.17], [52.37, 4.9], [35.68, 139.69],
]
const ARCS = [[0, 0], [0, 1], [1, 3], [2, 4], [0, 6], [1, 7], [2, 2], [0, 9], [1, 10], [2, 11], [0, 8], [1, 5]]
const rad = (d) => (d * Math.PI) / 180

function project(lat, lon, lon0, lat0) {
  const p = rad(lat), l = rad(lon - lon0), p0 = rad(lat0)
  const x = Math.cos(p) * Math.sin(l)
  const y = Math.cos(p0) * Math.sin(p) - Math.sin(p0) * Math.cos(p) * Math.cos(l)
  const z = Math.sin(p0) * Math.sin(p) + Math.cos(p0) * Math.cos(p) * Math.cos(l)
  return { x, y, z }
}

// Point along the great circle between two (lat, lon) pairs, t in [0, 1]
function slerp(a, b, t) {
  const toV = ([la, lo]) => [Math.cos(rad(la)) * Math.cos(rad(lo)), Math.cos(rad(la)) * Math.sin(rad(lo)), Math.sin(rad(la))]
  const va = toV(a), vb = toV(b)
  const dot = Math.min(1, Math.max(-1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]))
  const om = Math.acos(dot) || 1e-6
  const s1 = Math.sin((1 - t) * om) / Math.sin(om), s2 = Math.sin(t * om) / Math.sin(om)
  const v = [s1 * va[0] + s2 * vb[0], s1 * va[1] + s2 * vb[1], s1 * va[2] + s2 * vb[2]]
  return [Math.asin(v[2]) * (180 / Math.PI), Math.atan2(v[1], v[0]) * (180 / Math.PI)]
}

export default function NetworkGlobe({ className = '' }) {
  const wrap = useRef(null)
  const canvas = useRef(null)

  useEffect(() => {
    const cv = canvas.current, box = wrap.current
    const ctx = cv.getContext('2d')
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    let size = 0, dpr = 1, raf = 0, visible = true, t0 = performance.now()

    const resize = () => {
      size = Math.min(box.clientWidth, 520)
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      cv.width = size * dpr; cv.height = size * dpr
      cv.style.width = size + 'px'; cv.style.height = size + 'px'
    }

    // Rotation state: continuous spin + drag to rotate (with inertia)
    let spin = 0, vel = 0, dragging = false, lastX = 0, lastT = 0, prev = performance.now()
    const SPEED = 11 // degrees per second
    const L = (() => { const v = [-0.55, 0.55, 0.63], n = Math.hypot(...v); return v.map((c) => c / n) })()

    const draw = (now) => {
      const t = (now - t0) / 1000
      const dt = Math.min(0.05, (now - prev) / 1000); prev = now
      if (!reduce && !dragging) { spin += (SPEED + vel) * dt; vel *= 0.94 }
      const lon0 = 6 - spin
      const lat0 = 34
      const R = size * 0.4, cx = size / 2, cy = size / 2
      const P = (la, lo, lift = 1) => { const p = project(la, lo, lon0, lat0); return { X: cx + p.x * R * lift, Y: cy - p.y * R * lift, ...p } }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)

      // atmosphere
      const glow = ctx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.32)
      glow.addColorStop(0, 'rgba(150,242,0,0.20)'); glow.addColorStop(0.35, 'rgba(139,108,240,0.12)'); glow.addColorStop(1, 'rgba(139,108,240,0)')
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, R * 1.32, 0, Math.PI * 2); ctx.fill()

      // far side of the planet, seen faintly through the sphere
      for (let i = 0; i < LAND.length; i += 2) {
        const p = P(LAND[i], LAND[i + 1])
        if (p.z >= 0) continue
        ctx.fillStyle = `rgba(211,190,228,${0.05 + -p.z * 0.07})`
        ctx.fillRect(p.X - 0.7, p.Y - 0.7, 1.4, 1.4)
      }

      // sphere body: lit from the upper left
      const g = ctx.createRadialGradient(cx - R * 0.42, cy - R * 0.45, R * 0.05, cx, cy, R * 1.02)
      g.addColorStop(0, 'rgba(118,74,160,0.86)'); g.addColorStop(0.55, 'rgba(52,28,78,0.88)'); g.addColorStop(1, 'rgba(18,8,30,0.94)')
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()

      // graticule
      ctx.lineWidth = 1
      const line = (pts) => { ctx.beginPath(); let pen = false; for (const [la, lo] of pts) { const p = P(la, lo); if (p.z > 0) { pen ? ctx.lineTo(p.X, p.Y) : ctx.moveTo(p.X, p.Y); pen = true } else pen = false } ctx.stroke() }
      ctx.strokeStyle = 'rgba(211,190,228,0.08)'
      for (let lon = -180; lon < 180; lon += 30) line(Array.from({ length: 37 }, (_, k) => [-90 + k * 5, lon]))
      for (let lat = -60; lat <= 60; lat += 30) line(Array.from({ length: 73 }, (_, k) => [lat, -180 + k * 5]))

      // continents as lit dots: brighter facing the light, smaller towards the edge
      for (let i = 0; i < LAND.length; i += 2) {
        const p = P(LAND[i], LAND[i + 1])
        if (p.z <= 0) continue
        const lit = Math.max(0, p.x * L[0] + p.y * L[1] + p.z * L[2])
        const a = 0.22 + lit * 0.7
        const r = 0.5 + p.z * 1.15
        ctx.fillStyle = lit > 0.78 ? `rgba(225,255,170,${a})` : `rgba(214,196,236,${a})`
        ctx.beginPath(); ctx.arc(p.X, p.Y, r, 0, Math.PI * 2); ctx.fill()
      }

      // night side shading + specular highlight + rim light
      const shade = ctx.createRadialGradient(cx - R * 0.5, cy - R * 0.5, R * 0.4, cx - R * 0.15, cy - R * 0.15, R * 1.45)
      shade.addColorStop(0, 'rgba(18,8,30,0)'); shade.addColorStop(1, 'rgba(10,4,18,0.62)')
      ctx.fillStyle = shade; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
      const spec = ctx.createRadialGradient(cx - R * 0.45, cy - R * 0.5, 0, cx - R * 0.45, cy - R * 0.5, R * 0.55)
      spec.addColorStop(0, 'rgba(255,255,255,0.16)'); spec.addColorStop(1, 'rgba(255,255,255,0)')
      ctx.fillStyle = spec; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
      const rim = ctx.createLinearGradient(cx - R, cy - R, cx + R, cy + R)
      rim.addColorStop(0, 'rgba(199,255,109,0.55)'); rim.addColorStop(0.5, 'rgba(211,190,228,0.25)'); rim.addColorStop(1, 'rgba(211,190,228,0.06)')
      ctx.strokeStyle = rim; ctx.lineWidth = 1.5; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.stroke()

      // arcs lifted off the surface in true 3D (hidden only where the planet blocks them)
      ctx.lineWidth = 1.6
      ARCS.forEach(([h, n], i) => {
        const a = [HUBS[h].lat, HUBS[h].lon], b = NODES[n]
        ctx.beginPath(); let pen = false
        for (let s = 0; s <= 48; s++) {
          const k = s / 48, [la, lo] = slerp(a, b, k)
          const lift = 1 + Math.sin(k * Math.PI) * 0.22
          const p = P(la, lo, lift)
          const visible = p.z > 0 || Math.hypot(p.x * lift, p.y * lift) > 1
          if (visible) { pen ? ctx.lineTo(p.X, p.Y) : ctx.moveTo(p.X, p.Y); pen = true } else pen = false
        }
        ctx.strokeStyle = 'rgba(150,242,0,0.7)'
        ctx.setLineDash([5, 7]); ctx.lineDashOffset = reduce ? 0 : -t * 20 - i * 3
        ctx.stroke(); ctx.setLineDash([])
      })

      // member nodes
      for (const [la, lo] of NODES) {
        const p = P(la, lo)
        if (p.z <= 0) continue
        ctx.fillStyle = `rgba(253,103,242,${0.4 + p.z * 0.6})`
        ctx.beginPath(); ctx.arc(p.X, p.Y, 1.6 + p.z * 1.6, 0, Math.PI * 2); ctx.fill()
      }

      // hubs + pulses + labels (fade out as they turn away)
      const anchor = P(HUBS[1].lat, HUBS[1].lon)
      HUBS.forEach((hub, i) => {
        const p = P(hub.lat, hub.lon)
        if (p.z <= 0) return
        const fade = Math.min(1, p.z / 0.35)
        const pulse = reduce ? 0.5 : ((t * 0.6 + i * 0.33) % 1)
        ctx.strokeStyle = `rgba(150,242,0,${0.6 * (1 - pulse) * fade})`; ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.arc(p.X, p.Y, 5 + pulse * 14, 0, Math.PI * 2); ctx.stroke()
        ctx.globalAlpha = fade
        ctx.fillStyle = '#96F200'; ctx.beginPath(); ctx.arc(p.X, p.Y, 4.5, 0, Math.PI * 2); ctx.fill()
        ctx.strokeStyle = '#1f1030'; ctx.lineWidth = 1.5; ctx.stroke()
        if (anchor.z > 0.2) {
          ctx.font = '500 12px "JetBrains Mono", monospace'
          const w = ctx.measureText(hub.name).width
          const LX = Math.min(anchor.X + R * 0.42, size - w - 14), LY = Math.max(20, anchor.Y) + (i - 1) * 24 - 4
          ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1
          ctx.beginPath(); ctx.moveTo(p.X + 5, p.Y); ctx.lineTo(LX - 6, LY - 4); ctx.stroke()
          ctx.fillStyle = 'rgba(22,11,32,0.8)'
          ctx.beginPath(); ctx.roundRect ? ctx.roundRect(LX - 4, LY - 15, w + 12, 21, 6) : ctx.rect(LX - 4, LY - 15, w + 12, 21); ctx.fill()
          ctx.fillStyle = '#fff'; ctx.fillText(hub.name, LX + 2, LY)
        }
        ctx.globalAlpha = 1
      })
    }

    // drag to spin (horizontal only, so vertical page scrolling still works on touch)
    const down = (e) => { dragging = true; lastX = e.clientX; lastT = performance.now(); vel = 0; cv.setPointerCapture?.(e.pointerId) }
    const move = (e) => {
      if (!dragging) return
      const now = performance.now(), dx = e.clientX - lastX
      spin -= dx * 0.4; vel = Math.max(-240, Math.min(240, (-dx * 0.4) / Math.max(0.008, (now - lastT) / 1000) - SPEED))
      lastX = e.clientX; lastT = now
      if (reduce) draw(now)
    }
    const up = () => { dragging = false }
    cv.addEventListener('pointerdown', down); cv.addEventListener('pointermove', move)
    cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', up)

    const loop = (now) => { draw(now); if (!reduce && visible) raf = requestAnimationFrame(loop) }
    resize(); draw(performance.now())
    const ro = new ResizeObserver(() => { resize(); draw(performance.now()) })
    ro.observe(box)
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      cancelAnimationFrame(raf)
      if (visible && !reduce) raf = requestAnimationFrame(loop)
    })
    io.observe(cv)
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect(); cv.removeEventListener('pointerdown', down); cv.removeEventListener('pointermove', move); cv.removeEventListener('pointerup', up); cv.removeEventListener('pointercancel', up) }
  }, [])

  return (
    <div ref={wrap} className={`globe3d ${className}`}>
      <canvas ref={canvas} role="img" aria-label="Rotating globe showing our hubs in Berlin, Rhein-Main-Neckar and Basel–Zürich, connected to members around the world" />
    </div>
  )
}
