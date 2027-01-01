-- ANBS' Créart — Durcissement des droits d'accès
-- C-08 — complète le point §6.6 du plan : « Ajouter les politiques manquantes »
--
-- Trois défauts de droits, découverts en revoyant les 30 politiques de
-- 0002_rls.sql et les colonnes ajoutées par 0003 :
--
--   1. `request_items` n'a AUCUNE politique d'écriture. Un manager ne peut
--      ni créer, ni modifier, ni supprimer une ligne de demande. La table
--      est en lecture seule pour tout le monde.
--
--   2. `requests.internal_notes` et `requests.financial` sont LISIBLES par
--      la cliente. La politique `requests_select_own` autorise la lecture
--      de la ligne entière ; ces deux colonnes, ajoutées en 0003, contiennent
--      pourtant des notes internes et un suivi financier qui ne la
--      concernent pas.
--
--   3. Aucun mécanisme ne crée de ligne dans `profiles`. La fonction
--      `current_role_name()` retombe toujours sur 'visitor' : aucun rôle
--      'manager' ni 'admin' ne peut jamais être attribué, et toutes les
--      politiques qui en dépendent sont du code mort.
--
-- ⚠️  AUCUNE APPLICATION RÉELLE SANS VALIDATION HUMAINE.
-- ⚠️  Le point 3 modifie le comportement d'authentification. Le relire
--     attentivement avant application (voir §3 ci-dessous).

-- ---------------------------------------------------------------------------
-- 1. request_items — politiques d'écriture manquantes
-- ---------------------------------------------------------------------------

-- Symétrie avec `request_items_select_manager` (0002_rls.sql).
-- Seul un manager ou un administrateur écrit les lignes de demande : une
-- cliente ne doit pas pouvoir altérer le contenu d'une demande après
-- création.
create policy request_items_insert_manager on request_items
  for insert with check (current_role_name() in ('manager', 'admin'));

create policy request_items_update_manager on request_items
  for update using (current_role_name() in ('manager', 'admin'))
  with check (current_role_name() in ('manager', 'admin'));

create policy request_items_delete_manager on request_items
  for delete using (current_role_name() in ('manager', 'admin'));

-- ---------------------------------------------------------------------------
-- 2. requests — protection des colonnes internes
-- ---------------------------------------------------------------------------

-- La RLS agit sur les LIGNES, pas sur les COLONNES. Une politique de lecture
-- sur `requests` donne accès à toutes les colonnes de la ligne, y compris
-- `internal_notes` et `financial`.
--
-- Les privilèges colonne sont le mécanisme adapté : ils s'ajoutent à la RLS
-- et la complètent.
--
-- `service_role` et `postgres` ne sont PAS touchés : ils conservent l'accès
-- complet, ce qui est nécessaire pour l'administration et les fonctions
-- serveur.
revoke select (internal_notes, financial) on requests from anon, authenticated;

-- Conséquence pour le client : `select *` sur `requests` échouera désormais
-- pour le rôle `authenticated`. Les requêtes doivent nommer explicitement
-- les colonnes. C'est un comportement voulu, pas une régression.
--
-- Les colonnes restent accessibles en lecture aux rôles `anon` et
-- `authenticated` via les politiques de 0002_rls.sql :
--   id, public_token, cart_id, owner_id, kind, status, idempotency_key,
--   contact_name, contact_note, personalization, photo_consent,
--   customer_name, customer_phone, customer_email, city,
--   is_illustrative, created_at, updated_at

-- ---------------------------------------------------------------------------
-- 3. profiles — création automatique à l'inscription
-- ---------------------------------------------------------------------------

-- Sans ce déclencheur, `profiles` reste vide : `current_role_name()`
-- retombe toujours sur 'visitor' et aucune politique manager/admin ne peut
-- jamais s'appliquer.
--
-- Le rôle par défaut est 'client'. Promouvoir un compte en 'manager' ou
-- 'admin' reste une opération MANUELLE, réservée à un administrateur —
-- aucun chemin automatique ne peut s'auto-promouvoir.
--
-- ⚠️  CE BLOC MODIFIE LE COMPORTEMENT D'AUTHENTIFICATION.
--     Il s'exécute à chaque création d'utilisateur, y compris les
--     inscriptions publiques. Le valider explicitement avant application.

create or replace function handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  insert into public.profiles (id, display_name, role)
  values (
    new.id,
    coalesce(new.raw_user_meta_data ->> 'display_name', new.email),
    'client'
  )
  on conflict (id) do nothing;
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function handle_new_user();

-- ---------------------------------------------------------------------------
-- 4. Contrôle final
-- ---------------------------------------------------------------------------

-- Requête de vérification après application :
--
--   select tablename, count(*) as politiques
--     from pg_policies
--    where schemaname = 'public'
--    group by tablename
--    order by tablename;
--
-- Attendu : request_items passe de 2 à 5 politiques.
--
--   select grantee, privilege_type
--     from information_schema.role_column_grants
--    where table_name = 'requests'
--      and column_name in ('internal_notes', 'financial');
--
-- Attendu : aucune ligne pour 'anon' ni 'authenticated'.
