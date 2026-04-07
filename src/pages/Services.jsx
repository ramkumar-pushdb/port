import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Scene3D from '../components/Scene3D/Scene3D'
import TextReveal from '../components/TextReveal/TextReveal'
import SectionReveal from '../components/SectionReveal/SectionReveal'
import MagneticButton from '../components/MagneticButton/MagneticButton'
import CTASection from '../components/CTASection/CTASection'
import { Link } from 'react-router-dom'
import './pages.scss'

gsap.registerPlugin(ScrollTrigger)

const services = [
  {
    id: 'branding',
    title: 'Branding',
    description: 'We build brands that resonate. From logo design to full brand identity systems, we create visual languages that tell your story and connect with your audience.',
    benefits: ['Increased brand recognition', 'Customer trust and loyalty', 'Competitive differentiation', 'Premium brand positioning'],
    process: ['Discovery & Research', 'Strategy Development', 'Visual Identity Design', 'Brand Guidelines', 'Implementation'],
    image: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=800&auto=format',
  },
  {
    id: 'web-design',
    title: 'Web Design & Development',
    description: 'Modern, responsive websites engineered for performance. We build on React, Next.js, and cutting-edge technologies to deliver fast, scalable digital experiences.',
    benefits: ['Mobile-first responsive design', 'Lightning-fast performance', 'SEO-optimized architecture', 'CMS integration'],
    process: ['Wireframing', 'UI/UX Design', 'Frontend Development', 'CMS Integration', 'Testing & Launch'],
    image: 'https://images.unsplash.com/photo-1547658719-da2b51169166?w=800&auto=format',
  },
  {
    id: 'digital-marketing',
    title: 'Digital Marketing',
    description: 'Data-driven marketing that delivers measurable results. We combine SEO, social media, content marketing, and paid advertising to grow your digital presence.',
    benefits: ['Increased organic traffic', 'Higher conversion rates', 'Improved ROI', 'Qualified lead generation'],
    process: ['Audit & Analysis', 'Strategy Planning', 'Campaign Execution', 'Monitoring & Optimization', 'Reporting'],
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&auto=format',
  },
  {
    id: 'el-printing',
    title: 'EL Printing',
    description: 'Innovative electroluminescent printing solutions that bring your marketing materials to life. Stand out with glowing, animated print products that captivate.',
    benefits: ['Eye-catching displays', 'Energy efficient', 'Flexible applications', 'Unique marketing tool'],
    process: ['Concept Design', 'EL Panel Design', 'Prototyping', 'Production', 'Delivery'],
    image: 'https://images.unsplash.com/photo-1626785774573-4b799315345d?w=800&auto=format',
  },
  {
    id: 'advertising',
    title: 'Advertising',
    description: 'Creative campaigns that cut through the noise. We craft compelling stories and execute multi-channel advertising strategies that drive engagement and conversions.',
    benefits: ['Brand awareness growth', 'Multi-channel reach', 'Audience engagement', 'Measurable results'],
    process: ['Market Research', 'Creative Strategy', 'Content Production', 'Media Buying', 'Performance Analysis'],
    image: 'https://images.unsplash.com/photo-1533750349088-cd871a92f312?w=800&auto=format',
  },
  {
    id: 'graphic-design',
    title: 'Graphic Design',
    description: 'Visual storytelling at its finest. From print to digital, our designs communicate your message with impact, clarity, and style.',
    benefits: ['Professional brand image', 'Consistent visual language', 'Increased engagement', 'Print & digital assets'],
    process: ['Brief & Concept', 'Design Exploration', 'Refinement', 'Production Files', 'Delivery'],
    image: 'https://images.unsplash.com/photo-1626785774625-ddcddc3445e9?w=800&auto=format',
  },
]

export default function Services() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.service-detail').forEach((section) => {
        const items = section.querySelectorAll('[data-animate]')
        gsap.fromTo(
          items,
          { y: 50, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            stagger: 0.1,
            duration: 0.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 75%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      })
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      <section className="page-hero">
        <Scene3D variant="services" />
        <div className="container page-hero-content">
          <span className="section-label">Our Services</span>
          <TextReveal tag="h1" className="page-hero-title">
            Solutions That Drive Results
          </TextReveal>
          <SectionReveal>
            <p className="page-hero-desc">
              Comprehensive digital services designed to elevate your brand,
              engage your audience, and grow your business.
            </p>
          </SectionReveal>
        </div>
      </section>

      {services.map((service, index) => (
        <section
          key={service.id}
          id={service.id}
          className={`section service-detail ${index % 2 === 0 ? '' : 'bg-darker'}`}
        >
          <div className="container">
            <div className={`service-detail-grid ${index % 2 !== 0 ? 'reverse' : ''}`}>
              <div className="service-detail-content">
                <span className="section-label" data-animate>0{index + 1}</span>
                <h2 className="section-title" data-animate>{service.title}</h2>
                <p className="section-description" data-animate>{service.description}</p>

                <div className="service-benefits" data-animate>
                  <h4>Benefits</h4>
                  <ul>
                    {service.benefits.map((b) => (
                      <li key={b}>
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="20 6 9 17 4 12" />
                        </svg>
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="service-process" data-animate>
                  <h4>Our Process</h4>
                  <div className="process-steps">
                    {service.process.map((step, i) => (
                      <div key={step} className="process-step">
                        <span className="step-number">{i + 1}</span>
                        <span className="step-label">{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div data-animate>
                  <MagneticButton variant="primary">
                    <Link to="/contact">Get a Quote</Link>
                  </MagneticButton>
                </div>
              </div>

              <div className="service-detail-image" data-animate>
                <img src={service.image} alt={service.title} loading="lazy" />
              </div>
            </div>
          </div>
        </section>
      ))}

      <CTASection />
    </div>
  )
}
