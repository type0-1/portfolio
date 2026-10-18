import { RowList } from "./RowList"
import { Section } from "./Section"

export function Publications() {
  return (
    <Section label="Publications" heading="Published research">
      <RowList
        items={[
          {
            title: "Automated Refactoring Adoption — Results from an Adapted Multivocal Literature Review",
            meta: "BEST RESEARCH PAPER AWARD · EUROSPI 2026",
            desc: (
              <>
                Submitted as part of DCU's Software Engineering: Process, Principles &amp;
                Methods module. Award sponsored by Datalex. Presented at the 33rd European
                Conference on Systems, Software and Services Process Improvement and
                Innovation (EuroSPI 2026).{" "}
                <a
                  href="https://link.springer.com/chapter/10.1007/978-3-032-36816-4_15"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read the paper
                </a>
                .
              </>
            ),
          },
        ]}
      />
    </Section>
  )
}
