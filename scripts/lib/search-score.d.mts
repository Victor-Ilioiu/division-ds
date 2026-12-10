export function words(text: string): string[]
export function scorer(query: string): (title: string, body: string, props?: string, propNames?: string) => number
export function nameBonus(query: string, names: readonly string[]): number
