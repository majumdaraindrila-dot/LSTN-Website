/**
 * Soft, faded event photo behind a text-heavy section.
 * Decorative only: tinted to the brand, fades out toward the content so text
 * and cards stay fully readable. Place as the first child of a <section>.
 *  side: 'right' | 'left' | 'full' (spans the whole section)   tone: 'light' | 'dark' (match the section background)
 */
export default function Backdrop({ src, side = 'right', tone = 'light', position = 'center' }) {
  return (
    <div className={`backdrop backdrop--${side} backdrop--${tone}`} aria-hidden="true">
      <img src={src} alt="" loading="lazy" style={{ objectPosition: position }} />
    </div>
  )
}
