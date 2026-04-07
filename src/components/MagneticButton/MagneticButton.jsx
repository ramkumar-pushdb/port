import { useRef, useEffect } from 'react'
import gsap from 'gsap'
import './MagneticButton.scss'

export default function MagneticButton({
  children,
  className = '',
  variant = 'primary',
  href,
  onClick,
  strength = 0.4,
}) {
  const btnRef = useRef(null)
  const textRef = useRef(null)

  useEffect(() => {
    const btn = btnRef.current
    if (!btn || window.innerWidth < 768) return

    const handleMove = (e) => {
      const rect = btn.getBoundingClientRect()
      const x = e.clientX - rect.left - rect.width / 2
      const y = e.clientY - rect.top - rect.height / 2

      gsap.to(btn, {
        x: x * strength,
        y: y * strength,
        duration: 0.4,
        ease: 'power2.out',
      })

      if (textRef.current) {
        gsap.to(textRef.current, {
          x: x * strength * 0.5,
          y: y * strength * 0.5,
          duration: 0.4,
          ease: 'power2.out',
        })
      }
    }

    const handleLeave = () => {
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: 'elastic.out(1, 0.3)',
      })

      if (textRef.current) {
        gsap.to(textRef.current, {
          x: 0,
          y: 0,
          duration: 0.7,
          ease: 'elastic.out(1, 0.3)',
        })
      }
    }

    btn.addEventListener('mousemove', handleMove)
    btn.addEventListener('mouseleave', handleLeave)

    return () => {
      btn.removeEventListener('mousemove', handleMove)
      btn.removeEventListener('mouseleave', handleLeave)
    }
  }, [strength])

  const Tag = href ? 'a' : 'button'
  const props = href ? { href, target: '_blank', rel: 'noopener noreferrer' } : { onClick }

  return (
    <Tag ref={btnRef} className={`magnetic-btn ${variant} ${className}`} {...props}>
      <span ref={textRef} className="magnetic-btn-text">
        {children}
      </span>
      <span className="magnetic-btn-bg" />
    </Tag>
  )
}
