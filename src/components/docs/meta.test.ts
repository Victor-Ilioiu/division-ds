import { beforeAll, describe, expect, it } from 'vitest'
import {
  checkPropsTable,
  checkTraits,
  componentFolders,
  createProgram,
  exportsOfFolder,
  propShapesOfFolder,
  publicExports,
  REPO_ROOT,
  TIERS,
} from '../../../scripts/lib/component-props.mjs'
import { whenToUseProblems } from '../../../scripts/lib/when-to-use.mjs'
import { DOCS_PAGES } from '../../docsPages'
import { NAV } from '../shell/Sidebar'
import type { ComponentMeta } from './meta'
import { resolveTrait, restatesName, VOCABULARIES } from './traits'

/**
 * Holds every component's metadata against the repository, so the description an agent reads
 * cannot drift from the code it describes:
 *
 * - the props table against the component's real TypeScript props, both ways: a row for a prop
 *   that does not exist fails, and a prop declared in this repository with no row fails;
 * - name, tier and slug against the folder the file is in;
 * - the page against the sidebar and the route list.
 *
 * The first run of this test, on tables that had been hand-kept for three weeks, found fifteen
 * disagreements in five components (QuantityStepper's four FormField props, ErrorSummary's
 * whole table, Toast's options listed as if they were Toaster props, two trigger refs).
 */

// No node:fs or node:path here: tsconfig.app does not pull in the Node types (see Overview.test).
const root = REPO_ROOT
const basename = (file: string) => file.split(/[\\/]/).pop()!
const folders = componentFolders(root)
const metas = import.meta.glob<{ meta: ComponentMeta }>('../{atoms,molecules,organisms}/*/*.meta.ts', { eager: true })
// One type checker for both describe blocks below: building it is most of this file's run time.
let program: ReturnType<typeof createProgram>
beforeAll(() => {
  program = createProgram(root)
}, 120_000)
const barrels = Object.fromEntries(TIERS.map(tier => [tier, publicExports(root, tier)]))
const metaOf = (file: string) =>
  Object.entries(metas).find(([key]) => key.endsWith(`/${basename(file)}`))![1].meta

describe('component metadata', () => {
  it('exists once in every component folder', () => {
    expect(folders.filter(folder => !folder.metaFile).map(folder => folder.slug)).toEqual([])
    expect(Object.keys(metas)).toHaveLength(folders.length)
  })

  it.each(folders.map(folder => [folder.slug, folder] as const))('%s names the folder it is in', (_slug, folder) => {
    const meta = metaOf(folder.metaFile!)
    expect({ tier: meta.tier, slug: meta.slug }).toEqual({ tier: folder.tier, slug: folder.slug })
    expect(basename(folder.metaFile!)).toBe(`${meta.name}.meta.ts`)
  })

  it.each(folders.map(folder => [folder.slug, folder] as const))('%s is in the sidebar and routed', (_slug, folder) => {
    const group = NAV.find(candidate => candidate.title.toLowerCase() === folder.tier)
    expect(group?.items.map(item => item.to)).toContain(`/components/${folder.slug}`)
    expect(DOCS_PAGES.map(page => page.path)).toContain(`/components/${folder.slug}`)
  })

  // When to use opens the markdown page and the docs page, and its first should situation is the
  // component's "Best for" in llms.txt. At least one should and one should-not, and look-alikes
  // that name each other with the condition that decides (scripts/lib/when-to-use.mjs, the same
  // check as npm run check:rules).
  const allMetas = folders.map(folder => metaOf(folder.metaFile!))
  it.each(folders.map(folder => [folder.slug, folder] as const))('%s says when to use it and what instead', (_slug, folder) => {
    expect(whenToUseProblems(allMetas, { only: new Set([folder.slug]) })).toEqual([])
  })

  // The docs page links a look-alike by its name in kebab case (ComponentDocs.tsx componentPath).
  it.each(folders.map(folder => [folder.slug, folder] as const))('%s has its name in kebab case as its slug', (_slug, folder) => {
    const meta = metaOf(folder.metaFile!)
    expect(meta.name.replace(/([a-z0-9])([A-Z])/g, '$1-$2').toLowerCase()).toBe(meta.slug)
  })
})

describe('props tables against the real props', () => {
  it.each(folders.map(folder => [folder.slug, folder] as const))('%s', (_slug, folder) => {
    const publicNames = barrels[folder.tier][folder.slug]?.values ?? []
    expect(publicNames.length).toBeGreaterThan(0)
    const problems = checkPropsTable(metaOf(folder.metaFile!), exportsOfFolder(program, root, folder.sourceFiles), publicNames)
    expect(problems).toEqual([])
  })
})

// Variants and states, against the same type checker: every union prop has a trait, every trait's
// values equal the union, the default is first, and every value says what it is for. A value added
// in code without a meaning fails here, and so does a documented value the code no longer takes.
describe('traits against the real props', () => {
  it.each(folders.map(folder => [folder.slug, folder] as const))('%s', (_slug, folder) => {
    const publicNames = barrels[folder.tier][folder.slug]?.values ?? []
    const shapes = propShapesOfFolder(program, root, folder.sourceFiles)
    const problems = checkTraits(metaOf(folder.metaFile!), shapes, publicNames, {
      resolveTrait,
      restatesName,
      vocabularies: VOCABULARIES,
      publicTypes: barrels[folder.tier][folder.slug]?.types ?? [],
    })
    expect(problems).toEqual([])
  })
})
