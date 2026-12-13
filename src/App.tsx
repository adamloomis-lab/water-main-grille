import { useEffect } from 'react'
import { Route, Switch, Router, useLocation } from 'wouter'
import Seo from './components/Seo'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import MobileActionBar from './components/MobileActionBar'
import CookieBanner from './components/CookieBanner'
import { useScrollReveal } from './hooks/useScrollReveal'
import { useParallax } from './hooks/useParallax'
import Home from './pages/Home'
import Menu from './pages/Menu'
import Catering from './pages/Catering'
import History from './pages/History'
import Careers from './pages/Careers'
import Contact from './pages/Contact'
import Privacy from './pages/Privacy'
import Terms from './pages/Terms'
import Accessibility from './pages/Accessibility'
import NotFound from './pages/NotFound'

function Shell() {
  const [location] = useLocation()

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [location])

  useScrollReveal(location)
  useParallax(location)

  return (
    <>
      <Seo path={location} />
      <a href="#main-content" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:z-[80] focus:bg-ink focus:px-4 focus:py-3 focus:font-display focus:text-[17px] focus:font-extrabold focus:uppercase focus:tracking-[0.08em] focus:text-paper-2">Skip to content</a>
      <Navbar />
      {/* A struck line crosses the top edge on every page change */}
      <div key={`bar-${location}`} className="strike-bar" aria-hidden="true" />
      <main id="main-content" key={location} className="page-enter">
        <Switch>
          <Route path="/" component={Home} />
          <Route path="/menu" component={Menu} />
          <Route path="/catering" component={Catering} />
          <Route path="/history" component={History} />
          <Route path="/careers" component={Careers} />
          <Route path="/contact" component={Contact} />
          <Route path="/privacy" component={Privacy} />
          <Route path="/terms" component={Terms} />
          <Route path="/accessibility" component={Accessibility} />
          <Route component={NotFound} />
        </Switch>
      </main>
      <Footer />
      <div className="h-14 lg:hidden" aria-hidden="true" />
      <MobileActionBar />
      <CookieBanner />
    </>
  )
}

export default function App({ ssrPath }: { readonly ssrPath?: string }) {
  return (
    <Router ssrPath={ssrPath}>
      <Shell />
    </Router>
  )
}
