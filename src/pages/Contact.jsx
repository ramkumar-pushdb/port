import Scene3D from '../components/Scene3D/Scene3D'
import TextReveal from '../components/TextReveal/TextReveal'
import SectionReveal from '../components/SectionReveal/SectionReveal'
import ContactSection from '../components/ContactSection/ContactSection'
import './pages.scss'

export default function Contact() {
  return (
    <div>
      <section className="page-hero">
        <Scene3D variant="contact" />
        <div className="container page-hero-content">
          <span className="section-label">Contact Us</span>
          <TextReveal tag="h1" className="page-hero-title">
            Let's Work Together
          </TextReveal>
          <SectionReveal>
            <p className="page-hero-desc">
              Ready to start your next project? We'd love to hear from you.
              Get in touch and let's create something amazing.
            </p>
          </SectionReveal>
        </div>
      </section>

      <ContactSection fullPage />

      {/* Map placeholder */}
      <section className="map-section">
        <div className="map-placeholder">
          <div className="map-overlay">
            <h3>Find Us</h3>
            <p>Push Digital, Chennai, Tamil Nadu, India</p>
          </div>
          <div className="map-bg" />
        </div>
      </section>
    </div>
  )
}
