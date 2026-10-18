import { RowList } from "./RowList"
import { Section } from "./Section"

export function Founder() {
  return (
    <Section label="Founder" heading="Startup & founder track">
      <RowList
        items={[
          {
            title: "Co-Founder & CTO",
            meta: "SAFENTIC · MAR 2025–JUN 2026",
            logo: "/logos/safentic.png",
            desc: "Runtime safety and compliance enforcement for AI agents.",
          },
          {
            title: "Founder in Residence",
            meta: "ENTREPRENEURS FIRST · SF BAY AREA · 2026",
            logo: "/logos/ef.png",
          },
          {
            title: "Software Engineering Fellow",
            meta: "HEADSTARTER AI · 2024",
            logo: "/logos/headstarter.png",
          },
          {
            title: "Top 100 of 1,500+ applicants",
            meta: "ONSTAGE W25 DEMO DAY · 2025",
            logo: "/logos/onstage.png",
            desc: "One of two Irish startups selected, based on votes from VC partners.",
          },
        ]}
      />
    </Section>
  )
}
