import { useSectionReveal } from "../hooks/useSectionReveal"

export function Hero() {
  const ref = useSectionReveal<HTMLElement>()

  return (
    <section ref={ref} className="mx-auto flex max-w-[760px] flex-col gap-4 px-6 pt-28 pb-16">
      <p
        data-reveal
        className="font-mono text-xs font-medium tracking-wider text-ink-dim uppercase"
      >
        [ Associate Software Engineer · Fidelity Investments ]
      </p>
      <h1
        data-reveal
        className="text-balance font-display text-[clamp(2.6rem,7vw,4.4rem)] leading-[1.04] font-bold tracking-tight text-ink"
      >
        Samson Oloruntola
      </h1>
      <p data-reveal className="max-w-[52ch] text-[1.08rem] leading-relaxed text-ink-dim">
        Building at Fidelity Investments. Previously shipped 15+ Roblox experiences that
        crossed a <b className="font-semibold text-ink">billion play sessions</b>, and spent
        time on the founder track at Entrepreneurs First.
      </p>
    </section>
  )
}
