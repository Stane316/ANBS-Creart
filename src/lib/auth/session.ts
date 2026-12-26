/**
 * Session et authentification — P2-B08.
 *
 * Encapsule Supabase Auth. Aucun secret n'est manipulé côté client :
 * seule la clé publique « anon » est utilisée.
 */

import { getSupabase } from '../supabase.ts'
import type { Profile, Role } from '../api/types.ts'
import { network, notConfigured, unauthorized } from '../api/errors.ts'
import { VISITOR_ROLE } from './roles.ts'

/** Utilisateur courant, ou `null` si non authentifié. */
export async function getCurrentUser(): Promise<{ id: string; email: string | null } | null> {
  const supabase = getSupabase()
  if (!supabase) return null

  const { data, error } = await supabase.auth.getUser()
  if (error || !data.user) return null

  return { id: data.user.id, email: data.user.email ?? null }
}

/** Profil de l'utilisateur courant, ou `null`. */
export async function getCurrentProfile(): Promise<Profile | null> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const user = await getCurrentUser()
  if (!user) return null

  const { data, error } = await supabase
    .from('profiles')
    .select('id, display_name, role')
    .eq('id', user.id)
    .maybeSingle()

  if (error) throw network(error.message)
  if (!data) return null

  return {
    id: data.id as string,
    displayName: (data.display_name as string | null) ?? null,
    role: data.role as Role,
  }
}

/** Rôle effectif : `visitor` si non authentifié. */
export async function getCurrentRole(): Promise<Role> {
  const profile = await getCurrentProfile()
  return profile?.role ?? VISITOR_ROLE
}

/** Inscription par email et mot de passe. */
export async function signUp(email: string, password: string): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { error } = await supabase.auth.signUp({ email, password })
  if (error) throw network(error.message)
}

/** Connexion par email et mot de passe. */
export async function signIn(email: string, password: string): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw unauthorized('Email ou mot de passe incorrect.')
}

/** Déconnexion. */
export async function signOut(): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) return

  const { error } = await supabase.auth.signOut()
  if (error) throw network(error.message)
}

/** Demande de réinitialisation du mot de passe. */
export async function requestPasswordReset(email: string): Promise<void> {
  const supabase = getSupabase()
  if (!supabase) throw notConfigured('Supabase n’est pas configuré.')

  const { error } = await supabase.auth.resetPasswordForEmail(email)
  if (error) throw network(error.message)
}
