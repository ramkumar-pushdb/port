import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import './Preloader.scss'

export default function Preloader({ onComplete }) {
  const preloaderRef = useRef(null)
  const counterRef = useRef(null)
  const titleRef = useRef(null)
  const barsRef = useRef(null)
  const [count, setCount] = useState(0)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          onComplete?.()
        },
      })

      // Counter animation
      const counter = { val: 0 }
      tl.to(counter, {
        val: 100,
        duration: 2.5,
        ease: 'power2.inOut',
        onUpdate: () => setCount(Math.round(counter.val)),
      })

      // Title animation
      tl.fromTo(
        '.preloader-title span',
        { y: 40, opacity: 0 },
        { y: 0, opacity: 1, stagger: 0.05, duration: 0.6, ease: 'power3.out' },
        0.3
      )

      // Exit animation
      tl.to('.preloader-content', {
        y: -50,
        opacity: 0,
        duration: 0.5,
        ease: 'power3.in',
      })

      // Bars reveal
      tl.to('.preloader-bar', {
        scaleY: 0,
        duration: 0.8,
        stagger: 0.05,
        ease: 'power4.inOut',
        transformOrigin: 'top',
      })

      // Hide preloader
      tl.set(preloaderRef.current, { display: 'none' })
    }, preloaderRef)

    return () => ctx.revert()
  }, [])

  const titleChars = 'PUSH DIGITAL'.split('')

  return (
    <div className="preloader" ref={preloaderRef}>
      <div className="preloader-content">
        {/* <div className="preloader-counter" ref={counterRef}>
          {count}%
        </div> */}
        <div className="preloader-title" ref={titleRef}>
          {titleChars.map((char, i) => (
            <span key={i}>{char === ' ' ? '\u00A0' : char}</span>
          ))}
        </div>
        <div className="preloader-line">
          <div className="preloader-line-fill" style={{ width: `${count}%` }} />
        </div>
      </div>
      <div className="preloader-bars" ref={barsRef}>
        {[...Array(5)].map((_, i) => (
          <div key={i} className="preloader-bar" />
        ))}
      </div>
    </div>
  )
}
