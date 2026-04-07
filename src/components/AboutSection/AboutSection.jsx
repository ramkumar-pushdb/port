import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TextReveal from '../TextReveal/TextReveal'
import SectionReveal from '../SectionReveal/SectionReveal'
import MagneticButton from '../MagneticButton/MagneticButton'
import { Link } from 'react-router-dom'
import './AboutSection.scss'

gsap.registerPlugin(ScrollTrigger)

export default function AboutSection() {
  const ref = useRef(null)
  const counterRefs = useRef([])

  const stats = [
    { number: 150, suffix: '+', label: 'Projects Completed' },
    { number: 80, suffix: '+', label: 'Happy Clients' },
    { number: 10, suffix: '+', label: 'Years Experience' },
    { number: 25, suffix: '+', label: 'Team Members' },
  ]

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Animate stats counters
      counterRefs.current.forEach((el, i) => {
        if (!el) return
        const target = stats[i].number
        const obj = { val: 0 }

        gsap.to(obj, {
          val: target,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            toggleActions: 'play none none reset',
          },
          onUpdate: () => {
            el.textContent = Math.round(obj.val) + stats[i].suffix
          },
        })
      })

      // Image parallax
      gsap.to('.about-image img', {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: '.about-image',
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Horizontal line animation
      gsap.fromTo(
        '.about-divider',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 1.5,
          ease: 'power3.inOut',
          transformOrigin: 'left',
          scrollTrigger: {
            trigger: '.about-divider',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={ref} className="about-section section">
      <div className="container">
        <div className="about-grid">
          <div className="about-content">
            <span className="section-label">About Us</span>
            <TextReveal tag="h2" className="section-title">
              Crafting Digital Excellence Since 2014
            </TextReveal>
            <SectionReveal>
              <p className="section-description">
                Push Digital is a full-service creative digital agency based in Chennai.
                We combine strategic thinking with creative excellence to deliver
                digital solutions that drive real business results.
              </p>
              <p className="about-text-secondary">
                From branding and web design to digital marketing and advertising,
                we help businesses establish authority, generate leads, and build
                lasting connections with their audience.
              </p>
            </SectionReveal>
            <SectionReveal>
              <div className="about-cta">
                <MagneticButton variant="outline">
                  <Link to="/about">Discover Our Story</Link>
                </MagneticButton>
              </div>
            </SectionReveal>
          </div>

          <div className="about-image">
            <div className="about-image-wrapper">
              <div className="about-image-overlay" />
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=800&auto=format"
                alt="Push Digital Team"
                loading="lazy"
              />
            </div>
          </div>
        </div>

        <div className="about-divider" />

        <div className="about-stats">
          {stats.map((stat, i) => (
            <SectionReveal key={i} className="about-stat">
              <div
                className="about-stat-number"
                ref={(el) => (counterRefs.current[i] = el)}
              >
                0{stat.suffix}
              </div>
              <div className="about-stat-label">{stat.label}</div>
            </SectionReveal>
          ))}
        </div>
      </div>
    </section>
  )
}
