/** Roundtable topics as three rows of large moving type. Pauses on hover; wraps as a plain list with reduced motion. */
export default function TopicFlow({ topics }) {
  const size = Math.ceil(topics.length / 3)
  const rows = [0, 1, 2].map((r) => topics.slice(r * size, (r + 1) * size))
  return (
    <div className="flow">
      {rows.map((row, r) => (
        <div className="flow__row" key={r} style={{ '--dir': r % 2 ? 'reverse' : 'normal', '--t': `${46 + r * 8}s` }}>
          {[0, 1].map((copy) => (
            <ul key={copy} aria-hidden={copy === 1 || undefined}>{row.map((t) => <li key={t.topic}>{t.topic}</li>)}</ul>
          ))}
        </div>
      ))}
    </div>
  )
}
