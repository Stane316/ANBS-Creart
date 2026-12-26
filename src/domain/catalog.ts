/**
 * Lots de disponibilité — P2-B05, §3.
 *
 * ⚠️  CONTENU DE DÉMONSTRATION NON VALIDÉ.
 *
 * Aucun lot réellement publié n'existe dans le dépôt. Les entrées
 * ci-dessous servent uniquement à rendre le formulaire testable de bout
 * en bout. Elles ne doivent jamais être présentées comme des lots
 * disponibles, ne contiennent aucun prix, aucune quantité et aucun
 * statut de disponibilité réel (Q-108).
 *
 * Le remplacement par les lots réels relève de l'administration
 * (P2-B06), qui n'est pas encore implémentée.
 */

export interface Lot {
  id: string
  /** Libellé affiché — ne contient pas de prix ni de quantité. */
  label: string
  /** Marque le contenu comme non publiable. */
  illustrative: true
}

export const LOTS: readonly Lot[] = [
  {
    id: 'lot-demo-a',
    label: 'Lot de démonstration A',
    illustrative: true,
  },
  {
    id: 'lot-demo-b',
    label: 'Lot de démonstration B',
    illustrative: true,
  },
  {
    id: 'lot-demo-c',
    label: 'Lot de démonstration C',
    illustrative: true,
  },
]

export function findLot(id: string): Lot | undefined {
  return LOTS.find((lot) => lot.id === id)
}
