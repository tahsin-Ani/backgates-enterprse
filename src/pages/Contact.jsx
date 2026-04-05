import { useState, useEffect } from 'react'
import useScrollReveal from '../hooks/useScrollReveal'
import './Contact.css'

const SERVICE_OPTIONS = [
  { value: '', label: 'Select a service...' },
  { value: 'ai-compliance', label: 'AI Compliance — ADA Auditing & Remediation' },
  { value: 'ai-automation', label: 'AI Automation — Workflow & Process Automation' },
  { value: 'ai-intelligence', label: 'AI Intelligence — Market Research & Dashboards' },
  { value: 'general', label: 'General Inquiry' },
]

const CONTACT_CARDS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 20 16" fill="none" aria-hidden="true">
        <path d="M18 0H2C0.9 0 0 0.9 0 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V2c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V2l8 5 8-5v2z" fill="currentColor"/>
      </svg>
    ),
    label: 'General Inquiries',
    value: 'info@backgatesgroup.com',
    href: 'mailto:info@backgatesgroup.com',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 1L3 5v6c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V5l-9-4z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
        <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    label: 'Compliance Questions',
    value: 'compliance@backgatesgroup.com',
    href: 'mailto:compliance@backgatesgroup.com',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" fill="currentColor"/>
      </svg>
    ),
    label: 'Location',
    value: 'Charleston, South Carolina',
    href: null,
  },
]

export default function Contact() {
  useScrollReveal([])
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    company: '',
    service: '',
    message: '',
  })
  const [status, setStatus] = useState('idle') // idle | submitting | success | error
  const [errors, setErrors] = useState({})

  function validate() {
    const errs = {}
    if (!formData.name.trim()) errs.name = 'Name is required.'
    if (!formData.email.trim()) {
      errs.email = 'Email is required.'
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      errs.email = 'Please enter a valid email address.'
    }
    if (!formData.service) errs.service = 'Please select a service.'
    if (!formData.message.trim()) errs.message = 'Message is required.'
    return errs
  }

  function handleChange(e) {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
    // Clear error on change
    if (errors[name]) setErrors(prev => ({ ...prev, [name]: undefined }))
  }

  function handleSubmit(e) {
    e.preventDefault()
    const errs = validate()
    if (Object.keys(errs).length > 0) {
      setErrors(errs)
      // Focus first error field
      const firstKey = Object.keys(errs)[0]
      document.getElementById(`contact-${firstKey}`)?.focus()
      return
    }

    setStatus('submitting')

    // Build mailto link as the submission mechanism (no backend needed for Netlify static)
    const subject = encodeURIComponent(
      `[Backgates Group] ${SERVICE_OPTIONS.find(o => o.value === formData.service)?.label || 'Inquiry'} from ${formData.name}`
    )
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nCompany: ${formData.company || 'N/A'}\nService: ${formData.service}\n\nMessage:\n${formData.message}`
    )
    const to = formData.service === 'ai-compliance'
      ? 'compliance@backgatesgroup.com'
      : 'info@backgatesgroup.com'

    // Simulate a brief submission delay then open email client
    setTimeout(() => {
      window.location.href = `mailto:${to}?subject=${subject}&body=${body}`
      setStatus('success')
      setFormData({ name: '', email: '', company: '', service: '', message: '' })
    }, 600)
  }

  return (
    <>
      {/* PAGE HERO */}
      <section className="page-hero" aria-labelledby="contact-hero-heading">
        <div className="page-hero-grid" aria-hidden="true" />
        <div className="container">
          <div className="page-hero-inner">
            <span className="section-label">Contact</span>
            <h1 id="contact-hero-heading">
              Let's Start<br />
              <span className="gradient-text">A Conversation.</span>
            </h1>
            <p className="lead">
              Tell us what you're working on. We'll respond within one business
              day with a candid assessment and a clear path forward.
            </p>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section className="section" aria-labelledby="contact-form-heading">
        <div className="container">
          <div className="contact-grid">
            {/* Form */}
            <div className="contact-form-col reveal-left">
              <h2 id="contact-form-heading" className="contact-form-title">Send us a message</h2>

              {status === 'success' ? (
                <div className="contact-success glass-card" role="alert" aria-live="polite">
                  <span className="success-icon" aria-hidden="true">✓</span>
                  <h3>Message sent!</h3>
                  <p>
                    Your email client should have opened with your message.
                    We'll be in touch within one business day.
                  </p>
                  <button
                    className="btn btn-outline"
                    style={{marginTop:'1.5rem'}}
                    onClick={() => setStatus('idle')}
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  noValidate
                  aria-label="Contact form"
                  className="contact-form glass-card"
                >
                  <div className="form-row">
                    <div className="form-group">
                      <label htmlFor="contact-name">
                        Full Name <span aria-hidden="true" className="required-mark">*</span>
                        <span className="sr-only">(required)</span>
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Jane Smith"
                        autoComplete="name"
                        aria-required="true"
                        aria-invalid={!!errors.name}
                        aria-describedby={errors.name ? 'err-name' : undefined}
                      />
                      {errors.name && (
                        <span id="err-name" className="form-error" role="alert">{errors.name}</span>
                      )}
                    </div>
                    <div className="form-group">
                      <label htmlFor="contact-email">
                        Email Address <span aria-hidden="true" className="required-mark">*</span>
                        <span className="sr-only">(required)</span>
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="jane@company.com"
                        autoComplete="email"
                        aria-required="true"
                        aria-invalid={!!errors.email}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                      />
                      {errors.email && (
                        <span id="err-email" className="form-error" role="alert">{errors.email}</span>
                      )}
                    </div>
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-company">Company / Organization</label>
                    <input
                      type="text"
                      id="contact-company"
                      name="company"
                      value={formData.company}
                      onChange={handleChange}
                      placeholder="Acme Corp"
                      autoComplete="organization"
                    />
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-service">
                      Service of Interest <span aria-hidden="true" className="required-mark">*</span>
                      <span className="sr-only">(required)</span>
                    </label>
                    <select
                      id="contact-service"
                      name="service"
                      value={formData.service}
                      onChange={handleChange}
                      aria-required="true"
                      aria-invalid={!!errors.service}
                      aria-describedby={errors.service ? 'err-service' : undefined}
                    >
                      {SERVICE_OPTIONS.map(o => (
                        <option key={o.value} value={o.value} disabled={o.value === ''}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                    {errors.service && (
                      <span id="err-service" className="form-error" role="alert">{errors.service}</span>
                    )}
                  </div>

                  <div className="form-group">
                    <label htmlFor="contact-message">
                      Message <span aria-hidden="true" className="required-mark">*</span>
                      <span className="sr-only">(required)</span>
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell us about your project, challenge, or question..."
                      aria-required="true"
                      aria-invalid={!!errors.message}
                      aria-describedby={errors.message ? 'err-message' : 'msg-hint'}
                    />
                    <span id="msg-hint" className="form-hint">
                      Include any context about your industry, team size, or current tools.
                    </span>
                    {errors.message && (
                      <span id="err-message" className="form-error" role="alert">{errors.message}</span>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="btn btn-primary contact-submit"
                    disabled={status === 'submitting'}
                    aria-busy={status === 'submitting'}
                  >
                    {status === 'submitting' ? (
                      <>
                        <span className="spinner" aria-hidden="true"/>
                        Sending...
                      </>
                    ) : (
                      <>
                        Send Message
                        <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                          <path d="M4 10h12M11 5l5 5-5 5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                        </svg>
                      </>
                    )}
                  </button>

                  <p className="form-privacy">
                    We take your privacy seriously. Your information is never
                    sold or shared with third parties.
                  </p>
                </form>
              )}
            </div>

            {/* Info sidebar */}
            <aside className="contact-info-col reveal-right" aria-label="Contact information">
              <h2 className="contact-info-title">Get in touch directly</h2>
              <p className="contact-info-desc">
                Prefer email? Reach out directly to the right team for your inquiry.
                We respond to every message within one business day.
              </p>

              <div className="contact-cards">
                {CONTACT_CARDS.map(card => (
                  <div key={card.label} className="glass-card contact-info-card">
                    <div className="contact-info-icon" aria-hidden="true">{card.icon}</div>
                    <div>
                      <span className="contact-info-label">{card.label}</span>
                      {card.href ? (
                        <a href={card.href} className="contact-info-value contact-info-link">
                          {card.value}
                        </a>
                      ) : (
                        <span className="contact-info-value">{card.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Response SLA */}
              <div className="glass-card response-sla">
                <h3>What to expect</h3>
                <ul className="sla-list" aria-label="Response timeline">
                  <li>
                    <span className="sla-time">Same day</span>
                    <span>Acknowledgement of your inquiry</span>
                  </li>
                  <li>
                    <span className="sla-time">1 business day</span>
                    <span>Initial response &amp; questions</span>
                  </li>
                  <li>
                    <span className="sla-time">3–5 business days</span>
                    <span>Tailored assessment or proposal</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  )
}
