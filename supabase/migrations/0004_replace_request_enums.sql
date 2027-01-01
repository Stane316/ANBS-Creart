-- ANBS' Créart — Remplacement des énumérations de demande
-- C-08 — Option 2 (ADR-001) : six statuts métier au lieu de cinq
--
-- ⚠️⚠️  CETTE MIGRATION NE PEUT PAS S'EXÉCUTER DANS UNE TRANSACTION. ⚠️⚠️
--
-- PostgreSQL interdit `create type ... as enum` à l'intérieur d'un bloc
-- transactionnel. Appliquer ce fichier avec :
--
--     psql -f supabase/migrations/0004_replace_request_enums.sql
--
-- et NON avec `psql -1` ni `--single-transaction`.
-- Sous Supabase CLI, vérifier que la migration n'est pas enveloppée dans
-- une transaction implicite.
--
-- ⚠️  FENÊTRE DE MAINTENANCE REQUISE. Sauvegarde préalable obligatoire.
-- ⚠️  AUCUNE APPLICATION RÉELLE SANS VALIDATION HUMAINE.
--
-- Ce fichier corrige au passage un défaut que 0002_rls.sql ne pouvait pas
-- anticiper : la politique `requests_update_own` filtre sur les anciennes
-- valeurs d'énumération ('draft', 'submitted'), qui n'existeront plus après
-- la conversion (§4).

-- ---------------------------------------------------------------------------
-- 1. Mise de côté des types existants
-- ---------------------------------------------------------------------------

alter type request_kind rename to request_kind_old;
alter type request_status rename to request_status_old;

-- ---------------------------------------------------------------------------
-- 2. Création des nouveaux types
-- ---------------------------------------------------------------------------

-- Le frontend distingue 'selection' et 'personnalisee'.
create type request_kind as enum (
  'selection',        -- sélection de créations existantes
  'personnalisee'     -- création sur mesure
);

-- Le frontend distingue six statuts de production, dont deux absents du
-- schéma précédent ('en_discussion', 'en_cours').
create type request_status as enum (
  'nouvelle',         -- demande reçue, non traitée
  'en_discussion',    -- échange en cours avec la cliente
  'confirmee',        -- accord sur la création
  'en_cours',         -- fabrication
  'terminee',         -- livrée
  'annulee'           -- abandonnée
);

-- ---------------------------------------------------------------------------
-- 3. Conversion des colonnes
-- ---------------------------------------------------------------------------

-- Correspondance des types de demande :
--   'order'          -> 'selection'
--   'personalization' -> 'personnalisee'
--
-- Correspondance des statuts :
--   'draft'     -> 'nouvelle'
--   'submitted' -> 'en_discussion'
--   'received'  -> 'en_discussion'   (deux valeurs anciennes convergent)
--   'confirmed' -> 'confirmee'
--   'cancelled' -> 'annulee'
--
-- Le `else` final est une sécurité : il garantit qu'aucune ligne ne devienne
-- NULL, ce qui violerait la contrainte not null. Il ne devrait jamais être
-- atteint avec les cinq valeurs documentées de 0001_init.sql.
alter table requests
  alter column kind type request_kind
    using case kind::text
      when 'order'          then 'selection'::request_kind
      when 'personalization' then 'personnalisee'::request_kind
      else 'selection'::request_kind
    end,
  alter column status type request_status
    using case status::text
      when 'draft'     then 'nouvelle'::request_status
      when 'submitted' then 'en_discussion'::request_status
      when 'received'  then 'en_discussion'::request_status
      when 'confirmed' then 'confirmee'::request_status
      when 'cancelled' then 'annulee'::request_status
      else 'nouvelle'::request_status
    end;

-- ---------------------------------------------------------------------------
-- 4. Correction de la politique RLS devenue invalide
-- ---------------------------------------------------------------------------

-- 0002_rls.sql, politique `requests_update_own` :
--
--     for update using (owner_id = auth.uid() and status in ('draft', 'submitted'))
--
-- Les valeurs 'draft' et 'submitted' n'existent plus. Sans correction, la
-- politique lèverait une erreur à chaque mise à jour d'une demande par son
-- propriétaire.
--
-- Traduction fidèle de l'intention d'origine (« une cliente peut modifier sa
-- demande tant qu'elle n'a pas été traitée ») :
--   'draft'     -> 'nouvelle'
--   'submitted' -> 'en_discussion'
drop policy if exists requests_update_own on requests;

create policy requests_update_own on requests
  for update using (owner_id = auth.uid() and status in ('nouvelle', 'en_discussion'))
  with check (owner_id = auth.uid());

-- ---------------------------------------------------------------------------
-- 5. Suppression des anciens types
-- ---------------------------------------------------------------------------

-- Aucune colonne ne les référence plus après §3, et aucune politique RLS
-- ne les mentionne (vérifié : les seules valeurs littérales de 0002_rls.sql
-- étaient 'draft' et 'submitted', corrigées en §4).
drop type request_kind_old;
drop type request_status_old;
