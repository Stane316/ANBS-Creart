import type { ShopSettings } from '../types';

/**
 * Correspondance entre les champs de `ShopSettings` (frontend) et les clés
 * de la table `settings` (modèle clé / valeur `jsonb`).
 *
 * Cette constante est la **source unique de vérité**. Le seed SQL et le futur
 * client Supabase doivent tous deux s'y référer — jamais réinventer les noms
 * de clés.
 *
 * Décision du propriétaire, 26/12/2026 (point 12 du bilan de la vague 3) :
 * « constante TypeScript pour l'insertion dans le site ».
 *
 * Le `satisfies` garantit à la compilation que **les douze champs sont tous
 * couverts**. Ajouter un champ à `ShopSettings` sans l'ajouter ici provoque
 * une erreur de `tsc --noEmit`.
 */
export const SHOP_SETTINGS_KEYS = {
  brandName: 'brand.name',
  artisanName: 'brand.artisan',
  currencyCode: 'currency.code',
  currencyLabel: 'currency.label',
  whatsappPhone: 'whatsapp.phone',
  whatsappDisplay: 'whatsapp.display',
  instagramHandle: 'social.instagram',
  locationLabel: 'location.label',
  deliveryZones: 'delivery.zones',
  depositNotice: 'notice.deposit',
  leadTimeNotice: 'notice.leadTime',
  isConfiguredForProduction: 'deployment.productionReady',
} as const satisfies Record<keyof ShopSettings, string>;

/** Une ligne de la table `settings`, telle que stockée en base. */
export interface SettingsRow {
  key: string;
  value: string | boolean;
}

/**
 * Convertit un `ShopSettings` en lignes `settings`, prêtes à être insérées.
 *
 * Les valeurs booléennes sont conservées telles quelles : la colonne `value`
 * est un `jsonb`, un booléen y est un type valide.
 */
export function settingsToRows(settings: ShopSettings): SettingsRow[] {
  return (
    Object.entries(SHOP_SETTINGS_KEYS) as [keyof ShopSettings, string][]
  ).map(([field, key]) => ({ key, value: settings[field] }));
}

/**
 * Liste des douze clés attendues, dans l'ordre de déclaration.
 *
 * Sert à générer le seed SQL et à vérifier qu'aucune clé ne manque.
 */
export const SHOP_SETTINGS_KEY_LIST: readonly string[] =
  Object.values(SHOP_SETTINGS_KEYS);

/**
 * Reconstruit un `ShopSettings` à partir des lignes de la table `settings`.
 *
 * Une clé absente ou de mauvais type retombe sur `fallback` plutôt que de
 * produire une valeur `undefined` qui casserait l'affichage. C'est volontaire :
 * un réglage manquant doit dégrader l'interface, pas la faire planter.
 */
export function rowsToSettings(
  rows: readonly SettingsRow[],
  fallback: ShopSettings,
): ShopSettings {
  const byKey = new Map(rows.map((row) => [row.key, row.value]));

  const readString = (
    field: Exclude<keyof ShopSettings, 'isConfiguredForProduction'>,
  ): string => {
    const value = byKey.get(SHOP_SETTINGS_KEYS[field]);
    return typeof value === 'string' ? value : fallback[field];
  };

  const rawFlag = byKey.get(SHOP_SETTINGS_KEYS.isConfiguredForProduction);

  return {
    brandName: readString('brandName'),
    artisanName: readString('artisanName'),
    currencyCode: readString('currencyCode'),
    currencyLabel: readString('currencyLabel'),
    whatsappPhone: readString('whatsappPhone'),
    whatsappDisplay: readString('whatsappDisplay'),
    instagramHandle: readString('instagramHandle'),
    locationLabel: readString('locationLabel'),
    deliveryZones: readString('deliveryZones'),
    depositNotice: readString('depositNotice'),
    leadTimeNotice: readString('leadTimeNotice'),
    isConfiguredForProduction:
      typeof rawFlag === 'boolean'
        ? rawFlag
        : fallback.isConfiguredForProduction,
  };
}
