-- ANBS' Créart — Schéma initial
-- P2-B15 — Modèle de données et migrations
--
-- Conventions :
--   - identifiants UUID (gen_random_uuid)
--   - horodatage timestamptz
--   - suppression logique (deleted_at) pour les contenus publiés
--   - aucune donnée personnelle réelle dans le seed
--   - devise : franc CFA (D-37), aucun champ devise (une seule devise)
--
-- Décisions appliquées :
--   D-24 : types de création (unique, reproductible, adapte)
--   D-25 : prix fixes, suppléments possibles, masquage par Vina
--   D-34 : panier serveur, identifiant opaque
--   D-36 : formulaire minimal, références facultatives
--   D-37 : Bénin, français, franc CFA
--   D-14 : aucun paiement en ligne

-- ---------------------------------------------------------------------------
-- Extensions
-- ---------------------------------------------------------------------------

create extension if not exists "pgcrypto";

-- ---------------------------------------------------------------------------
-- Profils et rôles
-- ---------------------------------------------------------------------------

-- Rôles métier (D-26, D-39)
create type role_name as enum (
  'visitor',      -- visiteur non authentifié (pas de ligne)
  'client',       -- client authentifié
  'manager',      -- Vina : gestion catalogue, médias, demandes
  'admin'         -- administrateur technique
);

-- Profils utilisateurs (extension de auth.users)
create table profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text,
  role role_name not null default 'client',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ---------------------------------------------------------------------------
-- Catalogue
-- ---------------------------------------------------------------------------

-- Catégories (taxonomie ouverte — Q-101)
create table categories (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  description text,
  position int not null default 0,
  is_published boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

-- Créations (D-24 : unique, reproductible, adapte)
create type creation_kind as enum (
  'unique',          -- pièce unique
  'reproducible',    -- pièce reproductible
  'adapted'          -- pièce adaptée à un client
);

create table creations (
  id uuid primary key default gen_random_uuid(),
  category_id uuid not null references categories(id),
  slug text not null unique,
  name text not null,
  description text,
  kind creation_kind not null,
  -- Prix : null tant que Q-102 n'est pas résolu (masquage par Vina)
  price_cfa int check (price_cfa is null or price_cfa >= 0),
  price_is_visible boolean not null default false,
  -- Quantité disponible (null = non définie, Q-104)
  quantity_available int check (quantity_available is null or quantity_available >= 0),
  -- Disponibilité
  is_published boolean not null default false,
  is_available boolean not null default true,
  -- Marquage du contenu de démonstration
  is_illustrative boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  deleted_at timestamptz
);

create index creations_category_idx on creations(category_id);
create index creations_published_idx on creations(is_published, is_available);

-- Variantes (Q-103 : seulement si utilité réelle)
create table variants (
  id uuid primary key default gen_random_uuid(),
  creation_id uuid not null references creations(id) on delete cascade,
  label text not null,
  -- Supplément de prix éventuel (D-25)
  price_delta_cfa int check (price_delta_cfa is null or price_delta_cfa >= 0),
  is_available boolean not null default true,
  position int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index variants_creation_idx on variants(creation_id);

-- Médias (Q-113 : droits à documenter)
create table media (
  id uuid primary key default gen_random_uuid(),
  creation_id uuid references creations(id) on delete cascade,
  -- Chemin dans le bucket Supabase Storage
  storage_path text not null,
  -- Droits : 'owned', 'licensed', 'consented', 'unknown'
  rights_status text not null default 'unknown'
    check (rights_status in ('owned', 'licensed', 'consented', 'unknown')),
  rights_note text,
  alt_text text,
  is_primary boolean not null default false,
  position int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index media_creation_idx on media(creation_id);

-- ---------------------------------------------------------------------------
-- Panier (D-34 : persistance serveur, identifiant opaque)
-- ---------------------------------------------------------------------------

create table carts (
  id uuid primary key default gen_random_uuid(),
  -- Identifiant opaque exposé au client (jamais l'UUID interne)
  public_token text not null unique default encode(gen_random_bytes(16), 'hex'),
  -- Propriétaire : null pour un panier anonyme
  owner_id uuid references auth.users(id) on delete set null,
  -- Statut du panier
  status text not null default 'active'
    check (status in ('active', 'converted', 'abandoned')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index carts_owner_idx on carts(owner_id);

create table cart_items (
  id uuid primary key default gen_random_uuid(),
  cart_id uuid not null references carts(id) on delete cascade,
  creation_id uuid not null references creations(id),
  variant_id uuid references variants(id),
  quantity int not null default 1 check (quantity > 0),
  -- Instantané du prix au moment de l'ajout (D-34)
  price_cfa_snapshot int check (price_cfa_snapshot is null or price_cfa_snapshot >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  -- Une même création + variante ne doit apparaître qu'une fois par panier
  unique (cart_id, creation_id, variant_id)
);

create index cart_items_cart_idx on cart_items(cart_id);

-- ---------------------------------------------------------------------------
-- Demande (D-05, D-26 : demande distincte du panier et de la commande)
-- ---------------------------------------------------------------------------

create type request_kind as enum (
  'order',          -- demande de commande
  'personalization' -- demande de personnalisation
);

create type request_status as enum (
  'draft',          -- préparée, pas encore transmise
  'submitted',      -- transmise par le client
  'received',       -- reçue par Vina (preuve humaine)
  'confirmed',      -- confirmée par Vina
  'cancelled'       -- annulée
);

create table requests (
  id uuid primary key default gen_random_uuid(),
  -- Identifiant opaque pour le récapitulatif stable (D-42)
  public_token text not null unique default encode(gen_random_bytes(16), 'hex'),
  cart_id uuid references carts(id),
  owner_id uuid references auth.users(id) on delete set null,
  kind request_kind not null,
  status request_status not null default 'draft',
  -- Clé d'idempotence (évite les doublons de soumission)
  idempotency_key text unique,
  -- Coordonnées minimisées (aucune donnée personnelle réelle dans le seed)
  contact_name text,
  contact_note text,
  -- Champs de personnalisation (D-36 : formulaire minimal)
  personalization jsonb not null default '{}'::jsonb,
  -- Consentement photo (jamais obligatoire)
  photo_consent boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index requests_owner_idx on requests(owner_id);
create index requests_status_idx on requests(status);

create table request_items (
  id uuid primary key default gen_random_uuid(),
  request_id uuid not null references requests(id) on delete cascade,
  creation_id uuid references creations(id),
  variant_id uuid references variants(id),
  quantity int not null default 1 check (quantity > 0),
  -- Instantanés pour que la demande reste lisible après archivage
  creation_name_snapshot text not null,
  variant_label_snapshot text,
  price_cfa_snapshot int check (price_cfa_snapshot is null or price_cfa_snapshot >= 0),
  created_at timestamptz not null default now()
);

create index request_items_request_idx on request_items(request_id);

-- ---------------------------------------------------------------------------
-- Paramètres et audit
-- ---------------------------------------------------------------------------

create table settings (
  key text primary key,
  value jsonb not null,
  updated_at timestamptz not null default now()
);

create table audit_events (
  id uuid primary key default gen_random_uuid(),
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_type text,
  entity_id uuid,
  metadata jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now()
);

create index audit_events_actor_idx on audit_events(actor_id);
create index audit_events_entity_idx on audit_events(entity_type, entity_id);

-- ---------------------------------------------------------------------------
-- Déclencheurs updated_at
-- ---------------------------------------------------------------------------

create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger profiles_updated_at before update on profiles
  for each row execute function set_updated_at();
create trigger categories_updated_at before update on categories
  for each row execute function set_updated_at();
create trigger creations_updated_at before update on creations
  for each row execute function set_updated_at();
create trigger variants_updated_at before update on variants
  for each row execute function set_updated_at();
create trigger media_updated_at before update on media
  for each row execute function set_updated_at();
create trigger carts_updated_at before update on carts
  for each row execute function set_updated_at();
create trigger cart_items_updated_at before update on cart_items
  for each row execute function set_updated_at();
create trigger requests_updated_at before update on requests
  for each row execute function set_updated_at();
create trigger settings_updated_at before update on settings
  for each row execute function set_updated_at();
