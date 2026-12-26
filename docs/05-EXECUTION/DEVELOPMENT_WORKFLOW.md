# DEVELOPMENT_WORKFLOW — ANBS’ Créart

**Version :** 2.1 — consolidé après les phases E et F
**Date :** 26 décembre 2026 (UTC)
**Statut :** workflow d’implémentation consolidé ; **G5 non autorisée**
**Prérequis :** [AGENT_PERMISSIONS.md](../00-PILOTAGE/AGENT_PERMISSIONS.md), [DEPENDENCY_POLICY.md](../03-TECHNICAL/DEPENDENCY_POLICY.md)
**Références :** [PHASE_E_IMPLEMENTATION_REVIEW.md](PHASE_E_IMPLEMENTATION_REVIEW.md) §10, [SPRINT_PLAN.md](SPRINT_PLAN.md)

> **Portée.** Ce cycle s’applique **après ouverture de G5**. Il ne vaut pas
> autorisation d’implémenter.
>
> **Changement v2.1.** La version 2.1 ajoute le cycle visuel d’exécution des
> sprints, le contenu obligatoire du rapport de sprint (dont les instructions
> de vérification humaine) et la section sur les outils de vérification,
> conformément à la phase F.
>
> **Changement v2.0.** La version 1.0 décrivait le cycle d’une User Story
> isolée. La version 2.0 formalise le cycle d’un **sprint complet**, avec
> autonomie d’exécution et validation humaine en fin de sprint, à partir des
> enseignements de la première implémentation (phase D) et de sa revue
> (phase E).

---

## 1. Principes directeurs

1. **Le Product Backlog est la source de vérité.** Aucune story ne commence sans vérification de son identifiant, de son contenu et de ses dépendances dans le backlog.
2. **Une story à la fois.** Pas de parallèle sur plusieurs stories.
3. **Autonomie d’exécution, validation en fin de sprint.** L’agent exécute sans validation intermédiaire ; l’humain valide à la fin.
4. **Aucune règle métier inventée.** Une information manquante est signalée, jamais comblée par supposition.
5. **Aucun résultat non vérifié n’est présenté comme réussi.** Les limites sont déclarées explicitement.
6. **Une correction entraîne une recherche des occurrences similaires.** Un défaut corrigé une fois peut exister ailleurs.

---

## 2. Cycle d’un sprint

Un sprint regroupe un ou plusieurs lots cohérents de User Stories. L’agent
exécute les quatorze étapes ci-dessous sans validation intermédiaire, puis
présente le sprint pour validation humaine.

### 2.0 Cycle visuel

```text
SPRINT PLANIFIÉ
       ↓
LANCEMENT AUTORISÉ
       ↓
ANALYSE DU SPRINT
       ↓
IMPLÉMENTATION AUTONOME
       ↓
TESTS ET VÉRIFICATIONS
       ↓
CORRECTIONS ET RÉGRESSIONS
       ↓
REVUE VISUELLE ET TECHNIQUE
       ↓
DOCUMENTATION ET COMMITS
       ↓
PUSH SUR LA BRANCHE DE TRAVAIL
       ↓
RAPPORT COMPLET
       ↓
VALIDATION HUMAINE
       ↓
SPRINT SUIVANT
```

**Le sprint suivant ne commence jamais avant validation explicite du sprint
terminé.**

| # | Étape | Contenu | Sortie |
|---|---|---|---|
| 1 | Compréhension | Lire l’objectif du sprint et les User Stories sélectionnées | Objectif et stories compris |
| 2 | Plan | Préparer le plan d’exécution du sprint | Plan daté |
| 3 | Dépendances | Examiner les dépendances techniques et documentaires | Dépendances satisfaites ou signalées |
| 4 | Recherche | Effectuer les recherches techniques nécessaires | Références vérifiées |
| 5 | Installation | Installer les outils et dépendances pertinents | Environnement prêt, audit propre |
| 6 | Développement | Développer toutes les fonctionnalités prévues | Code livré |
| 7 | Tests | Exécuter les tests nécessaires | Résultats datés |
| 8 | Correction | Corriger les erreurs détectées | Corrections tracées |
| 9 | Non-régression | Vérifier l’absence de régression | Résultats comparés |
| 10 | Visuel et responsive | Contrôler le comportement visuel et responsive | Captures ou constats |
| 11 | Stabilité | Vérifier la stabilité générale du code | Build, lint, typecheck |
| 12 | Documentation | Mettre à jour les documents de suivi | Documents à jour |
| 13 | Livraison | Committer et pousser sur la branche de travail | Commits poussés |
| 14 | Rapport | Préparer le rapport complet du sprint | Rapport vérifiable |

### 2.1 Étape 1 — Compréhension

- Lire l’objectif du sprint dans la roadmap ou le plan de sprint.
- Lire chaque User Story **dans le backlog de référence**, pas dans un résumé.
- **Vérifier l’identifiant** de chaque story : l’intitulé et l’identifiant doivent correspondre au backlog.
- Lire les critères d’acceptation et les dépendances.

> **Leçon de la phase E.** La première implémentation a été livrée sous un
> identifiant erroné (P2-B04 au lieu de P2-B05) parce que le contenu a été
> lu sans vérifier l’identifiant dans le backlog. Désormais, l’identifiant
> est vérifié **avant** toute écriture de code.

### 2.2 Étape 2 — Plan

Le plan du sprint précise :

```text
Objectif du sprint :
User Stories concernées (identifiants vérifiés) :
Dépendances documentaires :
Dépendances techniques :
Outils à installer :
Risques principaux :
Vérifications visuelles nécessaires :
Validation humaine requise : oui / non, et pour quel sujet
```

### 2.3 Étape 3 — Dépendances

- Dépendances documentaires : règles métier, actifs, droits, décisions.
- Dépendances techniques : services, comptes, schéma, environnement.
- Une dépendance manquante **bloque** la story concernée ; elle n’est pas contournée.
- Les dépendances bloquantes sont signalées dans le rapport, avec leur référence (Q-xxx).

### 2.4 Étape 4 — Recherche

Voir §6. Recherche ciblée uniquement, orientée vers un problème technique réel.

### 2.5 Étape 5 — Installation

- Vérifier la compatibilité des versions **avant** d’installer (dépendances de pairs, moteur Node).
- Installer dans le périmètre du projet.
- Exécuter `npm audit` et consigner le résultat.
- Committer le lockfile avec le manifeste.

### 2.6 Étape 6 — Développement

- Branche de travail uniquement.
- Aucun secret dans le code.
- Données fictives uniquement, explicitement marquées comme telles.
- Convention CSS : Tailwind pour les utilitaires, CSS pour les tokens, l’accessibilité et les adaptations (D-43).
- Accessibilité intégrée dès l’écriture des composants.
- Aucune règle métier inventée : les champs, limites, prix et quantités proviennent des spécifications ou sont marqués comme ouverts.

### 2.7 Étape 7 — Tests

- Exécuter les tests pertinents, pas tous les tests systématiquement.
- Conserver le résultat, pas seulement le succès.
- Ne jamais affirmer une conformité à partir d’un score automatisé.
- Distinguer clairement : tests réussis, tests échoués, tests non exécutés, tests impossibles dans l’environnement.

### 2.8 Étape 8 — Correction

- Corriger dans le périmètre de la User Story.
- Une correction hors périmètre fait l’objet d’une User Story séparée.
- **Après une correction, rechercher les occurrences similaires** dans le code et la documentation.

> **Leçon de la phase E.** Une limite de caractères inventée a été retirée
> d’un champ, mais quatre champs similaires ont été oubliés. La recherche
> systématique des occurrences évite ce type de correction incomplète.

### 2.9 Étape 9 — Non-régression

- Relancer la chaîne complète de vérification.
- Comparer les résultats avec l’exécution précédente.
- Documenter toute différence.

### 2.10 Étape 10 — Visuel et responsive

- Contrôler le rendu réel dans un navigateur lorsque l’environnement le permet.
- Vérifier au minimum : mobile, format intermédiaire, desktop.
- Vérifier : hiérarchie, alignements, typographie, couleurs, lisibilité, états, interactions, débordements.
- Si aucun navigateur n’est disponible : le déclarer explicitement, et ne pas présenter les tests de composants comme des tests visuels.

> **Leçon de la phase E.** Les tests de composants (jsdom) vérifient la
> structure et le comportement, pas le rendu. Ils sont une substitution
> partielle, jamais un équivalent.

### 2.11 Étape 11 — Stabilité

- Build de production réussi.
- Typecheck et lint sans erreur.
- Aucune vulnérabilité dans les dépendances.
- Aucun fichier temporaire non suivi.

### 2.12 Étape 12 — Documentation

- Mettre à jour les documents de suivi concernés.
- Ne pas créer de document vide artificiellement.
- Réutiliser l’existant plutôt que refaire de la documentation exhaustive.
- Documenter les anomalies, les corrections et les limites.

### 2.13 Étape 13 — Livraison

- Voir §7 pour les règles de commit.
- Vérifier l’absence de secrets avant de committer.
- Pousser sur la branche de travail uniquement.
- Ne jamais fusionner sans autorisation explicite.

### 2.14 Étape 14 — Rapport

Voir §8 pour le format du rapport de sprint.

---

## 3. Cycle d’une User Story

À l’intérieur d’un sprint, chaque User Story suit le cycle ci-dessous. Ce
cycle est exécuté par l’agent sans validation intermédiaire.

| # | Étape | Contenu | Sortie |
|---|---|---|---|
| 1 | Sélection | Choisir une User Story du backlog validé | Identifiant vérifié |
| 2 | Lecture des critères | Lire les critères d’acceptation et les dépendances | Liste des critères vérifiables |
| 3 | Vérification des dépendances | Vérifier les dépendances techniques et documentaires | Dépendances satisfaites ou signalées |
| 4 | Plan court | Proposer un plan d’implémentation en cinq lignes maximum | Plan |
| 5 | Développement | Travailler sur la branche de travail | Fichiers modifiés |
| 6 | Tests | Exécuter les tests pertinents | Résultats des tests |
| 7 | Correction | Corriger les problèmes détectés | Corrections tracées |
| 8 | Présentation | Présenter le résultat et les fichiers modifiés | Compte rendu de User Story |

### 3.1 Règles par étape

**Étape 1 — Sélection**

- Une seule User Story à la fois.
- La User Story doit être **techniquement exploitable** : critères vérifiables et dépendances disponibles.
- Si elle ne l’est pas, la signaler plutôt que de la démarrer partiellement.
- **Vérifier l’identifiant dans le backlog** : l’intitulé et l’identifiant doivent correspondre.

**Étape 2 — Lecture des critères**

- Reprendre les critères **tels quels**, sans les réécrire.
- Si un critère est ambigu, le signaler avant de coder.
- Ne pas inventer de critère pour combler une ambiguïté.

**Étape 3 — Vérification des dépendances**

- Une dépendance manquante **bloque** la User Story ; elle n’est pas contournée.
- Les dépendances bloquantes sont signalées avec leur référence.

**Étape 4 — Plan court**

```text
Objectif :
Fichiers concernés :
Dépendances :
Risques :
Validation requise : oui / non
```

**Étape 5 — Développement**

- Branche de travail uniquement.
- Aucun secret dans le code.
- Données fictives uniquement.
- Convention CSS : D-43.
- Accessibilité intégrée dès l’écriture des composants.
- Aucune règle métier inventée.

**Étape 6 — Tests**

- Exécuter les tests pertinents.
- Conserver le résultat.
- Distinguer réussi / échoué / non exécuté / impossible.

**Étape 7 — Correction**

- Corriger dans le périmètre de la User Story.
- Rechercher les occurrences similaires après chaque correction.

**Étape 8 — Présentation**

Format imposé du compte rendu de User Story :

| Élément | Contenu |
|---|---|
| User Story | Identifiant vérifié et intitulé |
| Critères d’acceptation | Statut de chacun, avec preuve |
| Fichiers modifiés | Liste avec le rôle de chaque fichier |
| Dépendances ajoutées | Besoin, alternative écartée, coût |
| Tests exécutés | Commandes et résultats |
| Écarts | Ce qui n’a pas pu être fait, et pourquoi |
| Validation requise | Oui / non, et pour quel sujet |

---

## 4. Responsabilités de l’agent

L’agent est responsable de la **qualité de son exécution**, pas seulement de
la production de code.

| Responsabilité | Engagement |
|---|---|
| Compréhension | Lire le backlog et les spécifications avant de coder |
| Exactitude documentaire | Vérifier les identifiants, les références et les statuts |
| Rigueur métier | Ne rien inventer ; signaler les manquants |
| Qualité du code | Lisibilité, maintenabilité, absence de duplication injustifiée |
| Vérification | Tester réellement, pas seulement compiler |
| Honnêteté | Déclarer les limites et les vérifications impossibles |
| Traçabilité | Documenter les décisions, les anomalies et les corrections |
| Respect du périmètre | Ne pas élargir un sprint sans justification et validation |
| Sécurité | Aucun secret, aucune donnée réelle, aucune dépense |
| Livraison | Committer et pousser sur la branche attribuée |

**L’agent ne doit pas se contenter de produire du code qui compile.** Il doit
rechercher un résultat fonctionnel, stable, cohérent, testable et visuellement
satisfaisant.

---

## 5. Points de validation humaine

### 5.1 Validation en fin de sprint

À la fin de chaque sprint, l’agent présente :

- les réalisations ;
- les résultats des tests ;
- les éventuelles anomalies ;
- les éléments nécessaires à l’examen du code ;
- l’état des critères d’acceptation.

**L’agent attend la validation humaine. Il ne commence pas le sprint suivant
avant validation explicite du sprint terminé.**

Cette règle constitue un **point de contrôle obligatoire** entre deux sprints.

### 5.2 Validation pendant le sprint

Une validation humaine est requise **pendant** le sprint uniquement pour :

| Situation | Exemple |
|---|---|
| Changement important de périmètre | Ajout d’une fonctionnalité non prévue |
| Contradiction de décisions | Deux décisions produit incompatibles |
| Modification architecturale majeure | Changement de stack, de modèle de données |
| Changement important du modèle de données | Nouvelle entité, nouvelle relation |
| Coût ou service payant | Abonnement, API payante, hébergement |
| Décision irréversible | Suppression de données, fusion de branche |

Les décisions techniques **réversibles** et relevant du périmètre autorisé ne
nécessitent pas de validation intermédiaire.

### 5.3 Validation de la phase F

La phase F (planification structurée des sprints) devra :

- reprendre le Product Backlog existant comme source de vérité ;
- identifier les User Stories manquantes, les lacunes fonctionnelles, les dépendances oubliées et les incohérences ;
- soumettre toute modification du périmètre, création de User Story ou modification importante des exigences à validation humaine **avant adoption** ;
- organiser les User Stories validées en sprints cohérents.

---

## 6. Limites d’autonomie

L’autonomie ne donne pas le droit de :

- modifier la branche protégée ;
- fusionner automatiquement une Pull Request ;
- déployer en production sans autorisation ;
- modifier des services de production ;
- exposer ou intégrer des secrets dans le code ;
- engager des dépenses ou souscrire des services payants sans validation ;
- modifier unilatéralement les exigences fonctionnelles ;
- élargir le périmètre d’un sprint sans justification et validation.

Les installations et configurations locales ou propres au projet restent
autorisées dans les limites du cadre existant.

---

## 7. Recherche ciblée

**Ne pas relancer une phase de recherche documentaire complète pour chaque
User Story.**

Une recherche ciblée est autorisée lorsqu’elle est nécessaire pour résoudre un
**problème technique réel** rencontré pendant l’implémentation.

| Autorisé | Non autorisé |
|---|---|
| Lire la documentation d’une API utilisée | Relire l’ensemble du corpus |
| Vérifier le comportement d’une bibliothèque | Réécrire un document de référence |
| Consulter un dépôt GitHub pertinent | Lancer une nouvelle étude d’options |
| Vérifier une licence ou une version | Produire une nouvelle synthèse documentaire |

### Accès documentaire réellement disponible

| Source | État |
|---|---|
| `api.github.com` — lecture de contenu de dépôt | **Disponible** (suivre les redirections) |
| Métadonnées des registres npm et PyPI | **Disponibles** |
| Sites de documentation officiels | **Non joignables** |
| `raw.githubusercontent.com` | **Non joignable** |
| CDN de navigateurs (Playwright, Puppeteer) | **Non joignables** |

Conséquence : la recherche technique doit passer par l’API GitHub et les
registres. Si une information n’est accessible par aucun de ces canaux, elle
est **signalée comme non vérifiable** plutôt que supposée.

---

## 8. Règles de commit et de livraison

| Règle | Détail |
|---|---|
| Branche | Branche de travail attribuée uniquement |
| Granularité | Un changement cohérent par commit |
| Message | Impératif, une ligne de titre, corps si nécessaire |
| Contenu | Aucun secret, aucune donnée réelle, aucun fichier de dépendances installées |
| Lockfile | Commité avec le manifeste |
| Branche protégée | Jamais modifiée |
| Fusion | Jamais sans autorisation explicite |
| Pull Request | Non créée sans demande explicite |

Avant livraison :

- examiner les modifications ;
- vérifier les fichiers temporaires ;
- vérifier l’absence de secrets ;
- exécuter les dernières vérifications pertinentes ;
- commiter et pousser sur la branche de travail.

---

## 9. Format du rapport de sprint

Le rapport de sprint doit contenir :

| Section | Contenu |
|---|---|
| A. Résultat fonctionnel | Objectif du sprint, User Stories réalisées, fonctionnalités disponibles, critères satisfaits, éléments incomplets |
| B. Modifications techniques | Fichiers importants, architecture, dépendances, changements de données, décisions techniques |
| C. Vérifications | Tests exécutés, résultats, régressions, inspection visuelle, responsive, accessibilité, performance, SEO, motion |
| D. Résultats mesurables | Mesures disponibles, conditions de test, limites |
| E. Git | Branche, commits, push, Pull Request éventuelle, état du travail |
| F. Instructions pour vérification humaine | Commandes, variables, parcours à tester, URL, points précis à vérifier |
| G. Points bloquants et recommandations | Problème, impact, solutions, recommandation, conséquences, décision attendue |

### 9.1 Section F — instructions pour vérification humaine (obligatoire)

L’agent doit expliquer clairement ce que l’utilisateur doit exécuter ou vérifier :

- les dépendances à installer, si elles ne le sont pas déjà ;
- la commande de démarrage ;
- la commande de build ;
- les commandes de tests utiles ;
- les variables d’environnement à renseigner, **sans révéler de secrets** ;
- les parcours à tester manuellement ;
- les URL ou pages à consulter ;
- les points précis nécessitant une vérification humaine.

Les commandes doivent être **celles qui existent réellement dans le projet**, pas des commandes génériques. Pour ce projet :

```bash
npm install
npm run dev
npm run build
npm run test
npm run test:ui
npm run verify
```

L’objectif est que l’utilisateur puisse reproduire les vérifications essentielles sur sa propre machine.

### 9.2 Conclusion explicite

Le rapport se termine par l’une de ces trois mentions :

- **Sprint terminé, en attente de validation.**
- **Sprint terminé avec réserve.**
- **Sprint incomplet, blocage identifié.**

**Ne jamais présenter un résultat comme validé s’il n’a pas été testé.**

---

## 9bis. Outils de vérification

Selon les besoins réels du sprint, l’agent peut utiliser ou installer des outils permettant notamment :

| Besoin | Outils possibles |
|---|---|
| Automatisation du navigateur | Playwright, Puppeteer |
| Tests end-to-end | Playwright, Cypress |
| Inspection responsive | Navigateur, outils de développement |
| Captures d’écran | Playwright, Puppeteer |
| Analyse d’accessibilité | axe-core, pa11y, Lighthouse |
| Analyse SEO | Lighthouse, outils en ligne |
| Analyse de performance | Lighthouse, WebPageTest |
| Analyse des bundles | rollup-plugin-visualizer, source-map-explorer |
| Tests de régression | Tests automatisés, captures comparatives |

**Ces outils ne sont pas imposés systématiquement.** L’agent choisit ceux qui
sont pertinents, vérifie leur compatibilité et évite les installations
inutiles.

**Contrainte de l’environnement actuel :** les CDN de téléchargement de
navigateurs (Playwright, Puppeteer) sont injoignables. Les tests de
composants (jsdom) sont une substitution partielle, jamais un équivalent.

**La responsabilité de vérifier le résultat ne doit pas être transférée à
l’utilisateur simplement parce qu’un outil pourrait être utilisé.**

---

## 10. Leçons de la phase E

| # | Leçon | Règle consolidée |
|---|---|---|
| 1 | Un identifiant de story peut être erroné même quand le contenu est bon | Vérifier l’identifiant dans le backlog avant de commencer (§2.1, §3.1) |
| 2 | Une correction peut être incomplète | Rechercher les occurrences similaires après chaque correction (§2.8) |
| 3 | Les tests de composants ne remplacent pas les tests visuels | Déclarer explicitement les vérifications impossibles (§2.10) |
| 4 | Un environnement sans navigateur limite la vérification | Prévoir une substitution partielle (jsdom) et documenter les limites |
| 5 | Une exécution fluide peut masquer une dérive documentaire | La revue de fin de sprint examine aussi les documents, pas seulement le code |
| 6 | Le contenu de démonstration peut être confondu avec du contenu réel | Marquer explicitement et prévoir un filtre de publication |
| 7 | Les outils ont des comportements implicites | Documenter les particularités (ex. : `userEvent` installe un mock de presse-papier) |

---

## 11. Ce que ce document ne fait pas

- Il n’autorise aucune implémentation.
- Il ne remplace pas les critères d’acceptation du backlog.
- Il ne crée pas de User Story nouvelle.
- Il ne vaut pas autorisation G5.
- Il ne modifie pas le périmètre du MVP.
- Il ne dispense pas de la validation humaine en fin de sprint.

---

## 12. Sources

- [`PHASE_E_IMPLEMENTATION_REVIEW.md`](PHASE_E_IMPLEMENTATION_REVIEW.md) — revue de la première implémentation.
- [`PHASE_D_IMPLEMENTATION_LOG.md`](PHASE_D_IMPLEMENTATION_LOG.md) — journal d’implémentation (avec erratum).
- [`AGENT_PERMISSIONS.md`](../00-PILOTAGE/AGENT_PERMISSIONS.md) — permissions de l’agent.
- [`DEPENDENCY_POLICY.md`](../03-TECHNICAL/DEPENDENCY_POLICY.md) — politique de dépendances.
- [`QUALITY_PLAN.md`](../04-QUALITY/QUALITY_PLAN.md) — cibles qualité.
- `Recherche documentaire/08-partie-ii/ROADMAP_SPRINT_PLANNING.md` — planification des sprints.
- `Recherche documentaire/06-qualite/PLAN_VALIDATION.md` — plan de validation.
