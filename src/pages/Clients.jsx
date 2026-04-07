import Scene3D from '../components/Scene3D/Scene3D'
import TextReveal from '../components/TextReveal/TextReveal'
import SectionReveal from '../components/SectionReveal/SectionReveal'
import ClientsSection from '../components/ClientsSection/ClientsSection'
import Testimonials from '../components/Testimonials/Testimonials'
import CTASection from '../components/CTASection/CTASection'
import './pages.scss'

export default function Clients() {
  return (
    <div>
      <section className="page-hero">
        <Scene3D variant="about" />
        <div className="container page-hero-content">
          <span className="section-label">Our Clients</span>
          <TextReveal tag="h1" className="page-hero-title">
            Partners in Success
          </TextReveal>
          <SectionReveal>
            <p className="page-hero-desc">
              We are proud to collaborate with businesses across diverse industries,
              from startups to established enterprises.
            </p>
          </SectionReveal>
        </div>
      </section>

      <ClientsSection />
      <Testimonials />

      {/* Case Studies Preview */}
      <section className="section bg-darker">
        <div className="container">
          <TextReveal tag="h2" className="section-title">
            Case Studies
          </TextReveal>
          <SectionReveal>
            <p className="section-description" style={{ marginBottom: '3rem' }}>
              Deep dives into how we helped our clients achieve their goals.
            </p>
          </SectionReveal>
          <div className="case-studies-grid">
            {[
              {
                title: 'TechVision Brand Overhaul',
                result: '200% increase in brand awareness',
                category: 'Branding',
              },
              {
                title: 'GreenLeaf E-Commerce Launch',
                result: '150% increase in online sales',
                category: 'Web Design',
              },
              {
                title: 'Nova Industries Digital Campaign',
                result: '3M+ impressions in first month',
                category: 'Digital Marketing',
              },
            ].map((study) => (
              <SectionReveal key={study.title} className="case-study-card glass-card">
                <span className="section-label">{study.category}</span>
                <h3>{study.title}</h3>
                <p className="case-study-result">{study.result}</p>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
