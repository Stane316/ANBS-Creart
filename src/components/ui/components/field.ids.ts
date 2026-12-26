/**
 * Identifiants dérivés d'un champ.
 *
 * Ils sont calculés de façon déterministe pour que le contrôle, son
 * aide et son erreur puissent se référencer mutuellement sans
 * `useId` partagé entre plusieurs composants.
 */

/** Identifiant du texte d'aide associé au champ. */
export function fieldHintId(id: string): string {
  return `${id}-aide`
}

/** Identifiant du message d'erreur associé au champ. */
export function fieldErrorId(id: string): string {
  return `${id}-erreur`
}

/**
 * Valeur de `aria-describedby` pour un champ.
 *
 * Retourne `undefined` quand rien n'est décrit : un attribut vide
 * serait pire que son absence.
 */
export function fieldDescribedBy(
  id: string,
  options: { hasHint?: boolean; hasError?: boolean },
): string | undefined {
  const ids: string[] = []

  if (options.hasHint) ids.push(fieldHintId(id))
  if (options.hasError) ids.push(fieldErrorId(id))

  return ids.length > 0 ? ids.join(' ') : undefined
}
