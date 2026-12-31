-- ANBS' Créart — Données de démonstration
-- P2-B15 — Modèle de données et migrations
--
-- ⚠️  CONTENU DE DÉMONSTRATION — NE JAMAIS PUBLIER EN PRODUCTION.
--
-- Toutes les entrées ci-dessous sont marquées is_illustrative = true.
-- Elles servent uniquement à rendre l'application testable de bout en bout.
-- Aucun prix réel, aucune quantité réelle, aucun média réel.
-- Q-101 à Q-106 et Q-113 restent ouverts : le contenu réel remplace
-- ces données après validation de Vina.

-- ---------------------------------------------------------------------------
-- Catégories de démonstration
-- ---------------------------------------------------------------------------

insert into categories (id, slug, name, description, position, is_published, is_illustrative)
values
  (gen_random_uuid(), 'demo-textile', 'Démonstration — Textile', 'Catégorie de démonstration', 1, true, true),
  (gen_random_uuid(), 'demo-bijou', 'Démonstration — Bijou', 'Catégorie de démonstration', 2, true, true),
  (gen_random_uuid(), 'demo-accessoire', 'Démonstration — Accessoire', 'Catégorie de démonstration', 3, true, true)
on conflict (slug) do nothing;

-- ---------------------------------------------------------------------------
-- Créations de démonstration
-- ---------------------------------------------------------------------------

-- Aucun prix (Q-102 ouvert) : price_cfa = null, price_is_visible = false
insert into creations (id, category_id, slug, name, description, kind, price_cfa, price_is_visible, quantity_available, is_published, is_available, is_illustrative)
select
  gen_random_uuid(),
  c.id,
  'demo-creation-' || row_number() over (order by c.slug),
  'Création de démonstration ' || row_number() over (order by c.slug),
  'Création fictive servant uniquement à tester l''interface.',
  case row_number() over (order by c.slug) % 3
    when 1 then 'unique'::creation_kind
    when 2 then 'reproducible'::creation_kind
    else 'adapted'::creation_kind
  end,
  null,  -- aucun prix tant que Q-102 n'est pas résolu
  false,
  null,  -- aucune quantité tant que Q-104 n'est pas résolu
  true,
  true,
  true
from categories c
where c.is_illustrative = true;

-- ---------------------------------------------------------------------------
-- Paramètres de démonstration
-- ---------------------------------------------------------------------------

insert into settings (key, value)
values
  ('site.name', '"ANBS'' Créart"'),
  ('site.currency', '"XOF"'),
  ('site.locale', '"fr-BJ"'),
  ('demo.mode', 'true')
on conflict (key) do update set value = excluded.value;
