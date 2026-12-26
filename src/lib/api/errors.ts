/**
 * Erreurs typées de la couche API — P2-B16.
 *
 * Toutes les erreurs exposent un code stable et un message lisible.
 * Aucun détail technique (pile, requête SQL) n'est exposé à l'interface.
 */

export type ApiErrorCode =
  | 'not_configured'
  | 'unauthorized'
  | 'forbidden'
  | 'not_found'
  | 'validation'
  | 'conflict'
  | 'network'
  | 'unknown'

export class ApiError extends Error {
  readonly code: ApiErrorCode
  readonly details?: string

  constructor(code: ApiErrorCode, message: string, details?: string) {
    super(message)
    this.name = 'ApiError'
    this.code = code
    this.details = details
  }
}

export function notConfigured(message: string): ApiError {
  return new ApiError('not_configured', message)
}

export function unauthorized(message = 'Authentification requise.'): ApiError {
  return new ApiError('unauthorized', message)
}

export function forbidden(message = 'Action non autorisée.'): ApiError {
  return new ApiError('forbidden', message)
}

export function notFound(message = 'Ressource introuvable.'): ApiError {
  return new ApiError('not_found', message)
}

export function validation(message: string, details?: string): ApiError {
  return new ApiError('validation', message, details)
}

export function conflict(message: string): ApiError {
  return new ApiError('conflict', message)
}

export function network(message = 'Connexion impossible.'): ApiError {
  return new ApiError('network', message)
}

export function unknown(message = 'Erreur inattendue.', details?: string): ApiError {
  return new ApiError('unknown', message, details)
}
