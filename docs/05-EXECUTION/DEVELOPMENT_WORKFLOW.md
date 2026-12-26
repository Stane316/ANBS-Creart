# DEVELOPMENT_WORKFLOW — ANBS’ Créart

**Version :** 1.0 — phase B
**Date :** 26 décembre 2026 (UTC)
**Statut :** cycle d’implémentation cible ; **G5 non autorisée** ; aucune implémentation
**Prérequis :** [AGENT_PERMISSIONS.md](../00-PILOTAGE/AGENT_PERMISSIONS.md), [DEPENDENCY_POLICY.md](../03-TECHNICAL/DEPENDENCY_POLICY.md)

> **Portée.** Ce cycle s’applique **après ouverture de G5**. Il ne vaut pas
> autorisation d’implémenter.

## 1. Cycle d’une User Story

| # | Étape | Contenu | Sortie |
|---|---|---|---|
| 1 | Sélection | Choisir une User Story du backlog validé | Identifiant de la User Story |
| 2 | Lecture des critères | Lire les critères d’acceptation et les dépendances | Liste des critères vérifiables |
| 3 | Vérification des dépendances | Vérifier les dépendances techniques et documentaires | Dépendances satisfaites ou signalées |
| 4 | Plan court | Proposer un plan d’implémentation en cinq lignes maximum | Plan soumis si niveau 2 |
| 5 | Développement | Travailler sur la branche de travail | Fichiers modifiés |
| 6 | Tests | Exécuter les tests pertinents | Résultats des tests |
| 7 | Correction | Corriger les problèmes détectés | Corrections tracées |
| 8 | Présentation | Présenter le résultat et les fichiers modifiés | Compte rendu de User Story |
| 9 | Revue humaine | Selon le niveau de risque | Acceptation ou demande de correction |
| 10 | Acceptation | Clore ou reprendre | Statut de la User Story |

## 2. Règles par étape

### Étape 1 — Sélection

- Une seule User Story à la fois.
- La User Story doit être **techniquement exploitable** : critères vérifiables et dépendances disponibles.
- Si elle ne l’est pas, la signaler plutôt que de la démarrer partiellement.

### Étape 2 — Lecture des critères

- Reprendre les critères **tels quels**, sans les réécrire.
- Si un critère est ambigu, le signaler avant de coder.
- Ne pas inventer de critère pour combler une ambiguïté.

### Étape 3 — Vérification des dépendances

- Dépendances documentaires : règles métier, actifs, droits.
- Dépendances techniques : services, comptes, schéma.
- Une dépendance manquante **bloque** la User Story ; elle n’est pas contournée.

### Étape 4 — Plan court

Cinq lignes maximum :

```text
Objectif :
Fichiers concernés :
Dépendances :
Risques :
Validation requise : oui / non
```

### Étape 5 — Développement

- Branche de travail uniquement.
- Aucun secret dans le code.
- Données fictives uniquement.
- Convention CSS : Tailwind pour les utilitaires, CSS pour les tokens, l’accessibilité et les adaptations (D-43).
- Accessibilité intégrée dès l’écriture des composants.

### Étape 6 — Tests

- Exécuter les tests pertinents, pas tous les tests systématiquement.
- Conserver le résultat, pas seulement le succès.
- Ne jamais affirmer une conformité à partir d’un score automatisé.

### Étape 7 — Correction

- Corriger dans le périmètre de la User Story.
- Une correction hors périmètre fait l’objet d’une User Story séparée.

### Étape 8 — Présentation

Format imposé du compte rendu de User Story :

| Élément | Contenu |
|---|---|
| User Story | Identifiant et intitulé |
| Critères d’acceptation | Statut de chacun |
| Fichiers modifiés | Liste avec le rôle de chaque fichier |
| Dépendances ajoutées | Besoin, alternative écartée, coût |
| Tests exécutés | Commandes et résultats |
| Écarts | Ce qui n’a pas pu être fait, et pourquoi |
| Validation requise | Oui / non, et pour quel sujet |

### Étape 9 — Revue humaine

| Niveau de la User Story | Revue |
|---|---|
| Niveau 1 uniquement | Revue allégée : lecture du compte rendu |
| Niveau 2 présent | Revue ciblée sur les points de niveau 2 |
| Niveau 3 présent | Autorisation explicite avant toute action |

### Étape 10 — Acceptation

- Acceptée : la User Story est close.
- Corriger : retour à l’étape 5 avec la demande de correction tracée.

## 3. Recherche ciblée

**Ne pas relancer une phase de recherche documentaire complète pour chaque
User Story.**

Une recherche ciblée est autorisée lorsqu’elle est nécessaire pour résoudre
un **problème technique réel** rencontré pendant l’implémentation.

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

Conséquence : la recherche technique doit passer par l’API GitHub et les
registres. Si une information n’est accessible par aucun de ces canaux, elle
est **signalée comme non vérifiable** plutôt que supposée.

## 4. Règles de commit

| Règle | Détail |
|---|---|
| Branche | `arena/7f26b3c2-anbs-creart` uniquement |
| Granularité | Un changement cohérent par commit |
| Message | Impératif, une ligne de titre, corps si nécessaire |
| Contenu | Aucun secret, aucune donnée réelle, aucun fichier de dépendances installées |
| Lockfile | Commité avec le manifeste |
| `main` | Jamais modifiée |
| Fusion | Jamais sans autorisation explicite |

> **Point vérifié.** La branche de travail **n’existe pas encore sur le
> remote** : seul `main` y est publié. Le premier `git push` **créera** une
> branche distante. Cette opération doit être signalée, pas supposée.

## 5. Présentation des modifications

À chaque fin de User Story, présenter :

1. Le compte rendu au format de l’étape 8.
2. La liste des fichiers modifiés, avec leur rôle.
3. Les commandes exécutées et leurs résultats.
4. Les écarts et les points restant ouverts.
5. Les validations humaines nécessaires, le cas échéant.

**Ne pas présenter un résultat comme validé s’il n’a pas été testé.**

## 6. Ce que ce document ne fait pas

- Il n’autorise aucune implémentation.
- Il ne remplace pas les critères d’acceptation du backlog.
- Il ne crée pas de User Story nouvelle.
- Il ne vaut pas autorisation G5.
