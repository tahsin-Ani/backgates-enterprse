import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { useEffect } from 'react'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Home from './pages/Home'
import AICompliance from './pages/AICompliance'
import AIAutomation from './pages/AIAutomation'
import AIIntelligence from './pages/AIIntelligence'
import About from './pages/About'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

/**
 * ScrollToTop — resets scroll position on every route change.
 * Placed inside BrowserRouter so it can access useLocation.
 */
function ScrollToTop() {
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname])
  return null
}

function Layout({ children }) {
  return (
    <>
      <a href="#main-content" className="skip-link">Skip to main content</a>
      <Nav />
      <main id="main-content" tabIndex="-1">
        {children}
      </main>
      <Footer />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <Layout>
        <Routes>
          <Route path="/"                index element={<Home />} />
          <Route path="/ai-compliance"   element={<AICompliance />} />
          <Route path="/ai-automation"   element={<AIAutomation />} />
          <Route path="/ai-intelligence" element={<AIIntelligence />} />
          <Route path="/about"           element={<About />} />
          <Route path="/contact"         element={<Contact />} />
          <Route path="*"                element={<NotFound />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}
