/**
 * Thick 3D picture frame: brand colours travel around the rim while the whole
 * slab sways slightly in space. Used for every large single photo.
 */
export default function Frame3D({ ratio = '4 / 3', className = '', children }) {
  return (
    <div className={`f3d ${className}`} style={{ '--ratio': ratio }}>
      <div className="f3d__slab">
        {Array.from({ length: 8 }, (_, i) => <i key={i} className="f3d__edge" style={{ '--z': i + 1 }} aria-hidden="true" />)}
        <span className="f3d__rim" aria-hidden="true" />
        <div className="f3d__pic">{children}</div>
      </div>
    </div>
  )
}
