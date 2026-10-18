import { robloxGames } from "../data/roblox"
import { Section } from "./Section"

function Stat({ value, label }: { value: string; label: string }) {
  return (
    <div className="flex flex-col gap-1">
      <div className="font-mono text-[clamp(1.4rem,3.2vw,1.9rem)] font-semibold tabular-nums text-ink">
        {value}
      </div>
      <div className="font-mono text-[0.66rem] tracking-wide text-ink-dim uppercase">{label}</div>
    </div>
  )
}

export function Roblox() {
  return (
    <Section label="Roblox" heading="Shipped at a billion-session scale">
      <p className="max-w-[62ch] text-[0.98rem] leading-relaxed text-ink-dim">
        Freelance Roblox developer, 2018–2026. Worked with independent clients on 3D
        modeling, map design, and gameplay systems.
      </p>

      <div className="flex flex-wrap gap-9">
        <Stat value="15+" label="experiences shipped" />
        <Stat value="1,000,000,000+" label="sessions played" />
      </div>

      <div
        className="grid gap-[0.55rem]"
        style={{ gridTemplateColumns: "repeat(auto-fill, minmax(68px, 1fr))" }}
      >
        {robloxGames.map((game) => (
          <a
            key={game.id}
            href={`https://www.roblox.com/games/${game.placeId}`}
            target="_blank"
            rel="noopener noreferrer"
            title={game.name}
            className="group relative block aspect-square overflow-hidden rounded border border-line bg-surface"
          >
            <img
              src={game.file}
              alt={`${game.name} — Roblox game icon`}
              loading="lazy"
              className="block h-full w-full object-cover"
            />
            <span className="pointer-events-none absolute -top-px -left-px h-2.5 w-2.5 border-t-2 border-l-2 border-accent opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
            <span className="pointer-events-none absolute -right-px -bottom-px h-2.5 w-2.5 border-r-2 border-b-2 border-accent opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100" />
          </a>
        ))}
      </div>

      <p className="font-mono text-[0.68rem] tracking-wide text-ink-dim">
        all 18 shipped experiences, direct from Roblox
      </p>
    </Section>
  )
}
