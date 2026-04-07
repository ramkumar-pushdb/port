import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TextReveal from '../TextReveal/TextReveal'
import SectionReveal from '../SectionReveal/SectionReveal'
import MagneticButton from '../MagneticButton/MagneticButton'
import { Link } from 'react-router-dom'
import './PortfolioSection.scss'

gsap.registerPlugin(ScrollTrigger)

const categories = ['All', 'Branding', 'Web Design', 'Graphic Design', 'Video', 'Marketing']

const projects = [
  {
    id: 1,
    title: 'Brand Identity Redesign',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1634942537034-2531766767d1?w=600&auto=format',
    description: 'Complete brand overhaul for a tech startup',
  },
  {
    id: 2,
    title: 'E-Commerce Platform',
    category: 'Web Design',
    image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=600&auto=format',
    description: 'Modern e-commerce experience with React',
  },
  {
    id: 3,
    title: 'Product Packaging',
    category: 'Graphic Design',
    image: 'https://images.unsplash.com/photo-1636955816868-fcb881e57954?w=600&auto=format',
    description: 'Premium packaging design for FMCG brand',
  },
  {
    id: 4,
    title: 'Social Media Campaign',
    category: 'Marketing',
    image: 'https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?w=600&auto=format',
    description: 'Viral campaign reaching 2M+ impressions',
  },
  {
    id: 5,
    title: 'Corporate Video',
    category: 'Video',
    image: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?w=600&auto=format',
    description: 'Cinematic brand storytelling',
  },
  {
    id: 6,
    title: 'Restaurant Branding',
    category: 'Branding',
    image: 'https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=600&auto=format',
    description: 'Full branding for premium dining experience',
  },
]

export default function PortfolioSection({ showAll = false }) {
  const [activeFilter, setActiveFilter] = useState('All')
  const ref = useRef(null)
  const gridRef = useRef(null)

  const filteredProjects = activeFilter === 'All'
    ? projects
    : projects.filter((p) => p.category === activeFilter)

  const displayProjects = showAll ? filteredProjects : filteredProjects.slice(0, 4)

  useEffect(() => {
    if (!gridRef.current) return

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.portfolio-card',
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [activeFilter])

  const handleFilter = (cat) => {
    setActiveFilter(cat)

    // Animate cards on filter
    if (gridRef.current) {
      gsap.fromTo(
        gridRef.current.querySelectorAll('.portfolio-card'),
        { y: 40, opacity: 0, scale: 0.9 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.08, ease: 'power3.out' }
      )
    }
  }

  return (
    <section ref={ref} className="portfolio-section section">
      <div className="container">
        <div className="portfolio-header">
          <span className="section-label">Our Work</span>
          <TextReveal tag="h2" className="section-title">
            Portfolio Highlights
          </TextReveal>
        </div>

        <SectionReveal>
          <div className="portfolio-filters">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`portfolio-filter ${activeFilter === cat ? 'active' : ''}`}
                onClick={() => handleFilter(cat)}
              >
                {cat}
              </button>
            ))}
          </div>
        </SectionReveal>

        <div ref={gridRef} className="portfolio-grid">
          {displayProjects.map((project) => (
            <div key={project.id} className="portfolio-card">
              <div className="portfolio-card-image">
                <img src={project.image} alt={project.title} loading="lazy" />
                <div className="portfolio-card-overlay">
                  <span className="portfolio-card-category">{project.category}</span>
                  <h3 className="portfolio-card-title">{project.title}</h3>
                  <p className="portfolio-card-desc">{project.description}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {!showAll && (
          <SectionReveal className="portfolio-cta">
            <MagneticButton variant="outline">
              <Link to="/portfolio">View All Projects</Link>
            </MagneticButton>
          </SectionReveal>
        )}
      </div>
    </section>
  )
}
