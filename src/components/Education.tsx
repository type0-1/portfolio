import { RowList } from "./RowList"
import { Section } from "./Section"

export function Education() {
  return (
    <Section label="Education" heading="Education">
      <RowList
        items={[
          {
            title: "BS, Computer Science",
            meta: "DUBLIN CITY UNIVERSITY · 2022–2026 · 1.1",
            logo: "/logos/dcu.png",
            desc: "Top 15% of cohort every year, including back-to-back top-10 finishes: 8th of 160, then 2nd of 140.",
          },
          {
            title: "Software Development & Game Design",
            meta: "DCFE · 2021–2022",
            logo: "/logos/dunboyne.png",
            desc: "Student of the Year.",
          },
        ]}
      />
    </Section>
  )
}
