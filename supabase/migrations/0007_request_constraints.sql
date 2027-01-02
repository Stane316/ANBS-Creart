-- ANBS' Créart — Contraintes métier sur les demandes
-- C-08 — points 4 et 5 du bilan de la vague 3, options A et B validées
-- le 26/12/2026
--
--   Point 4 — machine à états : ajouter un `with check` sur la valeur cible,
--             limité à la politique de la cliente.
--   Point 5 — données financières : ajouter un `CHECK` sur la structure et
--             sur la cohérence arithmétique.
--
-- ⚠️  AUCUNE APPLICATION RÉELLE SANS VALIDATION HUMAINE.
-- ⚠️  Dépend de 0003 (colonne `financial`) et de 0004 (enum `request_status`
--     et politique `requests_update_own`). Ordre imposé : 0003 → 0004 → 0005
--     → 0006 → 0007.

-- ---------------------------------------------------------------------------
-- 1. Point 4 — machine à états côté cliente
-- ---------------------------------------------------------------------------

-- Politique actuelle (0002, corrigée en 0004 §4) :
--
--   for update using (owner_id = auth.uid()
--                     and status in ('nouvelle', 'en_discussion'))
--   with check (owner_id = auth.uid())
--
-- Le `with check` ne contraint pas la valeur CIBLE : la cliente peut passer
-- sa demande de 'nouvelle' à 'terminee' en une opération.
--
-- Machine à états documentée (bilan de vague 3, §9.2) : depuis 'nouvelle' ou
-- 'en_discussion', la cliente ne peut aller qu'en 'annulee'. Elle peut en
-- revanche modifier le CONTENU de sa demande sans changer le statut.
--
-- Le `with check` ci-dessous autorise donc les trois états accessibles :
--   'nouvelle'       — la cliente corrige le contenu, statut inchangé
--   'en_discussion'  — idem
--   'annulee'        — la seule transition réellement permise
--
-- Le rôle `manager` reste VOLONTAIREMENT non contraint : Vina est la
-- propriétaire et doit pouvoir corriger un statut erroné. C'est une décision
-- assumée, pas un oubli.
--
-- ⚠️  RESIDU CONNU, assumé : la cliente peut repasser de 'en_discussion' à
--     'nouvelle' (régression d'un état). Le corriger exigerait de comparer
--     l'ancienne et la nouvelle valeur, ce qui demande un déclencheur —
--     disproportionné pour un trou sans impact sur la sécurité : la cliente
--     n'agit que sur sa propre demande, et aucun état terminal n'est
--     atteignable par cette voie.
drop policy if exists requests_update_own on requests;

create policy requests_update_own on requests
  for update using (owner_id = auth.uid() and status in ('nouvelle', 'en_discussion'))
  with check (owner_id = auth.uid() and status in ('nouvelle', 'en_discussion', 'annulee'));

-- ---------------------------------------------------------------------------
-- 2. Point 5 — structure et cohérence des données financières
-- ---------------------------------------------------------------------------

-- `financial` est un jsonb avec la structure de `FinancialRecord`
-- (src/types/index.ts) :
--
--   agreedPrice      number | null   prix convenu, null tant que non fixé
--   depositReceived  number          acompte encaissé, >= 0
--   paymentStatus    string          'non_paye' | 'acompte_recu' | 'solde'
--   notes            string          libre
--
-- La colonne vaut '{}' par défaut : aucune donnée financière n'est pas une
-- erreur, c'est l'état initial.
--
-- Le `?&` exige que les quatre clés soient PRÉSENTES dès qu'une donnée
-- existe. Sans lui, `jsonb_typeof` renverrait NULL sur une clé absente, et
-- un CHECK passe sur NULL : la contrainte serait contournable par omission.
alter table requests
  add constraint requests_financial_structure
  check (
    financial = '{}'::jsonb
    or (
      financial ?& array['agreedPrice', 'depositReceived', 'paymentStatus', 'notes']
      and jsonb_typeof(financial -> 'agreedPrice') in ('number', 'null')
      and jsonb_typeof(financial -> 'depositReceived') = 'number'
      and jsonb_typeof(financial -> 'paymentStatus') = 'string'
      and jsonb_typeof(financial -> 'notes') = 'string'
      and financial ->> 'paymentStatus' in ('non_paye', 'acompte_recu', 'solde')
      and (financial ->> 'depositReceived')::numeric >= 0
      and (
        financial ->> 'agreedPrice' is null
        or (financial ->> 'depositReceived')::numeric <= (financial ->> 'agreedPrice')::numeric
      )
    )
  );

comment on constraint requests_financial_structure on requests is
  'Valide la structure de financial et la coherence acompte <= prix convenu. Cf. FinancialRecord dans src/types/index.ts.';

-- ---------------------------------------------------------------------------
-- 3. Contrôle final
-- ---------------------------------------------------------------------------

-- Requête de vérification après application :
--
--   select conname, pg_get_constraintdef(oid)
--     from pg_constraint
--    where conrelid = 'requests'::regclass;
--
-- Attendu : présence de `requests_financial_structure`.
--
--   select polname, pg_get_expr(polwithcheck, polrelid) as with_check
--     from pg_policy
--    where polrelid = 'requests'::regclass
--      and polname = 'requests_update_own';
--
-- Attendu : le `with_check` mentionne 'nouvelle', 'en_discussion' et
-- 'annulee'.
