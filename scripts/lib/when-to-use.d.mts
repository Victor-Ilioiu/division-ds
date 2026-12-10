/** Mirrors rules.d.mts: a hand-written declaration of what `src/**` imports from when-to-use.mjs.
 *  The docs page renders the "When to use" section with these, and meta.test.ts runs the gate. */
import type { Alternative, ComponentMeta, WhenToUseItem } from '../../src/components/docs/meta'

type WithWhenToUse = { whenToUse: WhenToUseItem[]; alternatives?: Alternative[] }

export const WHEN_LEVELS: readonly ['should', 'should-not']
export const WHEN_TO_USE_INTRO: string
export function alternativeSentence(alternative: Alternative, name?: string): string
export function bestFor(entry: WithWhenToUse): string
export function notFor(entry: WithWhenToUse): string
export function namedComponents(meta: WithWhenToUse): string[]
export function whenToUseMarkdown(entry: WithWhenToUse, link?: (name: string) => string): string[]
export function whenToUseLines(entry: WithWhenToUse): string[]
export function whenToUseProblems(metas: ComponentMeta[], options?: { only?: Set<string> }): string[]
