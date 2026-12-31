# Audit du Product Backlog — ANBS’ Créart

**Version :** 1.0 — phase F
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Source de vérité :** `Recherche documentaire/08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md` §6
**Périmètre :** 13 éléments P2-B01 à P2-B13

> **Règle.** Ce document audite le backlog existant. Il ne le réécrit pas et ne
> modifie aucun périmètre. Les propositions de changement sont présentées
> séparément dans
> [`PRODUCT_GAP_ANALYSIS.md`](PRODUCT_GAP_ANALYSIS.md) et soumises à validation
> humaine.

---

## 1. Inventaire

| ID | Titre | Sprint documentaire | Statut réel | MVP |
|---|---|---|---|---|
| P2-B01 | Atelier d’arbitrage avec le porteur et Vina | 01 | **Prérequis satisfait** (D-F05) — D-33 à D-43 validés ; pas une story de code | Oui (prérequis) |
| P2-B02 | Catalogue, catégories et fiches | 01 | **Ouvert** — Q-101 à Q-106 non résolus | Oui |
| P2-B03 | Inventaire et manifeste des médias | 01 | **Ouvert** — aucun actif réel, droits inconnus | Oui |
| P2-B04 | Panier serveur et persistance | 02 | **Ouvert** — périmètre validé (D-34), détails à spécifier | Oui |
| P2-B05 | Formulaire de personnalisation | 01 | **Partiellement implémenté** — préparation locale du message (phase D) ; enregistrement serveur absent | Oui |
| P2-B06 | Demande serveur et administration | 02 | **Ouvert** — Q-205/Q-503 non résolus | Oui |
| P2-B07 | Intégration WhatsApp | 03 | **Ouvert** — Q-607 non résolu, aucun compte | Oui |
| P2-B08 | Authentification, rôles et sécurité | 02 | **Ouvert** — matrice de rôles à définir | Oui |
| P2-B09 | Suivi financier manuel | 01 | **Procédure opérationnelle** (D-F04) — suivi manuel hors site, pas de code | Oui (hors site) |
| P2-B10 | UX, responsive et accessibilité | 01 et 03 | **Critères transversaux** (D-F02) — appliqués à chaque story + audit final | Oui |
| P2-B11 | Sauvegardes, export et portabilité | 03 | **Ouvert** — Q-604 non résolu | Oui |
| P2-B12 | Comparaison d’hébergement | 03 | **Ouvert** — méthode validée (D-41), fournisseur final ouvert (Q-606) | Oui (prérequis déploiement) |
| P2-B13 | Évolutions après MVP | — | **Exclu** — D-21, après observation | Non |

### 1bis. Stories techniques intégrées (D-F01)

| ID | Titre | Sprint | Statut | MVP |
|---|---|---|---|---|
| P2-B15 | Modèle de données et migrations | 1 | **Intégrée** | Oui |
| P2-B16 | Couche API | 1 | **Intégrée** | Oui |
| P2-B17 | Environnements et secrets | 1 | **Intégrée** | Oui |
| P2-B18 | Bibliothèque de composants | 2 | **Intégrée** | Oui |
| P2-B19 | CI/CD | 7 | **Intégrée** | Oui |
| P2-B20 | Socle SEO | 3 | **Intégrée** | Oui |
| P2-B21 | Mentions légales et confidentialité | 7 | **Intégrée** | Oui |

---

## 2. Évaluation de la qualité de chaque story

### 2.1 Grille d’évaluation

| Critère | Question |
|---|---|
| Identifiant | Unique et stable ? |
| Titre | Compréhensible sans contexte ? |
| Acteur | Identifié ? |
| Besoin | Exprimé ? |
| Valeur | Justifiée ? |
| Critères d’acceptation | Présents, précis, testables ? |
| Dépendances | Explicites ? |
| Faisabilité | Compatible avec l’architecture ? |
| Statut | Réellement connu ? |

### 2.2 Évaluation détaillée

| ID | Identifiant | Titre | Acteur | Besoin | Valeur | Critères | Dépendances | Faisabilité | Statut |
|---|---|---|---|---|---|---|---|---|---|
| P2-B01 | ✅ | ✅ | ✅ Porteur/Vina | ✅ | ✅ | ⚠️ « validé ou ouvert » — pas testable | ✅ | ✅ | ✅ Traité |
| P2-B02 | ✅ | ✅ | ⚠️ Client + Vina | ✅ | ✅ | ⚠️ Taxonomie à définir | ⚠️ Q-101 à Q-106 | ⚠️ Dépend de P2-B03 | ⚠️ Ouvert |
| P2-B03 | ✅ | ✅ | ⚠️ Vina | ✅ | ✅ | ⚠️ Inventaire requis | ⚠️ Q-113 | ✅ | ⚠️ Ouvert |
| P2-B04 | ✅ | ✅ | ✅ Client | ✅ | ✅ | ⚠️ Détails à spécifier | ⚠️ P2-B02, P2-B08 | ⚠️ Dépend de P2-B08 | ⚠️ Ouvert |
| P2-B05 | ✅ | ✅ | ✅ Client | ✅ | ✅ | ⚠️ Champs à confirmer (Q-107) | ⚠️ P2-B02 (lots) | ✅ | ⚠️ Partiel |
| P2-B06 | ✅ | ✅ | ✅ Vina | ✅ | ✅ | ⚠️ Taxonomie ouverte (Q-112) | ⚠️ P2-B04, P2-B08 | ⚠️ Dépend de P2-B08 | ⚠️ Ouvert |
| P2-B07 | ✅ | ✅ | ✅ Client + Vina | ✅ | ✅ | ⚠️ Configuration à spécifier | ⚠️ Q-607, P2-B06 | ⚠️ Dépend de Q-607 | ⚠️ Ouvert |
| P2-B08 | ✅ | ✅ | ✅ Vina + admin | ✅ | ✅ | ⚠️ Matrice à définir | ⚠️ Q-110 | ✅ | ⚠️ Ouvert |
| P2-B09 | ✅ | ✅ | ✅ Vina | ✅ | ✅ | ⚠️ Rubriques à valider | ⚠️ Q-108 | ✅ (hors site) | ⚠️ Ouvert |
| P2-B10 | ✅ | ✅ | ✅ Tous | ✅ | ✅ | ⚠️ Cible, pas de critère mesurable | ✅ | ✅ | ⚠️ Ouvert |
| P2-B11 | ✅ | ✅ | ✅ Admin | ✅ | ✅ | ⚠️ RPO/RTO à définir | ⚠️ Q-604 | ⚠️ Dépend de Q-606 | ⚠️ Ouvert |
| P2-B12 | ✅ | ✅ | ✅ Porteur | ✅ | ✅ | ✅ Méthode validée | ⚠️ Q-606 | ✅ | ⚠️ Ouvert |
| P2-B13 | ✅ | ✅ | ✅ Client | ✅ | ✅ | ✅ Séquence après observation | — | ✅ | ✅ Exclu |

### 2.3 Constats

**Points forts :**

- Les 13 identifiants sont uniques et stables.
- Les décisions D-13 à D-52 couvrent les principaux arbitrages.
- Les dépendances documentaires sont largement tracées (Q-xxx).
- P2-B13 est explicitement exclu.

**Points faibles :**

1. **Critères d’acceptation rarement testables.** La plupart des stories disent « à spécifier », « à valider », « à confirmer ». C’est honnête, mais cela signifie qu’aucune story n’est prête à être développée sans clarification préalable.
2. **Acteurs souvent implicites.** Plusieurs stories ne disent pas qui fait quoi (client, Vina, administrateur technique).
3. **Dépendances circulaires potentielles.** P2-B04 (panier) dépend de P2-B08 (auth) pour les autorisations, mais P2-B08 n’est pas encore spécifiée.
4. **P2-B05 est partiellement implémentée** sans que le backlog le reflète. Le statut « ouvert » ne dit pas qu’une partie existe déjà.
5. **P2-B10 (UX/accessibilité) est une story transversale**, pas une story de fonctionnalité. Elle devrait être un ensemble de critères appliqués à chaque story, pas une story isolée.

---

## 3. Vérification des priorités

### 3.1 Priorité métier vs ordre technique

Le backlog valide en G3 l’ordre : **décisions → socle catalogue et médias → demande et administration → intégrations et hébergement → qualité, sécurité et sauvegardes → évolutions**.

Cet ordre est un ordre **documentaire**. Il ne correspond pas nécessairement à l’ordre **technique** d’implémentation, parce que :

- Le socle technique (déjà amorcé en phase D) précède le catalogue.
- Le modèle de données précède le panier et la demande.
- L’authentification précède l’administration.
- La qualité accompagne chaque story, pas seulement la fin.

### 3.2 Incohérences de priorité détectées

| Observation | Impact | Recommandation |
|---|---|---|
| P2-B10 (UX/accessibilité) est planifiée en Sprint 01 **et** Sprint 03 | Double comptage, risque de laisser la qualité de côté entre les deux | Transformer P2-B10 en **critères transversaux** appliqués à chaque story, avec un audit final |
| P2-B09 (suivi financier) est en Sprint 01 mais est **hors site** | Ce n’est pas une story de code ; c’est une procédure manuelle | Le traiter comme une **procédure opérationnelle**, pas comme une story de développement |
| P2-B01 (atelier d’arbitrage) est en Sprint 01 mais est **déjà traité** | Ce n’est pas une story à exécuter | Le marquer comme **prérequis satisfait**, pas comme story planifiée |
| P2-B12 (hébergement) est en Sprint 03 mais conditionne le **déploiement** | Le fournisseur final (Q-606) est ouvert | Le traiter comme **prérequis de déploiement**, pas comme story fonctionnelle |

### 3.3 Recommandation

Ne pas modifier les priorités du backlog. Les documenter comme suit :

- **Priorité métier** : ce que le backlog dit (ordre validé en G3).
- **Ordre technique** : ce que la roadmap propose, en expliquant les écarts.

Voir [`DEVELOPMENT_ROADMAP.md`](../05-EXECUTION/DEVELOPMENT_ROADMAP.md) §2.

---

## 4. Qualité des critères d’acceptation

### 4.1 Stories avec critères testables

| ID | Critère | Testable ? |
|---|---|---|
| P2-B12 | Comparaison documentée avec critères, sources datées et propriété des comptes | ✅ Oui (documentaire) |
| P2-B13 | Séquencé après observation | ✅ Oui (conditionnel) |

### 4.2 Stories avec critères partiels

| ID | Critère actuel | Ce qui manque |
|---|---|---|
| P2-B02 | « Taxonomie, règles par article, prix et disponibilité validés » | La taxonomie elle-même (Q-101), les prix (Q-102), les variantes (Q-103), les quantités (Q-104) |
| P2-B03 | « Originaux, associations, auteurs, licences, consentements documentés » | Les actifs réels (Q-113) |
| P2-B04 | « Lignes, variantes, quantités, identifiants, autorisations et instantanés spécifiés » | Le mécanisme d’identifiant opaque, les règles d’autorisation, les tests |
| P2-B05 | « Champs, références facultatives, consentement et traitement photo spécifiés » | Les champs exacts (Q-107), le consentement photo |
| P2-B06 | « Demande visible et annulable, comptes, listes/détails, statuts et ventes validées spécifiés » | La taxonomie des statuts (Q-112), le mécanisme de création serveur (Q-205/Q-503) |
| P2-B07 | « Parcours Cloud API/click-to-chat, consentement, médias, webhooks, coûts et autorisations documentés » | La configuration (Q-607), le compte, les coûts |
| P2-B08 | « Matrice des permissions, médias publics/privés, secrets, journaux et révocation spécifiés » | La matrice elle-même (Q-110) |
| P2-B09 | « Rubriques, règles de paiement partiel, annulation, correction, accès et conservation validés » | Les rubriques (Q-108) |
| P2-B10 | « Parcours, états, clavier, reflow, contrastes et mouvement réduit spécifiés » | Les critères mesurables (WCAG 2.2 AA, budgets) |
| P2-B11 | « Périmètre base et originaux, manifestes, droits, permissions, fréquences, rétention et RPO/RTO définis » | Les valeurs RPO/RTO (Q-604) |

### 4.3 Constat

**Aucune story fonctionnelle n’a de critères d’acceptation entièrement testables en l’état.** C’est la conséquence directe des questions ouvertes Q-101 à Q-115. Ce n’est pas un défaut du backlog — c’est l’état honnête d’un produit dont les règles métier n’ont pas encore été fournies par Vina.

**Conséquence pour la planification :** les sprints doivent être structurés pour produire des **incréments vérifiables avec des données de démonstration clairement marquées**, et non pour livrer un catalogue réel avant que Vina n’ait fourni les règles.

---

## 5. Dépendances

### 5.1 Graphe de dépendances

```text
P2-B01 (arbitrage) ─── prérequis satisfait
       │
       ▼
P2-B08 (auth/rôles) ◄── Q-110
       │
       ├──► P2-B04 (panier serveur) ◄── Q-204 (résolue D-34)
       │         │
       │         ▼
       │    P2-B06 (demande/admin) ◄── Q-205/Q-503
       │         │
       │         ├──► P2-B07 (WhatsApp) ◄── Q-607
       │         │
       │         └──► P2-B09 (suivi financier) ◄── Q-108
       │
       └──► P2-B02 (catalogue) ◄── Q-101 à Q-106
                 │
                 ├──► P2-B03 (médias) ◄── Q-113
                 │
                 └──► P2-B05 (formulaire) ◄── Q-107

P2-B10 (UX/a11y) ─── transverse, s’applique à toutes
P2-B11 (sauvegardes) ◄── Q-604, Q-606
P2-B12 (hébergement) ◄── Q-606
P2-B13 (évolutions) ─── post-MVP, exclu
```

### 5.2 Dépendances bloquantes

| Dépendance | Bloque | Type | Résolution |
|---|---|---|---|
| Q-101 à Q-106 | P2-B02, P2-B04, P2-B05 | Métier | Vina |
| Q-113 | P2-B02, P2-B03 | Métier / droits | Vina / porteur |
| Q-107 | P2-B05 | Métier | Vina |
| Q-110 | P2-B08 | Métier | Porteur / Vina |
| Q-205 / Q-503 | P2-B06 | Technique / produit | Spécifier puis implémenter |
| Q-607 | P2-B07 | Technique / compte | Vina / porteur |
| Q-606 | P2-B12, déploiement | Technique / compte | Porteur |
| Q-604 | P2-B11 | Opérationnel | Porteur / prestataire |

### 5.3 Cycles de dépendances

**Aucun cycle détecté.** Le graphe est un arbre orienté depuis P2-B01.

### 5.4 Dépendances techniques non tracées dans le backlog

| Dépendance | Stories concernées | Observation |
|---|---|---|
| Modèle de données Supabase | P2-B02, P2-B04, P2-B06, P2-B08 | Aucune story ne porte explicitement le schéma ; c’est un prérequis transversal |
| Couche API | P2-B04, P2-B06, P2-B07 | Aucune story ne spécifie les endpoints |
| Gestion des environnements | Toutes | `.env`, secrets, configuration par environnement |
| Stratégie de tests d’intégration | Toutes | Les tests actuels sont unitaires et de composants ; pas d’intégration |
| Stratégie de médias (Storage) | P2-B02, P2-B03, P2-B05 | Upload, droits, déclinaisons, CDN |

---

## 6. Incohérences détectées

| # | Incohérence | Où | Gravité | Recommandation |
|---|---|---|---|---|
| I-01 | P2-B05 est partiellement implémentée mais le backlog dit « ouvert » | Backlog §6 vs code | Moyenne | Mettre à jour le statut dans le suivi, pas dans le backlog source |
| I-02 | P2-B10 est planifiée deux fois (Sprint 01 et 03) | Roadmap | Moyenne | Transformer en critères transversaux + audit final |
| I-03 | P2-B09 est hors site mais planifiée comme story de code | Roadmap | Faible | Le traiter comme procédure opérationnelle |
| I-04 | P2-B01 est déjà traité mais planifié comme story | Roadmap | Faible | Le marquer comme prérequis satisfait |
| I-05 | Aucune story ne porte le modèle de données ni la couche API | Backlog | **Importante** | Ajouter des stories techniques proposées (voir gap analysis) |
| I-06 | Les documents Digital Experience sont « mis de côté » (D-20) mais l’utilisateur les réintroduit explicitement | Q-114/Q-306 vs demande phase F | **Importante** | Décision à valider : D-20 doit être mis à jour |
| I-07 | Le statut « Sprint 01 exécuté » (DECISIONS_ET_DIRECTIVES v2.4) contredit « préparé pour revue » (REGISTRE_QUESTIONS_OUVERTES v2.5) | Registres | Faible | Documenter la contradiction, ne pas la résoudre unilatéralement |

---

## 7. Synthèse

| Indicateur | Valeur |
|---|---|
| Stories inventoriées | 13 |
| Stories exclues (P2-B13) | 1 |
| Stories fonctionnelles | 9 (P2-B02 à P2-B07, P2-B09, P2-B10) |
| Stories techniques transverses | 3 (P2-B08, P2-B11, P2-B12) |
| Stories prérequis | 1 (P2-B01) |
| Stories avec critères entièrement testables | 2 (P2-B12, P2-B13) |
| Stories partiellement implémentées | 1 (P2-B05) |
| Dépendances bloquantes | 8 |
| Incohérences détectées | 7 |

**Conclusion :** le backlog est **structuré et honnête**, mais **pas directement exécutable**. Les règles métier manquantes (Q-101 à Q-115) et les prérequis techniques non tracés (modèle de données, API) doivent être traités avant ou pendant les premiers sprints.

---

## 8. Sources

- `Recherche documentaire/08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md` — backlog de référence.
- `Recherche documentaire/08-partie-ii/ROADMAP_SPRINT_PLANNING.md` — roadmap documentaire.
- `Recherche documentaire/08-partie-ii/sprint-01/` — livrables du Sprint 01 documentaire.
- `Recherche documentaire/08-partie-ii/SPRINT_02_PANIER_DEMANDE_ARCHITECTURE.md` — Sprint 02 documentaire.
- `Recherche documentaire/08-partie-ii/SPRINT_03_INTEGRATIONS_QUALITE_EXPLOITATION.md` — Sprint 03 documentaire.
- `Recherche documentaire/00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md` — questions ouvertes.
- `Recherche documentaire/00-pilotage/REGISTRE_DECISIONS.md` — décisions D-13 à D-52.
- [`MVP_SCOPE.md`](MVP_SCOPE.md) — périmètre MVP consolidé.
- [`PHASE_D_IMPLEMENTATION_LOG.md`](../05-EXECUTION/PHASE_D_IMPLEMENTATION_LOG.md) — première implémentation.
- [`PHASE_E_IMPLEMENTATION_REVIEW.md`](../05-EXECUTION/PHASE_E_IMPLEMENTATION_REVIEW.md) — revue.
