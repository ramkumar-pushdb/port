import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './ParallaxImage.scss'

gsap.registerPlugin(ScrollTrigger)

export default function ParallaxImage({ src, alt, speed = 30, className = '' }) {
  const containerRef = useRef(null)
  const imageRef = useRef(null)
  const overlayRef = useRef(null)

  useEffect(() => {
    if (!containerRef.current || !imageRef.current) return

    const ctx = gsap.context(() => {
      // Parallax effect
      gsap.to(imageRef.current, {
        y: speed,
        ease: 'none',
        scrollTrigger: {
          trigger: containerRef.current,
          start: 'top bottom',
          end: 'bottom top',
          scrub: true,
        },
      })

      // Reveal effect
      if (overlayRef.current) {
        gsap.to(overlayRef.current, {
          scaleX: 0,
          duration: 1.4,
          ease: 'power4.inOut',
          transformOrigin: 'right',
          scrollTrigger: {
            trigger: containerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        })

        gsap.fromTo(
          imageRef.current,
          { scale: 1.4 },
          {
            scale: 1,
            duration: 1.8,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: containerRef.current,
              start: 'top 80%',
              toggleActions: 'play none none reverse',
            },
          }
        )
      }
    }, containerRef)

    return () => ctx.revert()
  }, [speed])

  return (
    <div ref={containerRef} className={`parallax-image ${className}`}>
      <div className="parallax-image-overlay" ref={overlayRef} />
      <img ref={imageRef} src={src} alt={alt} loading="lazy" />
    </div>
  )
}
