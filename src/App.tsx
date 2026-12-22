import { useEffect } from 'react'
import { LightboxProvider } from './components/ui'
import { Nav, Hero, Overview, Footer } from './components/Frame'
import Demo from './components/Demo'
import SignalChain from './components/SignalChain'
import { Hardware, Mechanism } from './components/Hardware'
import { Firmware, Specs } from './components/Technology'
import { Journey, Testing, Gallery, Documentation, Team } from './components/Records'

export default function App() {
  // Gentle one-time reveal, applied only to elements still below the fold so nothing hides without JS
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const io = new IntersectionObserver((entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }))
    document.querySelectorAll('[data-reveal]').forEach((el) => {
      if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('js-reveal'); io.observe(el) }
    })
    return () => io.disconnect()
  }, [])
  return (
    <LightboxProvider>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-petal focus:px-4 focus:py-2 focus:text-night">Skip to content</a>
      <Nav />
      <main id="main">
        <Hero /><Overview /><Demo /><SignalChain /><Hardware /><Mechanism />
        <Firmware /><Specs /><Journey /><Testing /><Gallery /><Documentation /><Team />
      </main>
      <Footer />
    </LightboxProvider>
  )
}
