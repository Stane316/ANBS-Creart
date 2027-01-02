# Backlog de consolidation

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Statut :** **aucun chantier démarré**

---

## Légende

| Statut | Signification |
|---|---|
| **À faire** | Non commencé |
| **En cours** | Intervention engagée |
| **Terminé** | Livré **et vérifié** |
| **Bloqué** | En attente d’une décision ou d’un prérequis |
| **Annulé** | Abandonné, avec justification |

---

## Vague 1 — Assainissement

| ID | Chantier | Statut | Critère d’acceptation |
|---|---|---|---|
| **C-01** | Purge de `.aistudio/` | **Terminé** | `.aistudio/` absent ; règle `.gitignore` présente |
| **C-02** | Tri de `public/assets/aistudio/` | **Terminé** | 18 fichiers déplacés vers `public/assets/photos/` ; 4 prompts supprimés ; `seed.ts` mis à jour |
| **C-03** | Retrait des dépendances inutilisées | **Terminé** | 3 dépendances + `@types/express` retirés ; build vert |
| **C-15** | Suppression des 6 images mortes | **Terminé** | `src/assets/images/` absent ; build vert |

---

## Vague 2 — Outillage et fiabilisation

| ID | Chantier | Statut | Critère d’acceptation |
|---|---|---|---|
| **C-05** | Résolution npm / Bun | **Terminé** | `bun.lock` supprimé + règle `.gitignore` ; `package-lock.json` présent ; `npm ci` vérifié ; README réécrit |
| **C-06** | Métadonnées du projet | **Terminé** | `name` → `anbs-creart` ; `version` → `0.1.0` ; description ; 8 scripts cohérents |
| **C-07** | Scripts de test | **Terminé** | `npm test` → **14/14** avec `tsx` ; couverture documentée ; aucun test sauté |
| **C-18** | Licences tierces | **Terminé** | `LICENSES.md` créé ; notices ajoutées à `Dock.tsx` et aux 3 fichiers Corbel ; D-18.1 (usage autorisé) et D-18.2 (projet propriétaire) consignées |

---

## Vague 3 — Modèle de données métier

| ID | Chantier | Statut | Critère d’acceptation |
|---|---|---|---|
| **C-08** | Alignement SQL ↔ frontend | **Décidé — exécution en attente** | 13 points validés ; migrations `0003` à `0007` écrites ; **non appliquées** (procédure §16) |

---

## Vague 4 — Intégration Supabase

| ID | Chantier | Statut | Critère d’acceptation |
|---|---|---|---|
| **C-09** | Alignement types / schéma | **Livré (26 déc. 2026)** | `price: number \| null` ; constantes partagées ; 31 tests ajoutés |
| **C-10** | Client Supabase centralisé | **Livré (26 déc. 2026)** | Un seul `createClient` ; mode déduit des variables ; audit 6/6 |
| **C-11** | Adaptateur connecté | **Livré (26 déc. 2026)** | `hydrate()` ajouté ; indicateur de mode ; 2 points bloquants ouverts |

---

## Vague 5 — Navigation, SEO et performance

| ID | Chantier | Statut | Critère d’acceptation |
|---|---|---|---|
| **C-12** | Navigation et URL propres | À faire | Routes sans hash ; 404 ; rechargement direct ; bouton retour |
| **C-13** | SEO de base | À faire | Métadonnées par page ; `robots.txt` ; `sitemap.xml` ; canonical |
| **C-14** | Optimisation des images | À faire | WebP/AVIF ; `loading="lazy"` ; dimensions explicites ; qualité préservée |
| **C-14b** | Contrôle responsive | À faire | 5 largeurs contrôlées ; aucun débordement |

---

## Vague 6 — Structure et renforcement

| ID | Chantier | Statut | Critère d’acceptation |
|---|---|---|---|
| **C-16** | Séparation des contextes | À faire | `StoreContext` scindé ; aucune régression |
| **C-17** | Découpage des gros composants | À faire | Aucun fichier > 800 lignes |
| **C-19** | Tests end-to-end | À faire | Playwright configuré ; scénarios exécutés |
| **C-20** | Documentation technique | À faire | README technique ; variables ; commandes ; procédures |

---

## Synthèse

| Vague | Chantiers | Terminés |
|---|---:|---:|
| 1 — Assainissement | 4 | **4** |
| 2 — Outillage | 4 | **4** |
| 3 — Modèle de données | 1 | **0** (décidé, migrations non appliquées) |
| 4 — Supabase | 3 | **3** |
| 5 — Navigation, SEO, performance | 4 | **0** |
| 6 — Structure | 4 | **0** |
| **Total** | **20** | **8** |

---

## Chantiers hors programme

Ces éléments ont été identifiés mais **ne font pas partie des six vagues** :

| Élément | Raison |
|---|---|
| Ajout d’un footer enrichi | Demande ultérieure, non prioritaire |
| Données structurées Schema.org | Dépend de C-13 |
| Migration du rendu côté serveur | Non justifiée à ce stade |
| Thème sombre | Hors périmètre |
