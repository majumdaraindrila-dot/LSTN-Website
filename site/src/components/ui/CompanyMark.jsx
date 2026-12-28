/** Company logo, or the name set as type when we have no logo file yet. company: { name, src?, mono? } */
export default function CompanyMark({ company }) {
  if (!company) return null
  return company.src
    ? <img className={`co-mark ${company.mono ? 'co-mark--mono' : ''}`} src={company.src} alt={company.name} loading="lazy" />
    : <span className="co-mark co-mark--text">{company.name}</span>
}
