# Programme de consolidation — six vagues

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Commit de référence :** `ac9a6e0`
**Statut :** programme à valider — **aucune vague n’est démarrée**

---

## 1. Vue d’ensemble

| Vague | Nom | Chantiers | Statut |
|---|---|---|---|
| **1** | Assainissement | C-01, C-02, C-03, C-15 | Non démarrée |
| **2** | Outillage et fiabilisation | C-05, C-06, C-07, C-18 | Non démarrée |
| **3** | Modèle de données métier | C-08 | Non démarrée |
| **4** | Intégration Supabase | C-09, C-10, C-11 | Non démarrée |
| **5** | Navigation, SEO et performance | C-12, C-13, C-14 + responsive | Non démarrée |
| **6** | Structure et renforcement | C-16, C-17, C-19, C-20 | Non démarrée |

---

## 2. Graphe de dépendances

```text
        ┌──────────────────────────────────────────┐
        │                                          │
V1 ───► V2 ───► V3 ───► V4                         │
        │       │                                  │
        │       └──────────────► V5 ───► V6 ◄──────┘
        └──────────────────────────────────────────┘
```

| Dépendance | Nature | Justification |
|---|---|---|
| V1 → V2 | Forte | Les tests et le README doivent porter sur un dépôt déjà nettoyé |
| V2 → V3 | Forte | Les tests de contrat du modèle de données exigent un runner opérationnel |
| V3 → V4 | **Bloquante** | Aucune connexion avant un modèle validé |
| V3 → V5 | Forte | Les URL de détail produit dépendent du `slug` et de l’identifiant |
| V4 → V6 | Moyenne | La séparation des contextes suit la couche de données |
| V5 → V6 | Forte | Ne pas restructurer les contextes avant d’avoir figé la navigation |

> **V5 peut être menée en parallèle de V4**, mais le séquencement est
> recommandé : les deux vagues touchent `App.tsx` et `StoreContext`.

---

## 3. Vague 1 — Assainissement

**Objectif :** obtenir un repository propre, sans artefacts de génération ni
ressources inutiles.

| Chantier | Périmètre |
|---|---|
| **C-01** | Purge de `.aistudio/` (118 fichiers, 15 Mo) |
| **C-02** | Tri de `public/assets/aistudio/` (22 fichiers) |
| **C-03** | Retrait de `@google/genai`, `express`, `dotenv` |
| **C-15** | Suppression des 6 images mortes de `src/assets/images/` (4,7 Mo) |

**Dépendances :** aucune — première vague.

**Critères d’acceptation :**

| # | Critère | Preuve attendue |
|---|---|---|
| 1 | `.aistudio/` absent du dépôt | `git ls-files .aistudio` → vide |
| 2 | `.gitignore` exclut `.aistudio/` | Présence de la règle |
| 3 | 17 photographies réelles préservées | Inventaire avant/après |
| 4 | 4 fichiers de prompts supprimés | `git ls-files` ne les remonte plus |
| 5 | Moodboard dédupliqué | Un seul exemplaire |
| 6 | `seed.ts` mis à jour | Aucun chemin `/assets/aistudio/` |
| 7 | 3 dépendances retirées | `package.json` |
| 8 | 6 images mortes supprimées | `src/assets/images/` vide ou absent |
| 9 | Build toujours vert | `npm run build` exécuté |
| 10 | Aucune régression visuelle | Revue humaine |

**Validations humaines :** tri des ressources (§ plan détaillé).

---

## 4. Vague 2 — Outillage et fiabilisation

**Objectif :** rendre le projet outillé, testable et correctement identifié.

| Chantier | Périmètre |
|---|---|
| **C-05** | Résolution npm / Bun |
| **C-06** | Métadonnées du projet |
| **C-07** | Scripts de test opérationnels |
| **C-18** | Documentation des composants et licences tierces |

**Dépendances :** V1.

**Critères d’acceptation :**

| # | Critère | Preuve attendue |
|---|---|---|
| 1 | `bun.lock` absent | `ls bun.lock` → absent |
| 2 | `package-lock.json` présent et cohérent | `npm install` puis `npm ci` |
| 3 | README prescrit npm uniquement | Lecture |
| 4 | `package.json` nommé `anbs-creart` | Lecture |
| 5 | Version réelle, pas `0.0.0` | Lecture |
| 6 | `npm test` exécute les 14 tests | Sortie d’exécution réelle |
| 7 | Couverture des tests comprise et documentée | Tableau |
| 8 | Notices Corbel et React Bits présentes | Fichier de licences |
| 9 | Aucun test désactivé pour passer | Revue |

**Validations humaines :** licences tierces (C-18).

---

## 5. Vague 3 — Modèle de données métier

**Objectif :** produire un modèle de données **documenté et validé** avant
tout branchement.

**La décision est prise** : option 2 — aligner le SQL sur le frontend et sur
la réalité du métier de Vina.

| Travail | Contenu |
|---|---|
| Cartographie | Entités métier et relations |
| Comparaison | Types TypeScript ↔ structures SQL |
| Divergences | Résolution au cas par cas |
| Migrations | Conception, pas application |
| Relations | Clés étrangères, cardinalités |
| Contraintes | `check`, `unique`, `not null` |
| Statuts | Transitions autorisées |
| Finances | Modélisation des acomptes et soldes |
| Droits | Rôles et politiques RLS |

**Dépendances :** V2.

**Critères d’acceptation :**

| # | Critère | Preuve attendue |
|---|---|---|
| 1 | Chaque entité frontend a un équivalent SQL | Tableau de correspondance |
| 2 | Chaque énumération est alignée | Tableau |
| 3 | Les transitions de statut sont définies | Machine à états documentée |
| 4 | Les données financières sont modélisées | Schéma |
| 5 | Les politiques RLS couvrent chaque table | Matrice |
| 6 | Le défaut `seed.sql` est corrigé | Script exécutable |
| 7 | **Le modèle est validé par l’humain** | **Validation explicite** |

**Validation humaine : OBLIGATOIRE ET BLOQUANTE.** Aucune migration ne peut
être appliquée avant cette validation.

---

## 6. Vague 4 — Intégration Supabase

**Objectif :** connecter réellement l’application à Supabase.

| Chantier | Périmètre |
|---|---|
| **C-09** | Alignement types / schéma |
| **C-10** | Client Supabase centralisé |
| **C-11** | Adaptateur connecté |

**Dépendances :** V3 **validée**.

**Critères d’acceptation :**

| # | Critère | Preuve attendue |
|---|---|---|
| 1 | Un seul client Supabase | Fichier unique |
| 2 | Configuration par variables d’environnement | `.env.example` |
| 3 | **Aucune clé `service_role` côté client** | Revue de code |
| 4 | Séparation interface / données | Architecture |
| 5 | Mode démo explicite et identifiable | Indicateur visible |
| 6 | Aucun comportement ambigu | Test du mode démo |
| 7 | Parcours lecture vérifié | Exécution |
| 8 | Parcours écriture vérifié | Exécution |
| 9 | Gestion d’erreurs | Scénarios testés |

**Validations humaines :** avant la première connexion réelle.

---

## 7. Vague 5 — Navigation, SEO et performance

**Objectif :** rendre le site navigable par URL, indexable et rapide.

| Chantier | Périmètre |
|---|---|
| **C-12** | Navigation et URL propres |
| **C-13** | SEO de base |
| **C-14** | Optimisation des images |
| **Transverse** | Contrôle responsive |

**Dépendances :** V3 (identifiants et slugs).

**Critères d’acceptation :**

| # | Critère | Preuve attendue |
|---|---|---|
| 1 | Routes propres, sans hash | URLs |
| 2 | Page 404 | Test |
| 3 | Rechargement direct fonctionnel | Test |
| 4 | Bouton retour fonctionnel | Test |
| 5 | Métadonnées par page | Balises |
| 6 | `robots.txt` présent | Fichier |
| 7 | `sitemap.xml` présent | Fichier |
| 8 | `/admin` exclu de l’indexation | `robots.txt` |
| 9 | Images en WebP/AVIF | Inventaire |
| 10 | `loading="lazy"` sur images non prioritaires | Code |
| 11 | Dimensions explicites | Code |
| 12 | **Qualité photographique préservée** | **Revue humaine** |
| 13 | Responsive vérifié sur 5 largeurs | Revue humaine |

**Responsive — largeurs à contrôler :**

| Appareil | Largeur indicative |
|---|---|
| Téléphone | 360 px |
| Téléphone grand | 430 px |
| Tablette | 768 px |
| Ordinateur portable | 1280 px |
| Écran de bureau | 1920 px |

**Validations humaines :** routes, métadonnées, qualité des images, responsive.

---

## 8. Vague 6 — Structure et renforcement

**Objectif :** maintenabilité, testabilité, lisibilité.

| Chantier | Périmètre |
|---|---|
| **C-16** | Séparation des contextes |
| **C-17** | Découpage des gros composants |
| **C-19** | Tests end-to-end |
| **C-20** | Documentation technique |

**Dépendances :** V4, V5.

**Critères d’acceptation :**

| # | Critère | Preuve attendue |
|---|---|---|
| 1 | `StoreContext` scindé | Contextes séparés |
| 2 | Aucune régression fonctionnelle | Tests |
| 3 | Aucun fichier > 800 lignes | `wc -l` |
| 4 | `StoreAdapter` préservé | Revue |
| 5 | Playwright configuré | Fichier de config |
| 6 | Scénarios de navigation testés | Exécution |
| 7 | Scénarios de formulaires testés | Exécution |
| 8 | Documentation technique complète | Document |

**Contrainte connue :** les CDN de navigateurs sont injoignables dans cet
environnement. Playwright devra être installé et exécuté en local ou en CI.

---

## 9. Risques transversaux

| Risque | Gravité | Vagues concernées | Parade |
|---|---|---|---|
| **Régression visuelle non détectable** | **Élevé** | Toutes | Revue humaine après chaque modification significative |
| Perte de données | Faible | 3, 4 | Aucune donnée de production ; sauvegarde avant migration |
| Divergence frontend / SQL | Élevé | 3, 4 | Tests de contrat |
| Licences tierces non documentées | Moyen | 1, 2 | C-18 |
| Secrets exposés | **Élevé** | 4 | Aucune clé `service_role` ; revue systématique |
| Modification d’énumérations PostgreSQL | Élevé | 3, 4 | Fenêtre de maintenance ; sauvegarde |
| Sur-ingénierie | Moyen | 6 | Justification par problème observé |
| Dérive du périmètre | Moyen | Toutes | Critères d’acceptation écrits |

---

## 10. Cycle de chaque vague

```text
1. Cadrage détaillé
2. Vérification des prérequis
3. Plan d’intervention
4. Validation humaine si nécessaire
5. Implémentation
6. Tests et vérifications
7. Documentation des résultats
8. Bilan de vague
9. Validation avant passage à la suivante
```

**Aucune vague ne démarre avant la validation de la précédente.**

---

## 11. Validations humaines requises

| Vague | Validation | Bloquante |
|---|---|---|
| 1 | Tri des ressources de `public/assets/aistudio/` | Oui |
| 2 | Licences des composants tiers | Oui |
| 3 | **Modèle de données complet** | **Oui — absolue** |
| 4 | Première connexion réelle | Oui |
| 5 | Routes, métadonnées, qualité des images | Oui |
| 6 | Restructuration des contextes | Oui |

---

## 12. Ce que ce programme ne fait pas

- Il ne démarre aucune vague.
- Il ne modifie aucun fichier applicatif.
- Il ne fusionne rien vers `main`.
- Il ne promet aucun résultat non vérifié.
- Il ne remplace pas la revue humaine du rendu visuel.
