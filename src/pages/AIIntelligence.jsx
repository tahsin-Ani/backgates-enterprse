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

const TECH_STACK = ['Python', 'OpenAI API', 'Anthropic API', 'LangChain', 'Pandas', 'dbt', 'Tableau', 'Power BI', 'Looker', 'BigQuery', 'Snowflake', 'PostgreSQL']

const BAR_HEIGHTS = [40, 70, 55, 85, 60, 95, 75, 88]

export default function AIIntelligence() {
  useScrollReveal([])
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="intel-hero-heading">
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <span className="section-label">AI Intelligence</span>
            <h1 id="intel-hero-heading">
              Turn Data Into<br />
              <span className="gradient-text">Strategic Advantage.</span>
            </h1>
            <p className="lead">
              AI-powered market research, competitive intelligence, and real-time
              data dashboards that surface the signals leadership needs to make
              faster, smarter decisions.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                Build My Dashboard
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
      <section className="section" aria-labelledby="intel-overview-heading">
        <div className="container">
          <div className="split-grid">
            <div className="reveal-left">
              <span className="section-label">The Problem</span>
              <h2 id="intel-overview-heading">
                Data without intelligence<br />is just noise.
              </h2>
              <div className="divider" />
              <p>
                Most organizations are drowning in data but starving for insight.
                Reports are stale by the time they're read, market research is
                expensive and slow, and dashboards answer yesterday's questions.
              </p>
              <p style={{marginTop:'1rem'}}>
                We build AI-powered intelligence systems that continuously ingest,
                analyze, and synthesize data from multiple sources — delivering
                real-time, actionable insight to decision-makers in the format
                they actually use.
              </p>
              <div className="tech-badges">
                {TECH_STACK.map(t => (
                  <span key={t} className="tech-badge">{t}</span>
                ))}
              </div>
            </div>

            {/* Dashboard Preview */}
            <div className="reveal-right" aria-hidden="true">
              <div className="dashboard-preview" role="presentation">
                <div className="dashboard-topbar">
                  <span className="db-dot" style={{background:'#ff5f57'}}/>
                  <span className="db-dot" style={{background:'#ffbd2e'}}/>
                  <span className="db-dot" style={{background:'#28ca41'}}/>
                  <span style={{marginLeft:'0.5rem', fontSize:'0.72rem', color:'var(--text-muted)'}}>Market Intelligence Dashboard</span>
                </div>
                <div className="dashboard-body">
                  <div className="db-metric">
                    <span className="db-metric-value">+18.4%</span>
                    <span className="db-metric-label">Market Share YoY</span>
                  </div>
                  <div className="db-metric">
                    <span className="db-metric-value">$2.1M</span>
                    <span className="db-metric-label">Pipeline from AI leads</span>
                  </div>
                  <div className="db-metric">
                    <span className="db-metric-value">94.2</span>
                    <span className="db-metric-label">Sentiment Score</span>
                  </div>
                  <div className="db-chart-bar">
                    <span className="bar-label">Competitive Intelligence Index — Last 8 Quarters</span>
                    <div className="bars" role="img" aria-label="Bar chart showing competitive intelligence index over 8 quarters with an upward trend">
                      {BAR_HEIGHTS.map((h, i) => (
                        <span
                          key={i}
                          className="bar"
                          style={{height: `${h}%`, opacity: 0.5 + (i / BAR_HEIGHTS.length) * 0.5}}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVICES */}
      <section className="section bg-surface" aria-labelledby="intel-services-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">What We Deliver</span>
            <h2 id="intel-services-heading">Intelligence at Every Layer</h2>
            <p>From raw data ingestion through AI synthesis to live executive dashboards.</p>
          </header>
          <div className="offering-grid">
            {[
              {
                icon: '🔭',
                title: 'Market Research Automation',
                desc: 'We deploy AI agents that continuously monitor competitors, industry news, regulatory changes, and market signals — delivering synthesized briefings to your team on your cadence.',
                features: ['Competitor tracking & alerts', 'Industry news synthesis', 'NLP-generated summaries', 'Trend detection'],
              },
              {
                icon: '📊',
                title: 'Executive Data Dashboards',
                desc: 'Custom-built dashboards that pull from all your data sources — CRM, ERP, marketing platforms, and external APIs — into a single real-time view built for leadership.',
                features: ['Multi-source data connectors', 'Real-time refresh', 'Mobile-responsive design', 'Role-based access'],
              },
              {
                icon: '🧠',
                title: 'AI-Powered Data Pipelines',
                desc: 'We architect and build the data infrastructure underlying great intelligence — clean, reliable pipelines that transform raw data into structured, analysis-ready datasets.',
                features: ['ETL/ELT architecture', 'Data quality monitoring', 'Schema documentation', 'Automated testing'],
              },
              {
                icon: '📝',
                title: 'AI Report Generation',
                desc: 'Deploy AI that writes your weekly market reports, quarterly analyses, and competitive summaries — with source citations, data visualizations, and your brand voice.',
                features: ['Templated report generation', 'Source attribution', 'Chart auto-generation', 'PDF/Slack/email delivery'],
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
      <section className="section" aria-labelledby="intel-usecases-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Applications</span>
            <h2 id="intel-usecases-heading">Intelligence for Every Function</h2>
            <p>Our dashboards and AI pipelines serve decision-makers across the organization.</p>
          </header>
          <div className="use-case-grid">
            {[
              { title: 'Executive Strategy', body: 'Real-time competitive landscape, market share tracking, and industry trend analysis for the C-suite.' },
              { title: 'Sales & Revenue', body: 'AI-enriched lead scoring, win/loss analysis, and competitor positioning intel for the revenue team.' },
              { title: 'Product & Engineering', body: 'Continuous monitoring of competitor features, user sentiment, and technical landscape shifts.' },
              { title: 'Marketing', body: 'Brand sentiment tracking, share-of-voice measurement, and content performance intelligence.' },
              { title: 'Finance & Risk', body: 'Macroeconomic signal monitoring, supplier risk dashboards, and scenario modeling pipelines.' },
              { title: 'Operations', body: 'Supply chain visibility, vendor performance analytics, and operational KPI dashboards.' },
            ].map((uc, i) => (
              <div key={uc.title} className={`glass-card use-case-card reveal reveal-delay-${(i % 3) + 1}`}>
                <h4>{uc.title}</h4>
                <p>{uc.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PROCESS */}
      <section className="section bg-surface" aria-labelledby="intel-process-heading">
        <div className="container">
          <header className="section-header">
            <span className="section-label">Engagement Model</span>
            <h2 id="intel-process-heading">From Question to Dashboard</h2>
          </header>
          <div className="process-grid">
            {[
              { n: '01', title: 'Intelligence Audit', body: 'We map your current data sources, identify gaps, and document the key questions leadership needs answered.' },
              { n: '02', title: 'Architecture Design', body: 'We design your data pipeline and dashboard architecture — selecting tools that fit your stack, budget, and team.' },
              { n: '03', title: 'Build & Validate', body: 'Iterative development with weekly demos. We validate data accuracy and dashboard usefulness with real stakeholders.' },
              { n: '04', title: 'Launch & Evolve', body: 'Live deployment with training. We add new data sources, metrics, and AI capabilities on an ongoing retainer basis.' },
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
      <section className="cta-section" aria-labelledby="intel-cta-heading">
        <div className="container">
          <div className="cta-box reveal">
            <span className="section-label">Get Started</span>
            <h2 id="intel-cta-heading">What question do you need answered?</h2>
            <p>
              Start with one business question you can't currently answer fast enough.
              We'll design an intelligence system around it.
            </p>
            <div className="btn-group">
              <Link to="/contact" className="btn btn-primary">Define My Question</Link>
              <a href="mailto:info@backgatesgroup.com" className="btn btn-outline">info@backgatesgroup.com</a>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
