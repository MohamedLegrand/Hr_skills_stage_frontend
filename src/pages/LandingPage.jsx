import Header from '../components/layout/Header'
import Footer from '../components/layout/Footer'
import Hero from '../components/landing/Hero'
import Features from '../components/landing/Features'
import Acteurs from '../components/landing/Acteurs'
import Stats from '../components/landing/Stats'
import CTA from '../components/landing/CTA'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <main>
        <Hero />
        <Stats />
        <Features />
        <Acteurs />
        <CTA />
      </main>
      <Footer />
    </div>
  )
}