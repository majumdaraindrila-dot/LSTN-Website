/**
 * Soft, faded event photo spanning a whole text-heavy section.
 * Decorative only: tinted to the brand and kept faint so text and cards stay
 * fully readable; fades out softly at the section's top and bottom edges.
 * Place as the first child of a <section>.
 *  tone: 'light' | 'dark' (match the section background)
 *  position: CSS object-position, to choose which part of the photo shows
 *  (`side` is accepted for backwards compatibility and ignored)
 */
// eslint-disable-next-line no-unused-vars
export default function Backdrop({ src, tone = 'light', position = 'center', side }) {
  return (
    <div className={`backdrop backdrop--full backdrop--${tone}`} aria-hidden="true">
      <img src={src} alt="" loading="lazy" style={{ objectPosition: position }} />
    </div>
  )
}
