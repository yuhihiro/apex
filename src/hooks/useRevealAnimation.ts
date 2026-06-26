import { RefObject, useEffect } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

export function useRevealAnimation(scopeRef: RefObject<HTMLElement>) {
  useEffect(() => {
    const scope = scopeRef.current

    if (!scope) {
      return
    }

    const ctx = gsap.context(() => {
      const heroItems = gsap.utils.toArray<HTMLElement>('[data-hero-item]')
      const revealItems = gsap.utils.toArray<HTMLElement>('[data-reveal]')
      const glowItems = gsap.utils.toArray<HTMLElement>('[data-glow]')

      gsap.from(heroItems, {
        y: 48,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.12,
      })

      gsap.to(glowItems, {
        yPercent: -10,
        xPercent: 8,
        duration: 6,
        ease: 'sine.inOut',
        repeat: -1,
        yoyo: true,
        stagger: 0.5,
      })

      revealItems.forEach((item) => {
        gsap.from(item, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: item,
            start: 'top 82%',
          },
        })
      })
    }, scope)

    return () => {
      ctx.revert()
      ScrollTrigger.getAll().forEach((trigger) => trigger.kill())
    }
  }, [scopeRef])
}
