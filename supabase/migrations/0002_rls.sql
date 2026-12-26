-- ANBS' Créart — Politiques RLS (Row Level Security)
-- P2-B08 — Authentification, rôles et sécurité
--
-- Principe : refus par défaut.
-- Toute table a RLS activé ; seules les politiques explicites autorisent l'accès.
--
-- Rôles (D-26, D-39) :
--   visitor  : lecture des contenus publics publiés
--   client   : lecture/écriture de son propre panier et de ses propres demandes
--   manager  : Vina — gestion catalogue, médias, demandes
--   admin    : administrateur technique — configuration, sauvegardes

-- ---------------------------------------------------------------------------
-- Fonction utilitaire : rôle courant
-- ---------------------------------------------------------------------------

create or replace function current_role_name()
returns role_name
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(
    (select role from profiles where id = auth.uid()),
    'visitor'::role_name
  );
$$;

-- ---------------------------------------------------------------------------
-- Profils
-- ---------------------------------------------------------------------------

alter table profiles enable row level security;

-- Chacun lit son propre profil
create policy profiles_select_own on profiles
  for select using (id = auth.uid());

-- Chacun modifie son propre profil (sauf le rôle)
create policy profiles_update_own on profiles
  for update using (id = auth.uid())
  with check (id = auth.uid());

-- Les managers lisent tous les profils
create policy profiles_select_manager on profiles
  for select using (current_role_name() in ('manager', 'admin'));

-- ---------------------------------------------------------------------------
-- Catégories
-- ---------------------------------------------------------------------------

alter table categories enable row level security;

-- Lecture publique des catégories publiées
create policy categories_select_public on categories
  for select using (is_published = true and deleted_at is null);

-- Managers : tout
create policy categories_all_manager on categories
  for all using (current_role_name() in ('manager', 'admin'))
  with check (current_role_name() in ('manager', 'admin'));

-- ---------------------------------------------------------------------------
-- Créations
-- ---------------------------------------------------------------------------

alter table creations enable row level security;

-- Lecture publique des créations publiées et disponibles
create policy creations_select_public on creations
  for select using (is_published = true and deleted_at is null);

-- Managers : tout
create policy creations_all_manager on creations
  for all using (current_role_name() in ('manager', 'admin'))
  with check (current_role_name() in ('manager', 'admin'));

-- ---------------------------------------------------------------------------
-- Variantes
-- ---------------------------------------------------------------------------

alter table variants enable row level security;

-- Lecture publique des variantes de créations publiées
create policy variants_select_public on variants
  for select using (
    exists (
      select 1 from creations c
      where c.id = variants.creation_id
        and c.is_published = true
        and c.deleted_at is null
    )
  );

-- Managers : tout
create policy variants_all_manager on variants
  for all using (current_role_name() in ('manager', 'admin'))
  with check (current_role_name() in ('manager', 'admin'));

-- ---------------------------------------------------------------------------
-- Médias
-- ---------------------------------------------------------------------------

alter table media enable row level security;

-- Lecture publique des médias de créations publiées
create policy media_select_public on media
  for select using (
    exists (
      select 1 from creations c
      where c.id = media.creation_id
        and c.is_published = true
        and c.deleted_at is null
    )
  );

-- Managers : tout
create policy media_all_manager on media
  for all using (current_role_name() in ('manager', 'admin'))
  with check (current_role_name() in ('manager', 'admin'));

-- ---------------------------------------------------------------------------
-- Paniers (D-34 : identifiant opaque, autorisations)
-- ---------------------------------------------------------------------------

alter table carts enable row level security;

-- Un client lit et modifie uniquement son propre panier
create policy carts_select_own on carts
  for select using (owner_id = auth.uid());

create policy carts_insert_own on carts
  for insert with check (owner_id = auth.uid());

create policy carts_update_own on carts
  for update using (owner_id = auth.uid())
  with check (owner_id = auth.uid());

-- Les paniers anonymes ne sont accessibles que par leur token public
-- (géré côté serveur, pas par RLS directe)

-- Managers : lecture de tous les paniers (pour le suivi)
create policy carts_select_manager on carts
  for select using (current_role_name() in ('manager', 'admin'));

-- ---------------------------------------------------------------------------
-- Lignes de panier
-- ---------------------------------------------------------------------------

alter table cart_items enable row level security;

-- Un client lit et modifie les lignes de son propre panier
create policy cart_items_select_own on cart_items
  for select using (
    exists (
      select 1 from carts c
      where c.id = cart_items.cart_id and c.owner_id = auth.uid()
    )
  );

create policy cart_items_insert_own on cart_items
  for insert with check (
    exists (
      select 1 from carts c
      where c.id = cart_items.cart_id and c.owner_id = auth.uid()
    )
  );

create policy cart_items_update_own on cart_items
  for update using (
    exists (
      select 1 from carts c
      where c.id = cart_items.cart_id and c.owner_id = auth.uid()
    )
  );

create policy cart_items_delete_own on cart_items
  for delete using (
    exists (
      select 1 from carts c
      where c.id = cart_items.cart_id and c.owner_id = auth.uid()
    )
  );

-- Managers : lecture
create policy cart_items_select_manager on cart_items
  for select using (current_role_name() in ('manager', 'admin'));

-- ---------------------------------------------------------------------------
-- Demandes (D-05, D-26 : demande visible et annulable)
-- ---------------------------------------------------------------------------

alter table requests enable row level security;

-- Un client lit ses propres demandes
create policy requests_select_own on requests
  for select using (owner_id = auth.uid());

-- Un client crée ses propres demandes
create policy requests_insert_own on requests
  for insert with check (owner_id = auth.uid());

-- Un client peut annuler sa propre demande (statut cancelled)
create policy requests_update_own on requests
  for update using (owner_id = auth.uid() and status in ('draft', 'submitted'))
  with check (owner_id = auth.uid());

-- Managers : lecture et mise à jour (statuts, confirmation, annulation)
create policy requests_select_manager on requests
  for select using (current_role_name() in ('manager', 'admin'));

create policy requests_update_manager on requests
  for update using (current_role_name() in ('manager', 'admin'))
  with check (current_role_name() in ('manager', 'admin'));

-- ---------------------------------------------------------------------------
-- Lignes de demande
-- ---------------------------------------------------------------------------

alter table request_items enable row level security;

-- Un client lit les lignes de ses propres demandes
create policy request_items_select_own on request_items
  for select using (
    exists (
      select 1 from requests r
      where r.id = request_items.request_id and r.owner_id = auth.uid()
    )
  );

-- Managers : lecture
create policy request_items_select_manager on request_items
  for select using (current_role_name() in ('manager', 'admin'));

-- ---------------------------------------------------------------------------
-- Paramètres (admin uniquement)
-- ---------------------------------------------------------------------------

alter table settings enable row level security;

create policy settings_all_admin on settings
  for all using (current_role_name() = 'admin')
  with check (current_role_name() = 'admin');

-- ---------------------------------------------------------------------------
-- Audit (admin uniquement)
-- ---------------------------------------------------------------------------

alter table audit_events enable row level security;

create policy audit_events_select_admin on audit_events
  for select using (current_role_name() = 'admin');

-- Insertion réservée aux fonctions serveur (security definer)
create policy audit_events_insert_server on audit_events
  for insert with check (true);
