import { useMemo, useState } from 'react'
import {
  buildMessage,
  buildWhatsAppUrl,
  EMPTY_STATE,
  isFilled,
  isReady,
  missingRequiredFields,
  PERSONALIZATION_FIELDS,
  type PersonalizationState,
  prepareLines,
} from '../../domain/personalization'
import { findLot, LOTS } from '../../domain/catalog'

/** Destinataire de la demande — jamais codé en dur (Q-607). */
const DESTINATION = import.meta.env.VITE_WHATSAPP_DESTINATION as
  | string
  | undefined

/**
 * Formulaire de personnalisation.
 *
 * Aucune saisie n'est enregistrée : le serveur n'est pas encore en place
 * et l'enregistrement de la demande reste ouvert (Q-205 / Q-503).
 * Le message est préparé localement, puis copié ou ouvert dans WhatsApp.
 */
export function PersonalizationForm() {
  const [state, setState] = useState<PersonalizationState>(EMPTY_STATE)
  const [submitted, setSubmitted] = useState(false)
  const [copyState, setCopyState] = useState<'idle' | 'copied' | 'error'>('idle')

  const missing = useMemo(() => missingRequiredFields(state.values), [state.values])
  const ready = isReady(state.values)
  const lotLabel = findLot(state.lot)?.label ?? ''
  const message = useMemo(() => buildMessage(state, lotLabel), [state, lotLabel])
  const whatsappUrl = useMemo(
    () => buildWhatsAppUrl(DESTINATION, message),
    [message],
  )

  function setValue(id: string, value: string) {
    setState((current) => ({
      ...current,
      values: { ...current.values, [id]: value },
    }))
  }

  /**
   * Copie le message dans le presse-papier et confirme le résultat.
   *
   * Sans ce retour, la personne ne sait pas si l'action a abouti —
   * surtout quand l'API presse-papier est indisponible (contexte non
   * sécurisé, permission refusée).
   */
  async function copyMessage() {
    if (!navigator.clipboard) {
      setCopyState('error')
      return
    }

    try {
      await navigator.clipboard.writeText(message)
      setCopyState('copied')
      window.setTimeout(() => setCopyState('idle'), 2000)
    } catch {
      setCopyState('error')
    }
  }

  return (
    <form
      noValidate
      onSubmit={(event) => {
        event.preventDefault()
        setSubmitted(true)
      }}
    >
      <fieldset className="border-0 p-0">
        <legend className="text-sm font-medium uppercase tracking-widest text-[var(--creart-ink-muted)]">
          Votre demande
        </legend>

        <div className="mt-6 grid gap-6">
          {PERSONALIZATION_FIELDS.map((field) => {
            const isMissing = submitted && field.required && !isFilled(state.values[field.id])

            return (
              <div key={field.id}>
                <label
                  htmlFor={`champ-${field.id}`}
                  className="block text-sm font-medium"
                >
                  {field.label}
                  {field.required ? (
                    <span className="ml-2 text-xs text-[var(--creart-thread)]">
                      obligatoire
                    </span>
                  ) : (
                    <span className="ml-2 text-xs text-[var(--creart-ink-muted)]">
                      facultatif
                    </span>
                  )}
                </label>

                {field.type === 'choice' ? (
                  <select
                    id={`champ-${field.id}`}
                    name={field.id}
                    value={state.values[field.id] ?? ''}
                    onChange={(event) => setValue(field.id, event.target.value)}
                    aria-invalid={isMissing || undefined}
                    aria-describedby={isMissing ? `erreur-${field.id}` : undefined}
                    className="mt-2 w-full rounded-[var(--creart-radius)] border border-[var(--creart-line)] bg-[var(--creart-surface)] px-3 py-2"
                  >
                    <option value="">Choisir…</option>
                    {field.options?.map((option) => (
                      <option key={option.id} value={option.id}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <textarea
                    id={`champ-${field.id}`}
                    name={field.id}
                    rows={field.id === 'remarques' ? 3 : 1}
                    value={state.values[field.id] ?? ''}
                    onChange={(event) => setValue(field.id, event.target.value)}
                    aria-invalid={isMissing || undefined}
                    aria-describedby={isMissing ? `erreur-${field.id}` : undefined}
                    className="mt-2 w-full rounded-[var(--creart-radius)] border border-[var(--creart-line)] bg-[var(--creart-surface)] px-3 py-2"
                  />
                )}

                {isMissing ? (
                  <p
                    id={`erreur-${field.id}`}
                    className="mt-2 text-sm text-[var(--creart-thread)]"
                  >
                    {field.label} est obligatoire pour préparer la demande.
                  </p>
                ) : null}
              </div>
            )
          })}

          <div>
            <label
              htmlFor="champ-lot"
              className="block text-sm font-medium"
            >
              Lot de disponibilité
              <span className="ml-2 text-xs text-[var(--creart-ink-muted)]">
                facultatif
              </span>
            </label>
            <select
              id="champ-lot"
              name="lot"
              value={state.lot}
              onChange={(event) =>
                setState((current) => ({ ...current, lot: event.target.value }))
              }
              className="mt-2 w-full rounded-[var(--creart-radius)] border border-[var(--creart-line)] bg-[var(--creart-surface)] px-3 py-2"
            >
              <option value="">Aucun lot choisi</option>
              {LOTS.map((lot) => (
                <option key={lot.id} value={lot.id}>
                  {lot.label}
                </option>
              ))}
            </select>
            <p className="mt-2 text-sm text-[var(--creart-ink-muted)]">
              Les lots affichés sont des exemples de démonstration : aucun lot
              réel n’est encore publié.
            </p>
          </div>
        </div>
      </fieldset>

      <div className="mt-8 flex flex-wrap items-center gap-4">
        <button
          type="submit"
          className="rounded-[var(--creart-radius)] bg-[var(--creart-ink)] px-6 py-2 text-[var(--creart-paper)]"
        >
          Préparer ma demande
        </button>

        <p aria-live="polite" className="text-sm text-[var(--creart-ink-muted)]">
          {submitted
            ? missing.length > 0
              ? `${missing.length} champ${missing.length > 1 ? 's' : ''} obligatoire${missing.length > 1 ? 's' : ''} à compléter.`
              : 'Votre demande est prête à être copiée.'
            : 'Complétez la couleur et le type de personnalisation pour continuer.'}
        </p>
      </div>

      {submitted && ready ? (
        <section
          aria-labelledby="recapitulatif-titre"
          className="mt-10 border-t border-[var(--creart-line)] pt-8"
        >
          <h2
            id="recapitulatif-titre"
            className="text-xl"
          >
            Récapitulatif de votre demande
          </h2>

          <dl className="mt-6 grid gap-3">
            {prepareLines(state).map((line) => (
              <div key={line.label} className="grid gap-1 sm:grid-cols-[12rem_1fr]">
                <dt className="text-sm text-[var(--creart-ink-muted)]">{line.label}</dt>
                <dd className="m-0">{line.value}</dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 text-lg">Message prêt à envoyer</h3>
          <pre className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-[var(--creart-radius)] border border-[var(--creart-line)] bg-[var(--creart-surface)] p-4 text-sm">
            {message}
          </pre>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={() => {
                void copyMessage()
              }}
              className="rounded-[var(--creart-radius)] border border-[var(--creart-line)] px-5 py-2"
            >
              {copyState === 'copied'
                ? 'Copié'
                : copyState === 'error'
                  ? 'Copie impossible'
                  : 'Copier le texte'}
            </button>

            <span aria-live="polite" className="visually-hidden">
              {copyState === 'copied'
                ? 'Le message a été copié dans le presse-papier.'
                : copyState === 'error'
                  ? 'La copie a échoué. Sélectionnez le texte du message pour le copier manuellement.'
                  : ''}
            </span>

            {whatsappUrl ? (
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[var(--creart-radius)] bg-[var(--creart-ink)] px-5 py-2 text-[var(--creart-paper)]"
              >
                Ouvrir dans WhatsApp
              </a>
            ) : (
              <p className="text-sm text-[var(--creart-ink-muted)]">
                Le lien WhatsApp n’est pas encore configuré. Copiez le texte et
                envoyez-le depuis votre application de messagerie.
              </p>
            )}
          </div>
        </section>
      ) : null}
    </form>
  )
}
