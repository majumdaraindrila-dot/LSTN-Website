import { Link } from 'react-router-dom'
import { Mail, ArrowUpRight } from 'lucide-react'
import Logo from '../ui/Logo'
import { LinkedInIcon, CircleIcon } from '../ui/Icon'
import { footer, links, site } from '../../content/site'

const ext = { target: '_blank', rel: 'noopener noreferrer' }

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="site-footer">
      <img className="footer-art" src="/images/textures/protein-color.webp" alt="" aria-hidden="true" loading="lazy" />
      <div className="container">
        <div className="newsletter-band">
          <div className="newsletter-band__text">
            <h2>The LSTN newsletter</h2>
            <p>Event invites and community news from every hub, straight to your inbox.</p>
          </div>
          <a className="btn btn--arrow btn--primary btn--xl" href={links.newsletter} {...ext}>
            Subscribe <ArrowUpRight aria-hidden="true" />
            <span className="visually-hidden"> (opens in a new tab)</span>
          </a>
        </div>
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" aria-label="LSTN home"><Logo title="LSTN" /></Link>
            <p>{site.tagline}</p>
            <div className="footer-social">
              <a href={links.linkedinGermany} {...ext} aria-label="LinkedIn Germany (opens in a new tab)" title="LinkedIn Germany"><LinkedInIcon /><span className="footer-social__tag" aria-hidden="true">DE</span></a>
              <a href={links.linkedinSwitzerland} {...ext} aria-label="LinkedIn Switzerland (opens in a new tab)" title="LinkedIn Switzerland"><LinkedInIcon /><span className="footer-social__tag" aria-hidden="true">CH</span></a>
              <a href={links.circle} {...ext} aria-label="Our community on Circle (opens in a new tab)" title="Circle community"><CircleIcon /></a>
              <a href={`mailto:${site.email}`} aria-label={`Email ${site.email}`}><Mail aria-hidden="true" /></a>
            </div>
          </div>
          <div className="footer-col">
            <h2>Explore</h2>
            <ul>{footer.explore.map((l) => <li key={l.to}><Link to={l.to}>{l.label}</Link></li>)}</ul>
          </div>
          <div className="footer-col">
            <h2>Connect</h2>
            <ul>{footer.connect.map((l) => <li key={l.label}><a href={l.href} {...ext}>{l.label}</a></li>)}</ul>
          </div>
          <div className="footer-col">
            <h2>Contact</h2>
            <ul>
              <li><a href={`mailto:${site.email}`}>{site.email}</a></li>
              <li><Link to="/contact">Contact form</Link></li>
              <li><Link to="/contact?topic=partnerships">Partnerships &amp; sponsorship</Link></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <p style={{ margin: 0 }}>© {year} {site.name}. All rights reserved.</p>
          <ul>{footer.legal.map((l) => <li key={l.label}><Link to={l.to}>{l.label}</Link></li>)}</ul>
        </div>
      </div>
    </footer>
  )
}
