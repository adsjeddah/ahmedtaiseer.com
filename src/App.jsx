import React from 'react'
import TrustBar from './components/TrustBar'
import Hero from './components/Hero'
import Services from './components/Services'
import Stats from './components/Stats'
import WorkProcess from './components/WorkProcess'
import Experience from './components/Experience'
import CaseStudies from './components/CaseStudies'
import Portfolio from './components/Portfolio'
import Testimonials from './components/Testimonials'
import Guarantees from './components/Guarantees'
import FAQ from './components/FAQ'
import Contact from './components/Contact'
import Footer from './components/Footer'
import WhatsAppButton from './components/WhatsAppButton'

function App() {
  return (
    <div className="min-h-screen bg-dark-900 text-white overflow-hidden font-tajawal">
      <TrustBar />
      <Hero />
      <Stats />
      <Services />
      <WorkProcess />
      <Experience />
      <CaseStudies />
      <Portfolio />
      <Testimonials />
      <Guarantees />
      <FAQ />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  )
}

export default App
