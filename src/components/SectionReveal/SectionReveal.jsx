import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './SectionReveal.scss'

gsap.registerPlugin(ScrollTrigger)

export default function SectionReveal({ children, className = '', direction = 'up' }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    const fromVars = {
      up: { y: 100, opacity: 0 },
      down: { y: -100, opacity: 0 },
      left: { x: -100, opacity: 0 },
      right: { x: 100, opacity: 0 },
      scale: { scale: 0.8, opacity: 0 },
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(ref.current, fromVars[direction] || fromVars.up, {
        y: 0,
        x: 0,
        scale: 1,
        opacity: 1,
        duration: 1.2,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: ref.current,
          start: 'top 85%',
          end: 'bottom 20%',
          toggleActions: 'play none none reverse',
        },
      })
    }, ref)

    return () => ctx.revert()
  }, [direction])

  return (
    <div ref={ref} className={`section-reveal ${className}`}>
      {children}
    </div>
  )
}
