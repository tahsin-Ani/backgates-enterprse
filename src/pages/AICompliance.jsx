import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './ServicePage.css'

const CHECK = (
  <span className="check" aria-hidden="true">
    <svg viewBox="0 0 12 12" fill="none">
      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </span>
)

export default function AICompliance() {
  useScrollReveal([])
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="compliance-hero-heading">
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <span className="section-label">AI Compliance</span>
            <h1 id="compliance-hero-heading">
              ADA &amp; Accessibility<br />
              <span className="gradient-text">Compliance at Scale</span>
            </h1>
            <p className="lead">
              AI-powered WCAG 2.1 auditing, expert remediation, and continuous
              monitoring — so your digital properties stay accessible to every user
              and legally protected at all times.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Request an Audit
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </Link>
              <a href="mailto:compliance@backgatesgroup.com" className="btn btn-outline">
                compliance@backgatesgroup.com
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* OVERVIEW */}
      <section className="section" aria-labelledby="compliance-overview-heading">
        <div className="container">
          <div className="split-grid">
            <div className="reveal-left">
              <span className="section-label">The Problem</span>
              <h2 id="compliance-overview-heading">
                Accessibility gaps are<br />a liability — and a lawsuit.
              </h2>
              <div className="divider" />
              <p>
                Over 96% of the top one million websites have detectable WCAG
                failures. ADA Title III lawsuits targeting digital properties have
                climbed every year since 2018, with no signs of slowing.
              </p>
              <p style={{marginTop:'1rem'}}>
                Backgates Group combines AI scanning technology with certified
                accessibility experts to give you a complete, accurate picture of
                your compliance posture — and a clear path to remediation.
              </p>
            </div>
            <div className="reveal-right">
              <div className="stat-highlight-grid">
                {[
                  { n: '96%', l: 'of top websites have WCAG failures' },
                  { n: '4,605', l: 'ADA digital lawsuits filed in 2023' },
                  { n: '3.5B', l: 'people benefit from accessible design' },
                  { n: 'WCAG 2.1', l: 'AA — the legal compliance standard' },
                ].map(s => (
                  <div key={s.n} className="glass-card stat-highlight-card">
                    <span className="stat-number">{s.n}</span>
                    <span className="stat-label">{s.l}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-surface" aria-labelledby="compliance-services-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">What We Do</span>
            <h2 id="compliance-services-heading">Full-Spectrum Compliance Services</h2>
            <p>From initial audit through sustained remediation, we cover every layer of your digital accessibility.</p>
          </header>

          <div className="offering-grid">
            {[
              {
                icon: '🔍',
                title: 'AI-Powered Automated Audit',
                desc: 'Our proprietary scanning engine tests every page against all WCAG 2.1 success criteria — including color contrast, keyboard navigation, ARIA roles, and screen reader compatibility.',
                features: ['Full-site page crawl', 'WCAG 2.1 A/AA/AAA criteria', 'Detailed error taxonomy', 'Priority scoring by severity'],
              },
              {
                icon: '👁️',
                title: 'Manual Expert Review',
                desc: 'Automated tools catch only ~30% of accessibility issues. Our certified accessibility specialists perform hands-on testing with actual assistive technologies.',
                features: ['Screen reader testing (NVDA, JAWS, VoiceOver)', 'Keyboard-only navigation', 'Cognitive & visual impairment simulation', 'VPAT documentation'],
              },
              {
                icon: '🛠️',
                title: 'Remediation & Development',
                desc: 'We don\'t just report problems — we fix them. Our engineers remediate issues at the code level, from ARIA labels to focus management to color system overhauls.',
                features: ['HTML/CSS/JS remediation', 'CMS plugin configuration', 'Developer training sessions', 'Acceptance testing'],
              },
              {
                icon: '📊',
                title: 'Ongoing Compliance Monitoring',
                desc: 'Accessibility is not a one-time project. Our monitoring platform continuously scans your site after every deploy and alerts you to new violations before they become liabilities.',
                features: ['CI/CD integration', 'Monthly compliance reports', 'Regression alerts', 'Annual re-audit included'],
              },
            ].map((o, i) => (
              <article key={o.title} className={`glass-card offering-card reveal reveal-delay-${(i % 2) + 1}`}>
                <span className="offering-icon" aria-hidden="true">{o.icon}</span>
                <h3>{o.title}</h3>
                <p>{o.desc}</p>
                <ul className="feature-list" aria-label={`${o.title} features`}>
                  {o.features.map(f => <li key={f}>{CHECK}{f}</li>)}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section" aria-labelledby="compliance-process-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Our Process</span>
            <h2 id="compliance-process-heading">Compliance in Four Phases</h2>
          </header>
          <div className="process-grid">
            {[
              { n: '01', title: 'Intake & Scoping', body: 'We inventory your digital properties, identify critical user flows, and establish your baseline compliance score.' },
              { n: '02', title: 'Audit & Analysis', body: 'Combined AI scan + manual review produces a prioritized issue list with impact ratings and legal risk assessment.' },
              { n: '03', title: 'Remediation Sprint', body: 'We execute fixes iteratively, validating with assistive technology at each stage and keeping stakeholders informed.' },
              { n: '04', title: 'Certify & Monitor', body: 'We issue a Voluntary Product Accessibility Template (VPAT) and onboard you to our monitoring platform.' },
            ].map((step, i) => (
              <div key={step.n} className={`glass-card process-step reveal reveal-delay-${i + 1}`}>
                <div className="step-number" aria-hidden="true">{step.n}</div>
                <h3>{step.title}</h3>
                <p>{step.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section" aria-labelledby="compliance-cta-heading">
        <div className="container">
          <div className="cta-box reveal">
            <span className="section-label">Request Your Audit</span>
            <h2 id="compliance-cta-heading">Know your compliance posture today.</h2>
            <p>
              Get a free preliminary accessibility scan with a summary report.
              Our compliance team will walk you through the findings and next steps.
            </p>
            <div className="btn-group">
              <Link to="/contact" className="btn btn-primary">Schedule Free Scan</Link>
              <a href="mailto:compliance@backgatesgroup.com" className="btn btn-outline">
                compliance@backgatesgroup.com
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
