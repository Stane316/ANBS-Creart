# Documentation opérationnelle — ANBS’ Créart

**Version :** 1.6 — Sprint 1 et Sprint 2 implémentés
**Date :** 26 décembre 2026 (UTC)
**Statut :** décisions D-F01 à D-F05 validées ; **Sprint 1 et Sprint 2 implémentés, en attente de validation humaine** ; 200 tests réussis
**Branche :** `arena/7f26b3c2-anbs-creart`

## Objet de ce dossier

`docs/` est l’**espace de travail opérationnel** du projet. Il contient des
documents synthétiques **réutilisés** depuis le corpus de recherche
documentaire, organisés pour être consultés directement par l’agent de
développement et son responsable humain.

Le corpus `Recherche documentaire/` reste l’**archive de référence**. Il
n’est ni déplacé, ni supprimé, ni modifié par la présente organisation.
Il reste la source de vérité détaillée lorsque `docs/` renvoie vers lui.

> **Limite.** `docs/` ne contient ni code, ni schéma SQL, ni configuration
> de service, ni test, ni déploiement. Il organise l’information existante ;
> il ne tranche aucun point ouvert et n’autorise aucune opération G5.

## Navigation

| Dossier | Contenu | Document |
|---|---|---|
| `00-PILOTAGE/` | Contexte, gouvernance, permissions, comptes rendus | [PROJECT_CONTEXT.md](00-PILOTAGE/PROJECT_CONTEXT.md) · [DEVELOPMENT_GOVERNANCE.md](00-PILOTAGE/DEVELOPMENT_GOVERNANCE.md) · [AGENT_PERMISSIONS.md](00-PILOTAGE/AGENT_PERMISSIONS.md) · [G5_TRANSITION_PROPOSAL.md](00-PILOTAGE/G5_TRANSITION_PROPOSAL.md) · [CONSOLIDATION_REPORT.md](00-PILOTAGE/CONSOLIDATION_REPORT.md) · [PHASE_B_REPORT.md](00-PILOTAGE/PHASE_B_REPORT.md) · [GITIGNORE_PROPOSAL.md](00-PILOTAGE/GITIGNORE_PROPOSAL.md) |
| `01-PRODUCT/` | Périmètre MVP, règles métier, audit du backlog, lacunes | [MVP_SCOPE.md](01-PRODUCT/MVP_SCOPE.md) · [PRODUCT_BACKLOG_AUDIT.md](01-PRODUCT/PRODUCT_BACKLOG_AUDIT.md) · [PRODUCT_GAP_ANALYSIS.md](01-PRODUCT/PRODUCT_GAP_ANALYSIS.md) |
| `02-DESIGN/` | Direction créative, UX, médias, accessibilité, systèmes Digital Experience, tokens et composants | [DESIGN_BRIEF.md](02-DESIGN/DESIGN_BRIEF.md) · [DESIGN_TOKENS.md](02-DESIGN/DESIGN_TOKENS.md) · [COMPONENT_GUIDE.md](02-DESIGN/COMPONENT_GUIDE.md) · [DIGITAL_EXPERIENCE_DESIGN_SYSTEM.md](02-DESIGN/DIGITAL_EXPERIENCE_DESIGN_SYSTEM.md) · [DIGITAL_EXPERIENCE_UX_QUALITY_SYSTEM.md](02-DESIGN/DIGITAL_EXPERIENCE_UX_QUALITY_SYSTEM.md) · [DIGITAL_EXPERIENCE_3D_MOTION_ENGINEERING_SYSTEM.md](02-DESIGN/DIGITAL_EXPERIENCE_3D_MOTION_ENGINEERING_SYSTEM.md) |
| `03-TECHNICAL/` | Stack, données, sécurité, infrastructure, dépendances | [TECHNICAL_BASELINE.md](03-TECHNICAL/TECHNICAL_BASELINE.md) · [DEPENDENCY_POLICY.md](03-TECHNICAL/DEPENDENCY_POLICY.md) |
| `04-QUALITY/` | Cibles, budgets, matrice de validation, registre des tests | [QUALITY_PLAN.md](04-QUALITY/QUALITY_PLAN.md) · [TEST_AND_ISSUE_REGISTER.md](04-QUALITY/TEST_AND_ISSUE_REGISTER.md) |
| `05-EXECUTION/` | Séquencement, workflow, gates, autorisation G5, audit technique, revue d’implémentation, roadmap, plan de sprints, suivi | [EXECUTION_PLAN.md](05-EXECUTION/EXECUTION_PLAN.md) · [DEVELOPMENT_WORKFLOW.md](05-EXECUTION/DEVELOPMENT_WORKFLOW.md) · [G5_AUTHORIZATION.md](05-EXECUTION/G5_AUTHORIZATION.md) · [PHASE_C_TECHNICAL_AUDIT.md](05-EXECUTION/PHASE_C_TECHNICAL_AUDIT.md) · [PHASE_D_IMPLEMENTATION_LOG.md](05-EXECUTION/PHASE_D_IMPLEMENTATION_LOG.md) · [PHASE_E_IMPLEMENTATION_REVIEW.md](05-EXECUTION/PHASE_E_IMPLEMENTATION_REVIEW.md) · [DEVELOPMENT_ROADMAP.md](05-EXECUTION/DEVELOPMENT_ROADMAP.md) · [SPRINT_PLAN.md](05-EXECUTION/SPRINT_PLAN.md) · [SPRINT_TRACKING.md](05-EXECUTION/SPRINT_TRACKING.md) · [PHASE_F_SPRINT_01_LOG.md](05-EXECUTION/PHASE_F_SPRINT_01_LOG.md) · [PHASE_F_SPRINT_02_LOG.md](05-EXECUTION/PHASE_F_SPRINT_02_LOG.md) |
| `06-ECOSYSTEM/` | Référentiel technologique à trois niveaux | [TECH_STACK_REFERENCE.md](06-ECOSYSTEM/TECH_STACK_REFERENCE.md) |

## Par où commencer

1. **Comprendre le projet** → [PROJECT_CONTEXT.md](00-PILOTAGE/PROJECT_CONTEXT.md)
2. **Connaître les règles de travail** → [DEVELOPMENT_GOVERNANCE.md](00-PILOTAGE/DEVELOPMENT_GOVERNANCE.md)
3. **Savoir ce qui est permis** → [AGENT_PERMISSIONS.md](00-PILOTAGE/AGENT_PERMISSIONS.md)
4. **Connaître le périmètre à construire** → [MVP_SCOPE.md](01-PRODUCT/MVP_SCOPE.md)
5. **Connaître la stack et les règles de dépendances** → [TECH_STACK_REFERENCE.md](06-ECOSYSTEM/TECH_STACK_REFERENCE.md) · [DEPENDENCY_POLICY.md](03-TECHNICAL/DEPENDENCY_POLICY.md)
6. **Connaître le cycle d’implémentation** → [DEVELOPMENT_WORKFLOW.md](05-EXECUTION/DEVELOPMENT_WORKFLOW.md)
7. **Comprendre l’audit du backlog et les lacunes** → [PRODUCT_BACKLOG_AUDIT.md](01-PRODUCT/PRODUCT_BACKLOG_AUDIT.md) · [PRODUCT_GAP_ANALYSIS.md](01-PRODUCT/PRODUCT_GAP_ANALYSIS.md)
8. **Connaître la roadmap et le plan de sprints** → [DEVELOPMENT_ROADMAP.md](05-EXECUTION/DEVELOPMENT_ROADMAP.md) · [SPRINT_PLAN.md](05-EXECUTION/SPRINT_PLAN.md) · [SPRINT_TRACKING.md](05-EXECUTION/SPRINT_TRACKING.md)
9. **Décider de l’ouverture de G5** → [G5_AUTHORIZATION.md](05-EXECUTION/G5_AUTHORIZATION.md) · [PHASE_B_REPORT.md](00-PILOTAGE/PHASE_B_REPORT.md)

## Correspondance avec l’archive

Chaque document de `docs/` cite ses sources dans sa section finale. Le
tableau ci-dessous donne la correspondance principale.

| Document `docs/` | Sources principales dans `Recherche documentaire/` |
|---|---|
| `00-PILOTAGE/PROJECT_CONTEXT.md` | `07-synthese/DECISIONS_ET_DIRECTIVES.md`, `07-synthese/EXIGENCES_MVP.md`, `00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md` |
| `00-PILOTAGE/DEVELOPMENT_GOVERNANCE.md` | `07-synthese/DECISIONS_ET_DIRECTIVES.md` §5, `08-partie-ii/ROADMAP_SPRINT_PLANNING.md` |
| `00-PILOTAGE/G5_TRANSITION_PROPOSAL.md` | `09-partie-iii/AUDIT_ECOSYSTEME_ET_AGENTIQUE.md`, `06-qualite/PLAN_VALIDATION.md`, `08-partie-ii/ROADMAP_SPRINT_PLANNING.md` |
| `00-PILOTAGE/AGENT_PERMISSIONS.md` | `DECISIONS_ET_DIRECTIVES.md` §5, `ROADMAP_SPRINT_PLANNING.md`, capacités vérifiées en phase B |
| `00-PILOTAGE/PHASE_B_REPORT.md` | Comptes rendus de phase A, capacités mesurées en phase B |
| `01-PRODUCT/MVP_SCOPE.md` | `07-synthese/EXIGENCES_MVP.md`, `08-partie-ii/SPECIFICATIONS_ET_BACKLOG.md`, `08-partie-ii/sprint-01/` |
| `02-DESIGN/DESIGN_BRIEF.md` | `03-marque/PLATEFORME_MARQUE.md`, `03-marque/STRATEGIE_MEDIAS.md`, `04-ux/ARCHITECTURE_INFORMATION.md`, `04-ux/PARCOURS_UTILISATEURS.md` |
| `03-TECHNICAL/TECHNICAL_BASELINE.md` | `05-architecture/ETUDE_OPTIONS.md`, `05-architecture/MODELE_DONNEES.md`, `05-architecture/SECURITE_CONFIDENTIALITE.md`, `05-architecture/COUTS_DEPENDENCIES.md` |
| `03-TECHNICAL/DEPENDENCY_POLICY.md` | `DECISIONS_ET_DIRECTIVES.md` §1 et §3, `COUTS_DEPENDENCIES.md`, capacités réseau vérifiées en phase B |
| `04-QUALITY/QUALITY_PLAN.md` | `06-qualite/EXIGENCES_TRANSVERSES.md`, `06-qualite/PLAN_VALIDATION.md` |
| `05-EXECUTION/EXECUTION_PLAN.md` | `08-partie-ii/ROADMAP_SPRINT_PLANNING.md`, `08-partie-ii/PONTS_ENTRE_SOUS_SPRINTS.md`, `08-partie-ii/SPRINT_02_PANIER_DEMANDE_ARCHITECTURE.md`, `08-partie-ii/SPRINT_03_INTEGRATIONS_QUALITE_EXPLOITATION.md` |
| `05-EXECUTION/DEVELOPMENT_WORKFLOW.md` | `ROADMAP_SPRINT_PLANNING.md`, `PLAN_VALIDATION.md`, règles Git vérifiées en phase B |
| `05-EXECUTION/G5_AUTHORIZATION.md` | `G5_TRANSITION_PROPOSAL.md`, `AUDIT_ECOSYSTEME_ET_AGENTIQUE.md`, capacités vérifiées en phase B |
| `05-EXECUTION/PHASE_C_TECHNICAL_AUDIT.md` | Audit du dépôt : Git, structure, environnement, dépendances, configurations, commandes, tests |
| `00-PILOTAGE/GITIGNORE_PROPOSAL.md` | Correction de configuration autonome (phase C) |
| `05-EXECUTION/PHASE_D_IMPLEMENTATION_LOG.md` | Journal d’implémentation de la première User Story (avec erratum de la phase E) |
| `04-QUALITY/TEST_AND_ISSUE_REGISTER.md` | Registre des tests exécutés et des anomalies (phase E) |
| `05-EXECUTION/PHASE_E_IMPLEMENTATION_REVIEW.md` | Revue de la première implémentation (phase E) |
| `01-PRODUCT/PRODUCT_BACKLOG_AUDIT.md` | Audit du backlog P2-B01 à P2-B13 (phase F) |
| `01-PRODUCT/PRODUCT_GAP_ANALYSIS.md` | Analyse des lacunes et propositions (phase F) |
| `05-EXECUTION/DEVELOPMENT_ROADMAP.md` | Roadmap de développement (phase F) |
| `05-EXECUTION/SPRINT_PLAN.md` | Plan officiel des sprints (phase F) |
| `05-EXECUTION/SPRINT_TRACKING.md` | Suivi centralisé des sprints et stories (phase F) |
| `02-DESIGN/DIGITAL_EXPERIENCE_*.md` | Systèmes de conception Digital Experience (réintroduits en phase F) |
| `06-ECOSYSTEM/TECH_STACK_REFERENCE.md` | `07-synthese/DECISIONS_ET_DIRECTIVES.md` §1 et §3, `05-architecture/COUTS_DEPENDENCIES.md`, `05-architecture/ETUDE_OPTIONS.md` |

## État de l’environnement

| Élément | État constaté (phase E) |
|---|---|
| Code applicatif | **Présent** — socle technique et formulaire de personnalisation (P2-B05) |
| Configuration de projet | **Présente** — `package.json`, `tsconfig*.json`, `vite.config.ts`, `eslint.config.js`, `vitest.config.ts` |
| Scripts et résultats de test | **36 tests automatisés** — 17 unitaires (`node:test`) + 19 de composants (`vitest`) |
| Schéma SQL | **Absent** |
| `ARCHITECTURE_CIBLE.md` | **Absent** (création interdite sans validation humaine explicite) |
| Corpus documentaire | **Intact** — 60 fichiers Markdown et 3 moodboards PNG |
| Dépôt Git | Présent, branche de travail `arena/7f26b3c2-anbs-creart`, synchronisée avec le distant |

Conséquence : la transition G5 a amorcé le dépôt applicatif. La première
implémentation est examinée dans
[PHASE_E_IMPLEMENTATION_REVIEW.md](05-EXECUTION/PHASE_E_IMPLEMENTATION_REVIEW.md).

### Capacités vérifiées en phase B

Les capacités de l’environnement ont été mesurées. Synthèse :

| Capacité | État |
|---|---|
| Dépôt, branche, lecture/écriture, commandes, Git, persistance, isolation | **Vérifiées** |
| Réseau vers npm et PyPI | **Vérifié** |
| Processus longue durée et serveur local | **Vérifié** |
| Installation réelle de dépendances | **Non éprouvée** — interdite par la mission |
| Tests et builds applicatifs | **Non éprouvés** — aucun code |
| Sites de documentation officiels | **Non disponibles** |

Détail dans [PHASE_B_REPORT.md](00-PILOTAGE/PHASE_B_REPORT.md) §2.
