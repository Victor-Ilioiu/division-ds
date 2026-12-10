import { useEffect, useState, type ReactNode } from 'react'
import { Link as RouterLink } from 'react-router-dom'
import { Button } from '../atoms/button/Button'
import { Kbd } from '../atoms/kbd/Kbd'
import { Link, linkVariants } from '../atoms/link/Link'
import { CodeBlock } from '../molecules/code-block/CodeBlock'
import { PageHeader, SectionHeading, docsItemHeading, docsLabel, docsProse } from './PageChrome'

import type { Alternative, Combo, ComponentMeta, PropRow, RuleExample, RuleLevel } from './meta'
import { resolveTraits, type ResolvedTrait } from './traits'
import { publicPath } from '../../base-path'
import agentsMd from '../../../AGENTS.md?raw'
import { checksLine, parseSystemRules, resolveRules, RULES_INTRO, rulesSection, systemRuleList, TAG, withSystemChecks } from '../../../scripts/lib/rules.mjs'
import { systemRuleChecks } from './system-rule-checks'
import type { ResolvedRule } from '../../../scripts/lib/rules.mjs'
import { COMBOS_INTRO, comboTitle, ENFORCED_SENTENCE } from '../../../scripts/lib/combos.mjs'
import { KEYBOARD_INTRO, NO_KEYBOARD_INTRO } from '../../../scripts/lib/keyboard.mjs'
import { WHEN_TO_USE_INTRO } from '../../../scripts/lib/when-to-use.mjs'

/** The system rules (AGENTS.md), by id, with their checks: a component's `{ sameAs }` resolves to
 *  one of these, so the page shows the rule's own words, address and checks rather than a copy
 *  kept in the meta file. */
const SYSTEM_RULES = new Map(
  withSystemChecks(systemRuleList(parseSystemRules(rulesSection(agentsMd))), systemRuleChecks).map(rule => [rule.id, rule])
)

/** A docs table in a horizontally scrollable region.
 *
 *  SC 1.4.10 excepts "content which requires two-dimensional layout" -- a data table qualifies, so
 *  a table that scrolls sideways inside its own container is the sanctioned accommodation, not a
 *  dodge. What is NOT optional is the container being keyboard-operable: a scroll container
 *  reachable only by mouse wheel or touch drag fails SC 2.1.1, and axe's `scrollable-region-
 *  focusable` rule (wcag2a, in this project's AA tag set) fires on exactly that. Hence
 *  `tabIndex={0}` plus a named `role="region"` and a real focus ring -- the ring because a
 *  focusable element with no visible indicator would then fail SC 2.4.7 instead.
 *
 *  Anatomy, Keyboard and the variant tables use this. Props does not: it was the widest content on the site
 *  and the reason this container exists at all, and a scroll region is a poor answer for it. At
 *  320px a four-column props table rendered as blank-gap fragments with the whole Description
 *  column off-screen. It is a description list laid out on a grid instead (see `PropsList`),
 *  which reflows rather than scrolls. */
function Table({ head, label, children }: { head: string[]; label: string; children: ReactNode }) {
  return (
    <div
      role="region"
      aria-label={label}
      tabIndex={0}
      className="overflow-x-auto focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--color-focus-ring)]"
    >
      <table className="w-full border-collapse">
        <thead>
          <tr>
            {head.map(h => (
              <th
                key={h}
                scope="col"
                className="text-left font-mono text-[0.6875rem] font-semibold uppercase tracking-[0.18em] text-[var(--color-text-muted)] border-b border-[var(--color-border-hairline-strong)] pb-2.5 pr-6"
              >
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>{children}</tbody>
      </table>
    </div>
  )
}

const cell = 'align-top py-3 pr-6 border-b border-[var(--color-border-hairline)]'
const prose = docsProse

/** The prop contract, as a description list on a two-column grid rather than a four-column table.
 *
 *  PRODUCT.md names this as the payload for one of the two audiences, and it was the worst-treated
 *  content on the site: 12px mono, paragraph-length prose squeezed into a fourth column, and at
 *  320px a scroll container whose Description column never appeared on screen at all.
 *
 *  The signature (name, type, default) stacks in a fixed-width left column and the description
 *  takes the rest; below `lg` the two stack. Nothing scrolls sideways, because `overflow-wrap:
 *  anywhere` lets a long `Omit<...>` signature break mid-token rather than push the page wide,
 *  which is what the old scroll region existed to accommodate.
 *
 *  `dt` and `dd` are grid items of a plain `div` inside the `dl`, which is the one wrapper the
 *  content model allows there. The type and default lines are `span`s inside the `dt` rather than
 *  siblings of it, because a `p` between a `dt` and its `dd` is invalid inside a `dl`. */
function PropsList({ rows }: { rows: PropRow[] }) {
  return (
    <dl className="border-t border-[var(--color-border-hairline-strong)]">
      {rows.map(row => (
        <div
          key={row.name}
          className="grid gap-x-10 gap-y-2 py-4 border-b border-[var(--color-border-hairline)] lg:grid-cols-[minmax(0,19rem)_minmax(0,1fr)]"
        >
          <dt className="min-w-0">
            <span className="block font-mono text-[0.9375rem] font-semibold text-[var(--color-text-primary)] [overflow-wrap:anywhere]">
              {row.name}
            </span>
            <span className="block font-mono text-xs leading-relaxed text-[var(--color-text-secondary)] mt-1 [overflow-wrap:anywhere]">
              {row.type}
            </span>
            {row.default ? (
              <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.18em] text-[var(--color-text-muted)] mt-2">
                Default{' '}
                <span className="normal-case tracking-normal text-[var(--color-text-secondary)]">
                  {row.default}
                </span>
              </span>
            ) : null}
          </dt>
          <dd className={`${prose} min-w-0 max-w-[64ch]`}>{row.description}</dd>
        </div>
      ))}
    </dl>
  )
}

/** WRONG and RIGHT as solid chips in the state fills, over a rule's code.
 *
 *  Fill is named in design.md as this system's core grammar, and `accent.<state>.ink on
 *  accent.<state>.fill` is already a gated pair in both themes (ok 7.69:1, hostile 5.19:1). The
 *  chip carries its own word, so the fill conveys nothing on its own and SC 1.4.11 does not reach
 *  its boundary.
 *
 *  The class strings are written out rather than interpolated: Tailwind scans source text for
 *  complete class names, and a template literal like `bg-[var(--color-accent-${state}-fill)]`
 *  produces no scannable class at all, so the rule would simply never be generated. */
const ADVICE = {
  ok: 'bg-[var(--color-accent-ok-fill)] text-[var(--color-accent-ok-ink)]',
  hostile: 'bg-[var(--color-accent-hostile-fill)] text-[var(--color-accent-hostile-ink)]',
} as const

function AdviceHeading({ state, children }: { state: keyof typeof ADVICE; children: ReactNode }) {
  return (
    <p
      className={`inline-flex items-center h-7 px-2.5 mb-3 font-mono text-xs font-semibold uppercase tracking-[0.18em] ${ADVICE[state]}`}
    >
      {children}
    </p>
  )
}

/** A rule's level as a tag beside its sentence, the strength in the tag and never in the
 *  sentence. A hard rule (must, must-not) is a solid chip; advice (should, should-not) is the
 *  same colour as an outline; may is neutral. The word is always there, so the colour only
 *  repeats it. */
const LEVEL_TAG: Record<RuleLevel, string> = {
  must: 'bg-[var(--color-accent-ok-fill)] text-[var(--color-accent-ok-ink)]',
  should: 'border border-[var(--color-accent-ok-text)] text-[var(--color-accent-ok-text)]',
  may: 'border border-[var(--color-border-hairline-strong)] text-[var(--color-text-secondary)]',
  'should-not': 'border border-[var(--color-accent-hostile-text)] text-[var(--color-accent-hostile-text)]',
  'must-not': 'bg-[var(--color-accent-hostile-fill)] text-[var(--color-accent-hostile-ink)]',
}

/** A rule's or a combination's code: wrong beside right. Each is a CodeBlock (a named, focusable
 *  region) named after the rule's address or the combination, so two examples on one page never
 *  give two regions one name. The wrong one has no copy button: nobody should paste it. */
function RuleExampleBlock({ name, example }: { name: string; example?: RuleExample }) {
  const { wrong, right } = example ?? {}
  return (
    <div className="mt-4 grid gap-6 lg:grid-cols-2">
      {wrong ? (
        <div className="min-w-0">
          <AdviceHeading state="hostile">Wrong</AdviceHeading>
          <CodeBlock title="tsx" label={`${name}, wrong`} code={wrong} copyable={false} />
        </div>
      ) : null}
      {right ? (
        <div className="min-w-0">
          <AdviceHeading state="ok">Right</AdviceHeading>
          <CodeBlock title="tsx" label={`${name}, right`} code={right} />
        </div>
      ) : null}
    </div>
  )
}

/** A rule's sentence with its `code spans` set as code, the way the markdown page shows them. */
function WithCode({ text }: { text: string }) {
  return (
    <>
      {text.split(/(`[^`]+`)/).map((part, index) =>
        part.startsWith('`') && part.endsWith('`') && part.length > 1 ? (
          <code key={index} className="font-mono text-[0.9em] text-[var(--color-text-primary)]">
            {part.slice(1, -1)}
          </code>
        ) : (
          part
        )
      )}
    </>
  )
}

/** A trait's name as a heading: the prop, plus the parts that take it when that is not the
 *  component itself. */
function traitLabel(name: string, trait: ResolvedTrait) {
  return trait.appliesTo && trait.appliesTo.join() !== name ? `${trait.id} on ${trait.appliesTo.join(', ')}` : trait.id
}

/** Variants and states, the same data as the markdown page's `## Variants` and `## States`: a table
 *  per enum variant (value, meaning, use when), one table for the on-or-off variants, and a list of
 *  states. Values sit in mono so they read as what you type. */
function TraitsSection({ meta, title }: { meta: ComponentMeta; title: string }) {
  const traits = resolveTraits(meta)
  const variants = traits.filter(trait => trait.traitType === 'variant')
  const enums = variants.filter(trait => trait.kind === 'enum')
  const toggles = variants.filter(trait => trait.kind === 'boolean')
  const states = traits.filter(trait => trait.traitType === 'state')
  const value = 'font-mono text-[0.8125rem] font-semibold text-[var(--color-text-primary)] whitespace-nowrap'
  return (
    <>
      {variants.length > 0 ? (
        <p className={`${prose} max-w-[64ch]`}>Chosen by the caller. Every allowed value is listed; the first is the default.</p>
      ) : null}
      {enums.map(trait => (
        <div key={traitLabel(meta.name, trait)} className="mt-8">
          <h3 className={`${docsItemHeading} font-mono text-[var(--color-text-primary)]`}>{traitLabel(meta.name, trait)}</h3>
          <p className={`${prose} mt-2 mb-4 max-w-[64ch]`}>{trait.description}</p>
          <Table head={['Value', 'Meaning', 'Use when']} label={`${title} ${trait.id} values`}>
            {trait.values!.map(row => (
              <tr key={row.id}>
                <td className={`${cell} ${value}`}>
                  {row.id}
                  {trait.default === row.id ? (
                    <span className="block font-mono text-[0.6875rem] font-normal uppercase tracking-[0.18em] text-[var(--color-text-muted)] mt-1">
                      Default
                    </span>
                  ) : null}
                </td>
                <td className={`${cell} ${prose}`}>{row.description}</td>
                <td className={`${cell} ${prose}`}>{row.useWhen}</td>
              </tr>
            ))}
          </Table>
        </div>
      ))}
      {toggles.length > 0 ? (
        <div className="mt-8">
          <h3 className={`${docsItemHeading} text-[var(--color-text-primary)]`}>On or off</h3>
          <p className={`${prose} mt-2 mb-4 max-w-[64ch]`}>Boolean props, off by default unless the props say otherwise.</p>
          <Table head={['Prop', 'When true', 'Use when']} label={`${title} on or off variants`}>
            {toggles.map(trait => (
              <tr key={traitLabel(meta.name, trait)}>
                <td className={`${cell} ${value}`}>{traitLabel(meta.name, trait)}</td>
                <td className={`${cell} ${prose}`}>{trait.description}</td>
                <td className={`${cell} ${prose}`}>{trait.useWhen}</td>
              </tr>
            ))}
          </Table>
        </div>
      ) : null}
      {states.length > 0 ? (
        <div className="mt-8">
          <h3 className={`${docsItemHeading} text-[var(--color-text-primary)]`}>States</h3>
          <p className={`${prose} mt-2 mb-4 max-w-[64ch]`}>
            Conditions the component is in, set from what is happening rather than chosen for looks.
          </p>
          <ul className={`${prose} space-y-3 max-w-[64ch]`}>
            {states.map(trait => (
              <li key={traitLabel(meta.name, trait)}>
                <span className="font-mono font-semibold text-[var(--color-text-primary)]">{traitLabel(meta.name, trait)}</span>
                {trait.kind === 'boolean' ? ' (boolean)' : ''}: {trait.description}
                {trait.values ? (
                  <ul className="mt-2 space-y-1.5 pl-5 list-disc marker:text-[var(--color-text-muted)]">
                    {trait.values.map(row => (
                      <li key={row.id}>
                        <span className="font-mono text-[var(--color-text-primary)]">{row.id}</span>
                        {trait.default === row.id ? ' (default)' : ''}: {row.description}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </>
  )
}

/** The rules, strongest first, one row each: the level tag, the sentence, the address that stays
 *  the same when the wording changes, what checks it (the same words as the markdown page), and
 *  the code where a rule has some. */
function RulesList({ rules }: { rules: ResolvedRule[] }) {
  return (
    <ol className="border-t border-[var(--color-border-hairline-strong)]">
      {rules.map(rule => (
        <li
          key={rule.address}
          className="grid gap-x-6 gap-y-2 py-4 border-b border-[var(--color-border-hairline)] sm:grid-cols-[7.5rem_minmax(0,1fr)]"
        >
          <span className="sm:pt-0.5">
            <LevelTag level={rule.level} />
          </span>
          <div className="min-w-0">
            <p className={`${prose} max-w-[64ch]`}>
              <WithCode text={rule.statement} />
            </p>
            <p className="mt-1 font-mono text-xs text-[var(--color-text-muted)] [overflow-wrap:anywhere]">
              {rule.address}
              {rule.sameAs ? ' · for every screen, from AGENTS.md' : ''}
            </p>
            {rule.checks?.length ? (
              <p className="mt-1 text-sm text-[var(--color-text-secondary)] max-w-[64ch]">
                <WithCode text={checksLine(rule.checks)} />
              </p>
            ) : null}
            {rule.example ? <RuleExampleBlock name={rule.address} example={rule.example} /> : null}
          </div>
        </li>
      ))}
    </ol>
  )
}

/** A component's docs path from its export name: `AlertDialog` is `/components/alert-dialog`.
 *  Every slug is its name in kebab case; meta.test.ts holds that, so this link cannot go stale. */
const componentPath = (name: string) => `/components/${name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()}`

/** "Use AlertDialog instead when ...", with the name a link to its page. */
function AlternativeSentence({ alternative }: { alternative: Alternative }) {
  return (
    <>
      Use{' '}
      <RouterLink to={componentPath(alternative.to)} className={linkVariants()}>
        {alternative.to}
      </RouterLink>{' '}
      instead when <WithCode text={alternative.note} />
    </>
  )
}

/** When to use, the same data as the markdown page's `## When to use`: each situation with its
 *  level, the components a should-not situation points to, then the look-alikes. */
function WhenToUseList({ meta }: { meta: ComponentMeta }) {
  return (
    <>
      <ul className="border-t border-[var(--color-border-hairline-strong)]">
        {meta.whenToUse.map(item => (
          <li
            key={item.statement}
            className="grid gap-x-6 gap-y-2 py-4 border-b border-[var(--color-border-hairline)] sm:grid-cols-[7.5rem_minmax(0,1fr)]"
          >
            <span className="sm:pt-0.5">
              <LevelTag level={item.level} />
            </span>
            <p className={`${prose} min-w-0 max-w-[64ch]`}>
              <WithCode text={item.statement} />
              {item.level === 'should-not'
                ? (item.alternatives ?? []).map(alternative => (
                    <span key={alternative.to}>
                      {' '}
                      <AlternativeSentence alternative={alternative} />
                    </span>
                  ))
                : null}
            </p>
          </li>
        ))}
      </ul>
      {meta.alternatives?.length ? (
        <>
          <h3 className={`${docsItemHeading} text-[var(--color-text-primary)] mt-8 mb-3`}>Similar components</h3>
          <ul className={`${prose} max-w-[64ch] list-disc pl-5 space-y-2`}>
            {meta.alternatives.map(alternative => (
              <li key={alternative.to}>
                <AlternativeSentence alternative={alternative} />
              </li>
            ))}
          </ul>
        </>
      ) : null}
    </>
  )
}

/** A level's tag: the word, with the strength in its colour (see LEVEL_TAG). */
function LevelTag({ level }: { level: RuleLevel }) {
  return (
    <span
      className={`inline-flex items-center h-6 px-2 font-mono text-xs font-semibold uppercase tracking-[0.12em] whitespace-nowrap ${LEVEL_TAG[level]}`}
    >
      {TAG[level]}
    </span>
  )
}

/** Combinations, the same data as the markdown page's `## Combinations`: each pairing with its
 *  level, why it holds, what holds it, and the wrong code beside the fix. */
function CombosList({ combos }: { combos: Combo[] }) {
  return (
    <ol className="border-t border-[var(--color-border-hairline-strong)]">
      {combos.map(combo => {
        const title = comboTitle(combo).replace(/`/g, '')
        return (
          <li
            key={`${combo.subject} ${combo.level}`}
            className="grid gap-x-6 gap-y-2 py-4 border-b border-[var(--color-border-hairline)] sm:grid-cols-[7.5rem_minmax(0,1fr)]"
          >
            <span className="sm:pt-0.5">
              <LevelTag level={combo.level} />
            </span>
            <div className="min-w-0">
              <h3 className={`${docsItemHeading} text-[var(--color-text-primary)]`}>
                <WithCode text={comboTitle(combo)} />
              </h3>
              <p className={`${prose} mt-1 max-w-[64ch]`}>
                <WithCode text={`${combo.note} ${ENFORCED_SENTENCE[combo.enforcedBy]}`} />
              </p>
              <RuleExampleBlock name={title} example={combo.example} />
            </div>
          </li>
        )
      })}
    </ol>
  )
}

/** Copies the markdown twin, for pasting into a chat with an agent. It fetches the generated file
 *  rather than rebuilding it here, so what is copied is exactly what the link serves. The result is
 *  said in a status line, the way Example's Copy does, so it needs no Toaster above the page. */
function CopyMarkdown({ href }: { href: string }) {
  const [status, setStatus] = useState('')

  useEffect(() => {
    if (!status) return
    const timer = window.setTimeout(() => setStatus(''), 2000)
    return () => window.clearTimeout(timer)
  }, [status])

  async function copy() {
    try {
      const response = await fetch(href)
      if (!response.ok) throw new Error(String(response.status))
      await navigator.clipboard.writeText(await response.text())
      setStatus('Copied')
    } catch {
      setStatus('Copying failed. Open the Markdown link and copy it from there.')
    }
  }

  return (
    <div className="flex items-center gap-2">
      <Button variant="secondary" size="sm" onClick={copy}>
        Copy as Markdown
      </Button>
      <span role="status" className="font-mono text-xs text-[var(--color-text-secondary)]">
        {status}
      </span>
    </div>
  )
}

export function ComponentDocs({ meta, children }: { meta: ComponentMeta; children: ReactNode }) {
  const { tier, title, summary: lede, anatomy, props, keyboard, requires = [], aliases = [] } = meta
  const rules = resolveRules(meta.slug, meta.rules, SYSTEM_RULES)
  const eyebrow = tier[0].toUpperCase() + tier.slice(1)
  const markdown = publicPath(`/docs/components/${meta.slug}.md`)
  const combos = meta.combos ?? []
  // The numbered sections after Props, each present or not: the number is its place in this list.
  const sections = [
    ...(meta.traits.length > 0 ? ['traits'] : []),
    ...(combos.length > 0 ? ['combinations'] : []),
    'keyboard',
    'rules',
  ]
  const section = (name: string) => 5 + sections.indexOf(name)

  // The markdown twin, announced the way llmstxt.org suggests, for a crawler or an agent that
  // lands on the rendered page first. The head is not React's here, so it is set and removed by hand.
  useEffect(() => {
    const link = document.createElement('link')
    link.rel = 'alternate'
    link.type = 'text/markdown'
    link.href = markdown
    document.head.append(link)
    return () => link.remove()
  }, [markdown])

  return (
    <div className="max-w-4xl">
      <PageHeader
        eyebrow={
          <>
            {eyebrow} <span className="text-[var(--color-accent-signal-text)]">· {title}</span>
          </>
        }
        title={title}
        lede={lede}
      />

      {/* What a coding agent reads in place of this page: the same metadata and the same examples,
          generated by scripts/build-agent-docs.mjs. */}
      <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2">
        <p className={prose}>
          <Link href={markdown}>This page as Markdown</Link>, a plain-text copy for a coding agent (an
          AI tool that writes code).
        </p>
        <CopyMarkdown href={markdown} />
      </div>

      {/* The names other libraries use for this component (Modal for Dialog), so a person or an
          agent who searched by one of them knows they have found it. A description list, label
          beside the names from sm up and stacked below, so nothing wraps into a column at 320px. */}
      {aliases.length > 0 && (
        <dl className="mt-6 grid gap-x-6 gap-y-2 sm:grid-cols-[6.5rem_minmax(0,1fr)] max-w-[72ch]">
          <dt className={`${docsLabel} text-[var(--color-text-muted)] sm:pt-1`}>Other names</dt>
          <dd className={prose}>{aliases.join(', ')}</dd>
        </dl>
      )}

      {requires.length > 0 ? (
        <div className="mt-6 border-l-2 border-[var(--color-accent-signal-text)] pl-4">
          <h2 className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[var(--color-text-primary)] mb-2">
            Requires
          </h2>
          <ul className={`${prose} space-y-2`}>
            {requires.map(item => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      ) : null}

      {/* First, as on the markdown page: when to reach for this component and what to use
          instead, before how to use it. */}
      <div id="when-to-use" />
      <SectionHeading index={1}>When to use</SectionHeading>
      <p className={`${prose} mb-4 max-w-[72ch]`}>{WHEN_TO_USE_INTRO}</p>
      <WhenToUseList meta={meta} />

      <SectionHeading index={2}>Examples</SectionHeading>
      {children}

      <SectionHeading index={3}>Anatomy</SectionHeading>
      <Table head={['Part', 'What it is']} label={`${title} anatomy`}>
        {anatomy.map(row => (
          <tr key={row.part}>
            <td
              className={`${cell} font-mono text-[0.8125rem] font-semibold text-[var(--color-text-primary)] whitespace-nowrap`}
            >
              {row.part}
            </td>
            <td className={`${cell} ${prose}`}>{row.description}</td>
          </tr>
        ))}
      </Table>

      {/* The docs search jumps here from a prop result. */}
      <div id="props" />
      <SectionHeading index={4}>Props</SectionHeading>
      <PropsList rows={props} />

      {meta.traits.length > 0 ? (
        <>
          <SectionHeading index={section('traits')}>Variants and states</SectionHeading>
          <TraitsSection meta={meta} title={title} />
        </>
      ) : null}

      {combos.length > 0 ? (
        <>
          <div id="combinations" />
          <SectionHeading index={section('combinations')}>Combinations</SectionHeading>
          <p className={`${prose} mb-4 max-w-[72ch]`}>
            <WithCode text={COMBOS_INTRO} />
          </p>
          <CombosList combos={combos} />
        </>
      ) : null}

      <SectionHeading index={section('keyboard')}>Keyboard</SectionHeading>
      {'none' in keyboard ? (
        <p className={`${prose} max-w-[72ch]`}>
          {NO_KEYBOARD_INTRO} {keyboard.none}
        </p>
      ) : (
        <>
          <p className={`${prose} mb-4 max-w-[72ch]`}>
            <WithCode text={KEYBOARD_INTRO} />
          </p>
          <Table head={['Key', 'What happens']} label={`${title} keyboard`}>
            {keyboard.map(row => (
              <tr key={row.key}>
                <td className={`${cell} whitespace-nowrap`}>
                  {/* A chord is one Kbd per key, so Shift+Tab reads as two keycaps held together. */}
                  {row.key.split('+').map((part, i) => (
                    <span key={part}>
                      {i > 0 ? <span className="mx-0.5" aria-hidden="true">+</span> : null}
                      <Kbd>{part}</Kbd>
                    </span>
                  ))}
                </td>
                <td className={`${cell} ${prose}`}>{row.does}</td>
              </tr>
            ))}
          </Table>
        </>
      )}

      <SectionHeading index={section('rules')}>Rules</SectionHeading>
      <p className={`${prose} mb-4 max-w-[72ch]`}>
        <WithCode text={RULES_INTRO} />
      </p>
      <RulesList rules={rules} />
    </div>
  )
}
