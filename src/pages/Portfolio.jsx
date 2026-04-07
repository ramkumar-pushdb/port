import Scene3D from '../components/Scene3D/Scene3D'
import TextReveal from '../components/TextReveal/TextReveal'
import SectionReveal from '../components/SectionReveal/SectionReveal'
import PortfolioSection from '../components/PortfolioSection/PortfolioSection'
import CTASection from '../components/CTASection/CTASection'
import './pages.scss'

export default function Portfolio() {
  return (
    <div>
      <section className="page-hero">
        <Scene3D variant="services" />
        <div className="container page-hero-content">
          <span className="section-label">Our Work</span>
          <TextReveal tag="h1" className="page-hero-title">
            Creative Portfolio
          </TextReveal>
          <SectionReveal>
            <p className="page-hero-desc">
              Explore our collection of work across branding, web design,
              graphic design, video production, and marketing campaigns.
            </p>
          </SectionReveal>
        </div>
      </section>

      <PortfolioSection showAll />
      <CTASection />
    </div>
  )
}
