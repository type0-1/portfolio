import { RowList } from "./RowList"
import { Section } from "./Section"

export function Competitions() {
  return (
    <Section label="Competitions" heading="Competition wins">
      <RowList
        items={[
          {
            title: "NASA International Space Apps Challenge",
            meta: "TOP 3 · 2023",
            desc: "VR recreation of the STS-7 shuttle mission.",
          },
          {
            title: "FIRST LEGO League InterVarsity Hackathon",
            meta: "BEST INNOVATION PROJECT · 2025",
            desc: "Proposed an algal-toxin collection system to tackle harmful algae blooms.",
          },
          {
            title: "Jentic × Give(a)Go Hackathon",
            meta: "2ND PLACE · 2025",
            desc: "Built an API Quality Scorecard that benchmarks and recommends improvements for healthcare APIs.",
          },
          {
            title: "Amazon Generative AI Gameday",
            meta: "TOP 10 · 2024",
          },
          {
            title: "HackIreland",
            meta: "2025",
            desc: "Project: PitchPerfect.",
          },
        ]}
      />
    </Section>
  )
}
