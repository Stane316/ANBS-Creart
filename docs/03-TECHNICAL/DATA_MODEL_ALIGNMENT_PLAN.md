# Plan d’alignement du modèle de données

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Décision source :** C-08 — option 2 retenue par l’utilisateur
**Statut :** **plan à valider** — aucune migration écrite, aucun fichier modifié

---

## 1. Décision enregistrée

> **C-08 — Option 2 : aligner le SQL sur le frontend.**
> Modèle d’atelier, avec finances et statuts de production.

**Conséquence :** le frontend (`src/types/index.ts`) devient la référence
fonctionnelle. Le schéma SQL doit porter les mêmes concepts.

**Point d’arrêt levé :** la connexion Supabase (C-10) peut être engagée après
C-09.

---

## 2. Principe directeur et limites

L’alignement **n’est pas symétrique**. Aligner le SQL sur le frontend ne
signifie pas détruire ce qui est meilleur dans le SQL.

| Domaine | Référence | Raison |
|---|---|---|
| Statuts, finances, attributs produit | **Frontend** | Reflète le métier artisanal réel |
| Identifiants, médias, panier | **SQL** | Plus robustes et plus sûrs |

### 2.1 Les quatre exceptions à l’alignement strict

| # | Sujet | Frontend | SQL | Décision |
|---|---|---|---|---|
| 1 | **Identifiant de catégorie** | enum `'tops' \| 'chapeaux' \| …` | `uuid` | **Ajouter `categories.code`** — le frontend garde son code, la base garde l’uuid |
| 2 | **Prix** | `price: number` obligatoire | `price_cfa` nullable | **Le frontend évolue** vers `number \| null` — Q-102 n’est pas résolu, un prix obligatoire serait faux |
| 3 | **Médias** | `images: string[]` | table `media` (droits, `alt_text`, position) | **Garder `media`** — elle porte l’information de droits, indispensable (Q-113) |
| 4 | **Panier** | `CartItem[]` sans jeton | `carts.public_token` | **Garder `public_token`** — identifiant opaque, meilleure sécurité |

> **Ces quatre exceptions doivent être validées explicitement.** Elles
> signifient que le frontend évoluera aussi, sur ces points précis.

---

## 3. Défaut bloquant découvert

**`supabase/seed.sql` ne peut pas s’exécuter.**

```sql
insert into categories (id, slug, name, description, position,
                        is_published, is_illustrative)
```

La colonne `is_illustrative` **n’existe pas** dans la table `categories`
(définie en `0001_init.sql`, lignes 51-61).

**Conséquence :** le script de démonstration échoue à la première insertion.
Le schéma et son propre seed sont incohérents.

**Correction :** ajouter `is_illustrative boolean not null default false` à
`categories`, ou retirer la colonne du seed.

**Ce défaut est indépendant de C-08** et doit être corrigé dans tous les cas.

---

## 4. Correspondance cible

### 4.1 `creations` → `Product`

| Frontend | SQL actuel | Action |
|---|---|---|
| `id` | `id uuid` | — |
| `slug` | `slug text` | — |
| `name` | `name text` | — |
| `categoryId` | `category_id uuid` | Ajouter `categories.code` |
| `shortDescription` | **absent** | **Ajouter** `short_description text` |
| `description` | `description text` | — |
| `price: number` | `price_cfa int` nullable | **Frontend → `number \| null`** |
| — | `price_is_visible` | Conserver |
| `priceNote` | **absent** | **Ajouter** `price_note text` |
| `availability` enum 3 | `is_available` bool + `quantity_available` int | **Ajouter** enum `availability_status` |
| `publicationStatus` enum 2 | `is_published` bool + `deleted_at` | **Ajouter** enum `publication_status` |
| `featured` | **absent** | **Ajouter** `featured boolean` |
| `images: string[]` | table `media` | **Conserver `media`** |
| `isDemoMedia` | `is_illustrative` | Renommer pour clarté |
| `variants` | table `variants` | Ajouter `color_hex` |
| `dimensions` | **absent** | **Ajouter** `dimensions text` |
| `materials` | **absent** | **Ajouter** `materials text` |
| `careInstructions` | **absent** | **Ajouter** `care_instructions text` |
| `leadTime` | **absent** | **Ajouter** `lead_time text` |
| `customizable` | **absent** | **Ajouter** `customizable boolean` |
| — | `kind` enum 3 | **Conserver** — information métier utile |
| `createdAt` / `updatedAt` | idem | — |

### 4.2 `requests` → `AtelierRequest`

| Frontend | SQL actuel | Action |
|---|---|---|
| `type: 'selection' \| 'personnalisee'` | `kind: 'order' \| 'personalization'` | **Remplacer l’enum** |
| `status` — 6 valeurs | `status` — 5 valeurs | **Remplacer l’enum** |
| `reference` | `public_token` | Renommer ou ajouter |
| `customerName` | `contact_name` | **Ajouter** `customer_name` |
| `customerPhone` | **absent** | **Ajouter** `customer_phone` |
| `customerEmail` | **absent** | **Ajouter** `customer_email` |
| `city` | **absent** | **Ajouter** `city` |
| `notes` | `contact_note` | Renommer |
| `items` | table `request_items` | — |
| `customDetails` | `personalization jsonb` | Renommer `custom_details` |
| `internalNotes` | **absent** | **Ajouter** `internal_notes text` |
| `financial` | **absent** | **Ajouter** `financial jsonb` |
| `isDemoSeed` | — | Ajouter `is_illustrative` |
| — | `idempotency_key` | **Conserver** — bonne pratique |
| — | `photo_consent` | **Conserver** — consentement RGPD |

### 4.3 Statuts — correspondance proposée

| Frontend (6) | SQL cible | Sens |
|---|---|---|
| `nouvelle` | `nouvelle` | Demande reçue, non traitée |
| `en_discussion` | `en_discussion` | Échange en cours |
| `confirmee` | `confirmee` | Accord sur la création |
| `en_cours` | `en_cours` | Fabrication |
| `terminee` | `terminee` | Livrée |
| `annulee` | `annulee` | Abandonnée |

> **Le frontend est plus riche que le SQL** : il distingue `en_discussion`
> et `en_cours`, absents du SQL. C’est précisément ce que l’option 2 rétablit.

### 4.4 `settings`

| Frontend | SQL | Décision |
|---|---|---|
| `ShopSettings` — 12 champs | `settings` key/value jsonb | **Conserver key/value** et documenter les clés |

Le modèle key/value est plus flexible. Il suffit de documenter les clés
attendues (`brand.name`, `brand.artisan`, `currency.code`, `whatsapp.phone`,
etc.).

---

## 5. Migrations proposées

### 5.1 `0003_align_frontend_model.sql`

```sql
-- 1. Catégories : code métier + marquage de démonstration
alter table categories
  add column code text unique,
  add column is_illustrative boolean not null default false;

-- 2. Nouveaux types énumérés
create type availability_status as enum
  ('disponible', 'sur_commande', 'limite');

create type publication_status as enum
  ('publie', 'archive');

-- 3. Créations : attributs du frontend
alter table creations
  add column short_description text,
  add column price_note text,
  add column featured boolean not null default false,
  add column dimensions text,
  add column materials text,
  add column care_instructions text,
  add column lead_time text,
  add column customizable boolean not null default false,
  add column availability availability_status not null default 'disponible',
  add column publication_status publication_status not null default 'publie';

-- 4. Variantes : couleur
alter table variants
  add column color_hex text;

-- 5. Demandes : coordonnées, notes internes, finances
alter table requests
  add column customer_name text,
  add column customer_phone text,
  add column customer_email text,
  add column city text,
  add column internal_notes text,
  add column financial jsonb not null default '{}'::jsonb,
  add column is_illustrative boolean not null default false;
```

### 5.2 `0004_replace_request_enums.sql`

La modification d’une énumération PostgreSQL exige de **recréer le type** :

```sql
-- Types existants renommés puis remplacés
alter type request_kind rename to request_kind_old;
alter type request_status rename to request_status_old;

create type request_kind as enum ('selection', 'personnalisee');
create type request_status as enum
  ('nouvelle', 'en_discussion', 'confirmee',
   'en_cours', 'terminee', 'annulee');

-- Colonnes converties
alter table requests
  alter column kind type request_kind
    using case kind::text
      when 'order'          then 'selection'::request_kind
      when 'personalization' then 'personnalisee'::request_kind
    end,
  alter column status type request_status
    using case status::text
      when 'draft'      then 'nouvelle'::request_status
      when 'submitted'  then 'en_discussion'::request_status
      when 'received'   then 'en_discussion'::request_status
      when 'confirmed'  then 'confirmee'::request_status
      when 'cancelled'  then 'annulee'::request_status
    end;

drop type request_kind_old;
drop type request_status_old;
```

> **Attention :** `ALTER TYPE` ne peut pas s’exécuter dans une transaction
> sur certaines versions. La migration doit être appliquée **hors
> transaction**, avec une fenêtre de maintenance.

### 5.3 `0005_fix_seed.sql`

Corrige le défaut de §3 et régénère des données de démonstration cohérentes
avec le nouveau modèle.

---

## 6. Changements frontend nécessaires

| Fichier | Changement |
|---|---|
| `src/types/index.ts` | `price: number \| null` + `priceIsVisible: boolean` |
| `src/types/index.ts` | `Product` : ajouter `kind`, `quantityAvailable` |
| `src/types/index.ts` | `CartItem` : ajouter `publicToken` |
| `src/types/index.ts` | `Product.images` → relation `media` |
| `src/data/seed.ts` | Aligner sur les nouveaux types |
| `src/services/storageAdapter.ts` | Gérer le prix nullable |

**Aucun de ces changements n’est appliqué.** Ils sont listés pour
l’estimation.

---

## 7. Ordre d’exécution proposé

| # | Étape | Livrable | Validation |
|---|---|---|---|
| 1 | Corriger `seed.sql` | `0005_fix_seed.sql` | Humaine |
| 2 | Écrire `0003` et `0004` | Migrations | Humaine |
| 3 | Mettre à jour les types frontend | `src/types/index.ts` | Humaine |
| 4 | Écrire des tests de contrat | Tests SQL ↔ TS | Humaine |
| 5 | Créer le client Supabase | `src/data/supabase/` | Humaine |
| 6 | Écrire l’adaptateur connecté | `StoreAdapter` | Humaine |

**Chaque étape est validée séparément.**

---

## 8. Risques et précautions

| Risque | Gravité | Précaution |
|---|---|---|
| Modification d’énumérations | **Élevé** | Fenêtre de maintenance ; sauvegarde préalable |
| Perte de données existantes | Élevé | Sauvegarde avant migration |
| Divergence frontend / SQL pendant la transition | Moyen | Tests de contrat |
| `price` nullable non géré côté UI | Moyen | Affichage conditionnel |
| RLS à recréer après changement d’enum | Moyen | Vérifier les 30 politiques |

**Aucune donnée de production n’existe** — le risque de perte est donc
limité au contenu de démonstration.

---

## 9. Validation demandée

| # | Question |
|---|---|
| 1 | **Validez-vous les quatre exceptions** de §2.1 (identifiants, prix, médias, panier) ? |
| 2 | **Validez-vous la correspondance des statuts** de §4.3 ? |
| 3 | **Validez-vous l’ordre d’exécution** de §7 ? |
| 4 | **Autorisez-vous l’écriture des migrations** `0003`, `0004`, `0005` ? |

> **Aucune migration n’a été écrite.** Ce document est un plan, pas une
> application.

---

## 10. Sources

- `src/types/index.ts` — référence fonctionnelle retenue
- `supabase/migrations/0001_init.sql` — schéma actuel
- `supabase/migrations/0002_rls.sql` — politiques RLS
- `supabase/seed.sql` — défaut de §3
- [`CONSOLIDATION_AUDIT.md`](CONSOLIDATION_AUDIT.md) §C — divergences documentées
