-- ANBS' Créart — Instantanés du panier
-- C-08 — point 3 du bilan de la vague 3, option A validée le 26/12/2026
--
-- « Ajouter les instantanés ».
--
-- Le frontend met `productName`, `image` et `variantLabel` en cache dans
-- `CartItem`. `cart_items` n'avait aucune colonne correspondante : le panier
-- devait donc faire une jointure vers `creations` puis `media` à chaque
-- rendu, alors que `request_items` porte déjà ces instantanés
-- (`creation_name_snapshot`, `variant_label_snapshot`).
--
-- Cette migration aligne `cart_items` sur `request_items`.
--
-- ⚠️  AUCUNE APPLICATION RÉELLE SANS VALIDATION HUMAINE.

-- ---------------------------------------------------------------------------
-- 1. Ajout des colonnes — d'abord nullable
-- ---------------------------------------------------------------------------

alter table cart_items
  add column creation_name_snapshot text,
  add column variant_label_snapshot text,
  add column image_path text;

comment on column cart_items.creation_name_snapshot is
  'Nom de la création au moment de l ajout au panier. Aligné sur request_items.creation_name_snapshot.';
comment on column cart_items.variant_label_snapshot is
  'Libellé de la variante au moment de l ajout au panier. Aligné sur request_items.variant_label_snapshot.';
comment on column cart_items.image_path is
  'Chemin du média principal de la création. Correspond à media.storage_path où media.is_primary = true.';

-- ---------------------------------------------------------------------------
-- 2. Remplissage des lignes existantes
-- ---------------------------------------------------------------------------

-- Le panier est vide en l état du dépôt (aucune donnée de production).
-- Ce remplissage est une sécurité : il rend la migration applicable même si
-- des lignes existent.
update cart_items ci
   set creation_name_snapshot = c.name
  from creations c
 where c.id = ci.creation_id
   and ci.creation_name_snapshot is null;

update cart_items ci
   set variant_label_snapshot = v.label
  from variants v
 where v.id = ci.variant_id
   and ci.variant_label_snapshot is null;

-- Une seule image principale par création : la plus ancienne fait foi si
-- plusieurs lignes sont marquées is_primary (ce que la RLS ne garantit pas).
update cart_items ci
   set image_path = m.storage_path
  from (
    select distinct on (creation_id) creation_id, storage_path
      from media
     where is_primary = true
     order by creation_id, position, created_at
  ) m
 where m.creation_id = ci.creation_id
   and ci.image_path is null;

-- ---------------------------------------------------------------------------
-- 3. Passage en not null
-- ---------------------------------------------------------------------------

-- `creation_name_snapshot` est not null dans `request_items`. On aligne.
--
-- `variant_label_snapshot` et `image_path` restent NULLABLES : une création
-- peut n'avoir ni variante ni média. Rendre ces colonnes obligatoires
-- imposerait une valeur factice.
alter table cart_items
  alter column creation_name_snapshot set not null;

-- ---------------------------------------------------------------------------
-- 4. Contrôle final
-- ---------------------------------------------------------------------------

-- Requête de vérification après application :
--
--   select column_name, is_nullable, data_type
--     from information_schema.columns
--    where table_name = 'cart_items'
--    order by ordinal_position;
--
-- Attendu : création_name_snapshot (NO), variant_label_snapshot (YES),
-- image_path (YES).
