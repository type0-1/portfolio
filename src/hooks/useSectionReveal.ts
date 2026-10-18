import { useEffect, useRef } from "react"
import { gsap } from "../lib/gsap"

/**
 * Staggers in every direct descendant marked data-reveal once the element
 * scrolls into view. No-ops entirely under prefers-reduced-motion.
 */
export function useSectionReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches
    if (reduceMotion) return

    const targets = el.querySelectorAll<HTMLElement>("[data-reveal]")
    const items = targets.length > 0 ? Array.from(targets) : [el]

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 16 },
        {
          opacity: 1,
          y: 0,
          duration: 0.6,
          ease: "power2.out",
          stagger: 0.08,
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            once: true,
          },
        },
      )
    }, el)

    return () => ctx.revert()
  }, [])

  return ref
}
