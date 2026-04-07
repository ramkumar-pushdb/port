import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import './TextReveal.scss'

gsap.registerPlugin(ScrollTrigger)

export default function TextReveal({ children, tag: Tag = 'h2', className = '', delay = 0 }) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    const text = ref.current.textContent
    ref.current.innerHTML = ''

    // Split into words, then wrap each word in spans
    const words = text.split(' ')
    words.forEach((word, wi) => {
      const wordSpan = document.createElement('span')
      wordSpan.className = 'word'

      word.split('').forEach((char) => {
        const charSpan = document.createElement('span')
        charSpan.className = 'char'
        charSpan.textContent = char
        wordSpan.appendChild(charSpan)
      })

      ref.current.appendChild(wordSpan)

      if (wi < words.length - 1) {
        const space = document.createElement('span')
        space.className = 'word'
        space.innerHTML = '&nbsp;'
        ref.current.appendChild(space)
      }
    })

    const chars = ref.current.querySelectorAll('.char')

    const ctx = gsap.context(() => {
      gsap.fromTo(
        chars,
        {
          y: '100%',
          opacity: 0,
          rotateX: -90,
        },
        {
          y: '0%',
          opacity: 1,
          rotateX: 0,
          duration: 0.8,
          stagger: 0.02,
          delay,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: ref.current,
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [children, delay])

  return (
    <Tag ref={ref} className={`text-reveal ${className}`}>
      {children}
    </Tag>
  )
}
