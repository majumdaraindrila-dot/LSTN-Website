import { MessageCircle, Users, Sparkles, Heart, Lightbulb, CalendarDays } from 'lucide-react'

/** Animated brand visuals used between photos in <Showcase>. kind: 'orbit' | 'protein' | 'transit' | 'match' */
export default function StageArt({ kind, className = '' }) {
  const Art = ARTS[kind]
  return <div className={`art art--${kind} ${className}`} aria-hidden="true"><Art /></div>
}

/* One shared space: conversations circling the network */
function Orbit() {
  const icons = [MessageCircle, Lightbulb, Users, CalendarDays, Heart, Sparkles]
  return (
    <>
      <i className="art__ring" /><i className="art__ring art__ring--2" />
      <div className="art__orbit">
        {icons.map((Icon, i) => <span key={i} style={{ '--a': `${i * 60}deg`, '--r': i % 2 ? '46cqmin' : '30cqmin' }}><b><Icon /></b></span>)}
      </div>
      <img className="art__logo" src="/images/brand/lstn-logo-lime.svg" alt="" />
    </>
  )
}

/* Signals found in the data: the brand protein, scanned */
function Protein() {
  return (
    <>
      <img className="art__protein" src="/images/textures/protein-color.webp" alt="" loading="lazy" />
      <i className="art__scan" />
      {[[34, 38], [62, 30], [70, 62], [41, 68]].map(([x, y], i) => <i key={i} className="art__ping" style={{ left: `${x}%`, top: `${y}%`, '--i': i }} />)}
    </>
  )
}

/* Three hubs on one map */
const LINES = [
  ['M-200 90 H250 L330 170 H470 L800 -160', '#fd67f2'],
  ['M445 -200 V130 L240 335 H150 V700', '#96f200'],
  ['M-200 250 H190 L340 400 H800', '#d3bee4'],
  ['M800 260 H420 L300 380 V700', '#8c5fd0'],
]
const STOPS = [[445, 130, 'Berlin'], [240, 335, 'Rhein-Main-Neckar'], [150, 430, 'Basel–Zürich']]
function Transit() {
  return (
    <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice">
      {LINES.map(([d, color], i) => (
        <g key={d} fill="none" strokeLinejoin="round" strokeLinecap="round">
          <path d={d} stroke={color} strokeWidth={i === 1 ? 14 : 9} opacity={i === 1 ? 1 : 0.55} />
          <path className="art__train" d={d} pathLength="100" stroke="#fff" strokeWidth={i === 1 ? 6 : 4} style={{ '--i': i }} />
        </g>
      ))}
      {STOPS.map(([x, y, name], i) => (
        <g key={name}>
          <circle className="art__pulse" cx={x} cy={y} r="17" style={{ '--i': i }} />
          <circle cx={x} cy={y} r="15" fill="#1f1030" stroke="#fff" strokeWidth="7" />
          <text x={x + 34} y={y + 9}>{name}</text>
        </g>
      ))}
    </svg>
  )
}

/* People on two sides, introduced one pair at a time */
const PAIRS = [[0, 2], [1, 0], [2, 3], [3, 1]]
const Y = [80, 193, 306, 420]
function Match() {
  return (
    <svg viewBox="0 0 600 500" preserveAspectRatio="xMidYMid slice">
      {PAIRS.map(([a, b], i) => (
        <path key={a} className="art__link" pathLength="100" style={{ '--i': i }} d={`M130 ${Y[a]} C300 ${Y[a]} 300 ${Y[b]} 470 ${Y[b]}`} />
      ))}
      {[130, 470].map((x, side) => Y.map((y, n) => (
        <g key={`${x}${y}`} transform={`translate(${x} ${y})`} className={side ? 'art__who art__who--b' : 'art__who'}>
          <circle r="42" /><circle className="art__face" cy="-9" r="12" /><path className="art__face" d="M-21 24a21 19 0 0 1 42 0z" />
        </g>
      )))}
    </svg>
  )
}

const ARTS = { orbit: Orbit, protein: Protein, transit: Transit, match: Match }
