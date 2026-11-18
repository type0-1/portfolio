import type { ReactNode } from "react"

export interface RowItem {
  title: ReactNode
  meta: ReactNode
  desc?: ReactNode
  logo?: string
}

export function RowList({ items }: { items: RowItem[] }) {
  return (
    <ul className="m-0 flex list-none flex-col gap-5 p-0">
      {items.map((item, i) => (
        <li key={i} data-reveal className="flex flex-col gap-1">
          <div className="flex flex-wrap items-baseline justify-between gap-4">
            <span className="flex items-center text-base font-semibold text-ink">
              {item.logo && (
                <img
                  src={item.logo}
                  alt=""
                  aria-hidden="true"
                  className="mr-2 h-[1.3em] w-[1.3em] rounded-[3px] object-cover"
                />
              )}
              {item.title}
            </span>
            <span className="whitespace-nowrap font-mono text-[0.7rem] tracking-wide text-ink-dim">
              {item.meta}
            </span>
          </div>
          {item.desc && (
            <p className="max-w-[58ch] text-sm leading-relaxed text-ink-dim">{item.desc}</p>
          )}
        </li>
      ))}
    </ul>
  )
}
