/**
 * Audience composition — one donut (pie) chart per dimension.
 * Palette validated for CVD separation & contrast on the dark section surface.
 * Segments have a 2px surface gap; each donut has a legend with values (identity
 * never relies on colour alone), segments show a tooltip on hover, and a data
 * table is provided for screen readers.
 */
const COLORS = ['#5E9E00', '#6A5CF2', '#C9761F', '#D03FC4']
const R = 40
const C = 2 * Math.PI * R
const GAP = 1.6 // px of circumference left blank between segments

function Donut({ row }) {
  let offset = 0
  const top = row.parts[0]
  return (
    <div className="donut">
      <div className="donut__chart">
        <svg viewBox="0 0 100 100" aria-hidden="true">
          <circle cx="50" cy="50" r={R} fill="none" stroke="rgba(255,255,255,.06)" strokeWidth="14" />
          {row.parts.map(([name, pct], i) => {
            const len = (pct / 100) * C
            const seg = (
              <circle
                key={name}
                className="donut__seg"
                cx="50" cy="50" r={R} fill="none"
                stroke={COLORS[i]} strokeWidth="14"
                strokeDasharray={`${Math.max(0, len - GAP)} ${C - Math.max(0, len - GAP)}`}
                strokeDashoffset={-offset}
                transform="rotate(-90 50 50)"
              >
                <title>{`${name}: ${pct}%`}</title>
              </circle>
            )
            offset += len
            return seg
          })}
        </svg>
        <div className="donut__center" aria-hidden="true">
          <strong>{top[1]}%</strong>
          <span>{top[0]}</span>
        </div>
      </div>
      <div>
        <h4 className="donut__label">{row.label}</h4>
        <ul className="comp-legend comp-legend--stack" aria-hidden="true">
          {row.parts.map(([name, pct], i) => (
            <li key={name}><i style={{ background: COLORS[i] }} /><span>{name}</span> <b>{pct}%</b></li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default function CompositionChart({ rows }) {
  return (
    <>
      <div className="donut-grid">
        {rows.map((row) => <Donut key={row.label} row={row} />)}
      </div>
      <table className="visually-hidden">
        <caption>Audience composition</caption>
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
