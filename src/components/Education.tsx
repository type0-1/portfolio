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
            desc: (
              <>
                Best Research Paper Award, EuroSPI 2026 —{" "}
                <a
                  href="https://link.springer.com/chapter/10.1007/978-3-032-36816-4_15"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Automated Refactoring Adoption
                </a>
                .
              </>
            ),
          },
          {
            title: "Software Development & Game Design",
            meta: "QQI LEVEL 5 · 2021–2022",
            desc: "11 distinctions, 1 pass. Student of the Year.",
          },
        ]}
      />
    </Section>
  )
}
