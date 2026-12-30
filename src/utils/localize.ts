import type { Language, Localizable } from '../types'

const isTranslation = (value: object): value is Record<Language, unknown> =>
  'en' in value && 'bn' in value

/** Walks through the data and swaps every { en, bn } pair for the chosen language. */
export function localize<T>(value: Localizable<T>, language: Language): T {
  const visit = (node: unknown): unknown => {
    if (node === null || typeof node !== 'object') return node
    if (Array.isArray(node)) return node.map(visit)
    if (isTranslation(node)) return visit(node[language])
    return Object.fromEntries(Object.entries(node).map(([key, child]) => [key, visit(child)]))
  }
  return visit(value) as T
}
