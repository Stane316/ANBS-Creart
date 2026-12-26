/**
 * Joint les noms de classes conditionnels.
 *
 * Volontairement simple : aucun tri de conflits (aucune dépendance
 * ajoutée pour cela). Les composants passent des classes complètes,
 * jamais de fragments construits dynamiquement — sinon Tailwind ne
 * les détecterait pas à la compilation.
 */

export type ClassValue = string | false | null | undefined

export function cn(...values: readonly ClassValue[]): string {
  return values.filter((value): value is string => Boolean(value)).join(' ')
}
