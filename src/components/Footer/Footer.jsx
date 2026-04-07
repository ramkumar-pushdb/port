import { useEffect, useRef } from 'react'
import { Link } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticButton from '../MagneticButton/MagneticButton'
import './Footer.scss'

gsap.registerPlugin(ScrollTrigger)

export default function Footer() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Big text parallax
      gsap.fromTo(
        '.footer-big-text',
        { x: '-5%' },
        {
          x: '5%',
          ease: 'none',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      )

      // Stagger reveal footer columns
      gsap.fromTo(
        '.footer-col',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.footer-grid',
            start: 'top 90%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <footer ref={ref} className="footer">
      <div className="footer-big-text-wrapper">
        <div className="footer-big-text">PUSH DIGITAL</div>
      </div>

      <div className="container">
        <div className="footer-grid">
          <div className="footer-col footer-about">
            <Link to="/" className="footer-logo">
              <span className="logo-text">PUSH</span>
              <span className="logo-accent">DIGITAL</span>
            </Link>
            <p className="footer-desc">
              A full-service creative digital agency based in Chennai.
              We craft digital experiences that drive growth and make an impact.
            </p>
            <div className="footer-newsletter">
              <h4>Subscribe to our newsletter</h4>
              <form className="newsletter-form" onSubmit={(e) => e.preventDefault()}>
                <input type="email" placeholder="Your email address" />
                <MagneticButton variant="primary">Subscribe</MagneticButton>
              </form>
            </div>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Quick Links</h4>
            <ul className="footer-links">
              <li><Link to="/">Home</Link></li>
              <li><Link to="/about">About Us</Link></li>
              <li><Link to="/services">Services</Link></li>
              <li><Link to="/portfolio">Portfolio</Link></li>
              <li><Link to="/clients">Clients</Link></li>
              <li><Link to="/contact">Contact</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Services</h4>
            <ul className="footer-links">
              <li><Link to="/services">Branding</Link></li>
              <li><Link to="/services">Web Design & Dev</Link></li>
              <li><Link to="/services">Digital Marketing</Link></li>
              <li><Link to="/services">EL Printing</Link></li>
              <li><Link to="/services">Advertising</Link></li>
              <li><Link to="/services">Graphic Design</Link></li>
            </ul>
          </div>

          <div className="footer-col">
            <h4 className="footer-heading">Contact</h4>
            <ul className="footer-links footer-contact-links">
              <li>
                <span>Email</span>
                <a href="mailto:info@pushdigital.in">info@pushdigital.in</a>
              </li>
              <li>
                <span>Phone</span>
                <a href="tel:+919876543210">+91 98765 43210</a>
              </li>
              <li>
                <span>Address</span>
                <p>Chennai, Tamil Nadu, India</p>
              </li>
            </ul>
            <div className="footer-socials">
              <a href="#" aria-label="Instagram">IG</a>
              <a href="#" aria-label="LinkedIn">LI</a>
              <a href="#" aria-label="Twitter">TW</a>
              <a href="#" aria-label="Facebook">FB</a>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Push Digital. All rights reserved.</p>
          <div className="footer-bottom-links">
            <a href="#">Privacy Policy</a>
            <a href="#">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  )
}
