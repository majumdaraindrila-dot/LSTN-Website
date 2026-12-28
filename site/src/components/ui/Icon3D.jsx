/** Extruded, slowly turning 3D icons (pure SVG + CSS). name: 'chat' | 'puzzle' | 'people' | 'calendar' | 'search' | 'briefcase' */
const LAYERS = 14

const LIME = ['#96f200', '#5d9a00']
const LAVENDER = ['#d3bee4', '#8f6fae']
const PINK = ['#fd67f2', '#b530ab']
const PURPLE = ['#6a3d93', '#321b45']

const ICONS = {
  chat: {
    parts: [{ d: 'M20 14H80a12 12 0 0 1 12 12V60a12 12 0 0 1-12 12H48L28 91V72H20A12 12 0 0 1 8 60V26A12 12 0 0 1 20 14Z', c: LIME }],
    face: <g fill="#1f1030"><circle className="i3d__dot" cx="31" cy="43" r="6.5" /><circle className="i3d__dot" cx="50" cy="43" r="6.5" /><circle className="i3d__dot" cx="69" cy="43" r="6.5" /></g>,
  },
  puzzle: {
    parts: [
      { d: 'M14 20H46V39.5a12 12 0 1 1 0 21V80H14a6 6 0 0 1-6-6V26a6 6 0 0 1 6-6Z', c: LIME, move: 'left' },
      { d: 'M50 20H86a6 6 0 0 1 6 6V74a6 6 0 0 1-6 6H50V65a16 16 0 1 0 0-30Z', c: PINK, move: 'right' },
    ],
  },
  people: {
    parts: [
      { d: 'M12 42a10 10 0 1 1 20 0a10 10 0 1 1-20 0ZM6 78V70a16 16 0 0 1 32 0V78Z', c: LAVENDER },
      { d: 'M68 42a10 10 0 1 1 20 0a10 10 0 1 1-20 0ZM62 78V70a16 16 0 0 1 32 0V78Z', c: LAVENDER },
      { d: 'M37 25a13 13 0 1 1 26 0a13 13 0 1 1-26 0ZM28 88V64a22 22 0 0 1 44 0V88Z', c: LIME },
    ],
  },
  calendar: {
    parts: [
      { d: 'M20 18H80a10 10 0 0 1 10 10V80a10 10 0 0 1-10 10H20A10 10 0 0 1 10 80V28A10 10 0 0 1 20 18Z', c: PURPLE },
      { d: 'M27 8h7v20h-7ZM66 8h7v20h-7Z', c: LIME },
    ],
    face: (
      <g>
        <path d="M18 38H82" stroke="#d3bee4" strokeWidth="4" strokeLinecap="round" />
        {[0, 1, 2, 3, 4, 5].map((i) => <rect key={i} className={i === 4 ? 'i3d__day' : ''} x={21 + (i % 3) * 21} y={i < 3 ? 47 : 66} width="15" height="13" rx="3.5" fill={i === 4 ? '#96f200' : '#d3bee4'} />)}
      </g>
    ),
  },
  search: {
    parts: [
      { d: 'M66.5 60.5L92 86a5.5 5.5 0 0 1-7.8 7.8L58.7 68.3Z', c: PINK },
      { d: 'M6 40a34 34 0 1 1 68 0a34 34 0 1 1-68 0ZM16 40a24 24 0 1 0 48 0a24 24 0 1 0-48 0Z', c: LIME },
      { d: 'M33 33a7 7 0 1 1 14 0a7 7 0 1 1-14 0ZM27 54a13 13 0 0 1 26 0Z', c: LAVENDER },
    ],
  },
  briefcase: {
    parts: [
      { d: 'M34 30V20a9 9 0 0 1 9-9H57a9 9 0 0 1 9 9V30H58V21a2 2 0 0 0-2-2H44a2 2 0 0 0-2 2V30Z', c: PINK },
      { d: 'M16 28H84a9 9 0 0 1 9 9V78a9 9 0 0 1-9 9H16a9 9 0 0 1-9-9V37a9 9 0 0 1 9-9Z', c: LIME },
    ],
    face: <g><path d="M7 52C32 63 68 63 93 52" fill="none" stroke="#321b45" strokeWidth="4" /><rect x="43" y="52" width="14" height="14" rx="4" fill="#321b45" /></g>,
  },
}

export default function Icon3D({ name }) {
  const { parts, face } = ICONS[name]
  return (
    <span className={`i3d i3d--${name}`} aria-hidden="true">
      <span className="i3d__float">
        <span className="i3d__turn">
          {Array.from({ length: LAYERS }, (_, k) => {
            const top = k === LAYERS - 1
            return (
              <svg key={k} viewBox="0 0 100 100" style={{ '--k': k - LAYERS / 2 }}>
                {parts.map((p) => <path key={p.d} d={p.d} fill={p.c[top ? 0 : 1]} className={p.move ? `i3d__${p.move}` : undefined} />)}
                {top && face}
              </svg>
            )
          })}
        </span>
      </span>
      <span className="i3d__base" />
    </span>
  )
}
