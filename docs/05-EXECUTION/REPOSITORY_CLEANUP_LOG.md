# Journal — Nettoyage du dépôt et préparation au nouveau frontend

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Commit de référence avant nettoyage :** `ba83edc`
**Objet :** retirer l’ancienne implémentation et conserver l’intégralité de la documentation

---

## 1. Objet de l’intervention

Un nouveau frontend, dont le rendu visuel est déjà réalisé et validé, sera
prochainement déposé sur le dépôt. Il constituera le nouveau socle visuel.

L’intervention actuelle **ne consiste pas** à améliorer l’ancienne
implémentation, ni à fusionner progressivement ses composants avec le futur
frontend. Elle consiste à **préparer le terrain** :

1. examiner l’état du dépôt ;
2. préserver la documentation ;
3. retirer l’ancienne implémentation ;
4. vérifier que le dépôt est cohérent.

**Aucun nouveau code n’a été créé. Aucune dépendance n’a été installée.
Aucun framework n’a été choisi.**

---

## 2. État initial

| Élément | Valeur |
|---|---|
| Branche active | `arena/7f26b3c2-anbs-creart` |
| Remotes | `origin` → `https://github.com/Stane316/ANBS-Creart.git` |
| Branches locales | `arena/7f26b3c2-anbs-creart`, `main` |
| Branches distantes | `origin/main`, `origin/arena/7f26b3c2-anbs-creart` |
| Commits devant `origin/main` | 14 |
| Commits derrière `origin/main` | 0 |
| Modifications non commitées | **Aucune** |
| Fichiers non suivis | `dist/` et `node_modules/` uniquement (ignorés) |

### Organisation initiale

| Emplacement | Fichiers | Nature |
|---|---:|---|
| `Recherche documentaire/` | 62 | Recherche, analyses, cadrage |
| `docs/` | 43 | Documentation opérationnelle |
| `src/` | 43 | Ancienne implémentation frontend |
| `tests/` | 23 | Anciens tests |
| `supabase/` | 3 | Migrations SQL et données de démonstration |
| Racine | 12 | Configuration + blueprint + environnement |

---

## 3. Éléments conservés

### 3.1 Documentation — intégralement préservée

| Dossier | Fichiers | Statut |
|---|---:|---|
| `docs/` | **43** | **Intacts — 0 fichier modifié** |
| `Recherche documentaire/` | **62** | **Intacts — 0 fichier modifié** |

Vérification : comparaison `git diff` avec le commit `ba83edc` sur ces deux
arbres — **sortie vide**, aucun document n’a été touché, déplacé, réécrit ou
simplifié.

Contenu préservé dans `docs/` : pilotage, produit, design, technique, qualité,
exécution, écosystème — y compris les journaux de sprints, le registre des
défauts, le suivi de sprint et le backlog.

Contenu préservé dans `Recherche documentaire/` : cadrage, marque, UX,
architecture, qualité, synthèses, parties II et III.

### 3.2 Document de référence à la racine

| Fichier | Lignes | Justification |
|---|---:|---|
| `BLUEPRINT_ANBS_CREART.md` | 1 737 | Blueprint d’ingénierie consolidé — cadrage de référence du projet |

### 3.3 Ressources conservées et justifiées

| Fichier | Nature réelle | Justification de la conservation |
|---|---|---|
| `supabase/migrations/0001_init.sql` | Code SQL — **272 lignes documentées** | Constitue la **spécification du modèle de données** : 11 tables, 4 énumérations. Sa suppression entraînerait une perte documentaire irréversible. |
| `supabase/migrations/0002_rls.sql` | Code SQL — **257 lignes documentées** | Spécification de la **sécurité** : politiques RLS refus par défaut, `current_role_name()` en `security definer`. Documentation de conception, pas simple script. |
| `supabase/seed.sql` | Code SQL — 59 lignes | Données de démonstration, explicitement marquées « NE JAMAIS PUBLIER EN PRODUCTION ». |
| `.env.example` | Fichier d’environnement **sans aucune valeur réelle** | Documente les **variables attendues** par le futur frontend (Supabase, WhatsApp, environnement). Sert de contrat de configuration. |
| `.gitignore` | Configuration | Protège les secrets (`.env.local`) et exclut les artefacts de build. Nécessaire au futur frontend. |

> **Ces cinq éléments sont classés « à vérifier »**, non « à supprimer ».
> Ils ne sont pas du code frontend, mais ils portent une information de
> conception que le nouveau frontend aura besoin de retrouver.
> **Décision réservée à l’utilisateur** — voir §6.

---

## 4. Éléments supprimés

**75 fichiers supprimés — 10 558 lignes retirées.**

### 4.1 Dossiers

| Dossier | Fichiers | Contenu retiré |
|---|---:|---|
| `src/` | **43** | Ancienne implémentation frontend complète |
| `tests/` | **23** | Anciens tests (200 tests au total) |

### 4.2 Contenu de `src/` retiré

| Sous-dossier | Contenu |
|---|---|
| `src/app/` | `paths.ts`, `routes.tsx` |
| `src/components/layout/` | `Layout.tsx` |
| `src/components/personalization/` | `PersonalizationForm.tsx` |
| `src/components/ui/` | `cn.ts`, `button.styles.ts`, `index.ts` |
| `src/components/ui/primitives/` | 9 fichiers (`Container`, `Stack`, `Grid`, `Text`, `Heading`, `Button`, `Icon`, `Divider`) |
| `src/components/ui/components/` | 11 fichiers (`Field`, `Select`, `Textarea`, `Card`, `Badge`, `Alert`, `Modal`, `Toast`, helpers) |
| `src/domain/` | Modèles métier |
| `src/lib/` | Couche API, authentification, Supabase |
| `src/pages/` | Pages et vues |
| `src/styles/` | `index.css` — tokens `--creart-*` et `@theme inline` Tailwind |

### 4.3 Fichiers de configuration retirés

| Fichier | Motif |
|---|---|
| `package.json` | Dépendances de l’ancienne implémentation (React, Vite, Tailwind, Vitest, ESLint) |
| `package-lock.json` | Verrouillage de ces dépendances |
| `index.html` | Point d’entrée HTML de l’ancien frontend |
| `vite.config.ts` | Configuration de build de l’ancien frontend |
| `vitest.config.ts` | Configuration des anciens tests |
| `eslint.config.js` | Règles de lint de l’ancien code |
| `tsconfig.json` | Configuration TypeScript racine |
| `tsconfig.app.json` | Configuration TypeScript applicative |
| `tsconfig.node.json` | Configuration TypeScript outillage |

### 4.4 Artefacts de build retirés du disque

| Élément | Taille | Statut |
|---|---:|---|
| `dist/` | 2,0 Mo | **Supprimé** — sortie de build régénérable, ignorée par Git |

---

## 5. Vérification finale

| Contrôle | Résultat |
|---|---|
| Dossier `docs/` présent | **Oui — 43 fichiers** |
| Dossier `Recherche documentaire/` présent | **Oui — 62 fichiers** |
| Documents modifiés | **0** |
| Documents déplacés ou supprimés | **0** |
| Dossier `src/` supprimé | **Oui** |
| Dossier `tests/` supprimé | **Oui** |
| Configuration frontend supprimée | **Oui — 9 fichiers** |
| Artefact `dist/` supprimé | **Oui** |
| Nouveau code créé | **Non** |
| Dépendance installée | **Non** |
| Nouveau framework choisi | **Non** |
| Historique Git réécrit | **Non** |
| Push destructif | **Non** |

---

## 6. Points nécessitant l’intervention de l’utilisateur

### 6.1 Validation enregistrée — 26 décembre 2026

L’utilisateur a **validé la conservation** des trois éléments ci-dessous,
en les jugeant réellement utiles au projet.

| Élément | Raison de la conservation | Décision |
|---|---|---|
| `supabase/` (3 fichiers SQL) | Spécification du modèle de données et des politiques de sécurité — **529 lignes documentées** | **Conservé — validé** |
| `.env.example` | Contrat de configuration documenté (Supabase, WhatsApp) | **Conservé — validé** |
| `.gitignore` | Protection des secrets et exclusion des artefacts | **Conservé — validé** |

> **Réserve exprimée par l’utilisateur.** Le nouveau frontend apportera son
> propre `.gitignore` et son propre `.env.example`. Les versions présentes
> dans le dépôt **seront donc remplacées** par celles du nouveau frontend, et
> non conservées comme référence définitive.
>
> **Point de vigilance à vérifier lors de l’arrivée du nouveau frontend :**
> le `.gitignore` qui remplacera le nôtre **doit continuer d’exclure**
> `.env`, `.env.local` et `node_modules/`. À défaut, des secrets pourraient
> être publiés. Voir l’audit de l’existant.

### 6.2 Élément non suivi par Git

| Élément | Taille | Raison de la non-suppression |
|---|---:|---|
| `node_modules/` | 232 Mo | **Non suivi par Git** — sans effet sur le dépôt. Sa suppression n’apporte rien au repository et imposerait une réinstallation complète. À supprimer manuellement si l’espace disque est un enjeu. |

### 6.3 Documents dont certains liens pointent vers du code supprimé

**14 fichiers** de `docs/` et de `Recherche documentaire/` contiennent des
références vers `src/` ou `tests/`.

Ils **n’ont pas été modifiés**, conformément à la consigne de ne pas réécrire
la documentation existante sans autorisation.

**Conséquence :** ces liens internes sont désormais obsolètes. Ils deviendront
valides de nouveau lorsque le nouveau frontend apportera ses propres
emplacements — ou devront être mis à jour à cette occasion.

**Décision attendue :** autoriser ou non la mise à jour de ces 14 documents
après l’arrivée du nouveau frontend.

### 6.4 Aucune suppression impossible

**Aucun fichier n’a résisté à la suppression.** Toutes les opérations ont
réussi : aucune restriction de permission, aucun verrou Git, aucun blocage
environnemental. Aucune instruction de suppression manuelle n’est donc
nécessaire.

---

## 7. Alignement sur `main`

| Élément | Constat |
|---|---|
| Branche de travail | `arena/7f26b3c2-anbs-creart` |
| Commits devant `origin/main` | 14 → **15 après ce nettoyage** |
| Commits derrière `origin/main` | 0 |
| Divergence | **Aucune** — la branche de travail est un prolongement direct de `main` |
| Réécriture d’historique | **Non réalisée** — les 14 commits historiques sont conservés intacts |
| Force push | **Non réalisé** |

**Point de situation.** La session de travail est attachée à la branche
`arena/7f26b3c2-anbs-creart`. Le changement de branche actif n’est pas
effectué dans cette session.

Le nettoyage a donc été réalisé **sur la branche de travail**, qui reste un
prolongement direct de `main` sans divergence.

**Une pull request a été ouverte : [#1](https://github.com/Stane316/ANBS-Creart/pull/1)**
— `arena/7f26b3c2-anbs-creart` → `main`, état `MERGEABLE` / `CLEAN`.

**La fusion n’a pas été réalisée** : elle engage l’historique de la branche
protégée et nécessite une décision explicite.

> **Point critique à connaître avant de pousser sur `main`.**
> `origin/main` est encore au commit `8afb4f1` (« first commit ») et ne
> contient **que 57 fichiers** : `BLUEPRINT_ANBS_CREART.md` et 56 fichiers de
> `Recherche documentaire/`.
>
> **Ce qui n’existe pas sur `main` : 54 fichiers.**
>
> | Élément | Fichiers absents de `main` |
> |---|---:|
> | `docs/` — intégralité | **43** |
> | `Recherche documentaire/08-partie-ii/sprint-01/` | 6 |
> | `supabase/` | 3 |
> | `.env.example` | 1 |
> | `.gitignore` | 1 |
>
> Deux chemins sont possibles, et ils ne sont pas équivalents :
>
> | Chemin | Conséquence |
> |---|---|
> | **Fusionner la PR #1**, puis pousser le nouveau frontend | `main` reçoit les 54 fichiers, dont toute la documentation opérationnelle. Aucune divergence. **Chemin recommandé.** |
> | **Pousser directement sur `main` sans fusionner** | `main` reçoit le nouveau frontend mais **pas** les 54 fichiers. Les 43 documents de `docs/`, le modèle de données `supabase/` et les deux configurations restent absents de `main`. |
>
> Si le second chemin est choisi, les 54 fichiers devront être réintégrés
> dans `main` par un second merge. Ils ne sont pas perdus — ils sont dans la
> branche de travail et dans la PR #1 — mais ils ne seront pas sur `main`.

---

## 8. État de préparation

**Le dépôt est prêt à recevoir le nouveau frontend**, sous réserve des
statuts à trancher en §6.

| Critère | État |
|---|---|
| Documentation préservée | **Oui — 105 fichiers, 0 modifié** |
| Ancienne implémentation retirée | **Oui — 75 fichiers, 10 558 lignes** |
| Suppressions impossibles | **Aucune** |
| Nouveau code créé | **Non** |
| Dépendances installées | **Non** |
| Historique préservé | **Oui** |

---

## 9. Sources

- `git log --oneline` — historique avant nettoyage
- `git diff --stat ba83edc -- docs/ "Recherche documentaire/"` — preuve de non-modification
- `git ls-files` — inventaire avant et après
