import Hero from '../components/Hero/Hero'
import AboutSection from '../components/AboutSection/AboutSection'
import ServicesSection from '../components/ServicesSection/ServicesSection'
import PortfolioSection from '../components/PortfolioSection/PortfolioSection'
import ClientsSection from '../components/ClientsSection/ClientsSection'
import Testimonials from '../components/Testimonials/Testimonials'
import CTASection from '../components/CTASection/CTASection'
import ContactSection from '../components/ContactSection/ContactSection'

export default function Home() {
  return (
    <>
      <Hero />
      <AboutSection />
      <ServicesSection />
      <PortfolioSection />
      <ClientsSection />
      <Testimonials />
      <CTASection />
      <ContactSection />
    </>
  )
}
