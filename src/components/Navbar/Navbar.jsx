import { useEffect, useRef, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import MagneticButton from '../MagneticButton/MagneticButton'
import './Navbar.scss'
import logo from '../../assets/logo.svg'

gsap.registerPlugin(ScrollTrigger)

const navLinks = [
  { path: '/', label: 'Home' },
  { path: '/about', label: 'About' },
  { path: '/services', label: 'Services' },
  { path: '/portfolio', label: 'Portfolio' },
  { path: '/clients', label: 'Clients' },
  { path: '/contact', label: 'Contact' },
]

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [isScrolled, setIsScrolled] = useState(false)
  const navRef = useRef(null)
  const menuRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    setIsOpen(false)
  }, [location])

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    if (!menuRef.current) return

    const ctx = gsap.context(() => {
      if (isOpen) {
        gsap.to(menuRef.current, {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
          duration: 0.8,
          ease: 'power4.inOut',
        })

        gsap.fromTo(
          '.nav-menu-link',
          { y: 80, opacity: 0, rotateX: -45 },
          {
            y: 0,
            opacity: 1,
            rotateX: 0,
            stagger: 0.08,
            duration: 0.8,
            delay: 0.3,
            ease: 'power3.out',
          }
        )
      } else {
        gsap.to(menuRef.current, {
          clipPath: 'polygon(0% 0%, 100% 0%, 100% 0%, 0% 0%)',
          duration: 0.6,
          ease: 'power4.inOut',
        })
      }
    }, navRef)

    return () => ctx.revert()
  }, [isOpen])

  // Initial animation
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        navRef.current,
        { y: -100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 3.2, ease: 'power3.out' }
      )
    })
    return () => ctx.revert()
  }, [])

  return (
    <nav ref={navRef} className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
      <div className="navbar-inner">
        <Link to="/" className="navbar-logo">
         <img src={logo} style={{width:'250px'}} alt="Push Digital Logo" />
        </Link>

        <div className="navbar-links">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`navbar-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        <div className="navbar-actions">
          <MagneticButton variant="primary" className="navbar-cta">
            <Link to="/contact">Get a Quote</Link>
          </MagneticButton>

          <button
            className={`navbar-hamburger ${isOpen ? 'open' : ''}`}
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle menu"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </div>

      {/* Full screen menu */}
      <div ref={menuRef} className="nav-menu">
        <div className="nav-menu-inner">
          {navLinks.map((link) => (
            <div key={link.path} className="nav-menu-item">
              <Link
                to={link.path}
                className={`nav-menu-link ${location.pathname === link.path ? 'active' : ''}`}
                onClick={() => setIsOpen(false)}
              >
                {link.label}
              </Link>
            </div>
          ))}
          <div className="nav-menu-footer">
            <div className="nav-menu-info">
              <p>info@pushdigital.in</p>
              <p>+91 98765 43210</p>
            </div>
            <div className="nav-menu-social">
              <a href="#" target="_blank" rel="noopener noreferrer">Instagram</a>
              <a href="#" target="_blank" rel="noopener noreferrer">LinkedIn</a>
              <a href="#" target="_blank" rel="noopener noreferrer">Twitter</a>
              <a href="#" target="_blank" rel="noopener noreferrer">Facebook</a>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}
