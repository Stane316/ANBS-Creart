# Guide d’application des migrations Supabase

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Concerne :** migrations `0003` à `0007`
**Statut :** **prêt à exécuter — non exécuté**

---

## 0. Ce que ce guide résout

Le propriétaire a demandé **un guide complet pour exécuter tout en même
temps**, plutôt qu’une procédure séquentielle à refaire cinq fois.

**C’est ce que fait `scripts/apply-migrations.sh` : une seule commande.**

Mais une contrainte technique empêche un vrai « tout en une fois » :

> **La migration `0004` ne peut pas s’exécuter dans une transaction.**
> PostgreSQL interdit `create type ... as enum` dans un bloc transactionnel.

Le script gère cela automatiquement. Vous n’avez rien à faire de spécial —
sauf **ne jamais** ajouter `--single-transaction` ou `-1` vous-même.

---

## 1. Prérequis

### 1.1 Un projet Supabase

| Étape | Où |
|---|---|
| Créer le projet | `supabase.com` → New project |
| Choisir une région proche | Idéalement `eu-west-3` (Paris) |
| Noter le mot de passe de la base | Affiché **une seule fois** |

### 1.2 Les deux clés

Supabase expose deux clés. **Elles n’ont pas le même statut de sécurité.**

| Clé | Où la trouver | Usage | Exposition |
|---|---|---|---|
| **`anon` / `public`** | Project Settings → API | Côté navigateur | **Publique** — elle est dans le bundle JS |
| **`service_role`** | Project Settings → API | Côté serveur uniquement | **SECRÈTE** — contourne toute la RLS |

> ### ⚠️ La clé `service_role` ne doit JAMAIS arriver dans le navigateur
>
> Elle contourne la Row Level Security. Si elle finit dans le bundle JS,
> **n’importe quel visiteur peut lire et écrire toute la base**.
>
> Dans ce projet, la clé `service_role` n’est utilisée **que** par
> `scripts/apply-migrations.sh`, en ligne de commande, côté serveur.
> Elle n’apparaît dans aucun fichier `.tsx`, `.ts` de `src/`, ni dans
> `.env` du frontend.

### 1.3 L’URL de connexion

Project Settings → Database → **Connection string**.

| Type | Port | Utilisable pour les migrations ? |
|---|---|---|
| Direct connection | `5432` | **Oui** — recommandé |
| Session pooler | `5432` | **Oui** |
| Transaction pooler | `6543` | **Non** — pgbouncer ne supporte pas certaines instructions DDL |

**Utiliser le port `5432`.**

### 1.4 Outils

```bash
psql --version    # client PostgreSQL, version 14 ou supérieure
pg_dump --version # pour la sauvegarde automatique
```

---

## 2. Ce que font les cinq migrations

| # | Fichier | Nature | Ce qu’elle change | Risque |
|---|---|---|---|---|
| 1 | `0003_align_frontend_model.sql` | Additive | 19 colonnes, 2 enums, 1 contrainte | Nul |
| 2 | `0004_replace_request_enums.sql` | **Destructive** | Recrée `request_kind` et `request_status`, convertit 2 colonnes | **Élevé** |
| 3 | `0005_rls_hardening.sql` | Droits | 3 politiques, 2 colonnes protégées, 1 déclencheur | Moyen |
| 4 | `0006_cart_items_snapshots.sql` | Additive | 3 colonnes + remplissage | Faible |
| 5 | `0007_request_constraints.sql` | Contraintes | 1 politique recréée, 1 contrainte | Faible |

**Pourquoi l’ordre est imposé :**

```text
0003 ── crée requests.financial et categories.is_illustrative
  │
  ├──> 0004 ── recrée request_status et la politique requests_update_own
  │            │
  │            └──> 0005 ── révoque des colonnes créées par 0003
  │                  │
  │                  └──> 0007 ── recrée la politique corrigée par 0004
  │                                et contraint financial créé par 0003
  │
  └──> 0006 ── indépendante, mais placée après pour garder l’ordre numérique
```

---

## 3. L’exécution — une seule commande

### 3.1 Vérification à blanc

```bash
export DATABASE_URL="postgresql://postgres.[PROJET]:[MOT_DE_PASSE]@aws-0-[REGION].pooler.supabase.com:5432/postgres"

./scripts/apply-migrations.sh --dry-run
```

Rien n’est envoyé à la base. Le script affiche ce qu’il ferait.

### 3.2 Exécution réelle

```bash
./scripts/apply-migrations.sh
```

Ce que le script fait, dans l’ordre :

1. Vérifie que `psql` existe et que `DATABASE_URL` est défini
2. Applique `0003`
3. **Crée une sauvegarde** `backup-avant-0004-<date>.sql`
4. Applique `0004` **hors transaction**
5. Applique `0005`, `0006`, `0007`
6. S’arrête à la première erreur (`ON_ERROR_STOP=1`)

### 3.3 Reprise après échec

```bash
./scripts/apply-migrations.sh --from 4
```

Reprend à la migration 4. Les trois premières sont ignorées.

> **Ne pas utiliser `--from` après un échec de `0004`.** Le schéma peut être
> partiellement converti. La seule issue propre est de restaurer la
> sauvegarde.

---

## 4. Contrôles post-application

Chaque migration contient ses propres requêtes de contrôle. Les trois
essentielles :

### 4.1 Les politiques RLS

```sql
select tablename, count(*) as politiques
  from pg_policies
 where schemaname = 'public'
 group by tablename
 order by tablename;
```

**Attendu :**

| Table | Politiques |
|---|---:|
| `audit_events` | 2 |
| `cart_items` | 5 |
| `carts` | 4 |
| `categories` | 2 |
| `creations` | 2 |
| `media` | 2 |
| `profiles` | 3 |
| `request_items` | **5** — passe de 2 à 5 |
| `requests` | 5 |
| `settings` | 1 |
| `variants` | 2 |

**Total : 33.**

### 4.2 Les colonnes protégées

```sql
select grantee
  from information_schema.role_column_grants
 where table_name = 'requests'
   and column_name in ('internal_notes', 'financial');
```

**Attendu : aucune ligne.** Si `anon` ou `authenticated` apparaît, la
protection a échoué.

### 4.3 Les nouvelles contraintes

```sql
select conname
  from pg_constraint
 where conrelid in ('requests'::regclass,
                    'creations'::regclass,
                    'cart_items'::regclass)
 order by conname;
```

**Attendu, au minimum :**

| Contrainte | Table | Rôle |
|---|---|---|
| `requests_financial_structure` | `requests` | Structure et arithmétique du jsonb |
| `creations_publication_consistency` | `creations` | Booléen et enum ne divergent pas |

### 4.4 Les énumérations

```sql
select typname, string_agg(enumlabel, ', ' order by enumsortorder) as valeurs
  from pg_type t
  join pg_enum e on e.enumtypid = t.oid
 where typname in ('request_kind', 'request_status',
                   'availability_status', 'publication_status')
 group by typname;
```

**Attendu :**

| Type | Valeurs |
|---|---|
| `request_kind` | `selection, personnalisee` |
| `request_status` | `nouvelle, en_discussion, confirmee, en_cours, terminee, annulee` |
| `availability_status` | `disponible, sur_commande, limite` |
| `publication_status` | `publie, archive` |

**Les types `*_old` ne doivent plus exister.**

---

## 5. Données de démonstration

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f supabase/seed.sql
```

Le seed insère trois catégories de démonstration, trois créations et les
douze clés de réglage. **Tout est marqué `is_illustrative = true`.**

> ⚠️ **Ne jamais exécuter ce seed en production.** Il est conçu pour rendre
> l’application testable, pas pour servir du contenu réel.

---

## 6. Si quelque chose échoue

| Étape | État probable | Action |
|---|---|---|
| `0003` | Rien n’a changé — elle est additive et atomique par instruction | Corriger, réappliquer |
| **`0004`** | **Schéma partiellement converti** | **Restaurer la sauvegarde.** Aucune autre issue propre |
| `0005` | Droits partiellement appliqués | Restaurer la sauvegarde |
| `0006` | Colonnes ajoutées, remplissage partiel | Restaurer la sauvegarde |
| `0007` | Contrainte refusée : une ligne viole la règle | Corriger la ligne, puis réappliquer |

### Restaurer

```bash
psql "$DATABASE_URL" -v ON_ERROR_STOP=1 -f backup-avant-0004-<DATE>.sql
```

> **La sauvegarde prise avant `0004` est le seul point de retour fiable.**
> C’est pourquoi le script la refuse de sauter sans `--no-backup`.

---

## 7. Après l’application

Les migrations ne suffisent pas à rendre l’application connectée. Il reste :

| # | Étape | Chantier |
|---|---|---|
| 1 | Créer le premier compte `manager` — le déclencheur ne crée que des `client` | C-10 |
| 2 | Configurer les variables d’environnement du frontend | C-10 |
| 3 | Vérifier les parcours lecture et écriture | C-11 |
| 4 | Tester la RLS avec de vrais rôles | C-11 |

### 7.1 Promouvoir un compte en manager

Le déclencheur `handle_new_user()` crée tous les profils avec le rôle
`'client'`. **Aucun chemin automatique ne peut s’auto-promouvoir** — c’est
volontaire.

```sql
-- Après s'être inscrit une fois via l'interface
update profiles
   set role = 'manager'
 where id = (select id from auth.users where email = 'votre@email');
```

---

## 8. Ce qui reste bloqué sans application

| Élément | Bloqué ? | Pourquoi |
|---|---|---|
| Écriture du client Supabase | **Non** | C’est du code, pas une exécution |
| Écriture de l’adaptateur connecté | **Non** | Idem |
| Tests unitaires | **Non** | Ils portent sur la logique pure |
| **Parcours lecture réel** | **Oui** | Exige une base peuplée |
| **Parcours écriture réel** | **Oui** | Idem |
| **Tests RLS avec rôles** | **Oui** | Idem |
| **Validation de la contrainte `?&`** | **Oui** | Idem |

> **Conséquence assumée :** la vague 4 peut être **écrite** sans base, mais
> ses critères d’acceptation 7, 8 et 9 — « parcours vérifié », « écriture
> vérifiée », « gestion d’erreurs » — **ne peuvent pas être satisfaits** dans
> cet environnement. Ils le seront à l’application.

---

## 9. Références

- `docs/consolidation/vagues/vague-03-modele-donnees.md` §7, §16
- `supabase/migrations/0003` à `0007` — chaque fichier contient son propre
  en-tête et ses requêtes de contrôle
- `docs/consolidation/suivi/journal-interventions.md`
