import type { Program } from 'typescript'
import type { ComponentMeta, Tier } from '../../src/components/docs/meta'

export const REPO_ROOT: string
export const TIERS: Tier[]
export const NOT_OFFERED: string
export type ComponentFolder = { tier: Tier; slug: string; dir: string; metaFile?: string; sourceFiles: string[] }
export type FolderExports = {
  components: Record<string, { all: string[]; own: string[] }>
  types: Record<string, string[]>
}
export function componentFolders(root: string): ComponentFolder[]
export function createProgram(root: string): Program
export function publicExports(
  root: string,
  tier: Tier
): Record<string, { values: string[]; types: string[]; from: string[] }>
export function exportsOfFolder(program: Program, root: string, sourceFiles: string[]): FolderExports
export function parseRowName(name: string): { rest?: true; call?: string; props?: string[]; part?: string }
export function resolvePart(
  part: string,
  componentName: string,
  folderExports: FolderExports
): { kind: 'component' | 'type'; name: string } | undefined
export function checkPropsTable(meta: ComponentMeta, folderExports: FolderExports, publicNames: string[]): string[]
export type PropShape = { kind: 'boolean' | 'other'; own: boolean } | { kind: 'enum'; values: string[]; own: boolean }
export function literalShape(checker: import('typescript').TypeChecker, type: import('typescript').Type): Omit<PropShape, 'own'>
export function propShapesOfFolder(program: Program, root: string, sourceFiles: string[]): Record<string, Record<string, PropShape>>
export const BEHAVIOUR_ONLY: Record<string, string>
export function checkTraits(
  meta: ComponentMeta,
  shapes: Record<string, Record<string, PropShape>>,
  publicNames: string[],
  helpers: {
    resolveTrait: typeof import('../../src/components/docs/traits').resolveTrait
    restatesName: typeof import('../../src/components/docs/traits').restatesName
    vocabularies: typeof import('../../src/components/docs/traits').VOCABULARIES
    publicTypes?: string[]
  }
): string[]
