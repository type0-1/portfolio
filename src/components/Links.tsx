import { RowList } from "./RowList"
import { Section } from "./Section"

export function Links() {
  return (
    <Section label="Links" heading="Elsewhere">
      <RowList
        items={[
          {
            title: "GitHub",
            meta: (
              <a href="https://github.com/type0-1" target="_blank" rel="noopener noreferrer">
                github.com/type0-1
              </a>
            ),
          },
        ]}
      />
    </Section>
  )
}
