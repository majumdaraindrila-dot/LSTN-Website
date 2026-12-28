/**
 * Transit lines (brand guide motif) that run from corner to corner behind the
 * numbers, with small trains moving along. The drawing stretches with the
 * section, so the lines always end exactly in the corners.
 */
const WIDE = {
  box: '0 0 1440 667',
  gap: 8,
  stop: [38, 25],
  up: 'M-40 667 L30 630 H1190 L1380 440 V130 L1460 0',
  down: 'M-40 0 L40 62 H980 L1310 392 V560 L1440 680',
  stops: [[420, 630], [900, 630], [1380, 250], [300, 62], [700, 62], [1110, 192]],
}
const TALL = {
  box: '0 0 390 780',
  gap: 5,
  stop: [28, 17],
  up: 'M-20 790 L20 758 H275 L370 663 V60 L400 -5',
  down: 'M-20 -10 L20 24 H270 L346 100 V690 L400 790',
  stops: [[120, 758], [370, 430], [120, 24], [346, 560]],
}
const COLORS = ['#6a3d93', '#a57fd0', '#96f200', '#fd67f2']

function Lines({ map, className }) {
  const line = { fill: 'none', strokeLinejoin: 'round', strokeLinecap: 'round', vectorEffect: 'non-scaling-stroke' }
  return (
    <svg className={className} viewBox={map.box} preserveAspectRatio="none">
      {[['up', 1], ['down', -1]].map(([k, sign]) => COLORS.map((c, i) => {
        const o = (i - 1.5) * map.gap
        return (
          <g key={k + c} transform={`translate(${o} ${o * sign})`}>
            <path className="mlines__track" pathLength="100" d={map[k]} {...line} stroke={c} strokeWidth="5" style={{ '--i': i }} />
            {i % 2 === (k === 'up' ? 0 : 1) && <path className="mlines__train" pathLength="100" d={map[k]} {...line} stroke="#321b45" strokeWidth="9" style={{ '--i': i + (k === 'up' ? 0 : 2) }} />}
          </g>
        )
      }))}
      {map.stops.map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <path d={`M${x} ${y}h.01`} {...line} stroke="#321b45" strokeWidth={map.stop[0]} />
          <path d={`M${x} ${y}h.01`} {...line} stroke="#fff" strokeWidth={map.stop[1]} />
        </g>
      ))}
    </svg>
  )
}

export default function MetroLines() {
  return (
    <div className="mlines" aria-hidden="true">
      <Lines map={WIDE} className="mlines__wide" />
      <Lines map={TALL} className="mlines__tall" />
    </div>
  )
}
