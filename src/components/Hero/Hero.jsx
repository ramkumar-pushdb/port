import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Scene3D from '../Scene3D/Scene3D'
import MagneticButton from '../MagneticButton/MagneticButton'
import { Link } from 'react-router-dom'
import './Hero.scss'

gsap.registerPlugin(ScrollTrigger)

export default function Hero() {
  const heroRef = useRef(null)
  const titleRef = useRef(null)
  const subtitleRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 3.5 })

      // Title lines reveal
      tl.fromTo(
        '.hero-title-line',
        { y: '110%', rotateX: -80, opacity: 0 },
        {
          y: '0%',
          rotateX: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 1.2,
          ease: 'power4.out',
        }
      )

      // Subtitle
      tl.fromTo(
        '.hero-subtitle',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.6'
      )

      // CTA buttons
      tl.fromTo(
        '.hero-cta',
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
        '-=0.5'
      )

      // Scroll indicator
      tl.fromTo(
        '.hero-scroll',
        { opacity: 0 },
        { opacity: 1, duration: 0.6 },
        '-=0.3'
      )

      // Parallax on scroll
      gsap.to('.hero-content', {
        y: 150,
        opacity: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: heroRef.current,
          start: 'top top',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Text skew on scroll
      let skew = 0
      ScrollTrigger.create({
        trigger: heroRef.current,
        start: 'top top',
        end: 'bottom top',
        onUpdate: (self) => {
          const velocity = self.getVelocity()
          skew = gsap.utils.clamp(-3, 3, velocity / -500)
          gsap.to('.hero-title', { skewY: skew, duration: 0.3 })
        },
      })
    }, heroRef)

    // ── Proximity / Antigravity effect on title lines ────────────
    const isTouchDevice = window.matchMedia('(hover: none)').matches
    if (!isTouchDevice && heroRef.current) {
      const lines = heroRef.current.querySelectorAll('.hero-title-line')
      const subtitle = heroRef.current.querySelector('.hero-subtitle')

      const handleMouseMove = (e) => {
        lines.forEach((line) => {
          const rect = line.getBoundingClientRect()
          const cx = rect.left + rect.width / 2
          const cy = rect.top + rect.height / 2
          const dx = e.clientX - cx
          const dy = e.clientY - cy
          const dist = Math.sqrt(dx * dx + dy * dy)
          const radius = 260
          const strength = 18

          if (dist < radius) {
            const pull = (1 - dist / radius) * strength
            gsap.to(line, {
              x: (dx / dist) * pull * 0.6,
              y: (dy / dist) * pull * 0.6 - pull * 0.3,
              duration: 0.45,
              ease: 'power3.out',
              overwrite: 'auto',
            })
          } else {
            gsap.to(line, {
              x: 0,
              y: 0,
              duration: 0.6,
              ease: 'elastic.out(1, 0.5)',
              overwrite: 'auto',
            })
          }
        })

        // Subtitle soft proximity
        if (subtitle) {
          const rect = subtitle.getBoundingClientRect()
          const cx = rect.left + rect.width / 2
          const cy = rect.top + rect.height / 2
          const dist = Math.sqrt((e.clientX - cx) ** 2 + (e.clientY - cy) ** 2)
          const radius = 300
          if (dist < radius) {
            const pull = (1 - dist / radius) * 6
            gsap.to(subtitle, {
              y: -pull,
              duration: 0.5,
              ease: 'power2.out',
              overwrite: 'auto',
            })
          } else {
            gsap.to(subtitle, {
              y: 0,
              duration: 0.8,
              ease: 'elastic.out(1, 0.5)',
              overwrite: 'auto',
            })
          }
        }
      }

      const hero = heroRef.current
      hero.addEventListener('mousemove', handleMouseMove)
      return () => {
        ctx.revert()
        hero.removeEventListener('mousemove', handleMouseMove)
      }
    }

    return () => ctx.revert()
  }, [])

  return (
    <section ref={heroRef} className="hero">
      <Scene3D variant="hero" />
      <div className="hero-content">
        <div className="container">
          <div className="hero-label">Creative Digital Agency</div>
          <h1 ref={titleRef} className="hero-title">
            <div className="hero-title-wrapper">
              <div className="hero-title-line">We Create</div>
            </div>
            <div className="hero-title-wrapper">
              <div className="hero-title-line">
                <span style={{ color: '#1b1bd1' }} >Digital </span> <span className="highlight" >Experiences</span>
              </div>
            </div>
            <div className="hero-title-wrapper">
              <div className="hero-title-line">That Matter</div>
            </div>
          </h1>
          <p ref={subtitleRef} className="hero-subtitle">
            Branding. Web Design. Digital Marketing. We help businesses
            transform their digital presence with strategy-driven creativity.
          </p>
          <div className="hero-cta">
            <MagneticButton variant="primary">
              <Link to="/portfolio">View Our Work</Link>
            </MagneticButton>
            <MagneticButton variant="outline">
              <Link to="/contact">Start a Project</Link>
            </MagneticButton>
          </div>
        </div>
      </div>

      <div className="hero-scroll">
        <div className="hero-scroll-line" />
        <span>Scroll</span>
      </div>
    </section>
  )
}
