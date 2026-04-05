import { Link } from 'react-router-dom'
import { useEffect } from 'react'
import AnimatedGrid from '../components/AnimatedGrid'
import useScrollReveal from '../hooks/useScrollReveal'
import './Home.css'

const SERVICES = [
  {
    to: '/ai-compliance',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'AI Compliance',
    tagline: 'ADA Auditing & Remediation',
    description:
      'Full WCAG 2.1 / ADA accessibility auditing powered by AI — identify barriers, remediate issues, and maintain ongoing compliance across all digital properties.',
    features: ['Automated WCAG scanning', 'Manual expert review', 'Remediation roadmaps', 'Ongoing monitoring'],
    accent: '#BA7517',
  },
  {
    to: '/ai-automation',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2a10 10 0 100 20A10 10 0 0012 2z" stroke="currentColor" strokeWidth="1.5"/>
        <path d="M12 6v6l4 2" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M2 12h3M19 12h3M12 2v3M12 19v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
      </svg>
    ),
    label: 'AI Automation',
    tagline: 'Workflow & Process Automation',
    description:
      'Eliminate manual bottlenecks with intelligent workflow automation. From document processing to multi-step business processes, we build AI that runs your operations.',
    features: ['End-to-end process mapping', 'RPA + AI integration', 'No-code triggers', 'ROI reporting'],
    accent: '#BA7517',
  },
  {
    to: '/ai-intelligence',
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M3 3h18v18H3z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M7 17l3-4 3 2 4-6" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'AI Intelligence',
    tagline: 'Market Research & Dashboards',
    description:
      'Turn raw data into strategic advantage. We design AI-powered research pipelines and real-time dashboards that surface the signals your business needs to act on.',
    features: ['Competitive intelligence', 'Custom data pipelines', 'Live dashboards', 'NLP report generation'],
    accent: '#BA7517',
  },
]

const CHECK_ICON = (
  <span className="check" aria-hidden="true">
    <svg viewBox="0 0 12 12" fill="none">
      <path d="M2 6l3 3 5-5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  </span>
)

export default function Home() {
  useScrollReveal([])

  // Reset scroll position on mount
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <>
      {/* ── HERO ── */}
      <section className="hero home-hero" aria-label="Hero — Backgates Group">
        <AnimatedGrid />
        <div className="hero-overlay" aria-hidden="true" />

        <div className="container hero-content">
          <div className="hero-badge" aria-label="AI Solutions Company">
            <span className="dot" aria-hidden="true" />
            Charleston, SC — AI Solutions
          </div>

          <h1>
            Intelligent Systems<br />
            <span className="gradient-text">Built for Enterprise</span>
          </h1>

          <p className="lead">
            Backgates Group delivers AI compliance, automation, and intelligence
            solutions that reduce risk, cut costs, and unlock strategic advantage
            for modern organizations.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="btn btn-primary">
              Start a Project
              <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </Link>
            <Link to="/about" className="btn btn-outline">
              Learn About Us
            </Link>
          </div>

          {/* Stats */}
          <div className="stats-bar reveal">
            <div className="stat-item">
              <span className="stat-number">3</span>
              <span className="stat-label">Specialized Service Lines</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">WCAG</span>
              <span className="stat-label">2.1 AA Compliance Standard</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">AI</span>
              <span className="stat-label">Powered Workflow Automation</span>
            </div>
            <div className="stat-item">
              <span className="stat-number">CHS</span>
              <span className="stat-label">Charleston, SC Based Team</span>
            </div>
          </div>
        </div>
      </section>

      {/* ── SERVICES ── */}
      <section className="section" aria-labelledby="services-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Our Services</span>
            <h2 id="services-heading">Three AI Capabilities.<br />One Strategic Partner.</h2>
            <p>
              We combine deep technical expertise with business-first thinking to
              deliver AI solutions that are compliant, automated, and intelligent.
            </p>
          </header>

          <div className="services-grid">
            {SERVICES.map((svc, i) => (
              <article
                key={svc.to}
                className={`glass-card service-card reveal reveal-delay-${i + 1}`}
                aria-label={`${svc.label} — ${svc.tagline}`}
              >
                <div className="service-icon" aria-hidden="true">{svc.icon}</div>
                <span className="service-tagline">{svc.tagline}</span>
                <h3>{svc.label}</h3>
                <p className="service-desc">{svc.description}</p>
                <ul className="feature-list" aria-label={`${svc.label} features`}>
                  {svc.features.map(f => (
                    <li key={f}>{CHECK_ICON}{f}</li>
                  ))}
                </ul>
                <Link to={svc.to} className="btn btn-ghost service-link" aria-label={`Learn more about ${svc.label}`}>
                  Explore Service
                  <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                    <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY BACKGATES GROUP ── */}
      <section className="section why-section" aria-labelledby="why-heading">
        <div className="container">
          <div className="why-grid">
            <div className="why-content reveal-left">
              <span className="section-label">Why Backgates Group</span>
              <h2 id="why-heading">
                AI that performs.<br />
                <span className="gradient-text">Compliance that sticks.</span>
              </h2>
              <div className="divider" />
              <p>
                We're not a generalist consulting firm that added an "AI practice."
                Backgates Group was built from the ground up to deliver AI-native
                solutions across three high-impact domains — with a team that has
                lived and breathed enterprise technology in the Southeast.
              </p>
              <p style={{marginTop: '1rem'}}>
                As a division of Backgates Enterprise LLC, we carry the credibility
                and operational rigor of a full-service firm while moving with the
                agility of a focused AI team.
              </p>
              <Link to="/about" className="btn btn-outline" style={{marginTop: '2rem'}}>
                Our Story
              </Link>
            </div>

            <div className="why-pillars reveal-right">
              {[
                {
                  title: 'AI-First Architecture',
                  body: 'Every solution we design leverages state-of-the-art models and pipelines — not retrofitted legacy tools.',
                },
                {
                  title: 'Compliance Built-In',
                  body: 'We engineer accessibility and regulatory compliance into the foundation, not as an afterthought.',
                },
                {
                  title: 'Measurable Outcomes',
                  body: 'We define success metrics before we write a single line of code and report on them throughout.',
                },
                {
                  title: 'Local Expertise',
                  body: 'Charleston-based with deep Southeast market knowledge and hands-on enterprise relationships.',
                },
              ].map(p => (
                <div key={p.title} className="pillar-card glass-card">
                  <h4>{p.title}</h4>
                  <p>{p.body}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── PROCESS ── */}
      <section className="section process-section" aria-labelledby="process-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">How We Work</span>
            <h2 id="process-heading">From Discovery to Deployment</h2>
            <p>A proven four-phase engagement model that delivers results on time and on budget.</p>
          </header>

          <div className="process-grid">
            {[
              { n: '01', title: 'Discovery', body: 'We audit your current processes, systems, and compliance posture to identify the highest-leverage AI opportunities.' },
              { n: '02', title: 'Strategy', body: 'We build a tailored roadmap with clear milestones, success metrics, and ROI projections before any implementation begins.' },
              { n: '03', title: 'Build', body: 'Our team engineers, tests, and iterates on your solution with full transparency — no black boxes, no surprises.' },
              { n: '04', title: 'Operate', body: 'We deploy, monitor, and continuously improve your AI systems with ongoing support and performance reporting.' },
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

      {/* ── CTA ── */}
      <section className="cta-section" aria-labelledby="cta-heading">
        <div className="container">
          <div className="cta-box reveal">
            <span className="section-label">Get Started</span>
            <h2 id="cta-heading">Ready to build with AI?</h2>
            <p>
              Tell us about your challenges. We'll respond within one business day
              with a tailored assessment and a path forward.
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
