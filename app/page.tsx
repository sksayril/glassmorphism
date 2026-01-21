import Header from '@/components/Header'
import Hero from '@/components/Hero'
import Services from '@/components/Services'
import TrustedClients from '@/components/TrustedClients'
import CaseStudies from '@/components/CaseStudies'
import TrackRecord from '@/components/TrackRecord'
import DevelopmentProcess from '@/components/DevelopmentProcess'
import ClientTestimonials from '@/components/ClientTestimonials'
import TechnologyStack from '@/components/TechnologyStack'
import Industries from '@/components/Industries'
import TestimonialsSection from '@/components/TestimonialsSection'
import FAQ from '@/components/FAQ'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <Header />
      <Hero />
      <Services />
      <TrustedClients />
      <CaseStudies />
      <TrackRecord />
      <DevelopmentProcess />
      <ClientTestimonials />
      <TechnologyStack />
      <Industries />
      <TestimonialsSection />
      <FAQ />
      <Footer />
    </main>
  )
}
