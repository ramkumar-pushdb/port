import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Scene3D from '../components/Scene3D/Scene3D'
import TextReveal from '../components/TextReveal/TextReveal'
import SectionReveal from '../components/SectionReveal/SectionReveal'
import ParallaxImage from '../components/ParallaxImage/ParallaxImage'
import CTASection from '../components/CTASection/CTASection'
import './pages.scss'

gsap.registerPlugin(ScrollTrigger)

const team = [
  { name: 'Dr. Murali Krishna Avula', role: 'CEO', avatar: 'MK' },
  { name: 'Richard', role: 'GM', avatar: 'RP' },
  { name: 'Praveen', role: 'Tech Lead', avatar: 'PP' },
  { name: 'RamKumar', role: 'Web Developer', avatar: 'RR' },
  { name: 'Shobana', role: 'Web Developer', avatar: 'SA' },
  { name: 'Roshia', role: 'Web Developer', avatar: 'RS' },
  { name: 'Nirma', role: 'UI/UX Designer', avatar: 'NR' },
  { name: 'Adithya', role: 'UI/UX Designer', avatar: 'AD' },
  { name: 'Shiyam', role: 'UI/UX Designer', avatar: 'SY' },
  { name: 'Mythili', role: 'Digital Marketer', avatar: 'MT' },
  
]

const achievements = [
  { number: '150+', label: 'Projects Delivered' },
  { number: '80+', label: 'Happy Clients' },
  { number: '10+', label: 'Years of Excellence' },
  { number: '25+', label: 'Creative Minds' },
  { number: '15+', label: 'Industry Awards' },
  { number: '98%', label: 'Client Retention' },
]

export default function About() {
  const ref = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Team card stagger
      gsap.fromTo(
        '.team-card',
        { y: 60, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.1,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.team-grid',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Achievement numbers stagger
      gsap.fromTo(
        '.achievement-item',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.achievements-grid',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )

      // Why choose us items
      gsap.fromTo(
        '.why-item',
        { x: -40, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          stagger: 0.12,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.why-list',
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [])

  return (
    <div ref={ref}>
      {/* Hero */}
      <section className="page-hero">
        <Scene3D variant="about" />
        <div className="container page-hero-content">
          <span className="section-label">About Push Digital</span>
          <TextReveal tag="h1" className="page-hero-title">
            We Are Creative Digital Innovators
          </TextReveal>
          <SectionReveal>
            <p className="page-hero-desc">
              Born out of passion for design and technology, Push Digital has been
              transforming brands and businesses since 2014.
            </p>
          </SectionReveal>
        </div>
      </section>

      {/* Story */}
      <section className="section">
        <div className="container">
          <div className="about-story-grid">
            <div className="about-story-content">
              <span className="section-label">Our Story</span>
              <TextReveal tag="h2" className="section-title">
                From Vision to Reality
              </TextReveal>
              <SectionReveal>
                <p className="section-description">
                  Push Digital was founded with a singular vision: to bridge the gap between
                  creative design and strategic marketing. Based in Chennai, we've grown from
                  a small design studio to a full-service digital agency serving clients across India.
                </p>
                <p className="text-secondary">
                  We believe that great design isn't just about aesthetics — it's about solving
                  problems, telling stories, and creating meaningful connections between brands
                  and their audiences.
                </p>
              </SectionReveal>
            </div>
            <div className="about-story-image">
              <ParallaxImage
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?w=800&auto=format"
                alt="Our Office"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section bg-darker">
        <div className="container">
          <div className="mv-grid">
            <SectionReveal className="mv-card">
              <div className="mv-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <circle cx="12" cy="12" r="10" />
                  <path d="M12 2a14.5 14.5 0 000 20M2 12h20" />
                </svg>
              </div>
              <h3>Our Mission</h3>
              <p>
                To empower businesses with cutting-edge digital solutions that drive growth,
                build brand equity, and create lasting impact in the digital landscape.
              </p>
            </SectionReveal>
            <SectionReveal className="mv-card">
              <div className="mv-icon">
                <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                  <path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </div>
              <h3>Our Vision</h3>
              <p>
                To be the most trusted creative partner for businesses seeking to
                transform their digital presence and achieve measurable success.
              </p>
            </SectionReveal>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section">
        <div className="container">
          <div className="team-header">
            <span className="section-label">Our Team</span>
            <TextReveal tag="h2" className="section-title">
              Meet the Creative Minds
            </TextReveal>
          </div>
          <div className="team-grid">
            {team.map((member) => (
              <div key={member.name} className="team-card">
                <div className="team-avatar">{member.avatar}</div>
                <h4>{member.name}</h4>
                <p>{member.role}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="section bg-darker">
        <div className="container">
          <TextReveal tag="h2" className="section-title" style={{ textAlign: 'center', marginBottom: '3rem' }}>
            Our Achievements
          </TextReveal>
          <div className="achievements-grid">
            {achievements.map((item) => (
              <div key={item.label} className="achievement-item">
                <div className="achievement-number">{item.number}</div>
                <div className="achievement-label">{item.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="section">
        <div className="container">
          <div className="why-grid">
            <div>
              <span className="section-label">Why Push Digital</span>
              <TextReveal tag="h2" className="section-title">
                What Sets Us Apart
              </TextReveal>
            </div>
            <div className="why-list">
              {[
                { title: 'Strategy First', desc: 'We start every project with deep research and strategic planning before touching a pixel.' },
                { title: 'Creative Excellence', desc: 'Our designs don\'t just look good — they communicate, convert, and create impact.' },
                { title: 'Results Driven', desc: 'We measure success not by deliverables, but by the tangible business results we create.' },
                { title: 'Transparent Process', desc: 'Open communication, clear timelines, and regular updates throughout every project.' },
                { title: 'Long-term Partnership', desc: 'We build relationships, not just websites. 98% of our clients come back for more.' },
              ].map((item) => (
                <div key={item.title} className="why-item">
                  <h4>{item.title}</h4>
                  <p>{item.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  )
}
