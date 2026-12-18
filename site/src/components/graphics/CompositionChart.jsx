/**
 * "Who you'll reach" — one donut per dimension, on-brand colours.
 * Colour order (lime, violet, pale lime, magenta) passes colour-blind separation
 * checks for adjacent segments; identity never relies on colour alone: every
 * segment is listed with its name, percentage and a share bar, and a data
 * table is provided for screen readers.
 */
const COLORS = ['#96F200', '#8B6CF0', '#EFFFD5', '#FD67F2']
const R = 42
const C = 2 * Math.PI * R
const GAP = 1.4

function Donut({ row }) {
  let offset = 0
  const top = row.parts[0]
  return (
    <div className="donut2">
      <h4 className="donut2__title">{row.label}</h4>
      <div className="donut2__body">
        <div className="donut2__chart">
          <svg viewBox="0 0 100 100" aria-hidden="true">
            <defs>
              <mask id={`wipe-${row.label.replace(/\W+/g, '-')}`}>
                <circle className="donut2__wipe" cx="50" cy="50" r={R} fill="none" stroke="#fff" strokeWidth="18" strokeDasharray={C} transform="rotate(-90 50 50)" />
              </mask>
            </defs>
            <g mask={`url(#wipe-${row.label.replace(/\W+/g, '-')})`}>
            {row.parts.map(([name, pct], i) => {
              const len = (pct / 100) * C
              const dash = Math.max(0, len - GAP)
              const seg = (
                <circle key={name} className="donut2__seg" cx="50" cy="50" r={R} fill="none" stroke={COLORS[i]} strokeWidth="12"
                  strokeDasharray={`${dash} ${C - dash}`} strokeDashoffset={-offset} transform="rotate(-90 50 50)">
                  <title>{`${name}: ${pct}%`}</title>
                </circle>
              )
              offset += len
              return seg
            })}
            </g>
          </svg>
          <div className="donut2__center" aria-hidden="true">
            <strong>{top[1]}%</strong>
            <span>{top[0]}</span>
          </div>
        </div>
        <ul className="donut2__legend" aria-hidden="true">
          {row.parts.map(([name, pct], i) => (
            <li key={name}>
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
        {rows.map((row) => <Donut key={row.label} row={row} />)}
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
