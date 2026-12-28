import Cta from './Cta'
import Reveal from './Reveal'
import { SplitWords } from './SectionHead'

/** Full-width closing call to action: event photo, brand protein art and one big button. */
export default function CtaBand({ title, text, primary, photo }) {
  return (
    <section className="finale" aria-label="Call to action">
      {photo && <img className="finale__photo" src={photo} alt="" aria-hidden="true" loading="lazy" />}
      <img className="finale__art" src="/images/textures/protein-strand.webp" alt="" aria-hidden="true" loading="lazy" />
      <div className="container">
        <Reveal className="finale__inner">
          <h2 className="split-heading"><SplitWords>{title}</SplitWords></h2>
          {text && <p className="lead">{text}</p>}
          <Cta cta={primary} variant="primary" size="xl" />
        </Reveal>
      </div>
    </section>
  )
}
