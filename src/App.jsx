import { useState } from 'react'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Services from './components/Services'
import Programs from './components/Programs'
import Team from './components/Team'
import Gallery from './components/Gallery'
import Testimonials from './components/Testimonials'
import FAQ from './components/FAQ'
import Accreditation from './components/Accreditation'
import Contact from './components/Contact'
import Footer from './components/Footer'
import PrivacyModal from './components/PrivacyModal'
import TermsModal from './components/TermsModal'

function App() {
  const [activeModal, setActiveModal] = useState(null)

  return (
    <div className="bg-slate-50 text-slate-800 antialiased selection:bg-teal-500 selection:text-white">
      <Header />
      <main>
        <Hero />
        <About />
        <Services />
        <Programs />
        <Team />
        <Gallery />
        <Testimonials />
        <FAQ />
        <Accreditation />
        <Contact />
      </main>
      <Footer onOpenPrivacy={() => setActiveModal('privacy')} onOpenTerms={() => setActiveModal('terms')} />

      <PrivacyModal open={activeModal === 'privacy'} onClose={() => setActiveModal(null)} />
      <TermsModal open={activeModal === 'terms'} onClose={() => setActiveModal(null)} />
    </div>
  )
}

export default App
