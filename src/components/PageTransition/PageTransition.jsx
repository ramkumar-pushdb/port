import { useEffect, useRef } from 'react'
import { useLocation } from 'react-router-dom'
import gsap from 'gsap'
import './PageTransition.scss'

export default function PageTransition({ children }) {
  const ref = useRef(null)
  const overlayRef = useRef(null)
  const location = useLocation()

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Page enter
      const tl = gsap.timeline()

      tl.set(overlayRef.current, { scaleY: 1, transformOrigin: 'top' })
      tl.to(overlayRef.current, {
        scaleY: 0,
        duration: 0.8,
        ease: 'power4.inOut',
        transformOrigin: 'bottom',
      })
      tl.fromTo(
        ref.current,
        { opacity: 0, y: 30 },
        { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' },
        '-=0.4'
      )
    })

    // Scroll to top on route change
    window.scrollTo(0, 0)

    return () => ctx.revert()
  }, [location.pathname])

  return (
    <>
      <div ref={overlayRef} className="page-transition-overlay" />
      <div ref={ref}>{children}</div>
    </>
  )
}
