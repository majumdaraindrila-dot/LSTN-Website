import { useEffect, useState } from 'react'

/** Shows one short phrase at a time (two rounds, then rests on the first). Screen readers get the full sentence. */
export default function PhraseRotator({ phrases, full }) {
  const [step, setStep] = useState(0)
  const n = phrases.length
  useEffect(() => {
    if (step >= n * 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setTimeout(() => setStep(step + 1), step ? 2400 : 3800)
    return () => clearTimeout(id)
  }, [step, n])
  return (
    <p className="phrases">
      <span className="visually-hidden">{full}</span>
      <span aria-hidden="true" className="phrases__window">
        {phrases.map((p, i) => <span key={p} className={i === step % n ? 'is-on' : i === (step - 1 + n) % n && step ? 'is-off' : ''}>{p}</span>)}
      </span>
    </p>
  )
}
