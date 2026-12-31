# Audit de l’existant — état du dépôt après nettoyage

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Commit de référence :** `e63fa88`
**Objet :** établir l’état réel du dépôt avant l’arrivée du nouveau frontend

---

## 1. Objet et méthode

Le nettoyage a retiré l’ancienne implémentation. Cet audit répond à une
question simple :

> **Que reste-t-il réellement dans le dépôt, et que vaut-il ?**

Méthode : inventaire exhaustif des fichiers suivis, puis confrontation de
chaque document à l’état réel du dépôt. Un document est déclaré **obsolète**
lorsqu’il affirme une chose que le dépôt contredit.

**Aucun document n’a été modifié par cet audit.** Les constats sont dressés,
les décisions sont proposées, rien n’est appliqué.

---

## 2. Inventaire vérifié

| Catégorie | Fichiers | Détail |
|---|---:|---|
| `docs/` | **43** | Documentation opérationnelle |
| `Recherche documentaire/` | **62** | Archive de recherche et de cadrage |
| `supabase/` | **3** | 11 tables, 4 énumérations, 12 index, **30 politiques RLS**, 3 inserts |
| `BLUEPRINT_ANBS_CREART.md` | 1 | 1 737 lignes — blueprint d’ingénierie |
| `.env.example` | 1 | Variables documentées, **aucune valeur réelle** |
| `.gitignore` | 1 | Exclut `node_modules/`, `dist/`, `.env`, `.env.local` |
| **Total** | **112** | 104 `.md`, 3 `.sql`, 3 `.png` |

**Aucun fichier de code frontend ne subsiste.** Vérifié :
`git ls-files | grep -E '\.(tsx?|jsx?|css|html|vue|svelte)$'` → aucun résultat.

---

## 3. Classification des documents

### 3.1 Documents valides et directement exploitables

Ces documents ne sont contredits par aucun élément du dépôt. Ils constituent
la matière première du nouveau frontend.

| Document | Utilité pour la suite |
|---|---|
| `00-PILOTAGE/PROJECT_CONTEXT.md` | Contexte du projet |
| `00-PILOTAGE/DEVELOPMENT_GOVERNANCE.md` | Règles de gouvernance |
| `00-PILOTAGE/AGENT_PERMISSIONS.md` | Ce qui est permis ou non |
| `00-PILOTAGE/CONSOLIDATION_REPORT.md` | Consolidation de phase A |
| `00-PILOTAGE/G5_TRANSITION_PROPOSAL.md` | Proposition de transition |
| `01-PRODUCT/MVP_SCOPE.md` | Périmètre MVP |
| `01-PRODUCT/PRODUCT_BACKLOG_AUDIT.md` | Audit du backlog |
| `02-DESIGN/DESIGN_BRIEF.md` | Direction artistique T2 |
| `02-DESIGN/DIGITAL_EXPERIENCE_DESIGN_SYSTEM.md` | Système de design (1 573 l.) |
| `02-DESIGN/DIGITAL_EXPERIENCE_UX_QUALITY_SYSTEM.md` | Qualité UX (1 590 l.) |
| `02-DESIGN/DIGITAL_EXPERIENCE_3D_MOTION_ENGINEERING_SYSTEM.md` | Mouvement (2 483 l.) |
| `02-DESIGN/VISUAL_REFERENCE_LIBRARY.md` | Bibliothèque de références |
| `02-DESIGN/VISUAL_REFERENCE_RESEARCH.md` | Recherche de références |
| `03-TECHNICAL/DEPENDENCY_POLICY.md` | Politique de dépendances |
| `06-ECOSYSTEM/TECH_STACK_REFERENCE.md` | Référentiel technologique |
| `06-ECOSYSTEM/REACT_COMPONENTS_AND_LIBRARIES.md` | Composants React évalués |
| `04-QUALITY/QUALITY_PLAN.md` | Plan qualité |
| `05-EXECUTION/DEVELOPMENT_WORKFLOW.md` | Cycle d’implémentation |
| `05-EXECUTION/EXECUTION_PLAN.md` | Plan d’exécution |
| `05-EXECUTION/DEVELOPMENT_ROADMAP.md` | Roadmap |
| `05-EXECUTION/SPRINT_PLAN.md` | Plan de sprints |
| `05-EXECUTION/G5_AUTHORIZATION.md` | Autorisation G5 |
| `05-EXECUTION/REPOSITORY_CLEANUP_LOG.md` | Journal du nettoyage |
| **`Recherche documentaire/` (62 fichiers)** | **Archive de référence — tout est valide** |

### 3.2 Documents obsolètes — à corriger

Ces documents affirment une chose que le dépôt contredit.

| Document | Affirmation | État réel |
|---|---|---|
| **`docs/README.md`** | « Code applicatif : **Présent** » | **Aucun code** |
| **`docs/README.md`** | « Configuration de projet : **Présente** — `package.json`, `tsconfig*.json`, `vite.config.ts`… » | **Tous supprimés** |
| **`docs/README.md`** | « Schéma SQL : **Absent** » | **Présent** — `supabase/` (3 fichiers) |
| **`docs/README.md`** | « Corpus documentaire : 60 fichiers Markdown » | **104 fichiers** |
| **`docs/README.md`** | « 200 tests réussis » | **Aucun test** |
| `02-DESIGN/DESIGN_TOKENS.md` | « Fichier source : `src/styles/index.css` » | **Supprimé** |
| `02-DESIGN/COMPONENT_GUIDE.md` | « Code : `src/components/ui/` » · « Tests : `tests/components/ui/` » | **Supprimés** |
| `03-TECHNICAL/TECHNICAL_BASELINE.md` | « aucun schéma SQL » | **Faux depuis le Sprint 1** — `supabase/` existait déjà |
| `00-PILOTAGE/GITIGNORE_PROPOSAL.md` | « Le dépôt ne contient **aucun** `.gitignore` » | **Faux depuis la phase C** — `.gitignore` existe |

> **Remarque.** Deux de ces documents étaient **déjà faux avant le
> nettoyage** : `TECHNICAL_BASELINE.md` et `GITIGNORE_PROPOSAL.md`. Le
> nettoyage n’a pas créé ces incohérences, il les a rendues plus visibles.

### 3.3 Documents partiellement obsolètes — contenu utile, références mortes

| Document | Ce qui reste utile | Ce qui est mort |
|---|---|---|
| `04-QUALITY/TEST_AND_ISSUE_REGISTER.md` | **R-01** — les polices déclarées ne sont jamais chargées. Constat toujours pertinent pour le nouveau frontend | Tests T-01 à T-13 — supprimés |
| `01-PRODUCT/PRODUCT_GAP_ANALYSIS.md` | Analyse des lacunes produit | 9 références à `src/` |
| `02-DESIGN/VISUAL_QUALITY_GAP_ANALYSIS.md` | Analyse des écarts de qualité | 2 références |
| `02-DESIGN/ANBS_CREART_VISUAL_DIRECTION.md` | Direction T2 consolidée | 1 référence |
| `02-DESIGN/INTERACTION_AND_MOTION_REFERENCE.md` | Principes de mouvement | 2 références |
| `02-DESIGN/VISUAL_REFERENCE_AUDIT.md` | Audit des références | 1 référence |
| `02-DESIGN/VISUAL_REFERENCE_EVIDENCE/00_MOODBOARD_MEASUREMENTS.md` | Mesures des moodboards | 1 référence |
| `05-EXECUTION/SPRINT_TRACKING.md` | Suivi des stories et questions ouvertes | Statuts de sprints dont le code a été retiré |

### 3.4 Documents historiques — traces à conserver, non références

Ces documents décrivent des étapes révolues. Ils ont une valeur de **trace**,
pas de référence technique.

| Document | Ce qu’il documente |
|---|---|
| `05-EXECUTION/PHASE_D_IMPLEMENTATION_LOG.md` | Première implémentation (P2-B05) |
| `05-EXECUTION/PHASE_E_IMPLEMENTATION_REVIEW.md` | Revue de la première implémentation |
| `05-EXECUTION/PHASE_F_SPRINT_01_LOG.md` | Sprint 1 — données et authentification |
| `05-EXECUTION/PHASE_F_SPRINT_02_LOG.md` | Sprint 2 — tokens et composants |
| `05-EXECUTION/PHASE_C_TECHNICAL_AUDIT.md` | Audit technique du dépôt (phase C) |
| `00-PILOTAGE/PHASE_B_REPORT.md` | Capacités vérifiées en phase B |

---

## 4. Le point le plus urgent

**`docs/README.md` est l’index de toute la documentation. Il est aujourd’hui
le document le plus faux du dépôt.**

Il affirme, en cinq endroits, un état qui n’existe plus :

| Ligne | Affirmation | Réalité |
|---|---|---|
| 5 | « Sprint 1 et Sprint 2 implémentés ; 200 tests réussis » | Aucun code, aucun test |
| 84 | « Code applicatif : Présent » | Aucun code |
| 85 | « Configuration : `package.json`, `vite.config.ts`… » | Tous supprimés |
| 87 | « Schéma SQL : Absent » | `supabase/` présent |
| 89 | « 60 fichiers Markdown » | 104 fichiers |

**Conséquence :** quiconque ouvre `docs/README.md` en premier — y compris un
futur agent ou un nouveau collaborateur — recevra une description fausse du
projet.

---

## 5. Points de vigilance pour l’arrivée du nouveau frontend

### 5.1 Le `.gitignore` doit protéger les secrets

Le nouveau frontend apportera son propre `.gitignore`. **Il doit impérativement
exclure** :

```text
.env
.env.local
.env.*.local
node_modules/
dist/
```

À défaut, un fichier `.env.local` contenant des clés Supabase pourrait être
publié. **C’est le risque le plus concret de l’intégration.**

### 5.2 Cohérence du `.env.example`

Le nouveau `.env.example` doit rester cohérent avec `supabase/` :

| Variable | Usage |
|---|---|
| `VITE_SUPABASE_URL` | URL du projet Supabase |
| `VITE_SUPABASE_ANON_KEY` | Clé publique « anon » — **jamais** `service_role` |
| `VITE_WHATSAPP_DESTINATION` | Destinataire de la personnalisation (Q-607) |
| `VITE_APP_ENV` | `development` \| `test` \| `production` |
| `VITE_DEMO_MODE` | `true` tant que le contenu réel n’est pas validé |

### 5.3 `supabase/` est la spécification de données

Le nouveau frontend devra s’y brancher. Il contient **11 tables**, **4 énumérations**, **12 index** et **30 politiques RLS** — c’est la spécification complète du modèle de données, pas un artefact.

### 5.4 Aucun conflit de fusion à attendre

C’est le bénéfice direct du nettoyage. Les fichiers que le nouveau frontend
apportera — `src/`, `tests/`, `package.json`, `index.html`, `vite.config.ts`,
`tsconfig*.json` — **n’existent plus dans le dépôt**. Ils seront ajoutés sans
collision.

### 5.5 Seize documents pointent vers des chemins supprimés

Ils ne sont pas faux dans leur fond, mais leurs liens internes sont morts.
Ils sont listés en §3.2 et §3.3.

---

### 5.6 État réel de `main` — ce qui n’y est pas

Constat vérifié le 26 décembre 2026 :

```text
$ git ls-tree -r --name-only origin/main | wc -l
57
```

`origin/main` (commit `8afb4f1`) ne contient **que 57 fichiers** :

| Contenu de `main` | Fichiers |
|---|---:|
| `BLUEPRINT_ANBS_CREART.md` | 1 |
| `Recherche documentaire/` | 56 |
| **Total** | **57** |

**Ce qui n’existe PAS sur `main` :**

| Élément | Fichiers absents de `main` |
|---|---:|
| **`docs/` — intégralité** | **43** |
| `Recherche documentaire/08-partie-ii/sprint-01/` | 6 |
| `supabase/` | 3 |
| `.env.example` | 1 |
| `.gitignore` | 1 |
| **Total manquant** | **54** |

> **Conséquence directe.** Si le nouveau frontend est poussé sur `main`
> **sans** fusionner la PR #1 au préalable, `main` ne recevra que le nouveau
> frontend. Les **43 fichiers de `docs/`**, les **6 fichiers du sprint-01**,
> `supabase/` et les deux fichiers de configuration **resteront absents de
> `main`**.
>
> Ce serait la perte de toute la documentation opérationnelle — précisément
> ce que la mission de nettoyage devait éviter.
>
> **Les 54 fichiers ne sont pas perdus** : ils sont dans la branche de
> travail et dans la PR #1. Mais ils ne seront sur `main` que si la PR est
> fusionnée.

### Précision sur `.gitignore` et `.env.example`

Ces deux fichiers **n’existent pas sur `main`**. Ils ont été créés pendant
la branche de travail (phases A et C).

Ils ne peuvent donc pas être « récupérés sur `main` » : ils viendront soit
de la fusion de la PR #1, soit du nouveau frontend qui les apportera.

---

## 6. Décisions attendues

| # | Décision | Bloquant pour |
|---|---|---|
| 1 | **Mettre à jour `docs/README.md`** pour refléter l’état réel du dépôt | La lisibilité de toute la documentation |
| 2 | **Mettre à jour les 16 documents** aux liens morts | La navigation documentaire |
| 3 | **Statuer sur `DESIGN_TOKENS.md` et `COMPONENT_GUIDE.md`** : les conserver comme référence de l’ancienne base, ou les marquer obsolètes | La clarté du corpus design |
| 4 | **Vérifier le `.gitignore` du nouveau frontend** avant son premier commit | La sécurité des secrets |
| 5 | **Fusionner la PR #1 avant de pousser sur `main`** — sinon les 43 fichiers de `docs/`, les 6 fichiers du sprint-01, `supabase/` et les deux configurations restent absents de `main` | **La préservation de la documentation** |

> **Aucune de ces décisions n’a été appliquée.** Elles sont proposées, pas
> réalisées.

---

## 7. Ce que cet audit ne couvre pas

- **Le nouveau frontend** — il n’est pas encore arrivé. Son audit viendra.
- **La qualité du contenu documentaire** — seul l’accord avec l’état du dépôt a été vérifié, pas l’exactitude du fond.
- **Les liens externes** — seuls les liens internes ont été examinés.

---

## 8. Sources

- `git ls-files` — inventaire exhaustif
- `grep` sur les 43 documents de `docs/` — détection des affirmations obsolètes
- `supabase/migrations/0001_init.sql`, `0002_rls.sql` — contenu réel du modèle de données
- [`REPOSITORY_CLEANUP_LOG.md`](REPOSITORY_CLEANUP_LOG.md) — journal du nettoyage
