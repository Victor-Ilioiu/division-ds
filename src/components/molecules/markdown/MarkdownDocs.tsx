import { ComponentDocs } from '../../docs/ComponentDocs'
import { Example } from '../../docs/Example'
import { meta } from './Markdown.meta'
import { Markdown } from './Markdown'

const NOTES = `## Run it

Start the dev server with \`npm run dev\`. It is pinned to port **5473**, and exits if the port is taken.

- \`npm run verify\` runs every gate and the unit tests.
- \`npm run registry\` rebuilds the install files.

> A dev server started in the background can outlive its shell. Stop it before the next run.

| Command | Does | Takes |
| --- | --- | ---: |
| \`npm run verify\` | Every gate and the unit tests | 7 min |
| \`npm run build\` | Type-check and build | 30 s |

\`\`\`bash
npx playwright test e2e/guidelines.spec.ts -g "Markdown"
\`\`\`

The table look is the same as [DataTable](/components/data-table).
`

const CHECKLIST = `### Before the release

- [x] Update the counts
- [x] Run the gates
- [ ] Write the changelog

Raw HTML stays text: <script>alert('hi')</script>, and [this link](javascript:alert('hi')) is not a link.
`

export function MarkdownDocs() {
  return (
    <ComponentDocs meta={meta}>
      <Example caption="A project note: headings, code, a list, a quote and a table">
        <Markdown className="w-full max-w-prose">{NOTES}</Markdown>
      </Example>

      <Example caption="A task list, raw HTML and an unsafe link">
        <Markdown className="w-full max-w-prose">{CHECKLIST}</Markdown>
      </Example>
    </ComponentDocs>
  )
}
