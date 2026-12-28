import { Fragment } from 'react'
import { cities } from '../../content/shared'

/** One quiet credit line for the licensed city photos (required by their Creative Commons licenses). */
export default function CityCredits() {
  const credits = cities.filter((c) => c.credit).map((c) => c.credit)
  return (
    <p className="city-credits">
      City photos, adapted: {credits.map((cr, i) => (
        <Fragment key={cr.href}>{i > 0 && ', '}<a href={cr.href} target="_blank" rel="noopener noreferrer">{cr.text}<span className="visually-hidden"> (opens in a new tab)</span></a></Fragment>
      ))}
    </p>
  )
}
