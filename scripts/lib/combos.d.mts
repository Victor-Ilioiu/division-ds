/** Mirrors rules.d.mts: a hand-written declaration of what `src/**` imports from combos.mjs. The
 *  docs page renders a component's combinations with these. */
import type { Combo, ComboEnforcement } from '../../src/components/docs/meta'

export const ENFORCEMENT: readonly ComboEnforcement[]
export const COMBOS_INTRO: string
export const ENFORCED_SENTENCE: Readonly<Record<ComboEnforcement, string>>
export function targetCode(target: string): string
export function comboTitle(combo: Pick<Combo, 'subject' | 'items'>): string
export function comboProblems(slug: string, combos: unknown, traits: unknown[], name?: string): string[]
