# G5_AUTHORIZATION — ANBS’ Créart

**Version :** 1.0 — phase B
**Date :** 26 décembre 2026 (UTC)
**Statut :** checklist d’ouverture G5 ; **G5 NON AUTORISÉE** ; aucune implémentation
**Documents liés :** [G5_TRANSITION_PROPOSAL.md](../00-PILOTAGE/G5_TRANSITION_PROPOSAL.md), [AGENT_PERMISSIONS.md](../00-PILOTAGE/AGENT_PERMISSIONS.md), [PHASE_B_REPORT.md](../00-PILOTAGE/PHASE_B_REPORT.md)

> **Avertissement.** Ce document est une **checklist**. Il ne constitue pas
> une autorisation. **G5 reste non autorisée.** Seule une décision explicite
> du porteur peut l’ouvrir.

## 1. Checklist des conditions

Légende : **S** = satisfaite · **P** = partielle · **N** = non satisfaite

| # | Condition | État | Preuve ou écart |
|---|---|---|---|
| 1 | Branche de travail identifiable | **S** | `arena/7f26b3c2-anbs-creart`, commit `8afb4f1` |
| 2 | Règles Git connues | **S** | Branche de travail uniquement ; `main` non modifiable ; fusion interdite sans autorisation |
| 3 | Possibilité de modifier les fichiers sur cette branche | **S** | Écriture vérifiée dans `docs/` et `/home/user` |
| 4 | Possibilité d’exécuter les commandes nécessaires | **S** | bash vérifié ; node 22.22.3, npm 10.9.8, python 3.11.2, gcc 12.2.0, make 4.3 |
| 5 | Possibilité d’installer des dépendances | **P** | Registres joignables et vérifiés ; **aucune installation effectuée** (interdite par la mission) |
| 6 | Procédure de tests disponible | **P** | Procédure définie dans [QUALITY_PLAN.md](../04-QUALITY/QUALITY_PLAN.md) ; **aucun test exécuté** car aucun code |
| 7 | Permissions définies | **S** | Matrice à trois niveaux dans [AGENT_PERMISSIONS.md](../00-PILOTAGE/AGENT_PERMISSIONS.md) |
| 8 | Protection des secrets et des données | **P** | Règles définies ; **mais `GH_TOKEN` et `GITHUB_TOKEN` sont présents dans l’environnement** et accessibles à l’agent |
| 9 | Opérations nécessitant une validation humaine définies | **S** | Niveau 3 de [AGENT_PERMISSIONS.md](../00-PILOTAGE/AGENT_PERMISSIONS.md) §4 |
| 10 | Première User Story techniquement exploitable | **N** | **Aucune** User Story du backlog n’est exploitable aujourd’hui — voir §3 |

### Synthèse

| État | Nombre |
|---|---:|
| Satisfaites | **5** |
| Partielles | **3** |
| Non satisfaites | **1** |

## 2. Conditions bloquantes et non bloquantes

### Bloquent totalement l’ouverture de G5

| Condition | Pourquoi c’est bloquant |
|---|---|
| **#10 — Première User Story exploitable** | Sans User Story exploitable, ouvrir G5 reviendrait à écrire du code sans critère vérifiable ni règle métier validée |
| **Prérequis métier** (Q-101 à Q-115) | Aucun catalogue, prix, variante ou quantité validé ; construire reviendrait à inventer |
| **Prérequis médias** (Q-113, Q-304, Q-307) | Aucune photo, logo, vidéo, droit ou consentement disponible |
| **Q-606 — Fournisseur d’hébergement** | Le choix conditionne l’infrastructure et les coûts |
| **Q-607 — Configuration Cloud API** | L’intégration ne peut pas être réalisée ni testée |
| **Q-505 — Analyse juridique** | Aucune collecte de données réelle n’est possible |
| **Q-604 — Sauvegardes et restauration** | Aucune mise en production responsable n’est possible |

### Bloquent seulement certaines opérations

| Condition | Opérations concernées | Opérations encore possibles |
|---|---|---|
| **#5 — Installation de dépendances** (non testée) | Installation de paquets | Amorçage, structure de fichiers, documentation technique |
| **#6 — Procédure de tests** (non exécutée) | Tests automatisés | Écriture de tests, revue manuelle |
| **#8 — Secrets dans l’environnement** | Toute opération manipulant `GH_TOKEN` ou `GITHUB_TOKEN` | Développement sans secret ; lecture seule de l’environnement |
| **Documentation externe non joignable** | Consultation des sites officiels | Lecture via `api.github.com` et registres npm/PyPI |
| **Branche absente du remote** | Premier `git push` | Commits locaux ; push après signalement |
| **Aucun actif média** | Fiches produit complètes | Structure, composants, données fictives |

## 3. Pourquoi la condition #10 n’est pas satisfaite

Le backlog P2-B01 à P2-B13 est documenté, mais **aucune User Story n’est
techniquement exploitable aujourd’hui** :

| User Story | Bloquant |
|---|---|
| P2-B01 — Atelier d’arbitrage | Déjà traité documentairement ; ce n’est pas une User Story de code |
| P2-B02 — Catalogue, catégories, fiches | Q-101 à Q-106 non résolus ; aucune catégorie, prix ou variante validé |
| P2-B03 — Inventaire et manifeste des médias | Aucun actif réel, aucun droit, aucun consentement |
| P2-B04 — Panier serveur | Périmètre validé (D-34) mais identifiant, autorisations et synchronisation non spécifiés |
| P2-B05 — Formulaire de personnalisation | Cadre validé (D-36) mais champs exacts et consentement photo ouverts |
| P2-B06 — Demande serveur et administration | Q-205/Q-503 non résolus ; taxonomie des statuts ouverte |
| P2-B07 — Intégration WhatsApp | Q-607 non résolu ; aucun compte, aucun consentement |
| P2-B08 — Authentification, rôles, sécurité | Matrice des rôles et propriété des comptes non définies (Q-110) |
| P2-B09 — Suivi financier manuel | Rubriques, acomptes, corrections et conservation à écrire avec Vina |
| P2-B10 — UX, responsive, accessibilité | Cible validée mais aucun composant à évaluer |
| P2-B11 — Sauvegardes, export, portabilité | Q-604 non résolu |
| P2-B12 — Comparaison d’hébergement | Méthode validée mais fournisseur final ouvert (Q-606) |
| P2-B13 — Évolutions après MVP | Exclu explicitement |

**La seule étape réellement exploitable est l’amorçage technique (G5-a)**,
qui n’est **pas** une User Story du backlog : manifeste, outillage de base,
structure applicative, lint et formatage.

## 4. Procédure d’autorisation

### 4.1 Ce que le porteur doit fournir

| Élément | Format |
|---|---|
| Décision explicite | Formulation claire autorisant l’ouverture de G5 |
| Périmètre | Étapes concernées (G5-a seul, ou G5-a à G5-x) |
| Conditions | Prérequis résolus ou explicitement reportés |
| Limites | Ce qui reste interdit même après ouverture |
| Date et référence | Traçabilité dans le registre des décisions |

### 4.2 Ce que l’ouverture couvrirait

- Les opérations de **niveau 1** dans le périmètre autorisé.
- Les opérations de **niveau 2** après analyse et validation selon l’impact.
- Les commits sur la branche de travail.

### 4.3 Ce que l’ouverture ne couvrirait **pas**

- La fusion vers `main`.
- Le déploiement.
- La modification de production.
- L’utilisation de secrets réels.
- Les opérations destructrices.
- L’activation de services commerciaux réels.
- Les paiements et engagements financiers.
- La publication de contenus au nom d’ANBS’ Créart.
- La modification des permissions globales ou de la configuration de sécurité du compte.
- La création de `ARCHITECTURE_CIBLE.md`.

Ces opérations restent soumises à une **autorisation distincte**, même après
ouverture de G5.

## 5. Recommandation

**Ne pas ouvrir G5 dans l’état actuel.**

La condition #10 n’est pas satisfaite et les prérequis métier, médias,
juridiques et d’infrastructure ne sont pas résolus.

**Recommandation opérationnelle :**

1. Faire valider les livrables du Sprint 01 et confirmer ou corriger D-52/SRC-108.
2. Résoudre les conflits de statut signalés dans le compte rendu de la phase A.
3. Arbitrer Q-606, Q-607 et Q-505.
4. Obtenir les règles métier et les actifs de Vina.
5. Trancher les choix techniques non documentés (bundler, tests, lint, routage, migrations).
6. **Ouvrir G5-a uniquement**, avec un périmètre d’amorçage explicite et sans prétendre qu’une User Story du backlog est prête.

## 6. Ce que ce document ne fait pas

- Il n’ouvre pas G5.
- Il n’autorise aucune opération.
- Il ne résout aucun point ouvert.
- Il ne remplace pas la décision du porteur.
