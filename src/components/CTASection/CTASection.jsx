import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticButton from '../MagneticButton/MagneticButton'
import { Link } from 'react-router-dom'
import './CTASection.scss'

gsap.registerPlugin(ScrollTrigger)

export default function CTASection() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Big text parallax
      gsap.fromTo(
        '.cta-big-text',
        { x: '10%' },
        {
          x: '-10%',
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

      // Content reveal
      gsap.fromTo(
        '.cta-content > *',
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.15,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 70%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="cta-section">
      <div className="cta-big-text-wrapper">
        <div className="cta-big-text">
          LET'S CREATE SOMETHING AMAZING TOGETHER
        </div>
      </div>
      <div className="container">
        <div className="cta-content">
          <span className="section-label">Ready to Start?</span>
          <h2 className="cta-title">
            Let's Build Your<br />
            <span className="gradient-text">Digital Future</span>
          </h2>
          <p className="cta-description">
            Whether you need a brand refresh, a new website, or a full digital
            marketing strategy, we're here to help you grow.
          </p>
          <div className="cta-buttons">
            <MagneticButton variant="primary">
              <Link to="/contact">Get a Free Quote</Link>
            </MagneticButton>
            <MagneticButton variant="outline">
              <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer">
                WhatsApp Us
              </a>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  )
}
