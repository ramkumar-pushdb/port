import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TextReveal from '../TextReveal/TextReveal'
import SectionReveal from '../SectionReveal/SectionReveal'
import { Link } from 'react-router-dom'
import './ServicesSection.scss'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    number: '01',
    title: 'Branding',
    description: 'Strategic brand identity design that establishes authority and builds lasting impressions.',
    features: ['Logo Design', 'Brand Strategy', 'Visual Identity', 'Brand Guidelines'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=600&auto=format',
  },
  {
    number: '02',
    title: 'Web Design & Development',
    description: 'Modern, responsive websites built for performance, conversions, and exceptional user experience.',
    features: ['UI/UX Design', 'React / Next.js', 'CMS Integration', 'E-commerce'],
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=600&auto=format',
  },
  {
    number: '03',
    title: 'Digital Marketing',
    description: 'Data-driven marketing strategies that increase visibility and generate qualified leads.',
    features: ['SEO', 'Social Media', 'Google Ads', 'Content Marketing'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format',
  },
  {
    number: '04',
    title: 'EL Printing',
    description: 'High-quality electroluminescent printing solutions for innovative marketing materials.',
    features: ['EL Panels', 'Posters', 'Signage', 'Custom Designs'],
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=600&auto=format',
  },
  {
    number: '05',
    title: 'Advertising',
    description: 'Creative advertising campaigns that capture attention and drive engagement across all channels.',
    features: ['Campaign Strategy', 'Creative Design', 'Media Planning', 'Analytics'],
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=600&auto=format',
  },
  {
    number: '06',
    title: 'Graphic Design',
    description: 'Stunning visual designs that communicate your message with impact and clarity.',
    features: ['Print Design', 'Packaging', 'Illustrations', 'Motion Graphics'],
    image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=600&auto=format',
  },
]

export default function ServicesSection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Staggered service card reveals
      gsap.utils.toArray('.service-card').forEach((card, i) => {
        gsap.fromTo(
          card,
          { y: 80, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: card,
              start: 'top 85%',
              toggleActions: 'play none none reverse',
            },
          }
        )

        // Hover image reveal
        const image = card.querySelector('.service-card-image')
        if (image) {
          card.addEventListener('mouseenter', () => {
            gsap.to(image, { opacity: 1, scale: 1, duration: 0.5, ease: 'power3.out' })
          })
          card.addEventListener('mouseleave', () => {
            gsap.to(image, { opacity: 0, scale: 0.9, duration: 0.3 })
          })
          card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect()
            const x = e.clientX - rect.left
            const y = e.clientY - rect.top
            gsap.to(image, { x: x - 150, y: y - 100, duration: 0.3, ease: 'power2.out' })
          })
        }
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="services-section section">
      <div className="container">
        <div className="services-header">
          <span className="section-label">What We Do</span>
          <TextReveal tag="h2" className="section-title">
            Services That Drive Growth
          </TextReveal>
          <SectionReveal>
            <p className="section-description">
              We offer a comprehensive suite of digital services designed to
              elevate your brand and accelerate your business growth.
            </p>
          </SectionReveal>
        </div>

        <div className="services-list">
          {services.map((service) => (
            <Link to="/services" key={service.number} className="service-card">
              <div className="service-card-image">
                <img src={service.image} alt={service.title} loading="lazy" />
              </div>
              <div className="service-card-number">{service.number}</div>
              <div className="service-card-content">
                <h3 className="service-card-title">{service.title}</h3>
                <p className="service-card-desc">{service.description}</p>
              </div>
              <div className="service-card-features">
                {service.features.map((f) => (
                  <span key={f} className="service-feature">{f}</span>
                ))}
              </div>
              <div className="service-card-arrow">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M7 17L17 7M17 7H7M17 7V17" />
                </svg>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
