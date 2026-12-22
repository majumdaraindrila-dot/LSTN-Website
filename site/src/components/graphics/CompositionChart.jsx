import { useEffect, useState } from 'react'
import useInView from '../../lib/useInView'

/**
 * "Who you'll reach" — interactive donut per dimension, on-brand colours.
 *  • sweeps in when scrolled into view (CSS, see .donut2__wipe)
 *  • gently cycles through its segments, showing each value in the centre
 *  • hover a segment or a legend row to highlight it (pauses the cycle)
 * Colour order (lime, violet, pale lime, magenta) passes colour-blind checks
 * for adjacent segments; every segment is also named with its percentage, and
 * a data table is provided for screen readers. Static for reduced motion.
 */
const COLORS = ['#96F200', '#8B6CF0', '#EFFFD5', '#FD67F2']
const R = 42
const C = 2 * Math.PI * R
const GAP = 1.4
const CYCLE_MS = 2600

function Donut({ row, index }) {
  const [ref, inView] = useInView({ threshold: 0.4 })
  const [auto, setAuto] = useState(0)
  const [hover, setHover] = useState(null)
  const active = hover ?? auto

  // Auto-cycle through segments once visible (offset per chart so they don't sync)
  useEffect(() => {
    if (!inView || hover !== null) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let id
    const start = setTimeout(() => {
      id = setInterval(() => setAuto((a) => (a + 1) % row.parts.length), CYCLE_MS)
    }, 1800 + index * 450)
    return () => { clearTimeout(start); clearInterval(id) }
  }, [inView, hover, row.parts.length, index])

  let offset = 0
  const [activeName, activePct] = row.parts[active]
  const maskId = `wipe-${row.label.replace(/\W+/g, '-')}`

  return (
    <div className="donut2" ref={ref} onMouseLeave={() => setHover(null)}>
      <h4 className="donut2__title">{row.label}</h4>
      <div className="donut2__body">
        <div className="donut2__chart">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <mask id={maskId}>
                <circle className="donut2__wipe" cx="50" cy="50" r={R} fill="none" stroke="#fff" strokeWidth="20" strokeDasharray={C} transform="rotate(-90 50 50)" />
              </mask>
            </defs>
            <g mask={`url(#${maskId})`}>
              {row.parts.map(([name, pct], i) => {
                const len = (pct / 100) * C
                const dash = Math.max(0, len - GAP)
                const seg = (
                  <circle
                    key={name}
                    className={`donut2__seg ${i === active ? 'is-active' : 'is-dim'}`}
                    cx="50" cy="50" r={R} fill="none" stroke={COLORS[i]}
                    strokeDasharray={`${dash} ${C - dash}`} strokeDashoffset={-offset}
                    transform="rotate(-90 50 50)"
                    onMouseEnter={() => setHover(i)}
                  >
                    <title>{`${name}: ${pct}%`}</title>
                  </circle>
                )
                offset += len
                return seg
              })}
            </g>
          </svg>
          <div className="donut2__center" aria-hidden="true">
            <strong key={`v-${active}`} className="donut2__value">{activePct}%</strong>
            <span key={`n-${active}`} className="donut2__name-c">{activeName}</span>
          </div>
        </div>
        <ul className="donut2__legend" aria-hidden="true">
          {row.parts.map(([name, pct], i) => (
            <li key={name} className={i === active ? 'is-active' : ''} onMouseEnter={() => setHover(i)}>
              <span className="donut2__row">
                <i style={{ background: COLORS[i] }} />
                <span className="donut2__name">{name}</span>
                <b>{pct}%</b>
              </span>
              <span className="donut2__bar"><span style={{ width: `${pct}%`, background: COLORS[i] }} /></span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function CompositionChart({ rows }) {
  return (
    <>
      <div className="donut2-grid">
        {rows.map((row, i) => <Donut key={row.label} row={row} index={i} />)}
      </div>
      <table className="visually-hidden">
        <caption>Who you’ll reach</caption>
        <thead><tr><th scope="col">Dimension</th><th scope="col">Segment</th><th scope="col">Share</th></tr></thead>
        <tbody>
          {rows.flatMap((row) => row.parts.map(([name, pct]) => (
            <tr key={row.label + name}><th scope="row">{row.label}</th><td>{name}</td><td>{pct}%</td></tr>
          )))}
        </tbody>
      </table>
    </>
  )
}
