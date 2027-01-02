/**
 * Erreurs d'accès aux données.
 *
 * Toutes les erreurs remontées par les repositories sont des
 * `DataAccessError`. L'interface n'a donc qu'un seul type à intercepter, et
 * le mode d'origine (démo ou connecté) n'a pas à fuiter dans les composants.
 */

export type DataAccessErrorReason =
  /** La requête a été refusée par la base — droits, contrainte, schéma. */
  | 'rejected'
  /** Aucune réponse : réseau coupé, projet suspendu, mauvaise URL. */
  | 'network'
  /** La configuration publique est absente ou incomplète. */
  | 'not_configured';

export class DataAccessError extends Error {
  readonly reason: DataAccessErrorReason;

  /** Message technique d'origine, pour les journaux. Jamais affiché tel quel. */
  readonly cause?: unknown;

  /** Code d'erreur PostgreSQL, lorsqu'il est connu. */
  readonly code?: string;

  constructor(
    message: string,
    options: {
      reason: DataAccessErrorReason;
      cause?: unknown;
      code?: string;
    },
  ) {
    super(message);
    this.name = 'DataAccessError';
    this.reason = options.reason;
    this.cause = options.cause;
    this.code = options.code;
  }

  /** Libellé destiné à l'utilisateur. Jamais le message technique. */
  get userMessage(): string {
    switch (this.reason) {
      case 'network':
        return 'Connexion impossible. Vérifiez votre réseau et réessayez.';
      case 'not_configured':
        return 'Le site n’est pas connecté à sa base de données.';
      case 'rejected':
      default:
        return 'Cette action n’a pas abouti. Réessayez dans un instant.';
    }
  }
}

/**
 * Traduit une erreur Supabase en `DataAccessError`.
 *
 * Le client Supabase ne lève pas : il renvoie `{ data, error }`. Ce helper
 * normalise les deux formes.
 */
export function toDataAccessError(
  error: { message?: string; code?: string } | null | undefined,
  context: string,
): DataAccessError {
  if (!error) {
    return new DataAccessError(`${context} : erreur inconnue`, {
      reason: 'rejected',
    });
  }

  const message = error.message ?? '';

  // Les erreurs réseau de supabase-js n'ont pas de code PostgreSQL.
  const isNetwork =
    /fetch failed|network|Failed to fetch|ERR_NETWORK|timeout/i.test(message);

  return new DataAccessError(`${context} : ${message || 'erreur inconnue'}`, {
    reason: isNetwork ? 'network' : 'rejected',
    cause: error,
    code: error.code,
  });
}
