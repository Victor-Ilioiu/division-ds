/** Mirrors agent-docs.d.mts: a hand-written declaration of what `src/**` imports from rules.mjs.
 *  The docs page resolves a component's references to system rules with these. */
import type { Rule, RuleCheck, RuleExample, RuleLevel } from '../../src/components/docs/meta'

export type SystemRule = { id: string; level: RuleLevel; statement: string; address: string; checks?: RuleCheck[] }
export type ResolvedRule = SystemRule & { sameAs?: string; example?: RuleExample }

export const LEVELS: readonly RuleLevel[]
export const TAG: Readonly<Record<RuleLevel, string>>
export const RULES_INTRO: string
export function rulesSection(agentsMd: string): string
export function parseSystemRules(block: string): { topic: string | null; title: string; context: string; rules: SystemRule[] }[]
export function systemRuleList(
  blocks: ReturnType<typeof parseSystemRules>,
): (SystemRule & { topic: string | null; title: string })[]
export function resolveRules(slug: string, rules: Rule[], system: Map<string, SystemRule>): ResolvedRule[]
export function checksLine(checks: RuleCheck[]): string
export function withSystemChecks<T extends { id: string }>(list: T[], checksById?: Record<string, RuleCheck[]>): (T & { checks?: RuleCheck[] })[]
export function statementProblems(statement: string, level: string): string[]
export function ruleProblems(entry: string, rules: unknown[], options?: { system?: Map<string, SystemRule> }): string[]
