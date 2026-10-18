import type { ReactNode } from "react"
import { useSectionReveal } from "../hooks/useSectionReveal"

interface SectionProps {
  label: string
  heading?: string
  children: ReactNode
}

export function Section({ label, heading, children }: SectionProps) {
  const ref = useSectionReveal<HTMLElement>()

  return (
    <section ref={ref} className="flex flex-col gap-4 border-t border-line py-11">
      <p
        data-reveal
        className="font-mono text-xs font-medium tracking-wider text-ink-dim uppercase"
      >
        [ {label} ]
      </p>
      {heading && (
        <h2
          data-reveal
          className="text-balance font-display text-2xl font-semibold tracking-tight text-ink md:text-3xl"
        >
          {heading}
        </h2>
      )}
      <div data-reveal className="flex flex-col gap-4">
        {children}
      </div>
    </section>
  )
}
