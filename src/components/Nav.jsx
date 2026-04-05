import { useState, useEffect } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import './Nav.css'

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  {
    label: 'Services',
    children: [
      { to: '/ai-compliance', label: 'AI Compliance' },
      { to: '/ai-automation', label: 'AI Automation' },
      { to: '/ai-intelligence', label: 'AI Intelligence' },
    ],
  },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Nav() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 30)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Close mobile menu on route change
  useEffect(() => {
    setMenuOpen(false)
    setDropdownOpen(false)
  }, [location])

  // Lock body scroll when menu is open
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [menuOpen])

  const isServicesActive =
    location.pathname.startsWith('/ai-')

  return (
    <header
      className={`nav-header${scrolled ? ' nav-scrolled' : ''}`}
      role="banner"
    >
      <div className="container nav-inner">
        {/* Logo */}
        <Link to="/" className="nav-logo" aria-label="Backgates Group — Home">
          <span className="nav-logo-mark" aria-hidden="true">
            <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
              <rect width="28" height="28" rx="5" fill="rgba(186,117,23,0.15)"/>
              <path d="M6 7h16v2H6zM6 13h10v2H6zM6 19h16v2H6z" fill="#BA7517"/>
              <circle cx="20" cy="14" r="3" fill="#D4921F" opacity="0.9"/>
            </svg>
          </span>
          <span className="nav-logo-text">
            Backgates<span className="nav-logo-accent"> Group</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav aria-label="Primary navigation" className="nav-desktop">
          <ul role="list" className="nav-list">
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
                end
              >
                Home
              </NavLink>
            </li>
            <li
              className="nav-dropdown-wrapper"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                className={`nav-link nav-dropdown-trigger${isServicesActive ? ' active' : ''}`}
                aria-haspopup="true"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen(o => !o)}
              >
                Services
                <svg className="chevron" width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
                  <path d="M3 5l4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </button>
              <ul
                className={`nav-dropdown${dropdownOpen ? ' open' : ''}`}
                role="list"
                aria-label="Services submenu"
              >
                {NAV_LINKS[1].children.map(child => (
                  <li key={child.to}>
                    <NavLink
                      to={child.to}
                      className={({ isActive }) =>
                        `nav-dropdown-link${isActive ? ' active' : ''}`
                      }
                    >
                      {child.label}
                    </NavLink>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <NavLink
                to="/about"
                className={({ isActive }) => `nav-link${isActive ? ' active' : ''}`}
              >
                About
              </NavLink>
            </li>
          </ul>
        </nav>

        {/* CTA */}
        <div className="nav-cta">
          <Link to="/contact" className="btn btn-primary btn-sm">
            Get Started
          </Link>
        </div>

        {/* Hamburger */}
        <button
          className={`nav-hamburger${menuOpen ? ' open' : ''}`}
          onClick={() => setMenuOpen(o => !o)}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        >
          <span aria-hidden="true"/>
          <span aria-hidden="true"/>
          <span aria-hidden="true"/>
        </button>
      </div>

      {/* Mobile menu */}
      <nav
        id="mobile-menu"
        className={`nav-mobile${menuOpen ? ' open' : ''}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <ul role="list" className="nav-mobile-list">
          <li>
            <NavLink to="/" className="nav-mobile-link" end>Home</NavLink>
          </li>
          <li className="nav-mobile-group">
            <span className="nav-mobile-group-label">Services</span>
            <ul role="list">
              <li><NavLink to="/ai-compliance" className="nav-mobile-link nav-mobile-sub">AI Compliance</NavLink></li>
              <li><NavLink to="/ai-automation" className="nav-mobile-link nav-mobile-sub">AI Automation</NavLink></li>
              <li><NavLink to="/ai-intelligence" className="nav-mobile-link nav-mobile-sub">AI Intelligence</NavLink></li>
            </ul>
          </li>
          <li><NavLink to="/about" className="nav-mobile-link">About</NavLink></li>
          <li><NavLink to="/contact" className="nav-mobile-link">Contact</NavLink></li>
        </ul>
        <div className="nav-mobile-footer">
          <Link to="/contact" className="btn btn-primary" style={{width:'100%', justifyContent:'center'}}>
            Get Started
          </Link>
        </div>
      </nav>
    </header>
  )
}
