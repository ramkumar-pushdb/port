import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import TextReveal from '../TextReveal/TextReveal'
import './Testimonials.scss'

gsap.registerPlugin(ScrollTrigger)

const testimonials = [
  {
    id: 1,
    text: "Push Digital transformed our entire brand identity. Their creative approach and strategic thinking helped us stand out in a crowded market. The results speak for themselves.",
    author: 'Rajesh Kumar',
    role: 'CEO, TechVision',
    avatar: 'RK',
  },
  {
    id: 2,
    text: "Working with Push Digital was a game-changer. They didn't just build us a website — they built us a digital experience that converts visitors into customers.",
    author: 'Priya Sharma',
    role: 'Marketing Director, GreenLeaf Co',
    avatar: 'PS',
  },
  {
    id: 3,
    text: "The team at Push Digital understands the perfect balance between aesthetics and functionality. Our new website has seen a 300% increase in lead generation.",
    author: 'Arun Krishnan',
    role: 'Founder, Nova Industries',
    avatar: 'AK',
  },
  {
    id: 4,
    text: "Their digital marketing strategy doubled our organic traffic in just three months. Push Digital truly delivers on their promises with measurable results.",
    author: 'Sneha Patel',
    role: 'CMO, Zenith Corp',
    avatar: 'SP',
  },
]

export default function Testimonials() {
  const [active, setActive] = useState(0)
  const ref = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const interval = setInterval(() => {
      setActive((prev) => (prev + 1) % testimonials.length)
    }, 5000)
    return () => clearInterval(interval)
  }, [])

  useEffect(() => {
    if (!contentRef.current) return

    gsap.fromTo(
      contentRef.current,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )
  }, [active])

  return (
    <section ref={ref} className="testimonials-section section">
      <div className="container">
        <div className="testimonials-header">
          <span className="section-label">Testimonials</span>
          <TextReveal tag="h2" className="section-title">
            What Our Clients Say
          </TextReveal>
        </div>

        <div className="testimonials-content" ref={contentRef}>
          <div className="testimonial-quote">
            <svg className="quote-icon" width="48" height="48" viewBox="0 0 24 24" fill="currentColor">
              <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C9.591 11.69 11 13.168 11 15c0 1.933-1.567 3.5-3.5 3.5-1.308 0-2.458-.605-2.917-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311C19.591 11.69 21 13.168 21 15c0 1.933-1.567 3.5-3.5 3.5-1.308 0-2.458-.605-2.917-1.179z" />
            </svg>
            <p className="testimonial-text">{testimonials[active].text}</p>
            <div className="testimonial-author">
              <div className="testimonial-avatar">
                {testimonials[active].avatar}
              </div>
              <div>
                <div className="testimonial-name">{testimonials[active].author}</div>
                <div className="testimonial-role">{testimonials[active].role}</div>
              </div>
            </div>
          </div>

          <div className="testimonials-nav">
            {testimonials.map((_, i) => (
              <button
                key={i}
                className={`testimonial-dot ${i === active ? 'active' : ''}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
