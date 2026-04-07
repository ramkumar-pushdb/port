import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TextReveal from '../TextReveal/TextReveal'
import SectionReveal from '../SectionReveal/SectionReveal'
import './ClientsSection.scss'

gsap.registerPlugin(ScrollTrigger)

const clients = [
  'TechVision', 'GreenLeaf Co', 'Nova Industries', 'Zenith Corp',
  'Atlas Digital', 'Prism Studios', 'Vertex Labs', 'Echo Systems',
  'Pulse Media', 'Forge Creative', 'Summit Group', 'Orbit Solutions',
]

const industries = [
  'Technology', 'Healthcare', 'Education', 'Real Estate',
  'FMCG', 'Finance', 'Hospitality', 'Manufacturing',
]

export default function ClientsSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Infinite scroll marquee
      const marquee = document.querySelector('.clients-marquee-inner')
      if (marquee) {
        gsap.to(marquee, {
          xPercent: -50,
          ease: 'none',
          duration: 20,
          repeat: -1,
        })
      }

      // Logo grid stagger
      gsap.fromTo(
        '.client-logo',
        { opacity: 0, scale: 0.8 },
        {
          opacity: 1,
          scale: 1,
          stagger: 0.05,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.clients-grid',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="clients-section section">
      <div className="container">
        <div className="clients-header">
          <span className="section-label">Our Clients</span>
          <TextReveal tag="h2" className="section-title">
            Trusted By Leading Brands
          </TextReveal>
          <SectionReveal>
            <p className="section-description">
              We are proud to work with businesses across diverse industries,
              helping them achieve their digital goals.
            </p>
          </SectionReveal>
        </div>
      </div>

      {/* Scrolling marquee */}
      <div className="clients-marquee">
        <div className="clients-marquee-inner">
          {[...clients, ...clients].map((client, i) => (
            <div key={i} className="clients-marquee-item">
              {client}
            </div>
          ))}
        </div>
      </div>

      <div className="container">
        <div className="clients-grid">
          {clients.map((client, i) => (
            <div key={i} className="client-logo">
              <div className="client-logo-placeholder">
                {client}
              </div>
            </div>
          ))}
        </div>

        <SectionReveal>
          <div className="clients-industries">
            <h3 className="industries-title">Industries We Serve</h3>
            <div className="industries-list">
              {industries.map((industry) => (
                <span key={industry} className="industry-tag">{industry}</span>
              ))}
            </div>
          </div>
        </SectionReveal>
      </div>
    </section>
  )
}
