import { Link } from 'react-router-dom'
import './Footer.css'

const SERVICES = [
  { to: '/ai-compliance', label: 'AI Compliance' },
  { to: '/ai-automation', label: 'AI Automation' },
  { to: '/ai-intelligence', label: 'AI Intelligence' },
]

const COMPANY = [
  { to: '/about', label: 'About Us' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="site-footer" role="contentinfo">
      <div className="container footer-inner">
        {/* Brand column */}
        <div className="footer-brand">
          <Link to="/" className="footer-logo" aria-label="Backgates Group — Home">
            <svg width="26" height="26" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
              <rect width="28" height="28" rx="5" fill="rgba(186,117,23,0.15)"/>
              <path d="M6 7h16v2H6zM6 13h10v2H6zM6 19h16v2H6z" fill="#BA7517"/>
              <circle cx="20" cy="14" r="3" fill="#D4921F" opacity="0.9"/>
            </svg>
            <span>Backgates<strong> Group</strong></span>
          </Link>
          <p className="footer-tagline">
            Enterprise AI solutions for the modern business — compliance, automation, and intelligence.
          </p>
          <div className="footer-contact-list">
            <a href="mailto:info@backgatesgroup.com" className="footer-contact-link">
              <svg width="14" height="14" viewBox="0 0 20 16" fill="none" aria-hidden="true">
                <path d="M18 0H2C0.9 0 0 0.9 0 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V2l8 5 8-5v2z" fill="currentColor"/>
              </svg>
              info@backgatesgroup.com
            </a>
            <a href="mailto:compliance@backgatesgroup.com" className="footer-contact-link">
              <svg width="14" height="14" viewBox="0 0 20 16" fill="none" aria-hidden="true">
                <path d="M18 0H2C0.9 0 0 0.9 0 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V2l8 5 8-5v2z" fill="currentColor"/>
              </svg>
              compliance@backgatesgroup.com
            </a>
          </div>
        </div>

        {/* Services column */}
        <nav aria-label="Footer services navigation" className="footer-col">
          <h3 className="footer-col-heading">Services</h3>
          <ul role="list" className="footer-links">
            {SERVICES.map(s => (
              <li key={s.to}>
                <Link to={s.to} className="footer-link">{s.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Company column */}
        <nav aria-label="Footer company navigation" className="footer-col">
          <h3 className="footer-col-heading">Company</h3>
          <ul role="list" className="footer-links">
            {COMPANY.map(c => (
              <li key={c.to}>
                <Link to={c.to} className="footer-link">{c.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        {/* Location column */}
        <div className="footer-col">
          <h3 className="footer-col-heading">Location</h3>
          <p className="footer-location">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true" style={{flexShrink:0, marginTop:'2px'}}>
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
            </svg>
            Charleston, South Carolina
          </p>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="footer-bottom">
        <div className="container footer-bottom-inner">
          <p className="footer-legal">
            © {year} Backgates Group &mdash; a division of{' '}
            <strong>Backgates Enterprise LLC</strong> · Charleston, SC
          </p>
          <p className="footer-legal footer-right">
            All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  )
}
