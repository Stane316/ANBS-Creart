# ANBS’ Créart

Atelier de créations au crochet faites main et sur mesure par Vina au Bénin.
Le site présente le catalogue, permet de composer une sélection et de lancer
une demande personnalisée.

**Direction visuelle de référence :** T2 — Violet d’Atelier.

---

## Prérequis

| Outil | Version | Remarque |
|---|---|---|
| Node.js | ≥ 22 | Testé sur 22.22.3 |
| npm | ≥ 10 | Testé sur 10.9.8 |

**npm est le seul gestionnaire de paquets retenu.** Le fichier `bun.lock` a
été supprimé et est ignoré par Git — ne pas le régénérer.

---

## Installation

```bash
npm install
```

Pour une installation reproductible, par exemple en CI ou sur une machine
neuve :

```bash
npm ci
```

Les deux commandes ont été exécutées avec succès.

---

## Commandes

| Commande | Effet |
|---|---|
| `npm run dev` | Serveur de développement sur le port 3000 |
| `npm run build` | Build de production dans `dist/` |
| `npm run preview` | Sert le build de production |
| `npm run typecheck` | Vérifie les types avec `tsc --noEmit` |
| `npm test` | Exécute les tests unitaires |
| `npm run seed:settings` | Régénère le bloc `settings` du seed SQL |
| `npm run verify` | Typecheck, tests, contrôle du seed, build |
| `npm run clean` | Supprime `dist/` |

### Tests

```bash
npm test
```

Les tests s’exécutent avec `tsx --test`. Le runner `tsx` est indispensable :
les fichiers de test importent des modules TypeScript **sans extension**, que
`node --test` seul ne sait pas résoudre.

État actuel : **14 tests, 14 réussis**, répartis dans trois fichiers —
voir `docs/consolidation/vagues/vague-02-outillage.md` §9 pour le détail.

### Lint

`npm run lint` est un alias de `tsc --noEmit`. **Aucun linter n’est installé**
à ce jour (pas d’ESLint). Le nom est conservé par compatibilité ; le nom
exact est `typecheck`.

---

## Variables d’environnement

**Le code source n’utilise aucune variable d’environnement.**

Vérification : `grep -rn "process.env\|import.meta.env" src/` ne renvoie
aucun résultat.

Le fichier `.env.example` mentionne encore `GEMINI_API_KEY` et `APP_URL`.
Ces deux variables proviennent du modèle AI Studio d’origine. La dépendance
`@google/genai` a été retirée en vague 1 : **`GEMINI_API_KEY` n’a plus aucun
effet.** Ce fichier est conservé en l’état dans l’attente d’une décision —
voir `docs/consolidation/vagues/vague-02-outillage.md` §12.

---

## Structure

```text
public/assets/photos/   photographies de Vina et moodboard T2
src/
  components/           admin, cart, home, layout, product, size-guide, ui
  context/              StoreContext — état global et navigation
  data/                 seed.ts — catalogue et photographies
  pages/                Accueil, Catalogue, Produit, Atelier, Sur mesure, Admin
  services/             storageAdapter — persistance locale
  types/                types partagés
  utils/                logique métier et tests
supabase/               migrations SQL et seed
docs/                   documentation du projet
```

La navigation utilise le **hash routing** (`#/`, `#/catalogue`, `#/produit/{id}`).
Seule `/admin` est un chemin réel.

---

## Données

Le site fonctionne actuellement **en mode démo local** : les données sont
servies depuis `src/data/seed.ts` et la persistance passe par
`src/services/storageAdapter.ts`.

La connexion Supabase n’est pas encore établie. Elle est planifiée en vague 4
du programme de consolidation.

---

## Documentation

| Document | Contenu |
|---|---|
| `docs/consolidation/README.md` | Programme de consolidation en six vagues |
| `docs/consolidation/suivi/backlog-consolidation.md` | Backlog C-01 à C-20 |
| `docs/03-TECHNICAL/CONSOLIDATION_AUDIT.md` | Audit de l’état initial |
| `LICENSES.md` | Notices de licences tierces |

---

## État du projet

Le socle fonctionnel est en place : catalogue, panier, demande sur mesure,
administration locale, guide des tailles.

**Non vérifié à ce jour :** le rendu visuel, le responsive, l’accessibilité et
la performance. Aucun navigateur n’était disponible dans l’environnement de
travail. Ces vérifications sont planifiées en vague 5.

Voir `docs/consolidation/suivi/journal-interventions.md` pour l’historique
des interventions.
