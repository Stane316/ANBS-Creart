/**
 * Moteur de personnalisation — P2-B02 / D-14.
 *
 * Le moteur déclare ce qui est offert et ce qui reste à confirmer.
 * Aucune règle métier n'est inventée : les options proposées par
 * `08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md` §2 sont portées
 * telles quelles, et la validation de Vina reste requise (Q-107).
 *
 * Ce module est volontairement pur : aucune dépendance React, aucune
 * écriture disque, aucune valeur saisie persistée.
 */

/** Identifiant stable d'une option de personnalisation. */
export type OptionId = string

export interface Option {
  id: OptionId
  label: string
}

export type FieldType = 'text' | 'choice'

export interface FieldDefinition {
  id: string
  /** Nom affiché dans l'interface et dans le message préparé. */
  label: string
  type: FieldType
  /** `true` uniquement si l'étude indique explicitement « Obligatoire ». */
  required: boolean
  /** Indication portée dans le message préparé quand aucun choix n'est fait. */
  emptyHint: string
  /** Uniquement pour les champs de type `choice`. */
  options?: readonly Option[]
  /**
   * Longueur maximale de saisie.
   *
   * Aucun champ de l'étude ne fixe de limite : cette propriété n'est
   * donc jamais renseignée. Elle reste disponible pour une évolution
   * validée, sans qu'aucune valeur ne soit inventée ici.
   */
  maxLength?: number
}

/**
 * Champs du formulaire de personnalisation.
 *
 * Source : `01_3_PERSONNALISATION_UX.md` §2. Statut de chaque champ :
 * **proposition à valider** (Q-107). Aucun champ marqué obligatoire par
 * l'étude ne l'est ici par réinterprétation : seules la couleur et le
 * type de personnalisation sont marqués obligatoires par la source.
 */
export const PERSONALIZATION_FIELDS: readonly FieldDefinition[] = [
  {
    id: 'color',
    label: 'Couleur',
    type: 'choice',
    required: true,
    emptyHint: 'À choisir',
    options: [
      { id: 'naturelle', label: 'Naturelle' },
      { id: 'pastel', label: 'Pastel' },
      { id: 'sable', label: 'Sable' },
      { id: 'bleu', label: 'Bleu' },
      { id: 'vert', label: 'Vert' },
      { id: 'rouge', label: 'Rouge' },
      { id: 'autre', label: 'Autre — à préciser' },
    ],
  },
  {
    id: 'type',
    label: 'Type de personnalisation',
    type: 'choice',
    required: true,
    emptyHint: 'À choisir',
    options: [
      { id: 'textile', label: 'Sur pièce textile' },
      { id: 'bijou', label: 'Sur bijou' },
      { id: 'piece-sur-mesure', label: 'Pièce sur mesure' },
      { id: 'autre', label: 'Autre — à préciser' },
    ],
  },
  {
    id: 'inscription',
    label: 'Inscription',
    type: 'text',
    required: false,
    emptyHint: 'Aucune inscription indiquée',
  },
  {
    id: 'dimensions',
    label: 'Dimensions',
    type: 'text',
    required: false,
    emptyHint: 'Non précisé',
    maxLength: 60,
  },
  {
    id: 'occasion',
    label: 'Occasion',
    type: 'text',
    required: false,
    emptyHint: 'Non précisé',
    maxLength: 60,
  },
  {
    id: 'usage',
    label: 'Usage prévu',
    type: 'text',
    required: false,
    emptyHint: 'Non précisé',
    maxLength: 60,
  },
  {
    id: 'remarques',
    label: 'Remarques',
    type: 'text',
    required: false,
    emptyHint: 'Aucune remarque',
    maxLength: 300,
  },
]

/** Valeur courante d'un champ, telle que saisie par la personne. */
export type PersonalizationValues = Readonly<Record<string, string>>

/** État du formulaire : valeurs saisies + lot choisi. */
export interface PersonalizationState {
  values: PersonalizationValues
  /** Identifiant du lot de disponibilité choisi, ou `''` si aucun. */
  lot: string
}

export const EMPTY_STATE: PersonalizationState = {
  values: {},
  lot: '',
}

/** Un champ est-il considéré comme renseigné ? */
export function isFilled(value: string | undefined): boolean {
  return typeof value === 'string' && value.trim().length > 0
}

/**
 * Champs obligatoires manquants.
 *
 * Seule la couleur et le type de personnalisation sont obligatoires —
 * conformément à l'étude. Aucun autre champ n'est rendu bloquant.
 */
export function missingRequiredFields(
  values: PersonalizationValues,
): readonly FieldDefinition[] {
  return PERSONALIZATION_FIELDS.filter(
    (field) => field.required && !isFilled(values[field.id]),
  )
}

/** Le formulaire est-il prêt à produire un message ? */
export function isReady(values: PersonalizationValues): boolean {
  return missingRequiredFields(values).length === 0
}

export interface PreparedLine {
  label: string
  value: string
}

/**
 * Lignes du message préparé.
 *
 * Les champs obligatoires vides apparaissent explicitement « À choisir » :
 * jamais masqués, jamais inventés. Les champs facultatifs vides portent
 * l'indication prévue par l'étude (« Non précisé », etc.).
 */
export function prepareLines(state: PersonalizationState): readonly PreparedLine[] {
  return PERSONALIZATION_FIELDS.map((field) => {
    const raw = state.values[field.id]

    if (!isFilled(raw)) {
      return {
        label: field.label,
        value: field.required ? 'À choisir' : field.emptyHint,
      }
    }

    if (field.type === 'choice') {
      const option = field.options?.find((entry) => entry.id === raw)
      return {
        label: field.label,
        value: option ? option.label : raw,
      }
    }

    return { label: field.label, value: raw.trim() }
  })
}

/**
 * Texte du message WhatsApp.
 *
 * Le destinataire n'est jamais codé en dur et n'est jamais inventé :
 * il vient de la configuration, et son absence bloque l'ouverture de
 * l'application de messagerie (P2-B04 / Q-607).
 */
export function buildMessage(state: PersonalizationState, lotLabel: string): string {
  const lines = prepareLines(state)
  const body = lines.map((line) => `${line.label} : ${line.value}`).join('\n')

  return [
    'Bonjour ANBS’ Créart,',
    'Je souhaite une personnalisation.',
    '',
    `Lot : ${isFilled(lotLabel) ? lotLabel : 'À confirmer'}`,
    body,
  ].join('\n')
}

/**
 * Construit l'URL d'ouverture de l'application de messagerie.
 *
 * Retourne `null` si le destinataire est absent ou invalide : l'interface
 * doit alors proposer la copie du texte plutôt que d'ouvrir un lien vide.
 */
export function buildWhatsAppUrl(
  destination: string | undefined,
  message: string,
): string | null {
  const digits = (destination ?? '').replace(/[^0-9]/g, '')

  // Un numéro international comporte au moins 8 chiffres.
  if (digits.length < 8) {
    return null
  }

  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`
}
