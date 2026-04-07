import { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useGsap(callback, deps = []) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    const ctx = gsap.context(() => {
      callback(ref.current, gsap, ScrollTrigger)
    }, ref)

    return () => ctx.revert()
  }, deps)

  return ref
}

export function useScrollReveal(options = {}) {
  const ref = useRef(null)

  useEffect(() => {
    if (!ref.current) return

    const ctx = gsap.context(() => {
      const children = ref.current.querySelectorAll('[data-reveal]')
      const targets = children.length > 0 ? children : [ref.current]

      gsap.fromTo(
        targets,
        {
          y: options.y ?? 60,
          opacity: 0,
          scale: options.scale ?? 1,
        },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: options.duration ?? 1,
          stagger: options.stagger ?? 0.1,
          ease: options.ease ?? 'power3.out',
          scrollTrigger: {
            trigger: ref.current,
            start: options.start ?? 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      )
    }, ref)

    return () => ctx.revert()
  }, [])

  return ref
}
