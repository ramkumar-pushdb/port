import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export const revealAnimation = (elements, stagger = 0.1) => {
  gsap.fromTo(
    elements,
    { y: 80, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 1,
      stagger,
      ease: 'power3.out',
      scrollTrigger: {
        trigger: elements[0] || elements,
        start: 'top 85%',
        end: 'bottom 20%',
        toggleActions: 'play none none reverse',
      },
    }
  )
}

export const textRevealAnimation = (element) => {
  const lines = element.querySelectorAll('.line-inner')
  gsap.fromTo(
    lines,
    { y: '100%', rotation: 5 },
    {
      y: '0%',
      rotation: 0,
      duration: 1.2,
      stagger: 0.08,
      ease: 'power4.out',
      scrollTrigger: {
        trigger: element,
        start: 'top 80%',
        toggleActions: 'play none none reverse',
      },
    }
  )
}

export const imageRevealAnimation = (element) => {
  const overlay = element.querySelector('.image-overlay') || element
  const img = element.querySelector('img')

  const tl = gsap.timeline({
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      toggleActions: 'play none none reverse',
    },
  })

  tl.fromTo(
    overlay,
    { scaleX: 1 },
    { scaleX: 0, duration: 1.2, ease: 'power4.inOut', transformOrigin: 'right' }
  )

  if (img) {
    tl.fromTo(
      img,
      { scale: 1.4 },
      { scale: 1, duration: 1.8, ease: 'power3.out' },
      '-=0.8'
    )
  }
}

export const parallaxAnimation = (element, speed = 50) => {
  gsap.to(element, {
    y: speed,
    ease: 'none',
    scrollTrigger: {
      trigger: element,
      start: 'top bottom',
      end: 'bottom top',
      scrub: true,
    },
  })
}

export const horizontalScrollAnimation = (container, panels) => {
  gsap.to(panels, {
    xPercent: -100 * (panels.length - 1),
    ease: 'none',
    scrollTrigger: {
      trigger: container,
      pin: true,
      scrub: 1,
      end: () => `+=${container.offsetWidth}`,
    },
  })
}

export const skewOnScroll = (element) => {
  let currentSkew = 0
  let targetSkew = 0

  ScrollTrigger.create({
    trigger: document.body,
    start: 'top top',
    end: 'bottom bottom',
    onUpdate: (self) => {
      targetSkew = self.getVelocity() / -300
      targetSkew = gsap.utils.clamp(-5, 5, targetSkew)
    },
  })

  gsap.ticker.add(() => {
    currentSkew += (targetSkew - currentSkew) * 0.1
    gsap.set(element, { skewY: currentSkew })
    targetSkew *= 0.9
  })
}

export const staggerReveal = (elements, trigger, options = {}) => {
  gsap.fromTo(
    elements,
    { y: 60, opacity: 0 },
    {
      y: 0,
      opacity: 1,
      duration: 0.8,
      stagger: options.stagger || 0.15,
      ease: 'power3.out',
      scrollTrigger: {
        trigger,
        start: options.start || 'top 80%',
        toggleActions: 'play none none reverse',
      },
    }
  )
}

export const counterAnimation = (element, target, duration = 2) => {
  const obj = { val: 0 }
  gsap.to(obj, {
    val: target,
    duration,
    ease: 'power2.out',
    scrollTrigger: {
      trigger: element,
      start: 'top 80%',
      toggleActions: 'play none none reset',
    },
    onUpdate: () => {
      element.textContent = Math.round(obj.val)
    },
  })
}
