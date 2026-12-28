import { useEffect, useRef, useState } from 'react'
import Logo, { LOGO_PATH } from '../ui/Logo'

/**
 * Scroll-driven 3D particle scene (plain WebGL, no library).
 *   step 1  four separate silos  →  step 2  a DNA helix  →  step 3  the LSTN logo
 * The section is tall and its stage is pinned, so scrolling drives the morph.
 * Text lives in content/pages.js (home.convergence). Visitors who prefer
 * reduced motion, or whose browser has no WebGL, get the three texts as cards.
 */
const COUNT = 7000
const SILOS = [[-0.62, 0.55], [0.62, 0.55], [-0.62, -0.55], [0.62, -0.55]]
// Brand palette only: electric lime, lavender, magenta, pale lime
const COLORS = ['#96F200', '#D3BEE4', '#FD67F2', '#EFFFD5'].map((h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255))

const VERT = `
attribute vec3 aLocal; attribute vec2 aCentre; attribute vec3 aHelix; attribute vec3 aLogo;
attribute vec3 aColor; attribute float aSeed;
uniform float uP, uT, uDpr; uniform vec2 uScale, uOffset;
varying vec4 vColor;
mat2 rot(float a){ float s = sin(a), c = cos(a); return mat2(c, -s, s, c); }
void main(){
  float a = clamp(uP * 1.5 - aSeed * 0.5, 0.0, 1.0);
  float b = clamp((uP - 1.0) * 1.5 - aSeed * 0.5, 0.0, 1.0);
  a = a * a * (3.0 - 2.0 * a); b = b * b * (3.0 - 2.0 * b);
  vec3 s = aLocal; s.xz = rot(uT * 0.35 + aCentre.x * 2.0) * s.xz; s.xy += aCentre;
  vec3 h = aHelix; h.xz = rot(uT * 0.45) * h.xz; h.xy = rot(0.35) * h.xy;
  vec3 l = aLogo; l.xz = rot((1.0 - b) * 1.2) * l.xz; // settles face-on: never distort the logo
  vec3 p = mix(mix(s, h, a), l, b);
  float fly = a * (1.0 - a) + b * (1.0 - b);
  float w = aSeed * 40.0;
  p += fly * 0.9 * vec3(sin(w + uT), cos(w * 1.7 + uT), sin(w * 2.3));
  p += 0.008 * vec3(sin(uT + w), cos(uT * 1.2 + w), 0.0);
  float persp = 3.2 / (3.2 - p.z);
  gl_Position = vec4(p.xy * persp * uScale + uOffset, 0.0, 1.0);
  float depth = clamp((p.z + 1.0) * 0.5, 0.0, 1.0);
  gl_PointSize = uDpr * (1.1 + depth * 1.9) * persp;
  vColor = vec4(mix(aColor, vec3(0.588, 0.949, 0.0), b), 0.3 + depth * 0.65);
}`
const FRAG = `
precision mediump float; varying vec4 vColor;
void main(){
  float d = length(gl_PointCoord - 0.5);
  float a = smoothstep(0.5, 0.28, d) * vColor.a;
  gl_FragColor = vec4(vColor.rgb * a, a);
}`

// Evenly spaced points inside the logo artwork, normalised to about -1..1
function sampleLogo() {
  const cv = document.createElement('canvas'), ctx = cv.getContext('2d', { willReadFrequently: true })
  const S = 260
  cv.width = S; cv.height = S
  ctx.scale(S / 1170, S / 1170)
  ctx.fill(new Path2D(LOGO_PATH), 'evenodd')
  const px = ctx.getImageData(0, 0, S, S).data, pts = []
  for (let y = 0; y < S; y++) for (let x = 0; x < S; x++) if (px[(y * S + x) * 4 + 3] > 128) pts.push([(x / S - 0.5) * 1.9, (0.5 - y / S) * 1.9])
  return pts
}

function buildData() {
  const logo = sampleLogo()
  const out = new Float32Array(COUNT * 15)
  for (let i = 0; i < COUNT; i++) {
    const g = i % 4, r = Math.random
    // silo: points on and just inside a sphere
    const u = r() * 2 - 1, th = r() * Math.PI * 2, rad = 0.36 * (r() < 0.75 ? 1 : Math.cbrt(r())), q = Math.sqrt(1 - u * u)
    // helix: two strands plus rungs
    const y = r() * 2.3 - 1.15, tw = y * 4.6, side = r() < 0.5 ? 0 : Math.PI
    let hx, hy = y, hz
    if (r() < 0.24) {
      hy = Math.round(y * 9) / 9
      const k = r() * 2 - 1
      hx = Math.cos(hy * 4.6) * 0.42 * k; hz = Math.sin(hy * 4.6) * 0.42 * k
    } else {
      const j = () => (r() - 0.5) * 0.09
      hx = Math.cos(tw + side) * 0.42 + j(); hz = Math.sin(tw + side) * 0.42 + j(); hy += j()
    }
    const L = logo[Math.floor(r() * logo.length)]
    out.set([
      Math.cos(th) * q * rad, u * rad, Math.sin(th) * q * rad, SILOS[g][0], SILOS[g][1],
      hx, hy, hz, L[0], L[1], (r() - 0.5) * 0.04, ...COLORS[g], r(),
    ], i * 15)
  }
  return out
}

function createRenderer(canvas) {
  const gl = canvas.getContext('webgl', { antialias: false, alpha: true, premultipliedAlpha: true })
  if (!gl) return null
  const prog = gl.createProgram()
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]]) {
    const s = gl.createShader(type)
    gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(prog, s)
  }
  gl.linkProgram(prog)
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null
  gl.useProgram(prog)
  const buffer = gl.createBuffer()
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, buildData(), gl.STATIC_DRAW)
  let at = 0
  for (const [name, n] of [['aLocal', 3], ['aCentre', 2], ['aHelix', 3], ['aLogo', 3], ['aColor', 3], ['aSeed', 1]]) {
    const loc = gl.getAttribLocation(prog, name)
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, n, gl.FLOAT, false, 60, at * 4)
    at += n
  }
  gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)
  const u = Object.fromEntries(['uP', 'uT', 'uDpr', 'uScale', 'uOffset'].map((n) => [n, gl.getUniformLocation(prog, n)]))
  return {
    resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2), w = canvas.clientWidth, h = canvas.clientHeight
      canvas.width = w * dpr; canvas.height = h * dpr
      gl.viewport(0, 0, canvas.width, canvas.height)
      // wide screens: shape on the right, text on the left. Phones: shape above the text.
      const wide = w > 900
      const size = wide ? Math.min(h * 0.38, w * 0.22) : Math.min(h * 0.24, w * 0.4)
      gl.uniform2f(u.uScale, size / (w / 2), size / (h / 2))
      gl.uniform2f(u.uOffset, wide ? 0.42 : 0, wide ? -0.03 : 0.3)
      gl.uniform1f(u.uDpr, dpr * (wide ? 1.5 : 0.9))
    },
    draw(p, t) {
      gl.uniform1f(u.uP, p); gl.uniform1f(u.uT, t)
      gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT)
      gl.drawArrays(gl.POINTS, 0, COUNT)
    },
    dispose() { gl.deleteBuffer(buffer); gl.deleteProgram(prog) },
  }
}

const ease = (x, a, b) => Math.max(0, Math.min(1, (x - a) / (b - a)))

export default function ConvergenceScene({ content }) {
  const section = useRef(null)
  const canvas = useRef(null)
  const [step, setStep] = useState(0)
  const [flat, setFlat] = useState(false)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const renderer = createRenderer(canvas.current)
    if (!renderer) { setFlat(true); return }
    let raf = 0, visible = false, shown = null
    const t0 = performance.now()
    const target = () => {
      const r = section.current.getBoundingClientRect()
      const k = Math.max(0, Math.min(1, -r.top / Math.max(1, r.height - window.innerHeight)))
      return ease(k, 0.12, 0.42) + ease(k, 0.56, 0.86) // 0 silos, 1 helix, 2 logo, with pauses
    }
    const loop = (now) => {
      const goal = target()
      shown = shown === null ? goal : shown + (goal - shown) * 0.12
      renderer.draw(shown, (now - t0) / 1000)
      section.current.style.setProperty('--logo', ease(shown, 1.9, 1.995).toFixed(3))
      setStep(shown < 0.5 ? 0 : shown < 1.5 ? 1 : 2)
      raf = visible ? requestAnimationFrame(loop) : 0
    }
    renderer.resize()
    const io = new IntersectionObserver(([e]) => {
      visible = e.isIntersecting
      if (visible && !raf) raf = requestAnimationFrame(loop)
    })
    io.observe(section.current)
    const ro = new ResizeObserver(() => renderer.resize())
    ro.observe(canvas.current)
    const cv = canvas.current
    const lost = (e) => { e.preventDefault(); visible = false; cancelAnimationFrame(raf); setFlat(true) }
    cv.addEventListener('webglcontextlost', lost)
    return () => {
      visible = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect()
      cv.removeEventListener('webglcontextlost', lost); renderer.dispose()
    }
  }, [])

  return (
    <section ref={section} className={`converge ${flat ? 'converge--flat' : ''}`} data-step={step} aria-labelledby="converge-title">
      <div className="converge__stage">
        <canvas ref={canvas} className="converge__canvas" aria-hidden="true" />
        <div className="converge__labels" aria-hidden="true">
          {content.silos.map((s) => <span key={s}>{s}</span>)}
        </div>
        <div className="converge__logo" aria-hidden="true"><Logo title="" /></div>
        <div className="container">
          <h2 id="converge-title" className="visually-hidden">{content.title}</h2>
          <ol className="converge__steps">
            {content.steps.map((s, i) => (
              <li key={s.title} className={i === step ? 'is-active' : ''}>
                <span className="converge__num" aria-hidden="true">{`0${i + 1}`}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
        <div className="converge__track" aria-hidden="true">{content.steps.map((s, i) => <i key={s.title} className={i <= step ? 'is-on' : ''} />)}</div>
      </div>
    </section>
  )
}
