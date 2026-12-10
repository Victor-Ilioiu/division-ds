/** Mirrors combos.d.mts: a hand-written declaration of what `src/**` imports from keyboard.mjs. The
 *  docs page renders a component's keyboard with these, and meta.test.ts runs the gate. */
import type { Keyboard } from '../../src/components/docs/meta'

export const MODIFIERS: readonly string[]
export const KEYBOARD_INTRO: string
export const NO_KEYBOARD_INTRO: string
export function keyNameProblems(key: string): string[]
export function restatesKey(does: string, key: string, names?: string[]): boolean
export function keyboardProblems(
  meta: { slug: string; name: string; title: string; keyboard?: Keyboard | unknown },
  focusable?: string | null
): string[]
export function focusableReason(source: string, focusableExports?: Set<string>): string | null
export function exportedComponents(source: string): string[]
export function focusableBySlug(folders: Array<{ slug: string; source: string }>): Record<string, string | null>
export function keyboardLines(keyboard: Keyboard): string[]
export function keyboardList(keyboard: Keyboard): string[]
