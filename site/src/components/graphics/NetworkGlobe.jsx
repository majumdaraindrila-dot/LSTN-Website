import { useEffect, useRef } from 'react'

/**
 * 3D rotating globe (canvas): a dotted sphere with our three hubs at their real
 * locations and animated arcs to members around the world. Decorative — the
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

// Fibonacci sphere points (lat, lon) for the dotted surface
const DOT_COUNT = 520
const DOTS = Array.from({ length: DOT_COUNT }, (_, i) => {
  const y = 1 - (i / (DOT_COUNT - 1)) * 2
  const lon = (i * 137.508) % 360 - 180
  return [Math.asin(y) * (180 / Math.PI), lon]
})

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

    const draw = (now) => {
      const t = (now - t0) / 1000
      const lon0 = 6 + (reduce ? 0 : Math.sin(t * 0.32) * 38)
      const lat0 = 38
      const R = size * 0.4, cx = size / 2, cy = size / 2
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, size, size)

      // glow + sphere
      const glow = ctx.createRadialGradient(cx, cy, R * 0.8, cx, cy, R * 1.35)
      glow.addColorStop(0, 'rgba(150,242,0,0.10)'); glow.addColorStop(1, 'rgba(150,242,0,0)')
      ctx.fillStyle = glow; ctx.beginPath(); ctx.arc(cx, cy, R * 1.35, 0, Math.PI * 2); ctx.fill()
      const g = ctx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R)
      g.addColorStop(0, '#5b3480'); g.addColorStop(1, '#1f1030')
      ctx.fillStyle = g; ctx.beginPath(); ctx.arc(cx, cy, R, 0, Math.PI * 2); ctx.fill()
      ctx.strokeStyle = 'rgba(211,190,228,0.35)'; ctx.lineWidth = 1; ctx.stroke()

      // graticule
      ctx.strokeStyle = 'rgba(211,190,228,0.10)'
      for (let lon = -180; lon < 180; lon += 30) {
        ctx.beginPath(); let pen = false
        for (let lat = -90; lat <= 90; lat += 5) {
          const p = project(lat, lon, lon0, lat0)
          if (p.z > 0) { const X = cx + p.x * R, Y = cy - p.y * R; pen ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); pen = true } else pen = false
        }
        ctx.stroke()
      }
      for (let lat = -60; lat <= 60; lat += 30) {
        ctx.beginPath(); let pen = false
        for (let lon = -180; lon <= 180; lon += 5) {
          const p = project(lat, lon, lon0, lat0)
          if (p.z > 0) { const X = cx + p.x * R, Y = cy - p.y * R; pen ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); pen = true } else pen = false
        }
        ctx.stroke()
      }

      // dotted surface (depth-shaded)
      for (const [la, lo] of DOTS) {
        const p = project(la, lo, lon0, lat0)
        if (p.z <= 0) continue
        ctx.fillStyle = `rgba(211,190,228,${0.15 + p.z * 0.45})`
        ctx.beginPath(); ctx.arc(cx + p.x * R, cy - p.y * R, 0.6 + p.z * 0.9, 0, Math.PI * 2); ctx.fill()
      }

      // arcs (raised great circles) with travelling dashes
      ctx.lineWidth = 1.4
      ARCS.forEach(([h, n], i) => {
        const a = [HUBS[h].lat, HUBS[h].lon], b = NODES[n]
        ctx.beginPath(); let pen = false
        for (let s = 0; s <= 40; s++) {
          const k = s / 40, [la, lo] = slerp(a, b, k)
          const p = project(la, lo, lon0, lat0)
          const lift = 1 + Math.sin(k * Math.PI) * 0.12 * Math.max(0, p.z)
          if (p.z > 0.04) { const X = cx + p.x * R * lift, Y = cy - p.y * R * lift; pen ? ctx.lineTo(X, Y) : ctx.moveTo(X, Y); pen = true } else pen = false
        }
        ctx.strokeStyle = 'rgba(150,242,0,0.55)'
        ctx.setLineDash([4, 7]); ctx.lineDashOffset = reduce ? 0 : -t * 18 - i * 3
        ctx.stroke(); ctx.setLineDash([])
      })

      // member nodes
      for (const [la, lo] of NODES) {
        const p = project(la, lo, lon0, lat0)
        if (p.z <= 0) continue
        ctx.fillStyle = `rgba(253,103,242,${0.5 + p.z * 0.5})`
        ctx.beginPath(); ctx.arc(cx + p.x * R, cy - p.y * R, 2.6, 0, Math.PI * 2); ctx.fill()
      }

      // hubs + pulses + labels with leader lines
      const anchor = project(HUBS[1].lat, HUBS[1].lon, lon0, lat0)
      HUBS.forEach((hub, i) => {
        const p = project(hub.lat, hub.lon, lon0, lat0)
        if (p.z <= 0) return
        const X = cx + p.x * R, Y = cy - p.y * R
        const pulse = reduce ? 0.5 : ((t * 0.6 + i * 0.33) % 1)
        ctx.strokeStyle = `rgba(150,242,0,${0.6 * (1 - pulse)})`; ctx.lineWidth = 1.5
        ctx.beginPath(); ctx.arc(X, Y, 5 + pulse * 14, 0, Math.PI * 2); ctx.stroke()
        ctx.fillStyle = '#96F200'; ctx.beginPath(); ctx.arc(X, Y, 4.5, 0, Math.PI * 2); ctx.fill()
        ctx.strokeStyle = '#1f1030'; ctx.lineWidth = 1.5; ctx.stroke()
        // labels stacked to the right of the hub cluster
        const LX = cx + anchor.x * R + R * 0.42
        const LY = cy - anchor.y * R + (i - 1) * 24 - 4
        ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 1
        ctx.beginPath(); ctx.moveTo(X + 5, Y); ctx.lineTo(LX - 6, LY - 4); ctx.stroke()
        ctx.font = '500 12px "JetBrains Mono", monospace'
        const w = ctx.measureText(hub.name).width
        ctx.fillStyle = 'rgba(22,11,32,0.75)'
        ctx.beginPath(); ctx.roundRect ? ctx.roundRect(LX - 4, LY - 15, w + 12, 21, 6) : ctx.rect(LX - 4, LY - 15, w + 12, 21); ctx.fill()
        ctx.fillStyle = '#fff'; ctx.fillText(hub.name, LX + 2, LY)
      })
    }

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
    return () => { cancelAnimationFrame(raf); ro.disconnect(); io.disconnect() }
  }, [])

  return (
    <div ref={wrap} className={`globe3d ${className}`}>
      <canvas ref={canvas} role="img" aria-label="Rotating globe showing our hubs in Berlin, Rhein-Main-Neckar and Basel–Zürich, connected to members around the world" />
    </div>
  )
}
