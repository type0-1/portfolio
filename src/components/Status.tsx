import { RowList } from "./RowList"
import { Section } from "./Section"

export function Status() {
  return (
    <Section label="Status" heading="Now at Fidelity Investments">
      <RowList
        items={[
          {
            title: "Associate Software Engineer",
            meta: "FIDELITY INVESTMENTS · HYBRID · AUG 2026–PRESENT",
            logo: "/logos/fidelity.png",
          },
          {
            title: "Software Engineer Intern",
            meta: "FIDELITY INVESTMENTS · HYBRID · MAR–AUG 2025",
            logo: "/logos/fidelity.png",
          },
        ]}
      />
    </Section>
  )
}
