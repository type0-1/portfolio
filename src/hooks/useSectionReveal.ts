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

    // Fixed per-item delay feels great for 3 items and crawls for 20+
    // (a 0.08s/item stagger across a full icon grid takes >1s to finish),
    // so the per-item delay shrinks as the list grows, capped at 0.6s total.
    const maxTotalStagger = 0.6
    const each =
      items.length > 1 ? Math.min(0.08, maxTotalStagger / (items.length - 1)) : 0

    const ctx = gsap.context(() => {
      gsap.fromTo(
        items,
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: "power2.out",
          stagger: { each, from: "start" },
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
