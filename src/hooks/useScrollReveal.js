import { useEffect } from 'react'

/**
 * Attaches an IntersectionObserver to all elements matching
 * the .reveal, .reveal-left, .reveal-right selector and
 * adds the `.visible` class when they enter the viewport.
 *
 * Call this once at the top of each page component.
 */
export default function useScrollReveal(deps = []) {
  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) {
      // Skip animations — show everything immediately
      document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
        .forEach(el => el.classList.add('visible'))
      return
    }

    const elements = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
            observer.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    )

    elements.forEach(el => observer.observe(el))

    return () => observer.disconnect()
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps)
}
