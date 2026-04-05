import { Link } from 'react-router-dom'
import { useEffect } from 'react'

export default function NotFound() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <section
      style={{
        minHeight: '100vh',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '2rem',
      }}
      aria-labelledby="notfound-heading"
    >
      <div>
        <p style={{
          fontFamily: 'var(--font-head)',
          fontSize: '6rem',
          fontWeight: 700,
          lineHeight: 1,
          marginBottom: '1rem',
          WebkitTextStroke: '1px var(--gold-border)',
          color: 'transparent',
        }} aria-hidden="true">404</p>
        <h1 id="notfound-heading" style={{fontSize: 'clamp(1.5rem, 3vw, 2.25rem)', marginBottom: '1rem'}}>
          Page Not Found
        </h1>
        <p style={{maxWidth: '400px', margin: '0 auto 2rem', color: 'var(--text-sec)'}}>
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link to="/" className="btn btn-primary">
          Back to Home
        </Link>
      </div>
    </section>
  )
}
