# Sprint 1 — Socle de données et d'authentification

> **Branche :** `arena/7f26b3c2-anbs-creart`
> **Commit :** `8cb2ae1`
> **Stories :** P2-B08 (authentification), P2-B15 (modèle de données), P2-B16 (couche API), P2-B17 (environnements et secrets)
> **Statut :** implémenté, en attente de validation humaine
> **Date :** 26 décembre 2026

---

## 1. Périmètre exécuté

| Story | Statut | Livrable |
|---|---|---|
| P2-B15 | Implémentée | `supabase/migrations/0001_init.sql`, `0002_rls.sql`, `seed.sql` |
| P2-B08 | Implémentée | `src/lib/auth/roles.ts`, `src/lib/auth/session.ts` |
| P2-B16 | Implémentée | `src/lib/api/*.ts`, `src/lib/supabase.ts` |
| P2-B17 | Implémentée | `.env.example`, `src/lib/config.ts` |

## 2. Modèle de données

### Tables créées (11)

| Table | Rôle |
|---|---|
| `profiles` | Profil métier lié à `auth.users` |
| `categories` | Catégories du catalogue |
| `creations` | Créations avec `creation_kind` et drapeau `is_illustrative` |
| `variants` | Variantes (taille, couleur, matière) |
| `media` | Médias avec statut de droits (Q-112) |
| `carts` | Paniers avec identifiant opaque et propriétaire |
| `cart_items` | Lignes de panier avec contrainte d'unicité |
| `requests` | Demandes, distinctes de la commande |
| `request_items` | Lignes de demande avec instantanés de prix |
| `settings` | Paramètres, jamais de secret |
| `audit_events` | Journal d'audit append-only |

### Énumérations

`role_name` (visitor, client, manager, admin), `creation_kind` (unique, reproducible, adapted), `request_kind` (order, personalization), `request_status` (draft, submitted, received, confirmed, cancelled).

### Principes appliqués

- **Aucun prix, aucune quantité réelle** : `price_cfa` et `quantity_available` sont nullable, et `is_illustrative` distingue le contenu de démonstration.
- **Identifiants opaques** : `gen_random_uuid()` côté base, `public_token` non séquentiel.
- **Instantanés de prix** : `price_cfa_snapshot` fige le prix au moment de la demande.
- **Suppression douce** : colonne `deleted_at` sur les contenus exposés.

## 3. Sécurité

| Mesure | Implémentation |
|---|---|
| RLS activée | 11 tables, refus par défaut |
| Fonction de rôle | `current_role_name()` en `security definer` |
| Politiques | Par ressource et par rôle |
| Clé client | Seule la clé publique `anon` est utilisée |
| Secrets | Aucune valeur réelle dans le dépôt |

### Matrice de permissions

| Ressource | Visiteur | Client | Gestionnaire | Admin |
|---|---|---|---|---|
| Catalogue (lecture) | ✅ | ✅ | ✅ | ✅ |
| Catalogue (écriture) | ❌ | ❌ | ✅ | ✅ |
| Panier | ❌ | ✅ | ❌ | ❌ |
| Demandes (création) | ❌ | ✅ | ❌ | ❌ |
| Demandes (gestion) | ❌ | ❌ | ✅ | ✅ |
| Paramètres | ❌ | ❌ | ❌ | ✅ |
| Audit | ❌ | ❌ | ❌ | ✅ |

## 4. Couche API

| Module | Responsabilité |
|---|---|
| `api/errors.ts` | Erreurs typées (8 codes stables) |
| `api/types.ts` | Types du domaine alignés sur le schéma SQL |
| `api/catalog.ts` | Lecture des catégories, créations, variantes, médias |
| `api/cart.ts` | Création, ajout, mise à jour, suppression, conversion |
| `api/requests.ts` | Création, soumission, annulation, validation |
| `auth/session.ts` | Session, inscription, connexion, déconnexion |
| `supabase.ts` | Client unique, erreur explicite si non configuré |

### Règles métier codées

- **Quantité ≥ 1** : refus côté client et contrainte SQL.
- **Fusion des lignes** : même création + même variante → quantité incrémentée.
- **Demande en brouillon** : créée en `draft`, passée à `submitted` après action explicite.
- **Validation** : personnalisation exige couleur et type ; commande exige au moins un article.
- **Aucun total calculé** : `price_cfa_snapshot` stocké mais jamais additionné (Q-102 ouvert).

## 5. Environnement et secrets

| Fichier | Contenu |
|---|---|
| `.env.example` | Variables documentées, **aucune valeur réelle** |
| `src/lib/config.ts` | Lecture et validation centralisées |
| `.gitignore` | `.env.local` ignoré (vérifié) |

Variables : `VITE_SUPABASE_URL`, `VITE_SUPABASE_ANON_KEY`, `VITE_WHATSAPP_DESTINATION`, `VITE_APP_ENV`, `VITE_DEMO_MODE`.

**Règle de sécurité** : seul le préfixe `VITE_` est exposé au navigateur. Aucun secret serveur ne porte ce préfixe.

## 6. Vérifications effectuées

| Vérification | Commande | Résultat |
|---|---|---|
| Tests unitaires | `npm test` | **42 réussis, 0 échoué** |
| Tests de composants | `npm run test:ui` | **19 réussis, 0 échoué** |
| Vérification des types | `npm run typecheck` | propre |
| Analyse statique | `npm run lint` | propre |
| Build de production | `npm run build` | propre (319,28 kB JS) |
| Audit des dépendances | `npm audit` | **0 vulnérabilité** |
| Scan des secrets | script local | aucun secret |
| Liens Markdown | script local | **768 liens, 0 cassé** |

### Nouveaux tests

| Fichier | Tests | Couverture |
|---|---|---|
| `tests/roles.test.ts` | 12 | Matrice de permissions, refus par défaut |
| `tests/config.test.ts` | 6 | Variables manquantes, valeurs sûres |
| `tests/api.test.ts` | 7 | Erreurs typées, validation métier |

## 7. Défauts rencontrés et corrigés

| Défaut | Cause | Correction |
|---|---|---|
| 2 échecs de tests | `import.meta.env` absent sous Node | Repli sur un objet vide dans `config.ts` |
| `ERR_MODULE_NOT_FOUND` | Imports sans extension `.ts` | Extensions explicites sur les imports internes |
| 2 erreurs de lint | Imports inutilisés dans `api.test.ts` | Retrait des imports non utilisés |

## 8. Points ouverts hérités

| Point | Impact sur ce sprint |
|---|---|
| Q-102 (prix) | `price_cfa` nullable, aucun total calculé |
| Q-104 (quantités) | `quantity_available` nullable |
| Q-112 (droits) | `rights_status` et `rights_note` présents, valeur `unknown` par défaut |
| Q-503 / Q-205 (enregistrement serveur) | Modèle de données prêt, non testé en conditions réelles |
| Q-505 (juridique) | Aucune donnée réelle collectée |

## 9. Ce qui n'a pas été fait

- **Aucune migration appliquée** : les fichiers SQL sont écrits mais non exécutés sur une base Supabase réelle (aucun projet configuré).
- **Aucun test d'intégration** : la couche API n'a pas été exercée contre une base.
- **Aucune vérification visuelle** : impossible dans cet environnement.
- **Aucune page d'administration** : reportée au sprint 5.

## 10. Instructions de vérification humaine

1. **Créer un projet Supabase** et copier l'URL et la clé `anon`.
2. **Renseigner `.env.local`** avec ces deux valeurs (jamais la clé `service_role`).
3. **Appliquer les migrations** dans l'ordre `0001_init.sql`, `0002_rls.sql`, puis `seed.sql`.
4. **Vérifier dans l'éditeur SQL** que les 11 tables existent et que la RLS est active.
5. **Tester manuellement** : inscription d'un compte client, création d'un panier, ajout d'un article.
6. **Vérifier le refus par défaut** : un visiteur ne doit pas lire les paniers.
7. **Confirmer** que le contenu de démonstration est marqué `is_illustrative = true`.

## 11. Conclusion

**Prêt pour validation humaine.** Le Sprint 1 livre un schéma de données complet, une RLS avec refus par défaut, une matrice de permissions par rôle, une couche API typée et une configuration d'environnement sans secret.

Trois limites doivent être connues : les migrations ne sont pas appliquées sur une base réelle, la couche API n'a pas été testée contre Supabase, et la vérification visuelle reste impossible dans cet environnement.

Aucun prix, aucune quantité et aucune donnée réelle n'ont été inventés. Les champs concernés sont nullable et les données de démonstration sont explicitement marquées.
