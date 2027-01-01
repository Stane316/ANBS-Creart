-- ANBS' Créart — Alignement du schéma sur le modèle frontend
-- C-08 — Option 2 (ADR-001) : le frontend est la référence fonctionnelle
--
-- Cette migration est ADDITIVE : elle n'ajoute que des colonnes, des types
-- et une contrainte. Elle ne supprime aucune colonne et ne modifie aucune
-- valeur existante autrement que par un remplissage documenté (§4).
--
-- Elle corrige au passage le défaut connu de `supabase/seed.sql` : ce
-- fichier insère `categories.is_illustrative`, colonne absente de
-- `0001_init.sql`. La colonne est créée ci-dessous (§1), le seed devient
-- donc exécutable sans modification.
--
-- Ordre : 0003 puis 0004. Les deux sont indépendantes l'une de l'autre,
-- mais 0004 doit être appliquée HORS TRANSACTION (voir son en-tête).
--
-- ⚠️  AUCUNE APPLICATION RÉELLE SANS VALIDATION HUMAINE.

-- ---------------------------------------------------------------------------
-- 1. Catégories : code métier et marquage de démonstration
-- ---------------------------------------------------------------------------

-- Exception n°1 de l'ADR-001 : le frontend garde son code métier
-- ('tops', 'chapeaux', 'sacs', 'accessoires'), la base garde son uuid.
-- La colonne est nullable : les catégories de démonstration du seed
-- ('demo-textile', …) n'ont pas de code métier.
alter table categories
  add column code text unique,
  add column is_illustrative boolean not null default false;

comment on column categories.code is
  'Code métier du frontend (CategoryId). Null pour une catégorie sans équivalent frontend.';

-- ---------------------------------------------------------------------------
-- 2. Nouveaux types énumérés
-- ---------------------------------------------------------------------------

-- Le frontend distingue trois états de disponibilité, pas un booléen.
create type availability_status as enum (
  'disponible',     -- en stock, expédition immédiate
  'sur_commande',   -- réalisable à la demande
  'limite'          -- stock très faible
);

-- Le frontend distingue deux états de publication.
create type publication_status as enum (
  'publie',         -- visible dans le catalogue
  'archive'         -- retiré du catalogue, conservé en base
);

-- ---------------------------------------------------------------------------
-- 3. Créations : attributs métier du frontend
-- ---------------------------------------------------------------------------

alter table creations
  add column short_description text,
  add column price_note text,
  add column featured boolean not null default false,
  add column dimensions text,
  add column materials text,
  add column care_instructions text,
  add column lead_time text,
  add column customizable boolean not null default false,
  -- Ajoutés d'abord nullable, puis renseignés (§4), puis passés not null.
  add column availability availability_status,
  add column publication_status publication_status;

-- ---------------------------------------------------------------------------
-- 4. Remplissage des énumérations depuis les booléens existants
-- ---------------------------------------------------------------------------

-- Publication : correspondance exacte, sans ambiguïté.
--   is_published = true  -> 'publie'
--   is_published = false -> 'archive'
update creations
   set publication_status = case when is_published then 'publie'::publication_status
                                 else 'archive'::publication_status end;

-- Disponibilité : correspondance PARTIELLE, à valider.
--   is_available = true  -> 'disponible'
--   is_available = false -> 'sur_commande'
--
-- ⚠️  La valeur 'limite' n'est pas représentable depuis un booléen : elle
--     doit être saisie manuellement. Le choix de 'sur_commande' pour les
--     lignes indisponibles est une HYPOTHÈSE, pas une règle métier établie.
--     Voir docs/consolidation/vagues/vague-03-modele-donnees.md §12.
update creations
   set availability = case when is_available then 'disponible'::availability_status
                           else 'sur_commande'::availability_status end;

-- ---------------------------------------------------------------------------
-- 5. Passage en not null et contrainte de cohérence
-- ---------------------------------------------------------------------------

alter table creations
  alter column availability set default 'disponible',
  alter column availability set not null,
  alter column publication_status set default 'archive',
  alter column publication_status set not null;

-- Les booléens is_published / is_available sont CONSERVÉS : quatre politiques
-- RLS de 0002_rls.sql s'appuient sur is_published. Mais les deux sources de
-- vérité ne doivent pas diverger.
--
-- Cette contrainte rend la divergence IMPOSSIBLE sur la publication, dont la
-- correspondance est exacte (§4).
--
-- Aucune contrainte équivalente n'est posée sur la disponibilité : la
-- correspondance n'est pas exacte (§4) et imposer une règle serait deviner
-- une décision métier.
alter table creations
  add constraint creations_publication_consistency
  check ((publication_status = 'publie') = is_published);

-- ---------------------------------------------------------------------------
-- 6. Variantes : couleur
-- ---------------------------------------------------------------------------

alter table variants
  add column color_hex text;

-- ---------------------------------------------------------------------------
-- 7. Demandes : coordonnées, notes internes, finances
-- ---------------------------------------------------------------------------

-- Exception n°4 de l'ADR-001 : public_token est CONSERVÉ (identifiant opaque).
-- idempotency_key et photo_consent sont également conservés.
alter table requests
  add column customer_name text,
  add column customer_phone text,
  add column customer_email text,
  add column city text,
  add column internal_notes text,
  add column financial jsonb not null default '{}'::jsonb,
  add column is_illustrative boolean not null default false;

comment on column requests.financial is
  'Suivi financier : agreedPrice, depositReceived, paymentStatus, notes. Voir FinancialRecord dans src/types/index.ts.';

-- ---------------------------------------------------------------------------
-- 8. Index
-- ---------------------------------------------------------------------------

-- L'index existant creations_published_idx porte sur (is_published,
-- is_available). Il reste valide : les booléens sont conservés.
-- Un index complémentaire sur l'énumération évite un scan si elle devient
-- le seul critère de filtrage côté client.
create index creations_availability_idx on creations(availability);
create index creations_publication_status_idx on creations(publication_status);
