import { getSupabaseClient } from '../client';
import { toDataAccessError } from '../errors';
import {
  rowsToSettings,
  settingsToRows,
  type SettingsRow,
} from '../../settingsKeys';
import type { ShopSettings } from '../../../types';

/**
 * Repository des réglages.
 *
 * La table `settings` est un simple couple clé / valeur `jsonb`. La
 * correspondance avec les douze champs de `ShopSettings` vit dans
 * `src/data/settingsKeys.ts` — c'est la **seule** source de vérité, partagée
 * avec le seed SQL généré.
 */

interface SettingsDbRow {
  key: string;
  value: unknown;
}

/** Lit les réglages. Une clé absente retombe sur `fallback`. */
export async function fetchSettings(
  fallback: ShopSettings,
): Promise<ShopSettings> {
  const supabase = getSupabaseClient();

  const { data, error } = await supabase
    .from('settings')
    .select('key, value');

  if (error) {
    throw toDataAccessError(error, 'Lecture des réglages');
  }

  const rows = ((data ?? []) as SettingsDbRow[]).flatMap<SettingsRow>((row) => {
    if (typeof row.value === 'string' || typeof row.value === 'boolean') {
      return [{ key: row.key, value: row.value }];
    }
    // Un objet ou un tableau en base ne correspond à aucun champ de
    // `ShopSettings`. Il est ignoré plutôt que converti de force.
    return [];
  });

  return rowsToSettings(rows, fallback);
}

/**
 * Écrit les réglages.
 *
 * Réservé au rôle `admin` : la politique `settings_all_admin` (migration
 * 0002) refuse toute autre écriture.
 */
export async function saveSettings(settings: ShopSettings): Promise<void> {
  const supabase = getSupabaseClient();

  const rows = settingsToRows(settings).map((row) => ({
    key: row.key,
    value: row.value,
  }));

  const { error } = await supabase
    .from('settings')
    .upsert(rows, { onConflict: 'key' });

  if (error) {
    throw toDataAccessError(error, 'Écriture des réglages');
  }
}
