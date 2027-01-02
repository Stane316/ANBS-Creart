/**
 * Génère le bloc `insert into settings` du seed SQL à partir de
 * `SHOP_SETTINGS_KEYS` et `SEED_SETTINGS`.
 *
 * Pourquoi ce script existe : les douze clés de réglage sont définies une
 * seule fois, dans `src/data/settingsKeys.ts`. Le SQL est **dérivé**, jamais
 * réécrit à la main — donc impossible à faire dériver.
 *
 * Usage :
 *   npm run seed:settings          # affiche le SQL sur la sortie standard
 *   npm run seed:settings -- --check  # vérifie que supabase/seed.sql est à jour
 */
import { readFileSync } from 'node:fs';
import { settingsToRows } from '../src/data/settingsKeys';
import { SEED_SETTINGS } from '../src/data/seed';

const BEGIN = '-- >>> settings : début du bloc généré';
const END = '-- <<< settings : fin du bloc généré';

function escapeSqlString(value: string): string {
  return value.replace(/'/g, "''");
}

/** Rend une valeur TypeScript en littéral jsonb. */
function toJsonbLiteral(value: string | boolean): string {
  if (typeof value === 'boolean') {
    // La colonne `value` est un jsonb : le littéral texte 'true' y est
    // converti en booléen JSON, pas en chaîne.
    return `'${String(value)}'`;
  }
  return `'"${escapeSqlString(value)}"'`;
}

export function renderSettingsSql(): string {
  const rows = settingsToRows(SEED_SETTINGS);

  // Aucun point-virgule après la dernière valeur : la clause `on conflict`
  // fait partie de la même instruction INSERT.
  const body = rows
    .map((row, index) => {
      const separator = index === rows.length - 1 ? '' : ',';
      return `  ('${row.key}', ${toJsonbLiteral(row.value)})${separator}`;
    })
    .join('\n');

  return [
    BEGIN,
    '-- Généré par `npm run seed:settings`. Ne pas éditer à la main.',
    '',
    'insert into settings (key, value)',
    'values',
    body,
    'on conflict (key) do update set value = excluded.value;',
    '',
    END,
  ].join('\n');
}

function main(): void {
  const checkOnly = process.argv.includes('--check');
  const sql = renderSettingsSql();

  if (!checkOnly) {
    process.stdout.write(`${sql}\n`);
    return;
  }

  const seedPath = new URL('../supabase/seed.sql', import.meta.url);
  const seed = readFileSync(seedPath, 'utf8');
  const begin = seed.indexOf(BEGIN);
  const end = seed.indexOf(END);

  if (begin === -1 || end === -1) {
    console.error(
      `supabase/seed.sql ne contient pas les balises ${BEGIN} / ${END}`,
    );
    process.exit(1);
  }

  const current = seed.slice(begin, end + END.length).trim();
  if (current !== sql.trim()) {
    console.error(
      'supabase/seed.sql est désynchronisé de src/data/settingsKeys.ts.\n' +
        'Relancer : npm run seed:settings',
    );
    process.exit(1);
  }

  console.log('supabase/seed.sql est synchronisé avec settingsKeys.ts');
}

main();
