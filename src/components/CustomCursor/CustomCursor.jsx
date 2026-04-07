import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import './CustomCursor.scss'

export default function CustomCursor() {
  const cursorRef = useRef(null)
  const followerRef = useRef(null)

  useEffect(() => {
    const cursor = cursorRef.current
    const follower = followerRef.current
    if (!cursor || !follower) return

    let mouseX = 0, mouseY = 0

    const moveCursor = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY

      gsap.to(cursor, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: 'power2.out',
      })

      gsap.to(follower, {
        x: mouseX,
        y: mouseY,
        duration: 0.6,
        ease: 'power3.out',
      })
    }

    const handleHover = () => {
      gsap.to(cursor, { scale: 0.5, duration: 0.3 })
      gsap.to(follower, { scale: 2, duration: 0.3, opacity: 0.5 })
    }

    const handleLeave = () => {
      gsap.to(cursor, { scale: 1, duration: 0.3 })
      gsap.to(follower, { scale: 1, duration: 0.3, opacity: 1 })
    }

    const handleLinkHover = () => {
      gsap.to(cursor, { scale: 0, duration: 0.3 })
      gsap.to(follower, { scale: 3, duration: 0.4, mixBlendMode: 'difference' })
    }

    const handleLinkLeave = () => {
      gsap.to(cursor, { scale: 1, duration: 0.3 })
      gsap.to(follower, { scale: 1, duration: 0.4, mixBlendMode: 'normal' })
    }

    document.addEventListener('mousemove', moveCursor)

    const links = document.querySelectorAll('a, button, [data-cursor="pointer"]')
    const magneticEls = document.querySelectorAll('[data-cursor="magnetic"]')

    links.forEach((el) => {
      el.addEventListener('mouseenter', handleLinkHover)
      el.addEventListener('mouseleave', handleLinkLeave)
    })

    magneticEls.forEach((el) => {
      el.addEventListener('mouseenter', handleHover)
      el.addEventListener('mouseleave', handleLeave)
    })

    return () => {
      document.removeEventListener('mousemove', moveCursor)
      links.forEach((el) => {
        el.removeEventListener('mouseenter', handleLinkHover)
        el.removeEventListener('mouseleave', handleLinkLeave)
      })
      magneticEls.forEach((el) => {
        el.removeEventListener('mouseenter', handleHover)
        el.removeEventListener('mouseleave', handleLeave)
      })
    }
  }, [])

  // Hide custom cursor on touch devices
  if (typeof window !== 'undefined' && 'ontouchstart' in window) {
    return null
  }

  return (
    <>
      <div className="custom-cursor" ref={cursorRef} />
      <div className="custom-cursor-follower" ref={followerRef} />
    </>
  )
}
