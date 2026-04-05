import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './About.css'
import './ServicePage.css'

const VALUES = [
  {
    icon: '⚡',
    title: 'Speed with Rigor',
    body: 'We move fast — but not at the expense of accuracy, security, or compliance. Every deliverable is production-grade.',
  },
  {
    icon: '🎯',
    title: 'Outcomes Over Outputs',
    body: 'We measure our success by business results, not deliverable counts. If it doesn\'t move a number, we rebuild it.',
  },
  {
    icon: '🔒',
    title: 'Trust by Default',
    body: 'Enterprise clients trust us with sensitive data and critical systems. We treat that responsibility with absolute seriousness.',
  },
  {
    icon: '🌱',
    title: 'Long-Term Partnership',
    body: 'We don\'t sell projects — we build relationships. Our best clients have been with us from their first AI experiment to full-scale deployment.',
  },
]

const PILLARS = [
  {
    to: '/ai-compliance',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'AI Compliance',
    desc: 'WCAG 2.1 auditing, ADA remediation, and ongoing digital accessibility monitoring.',
  },
  {
    to: '/ai-automation',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'AI Automation',
    desc: 'Workflow automation and intelligent agents that run your most repetitive operations.',
  },
  {
    to: '/ai-intelligence',
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M7 17l3-4 3 2 4-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'AI Intelligence',
    desc: 'Market research automation, competitive intelligence, and real-time executive dashboards.',
  },
]

export default function About() {
  useScrollReveal([])
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="about-hero-heading">
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <span className="section-label">About Us</span>
            <h1 id="about-hero-heading">
              Built in Charleston.<br />
              <span className="gradient-text">Deployed Enterprise-Wide.</span>
            </h1>
            <p className="lead">
              Backgates Group is a focused AI solutions firm — a division of
              Backgates Enterprise LLC — delivering compliance, automation, and
              intelligence capabilities to organizations across the Southeast and beyond.
            </p>
          </div>
        </div>
      </section>

      {/* MISSION */}
      <section className="section" aria-labelledby="about-mission-heading">
        <div className="container">
          <div className="split-grid">
            <div className="reveal-left">
              <span className="section-label">Our Mission</span>
              <h2 id="about-mission-heading">
                Make enterprise AI<br />accessible and accountable.
              </h2>
              <div className="divider" />
              <p>
                Too many organizations approach AI as a technology project. We
                approach it as a business transformation — with clear success
                metrics, rigorous compliance standards, and an obsession with
                measurable outcomes.
              </p>
              <p style={{marginTop:'1rem'}}>
                We believe the most powerful AI systems are ones your team
                trusts, your regulators approve, and your customers benefit from.
                That's what we build.
              </p>
              <p style={{marginTop:'1rem'}}>
                As a division of Backgates Enterprise LLC, we carry the
                credibility and operational infrastructure of a full-service
                firm — while staying focused on the three AI domains where
                we can do the most good.
              </p>
            </div>
            <div className="about-mission-visual reveal-right">
              <div className="mission-card glass-card">
                <div className="mission-icon" aria-hidden="true">
                  <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
                    <rect width="28" height="28" rx="5" fill="rgba(186,117,23,0.15)"/>
                    <path d="M6 7h16v2H6zM6 13h10v2H6zM6 19h16v2H6z" fill="#BA7517"/>
                    <circle cx="20" cy="14" r="3" fill="#D4921F" opacity="0.9"/>
                  </svg>
                </div>
                <h3 className="mission-company">Backgates Group</h3>
                <p className="mission-sub">A division of Backgates Enterprise LLC</p>
                <div className="mission-location">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                    <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
                  </svg>
                  Charleston, South Carolina
                </div>
                <div className="mission-divider" />
                <div className="mission-services">
                  {PILLARS.map(p => (
                    <Link key={p.to} to={p.to} className="mission-service-item">
                      <span className="mission-service-icon" aria-hidden="true">{p.icon}</span>
                      <div>
                        <strong>{p.label}</strong>
                        <span>{p.desc}</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VALUES */}
      <section className="section bg-surface" aria-labelledby="about-values-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Our Values</span>
            <h2 id="about-values-heading">How We Operate</h2>
            <p>Four principles that guide every engagement, every deliverable, every decision.</p>
          </header>
          <div className="values-grid">
            {VALUES.map((v, i) => (
              <div key={v.title} className={`glass-card value-card reveal reveal-delay-${i + 1}`}>
                <span className="value-icon" aria-hidden="true">{v.icon}</span>
                <h3>{v.title}</h3>
                <p>{v.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SERVICES OVERVIEW */}
      <section className="section" aria-labelledby="about-services-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Our Services</span>
            <h2 id="about-services-heading">Three Focused Disciplines</h2>
            <p>We operate at the intersection of AI technology and enterprise business — with deep expertise in three high-impact domains.</p>
          </header>
          <div className="pillars-grid">
            {PILLARS.map((p, i) => (
              <Link
                key={p.to}
                to={p.to}
                className={`glass-card pillar-link reveal reveal-delay-${i + 1}`}
                aria-label={`Learn more about ${p.label}`}
              >
                <span className="pillar-link-icon" aria-hidden="true">{p.icon}</span>
                <h3>{p.label}</h3>
                <p>{p.desc}</p>
                <span className="btn btn-ghost" aria-hidden="true">
                  Explore
                  <svg width="14" height="14" viewBox="0 0 20 20" fill="none">
                    <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* ENTERPRISE LLC CALLOUT */}
      <section className="section bg-surface" aria-labelledby="about-enterprise-heading">
        <div className="container">
          <div className="enterprise-callout glass-card reveal">
            <div className="enterprise-callout-inner">
              <div>
                <span className="section-label">Parent Company</span>
                <h2 id="about-enterprise-heading">Backgates Enterprise LLC</h2>
                <p style={{marginTop:'0.75rem'}}>
                  Backgates Group operates as a specialized division of Backgates
                  Enterprise LLC, a Charleston-based technology and consulting firm.
                  This structure gives our clients the focused AI expertise of a
                  boutique practice backed by the resources and governance of a
                  full-service enterprise company.
                </p>
              </div>
              <div className="enterprise-callout-cta">
                <Link to="/contact" className="btn btn-primary">
                  Work With Us
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" aria-labelledby="about-cta-heading">
        <div className="container">
          <div className="cta-box reveal">
            <span className="section-label">Let's Talk</span>
            <h2 id="about-cta-heading">Ready to explore a partnership?</h2>
            <p>
              Whether you have a specific project in mind or just want to explore
              what AI could do for your organization, we'd love to have the conversation.
            </p>
            <div className="btn-group">
              <Link to="/contact" className="btn btn-primary">
                Contact Us
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <a href="mailto:info@backgatesgroup.com" className="btn btn-outline">
                info@backgatesgroup.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
