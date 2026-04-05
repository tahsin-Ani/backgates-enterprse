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

const USE_CASES = [
  { title: 'Document Processing', body: 'Auto-extract, classify, and route documents — contracts, invoices, forms — with near-zero manual handling.' },
  { title: 'Customer Onboarding', body: 'Reduce onboarding time from days to hours with AI-driven identity verification, document collection, and CRM population.' },
  { title: 'Finance & Accounting', body: 'Automate AP/AR workflows, expense categorization, reconciliation, and reporting with AI that learns your chart of accounts.' },
  { title: 'HR Operations', body: 'Streamline candidate screening, offer letter generation, onboarding checklists, and compliance training assignment.' },
  { title: 'Sales Enablement', body: 'Auto-draft proposals, populate CRM from meeting notes, trigger follow-up sequences, and enrich lead data in real time.' },
  { title: 'Operations & Logistics', body: 'Intelligent scheduling, inventory alerts, supplier communication automation, and exception-handling workflows.' },
]

const TECH_STACK = ['GPT-4o', 'Claude API', 'n8n', 'Zapier', 'Make.com', 'Python', 'LangChain', 'REST APIs', 'Webhooks', 'RPA']

export default function AIAutomation() {
  useScrollReveal([])
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="automation-hero-heading">
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <span className="section-label">AI Automation</span>
            <h1 id="automation-hero-heading">
              Eliminate Manual Work.<br />
              <span className="gradient-text">Deploy Intelligent Workflows.</span>
            </h1>
            <p className="lead">
              We design, build, and operate AI automation pipelines that take
              repetitive, high-volume tasks off your team's plate — freeing
              them to focus on work that actually requires human judgment.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Map My Processes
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

      {/* OVERVIEW */}
      <section className="section" aria-labelledby="automation-overview-heading">
        <div className="container">
          <div className="split-grid">
            <div className="reveal-left">
              <span className="section-label">The Opportunity</span>
              <h2 id="automation-overview-heading">
                Your team spends 40% of<br />their day on automatable tasks.
              </h2>
              <div className="divider" />
              <p>
                McKinsey estimates that 45% of current work activities could be
                automated with today's technology. Most organizations capture
                less than 10% of that potential — leaving enormous efficiency
                gains on the table.
              </p>
              <p style={{marginTop:'1rem'}}>
                We help you close that gap systematically. We start by mapping
                your highest-volume, most repetitive processes, then build AI
                automation that runs 24/7, scales with demand, and gets smarter
                over time.
              </p>
              <div className="tech-badges">
                {TECH_STACK.map(t => (
                  <span key={t} className="tech-badge">{t}</span>
                ))}
              </div>
            </div>
            <div className="reveal-right">
              <div className="stat-highlight-grid">
                {[
                  { n: '45%', l: 'of work activities automatable today' },
                  { n: '10×', l: 'faster document processing with AI' },
                  { n: '80%', l: 'reduction in manual data entry errors' },
                  { n: '24/7', l: 'workflows that never sleep' },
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

      {/* OFFERINGS */}
      <section className="section bg-surface" aria-labelledby="automation-services-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">What We Build</span>
            <h2 id="automation-services-heading">End-to-End Automation Services</h2>
            <p>From process discovery to live deployment and continuous improvement.</p>
          </header>
          <div className="offering-grid">
            {[
              {
                icon: '🗺️',
                title: 'Process Discovery & Mapping',
                desc: 'We interview your team, shadow workflows, and use process mining tools to build a complete map of automation candidates — ranked by ROI potential.',
                features: ['Stakeholder interviews', 'Process mining analysis', 'ROI projection matrix', 'Prioritized roadmap'],
              },
              {
                icon: '⚙️',
                title: 'Workflow Automation Engineering',
                desc: 'We build production-grade automation using the best tools for your environment — whether that\'s low-code platforms, custom Python pipelines, or RPA agents.',
                features: ['Multi-platform integration', 'Error handling & retries', 'Human-in-the-loop checkpoints', 'Audit logging'],
              },
              {
                icon: '🤖',
                title: 'AI Agent Development',
                desc: 'Beyond simple automation, we build intelligent AI agents that reason, make decisions, and take actions across your systems — supervised by your team.',
                features: ['LLM-powered decision logic', 'Tool-use & function calling', 'Memory & context management', 'Guardrail implementation'],
              },
              {
                icon: '📈',
                title: 'Performance & ROI Reporting',
                desc: 'Every automation we deploy ships with a dashboard showing time saved, error rates, throughput, and return on investment — tracked continuously.',
                features: ['Live performance metrics', 'Monthly ROI reports', 'Anomaly alerting', 'Capacity planning data'],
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

      {/* USE CASES */}
      <section className="section" aria-labelledby="automation-usecases-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Use Cases</span>
            <h2 id="automation-usecases-heading">What We Automate</h2>
            <p>We work across industries and functions — here are the most common workflows we transform.</p>
          </header>
          <div className="use-case-grid">
            {USE_CASES.map((uc, i) => (
              <div key={uc.title} className={`glass-card use-case-card reveal reveal-delay-${(i % 3) + 1}`}>
                <h4>{uc.title}</h4>
                <p>{uc.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section bg-surface" aria-labelledby="automation-process-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Engagement Model</span>
            <h2 id="automation-process-heading">How an Automation Project Works</h2>
          </header>
          <div className="process-grid">
            {[
              { n: '01', title: 'Process Audit', body: 'A structured 1-2 week discovery to document current-state workflows, identify automation candidates, and build the business case.' },
              { n: '02', title: 'Design Sprint', body: 'We prototype the automation architecture, select tooling, and validate the design with your team before a single line of production code is written.' },
              { n: '03', title: 'Build & Test', body: 'Agile delivery in 2-week sprints. Each automation is fully tested with real data before handoff — including edge cases and failure modes.' },
              { n: '04', title: 'Deploy & Scale', body: 'We deploy to production, train your team, monitor performance, and scale successful automations across additional processes.' },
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
      <section className="cta-section" aria-labelledby="automation-cta-heading">
        <div className="container">
          <div className="cta-box reveal">
            <span className="section-label">Start Automating</span>
            <h2 id="automation-cta-heading">Which process would you automate first?</h2>
            <p>
              Tell us your biggest manual bottleneck and we'll come back with
              an automation blueprint — free, with no obligation.
            </p>
            <div className="btn-group">
              <Link to="/contact" className="btn btn-primary">Get My Blueprint</Link>
              <a href="mailto:info@backgatesgroup.com" className="btn btn-outline">info@backgatesgroup.com</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
