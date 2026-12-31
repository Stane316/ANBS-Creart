# Audit du nouveau socle frontend

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Commit audité :** `cd8e021` (« ajout du socle frontend »), intégré au dépôt par le merge `859d5e5`
**Objet :** établir l’état réel du nouveau frontend avant toute intégration fonctionnelle

---

## 1. Objet et méthode

Le nouveau frontend est arrivé sur la branche de travail. Cet audit répond à
trois questions :

1. **Qu’est-ce qui est réellement arrivé ?**
2. **Est-il conforme à la direction retenue (T2) ?**
3. **Qu’est-ce qui doit être tranché avant de construire la suite ?**

Méthode : lecture du code, des configurations et des dépendances ; comparaison
avec la documentation existante et le modèle de données conservé.

> **Aucune modification n’a été apportée au nouveau frontend.** Cet audit
> constate et propose. Il ne corrige rien.

---

## 2. Ce qui est arrivé

### 2.1 Inventaire

| Élément | Fichiers | Taille |
|---|---:|---:|
| `src/` | 47 | — |
| `public/` | 22 | 3,8 Mo |
| `.aistudio/` | **118** | **15 Mo** |
| Racine | 10 | — |
| **Total du dépôt** | **307** | — |

### 2.2 Structure applicative

```text
src/
├── App.tsx                 navigation par état
├── main.tsx
├── index.css
├── assets/images/          6 photographies produit
├── pages/                  Home, Catalog, ProductDetail, CustomRequest, Atelier, Admin
├── components/
│   ├── admin/              5 fichiers — tableau de bord
│   ├── cart/               SelectionDrawer
│   ├── home/               InteractiveCategoryIndex, NarrativeShowcase
│   ├── layout/             Header, Footer, StoreDock
│   ├── product/            ProductCard
│   ├── size-guide/         Diagramme + modale
│   └── ui/                 8 fichiers — Dock, Lightbox, Toast, Motion…
├── context/                StoreContext
├── data/                   seed.ts
├── services/               storageAdapter.ts
├── types/                  index.ts
└── utils/                  3 modules + 3 fichiers de test
```

### 2.3 Stack

| Couche | Choix |
|---|---|
| Framework | React 19.0.1 |
| Build | Vite 8.3.0 |
| Styles | Tailwind CSS 4.3.3 |
| Animation | Motion 15.0.3 |
| Icônes | lucide-react 0.546.0 |
| IA | @google/genai 2.4.0 |
| Serveur | express 4.21.2, dotenv 17.2.3 |
| TypeScript | 7.0.2 |
| Tests | `node:test` (3 fichiers) |

---

## 3. Conformité avec la direction T2

| Critère | Constat | Verdict |
|---|---|---|
| **Photographies réelles** | `src/data/seed.ts` documente explicitement « Photographies réelles des créations faites main de Vina, fournies par le porteur du projet » | **Conforme — Q-402 résolu** |
| **Polices chargées** | Cormorant Garamond + Plus Jakarta Sans via Google Fonts dans `index.html` | **Conforme — R-01 résolu** |
| **Fond chaud** | `theme-color: #F4EFE7`, `bg-linen text-ink` | **Conforme** |
| **Violet présent sans dominer** | Noms de fichiers : `lavande`, `lilas`, `prune`, `violette` | **Conforme en intention** |
| **Sobriété** | Aucun WebGL, aucun fond animé lourd détecté | **Conforme** |

**Lecture :** le nouveau frontend est **aligné sur T2**, et il résout deux
défauts que l’audit précédent avait identifiés comme bloquants — l’absence de
photographies et l’absence de polices chargées.

---

## 4. Points forts

| Point | Preuve |
|---|---|
| **Photographies réelles** | 6 images produit + 22 images fournisseur |
| **Polices réellement chargées** | `index.html` — lien Google Fonts |
| **Architecture en couches** | pages / components / context / services / types / data / utils |
| **Persistance abstraite** | `StoreAdapter` — interface conçue pour être remplacée par un backend |
| **Navigation isolée pour l’admin** | `route.page === 'admin'` rend un shell séparé |
| **Tests sur la logique métier** | 3 fichiers `node:test` : `logic`, `adminAuth`, `sizeGuide` |
| **Attributs `alt` présents** | 8 composants au moins |
| **Mouvement maîtrisé** | `MotionConfig`, `EditorialMotion`, `AtelierMotion` |

---

## 5. Écarts et risques

Classés par gravité. **Aucun n’a été corrigé.**

### 5.1 Critique — le modèle de données n’est pas connecté

| Élément | Constat |
|---|---|
| `supabase/` dans le dépôt | 11 tables, 4 énumérations, 12 index, **30 politiques RLS** |
| Référence à Supabase dans `src/` | **Aucune** |
| Dépendance `@supabase/supabase-js` | **Absente** de `package.json` |
| Mode de stockage | `'demo'` — `localStorage` uniquement |

**Conséquence :** le modèle de données spécifié et conservé pendant le
nettoyage **n’est pas utilisé**. Le site fonctionne en mode démonstration
locale. Toute la spécification RLS reste théorique.

**Ce n’est pas un défaut du frontend** — l’architecture `StoreAdapter` est
conçue pour recevoir un backend. Mais **la décision de brancher Supabase
(ou non) reste à prendre**.

### 5.2 Élevé — navigation par hash, donc aucun SEO par page

> **Correction du 26 décembre 2026.** Ce constat a été vérifié en détail
> dans [`CONSOLIDATION_AUDIT.md`](CONSOLIDATION_AUDIT.md) §D. La formulation
> initiale (« aucune URL ») était **inexacte** : des URL existent, mais en
> **hash routing**. Le problème réel est précisé ci-dessous.

| Élément | Constat |
|---|---|
| `react-router-dom` | **Absent** |
| Mécanisme | **Hash routing** — `parseCurrentRoute()` lit `window.location.hash` |
| URL effectives | `#/catalogue`, `#/produit/{id}`, `#/sur-mesure`, `#/atelier` |
| Partage de lien | **Possible** — le hash est partageable |
| Bouton retour | **Fonctionne** — le hash change |
| **Indexation** | **Nulle** — les moteurs ignorent le contenu après `#` |

Or **le SEO est un objectif explicite** de la phase à venir. Une navigation
par hash produit une application à URL canonique unique : les moteurs ne
voient qu’une seule page.

### 5.3 Élevé — `.aistudio/` pollue le dépôt

| Élément | Constat |
|---|---|
| Fichiers | **118** |
| Taille | **15 Mo** |
| Nature | Artefacts de Google AI Studio : journaux, médias intermédiaires |
| Exclusion par `.gitignore` | **Non** — le dossier est suivi par Git |

**Conséquence :** 15 Mo de fichiers d’outil, sans rapport avec le produit,
dans l’historique du dépôt.

### 5.4 Moyen — les images sont lourdes

| Emplacement | Taille |
|---|---:|
| `src/assets/images/` (6 images) | **4,7 Mo** |
| `public/assets/` (22 images) | **3,8 Mo** |
| **Total** | **8,5 Mo** |

Soit environ **800 Ko par image produit**. Pour un site dont le LCP est un
objectif, c’est élevé. Aucun format next-gen (WebP/AVIF) ni redimensionnement
n’est visible.

### 5.5 Moyen — les tests ne sont pas exécutables par défaut

| Élément | Constat |
|---|---|
| Fichiers de test | 3 (`logic.test.ts`, `adminAuth.test.ts`, `sizeGuide.test.ts`) |
| Script `test` dans `package.json` | **Absent** |
| Runner | `node:test` |

**Conséquence :** les tests existent mais **aucune commande ne les lance**.
Ils ne protègent rien tant qu’un script n’est pas ajouté.

### 5.6 Moyen — incohérence de gestionnaire de paquets

| Élément | Constat |
|---|---|
| Fichier de verrouillage | `bun.lock` |
| `package-lock.json` | **Absent** |
| `README.md` | Instruct `npm install` |

**Conséquence :** deux gestionnaires évoqués, un seul verrou. Les versions
installées peuvent diverger selon l’outil utilisé.

### 5.7 Faible — métadonnées du projet

| Élément | Constat |
|---|---|
| `package.json` → `name` | `"react-example"` |
| `package.json` → `version` | `"0.0.0"` |
| `README.md` | Modèle générique Google AI Studio, sans description du projet |
| Alias `@` dans `vite.config.ts` | Pointe vers la **racine**, pas vers `src/` |
| `@google/genai`, `express`, `dotenv` | Déclarés, **aucune utilisation trouvée dans `src/`** |

---

## 6. Décisions attendues

| # | Décision | Pourquoi elle bloque |
|---|---|---|
| 1 | **Brancher Supabase ou documenter l’écart** | Le modèle de données est orphelin ; le site reste en mode `demo` |
| 2 | **Ajouter un routeur ou accepter une URL unique** | Le SEO est un objectif explicite |
| 3 | **Exclure `.aistudio/` du dépôt** | 15 Mo d’artefacts d’outil |
| 4 | **Optimiser les images** | 8,5 Mo, LCP menacé |
| 5 | **Ajouter un script de test** | 3 fichiers de test non exécutés |
| 6 | **Trancher npm ou bun** | Deux gestionnaires, un seul verrou |
| 7 | **Renommer le projet et écrire un vrai README** | `react-example` et un README générique |
| 8 | **Fusionner la PR #1 avant de pousser sur `main`** | `main` ne contient toujours pas les 54 fichiers de documentation |

> **Aucune de ces décisions n’a été appliquée.** Elles sont proposées.

---

## 7. Ce que cet audit ne couvre pas

- **Le rendu visuel réel** — aucun navigateur disponible. La conformité à T2
  est établie sur les **indices** (couleurs, polices, noms de fichiers,
  structure), pas sur l’observation de l’écran.
- **Les performances** — non mesurées.
- **L’accessibilité** — non testée. La présence d’attributs `alt` est un
  indice, pas une conformité.
- **La qualité du code** — seule la structure a été examinée.
- **Les 3 fichiers de test** — leur contenu n’a pas été exécuté.

---

## 8. Sources

- `git ls-files` — inventaire
- `package.json`, `vite.config.ts`, `index.html`, `metadata.json`, `.env.example`, `.gitignore` — configurations
- `src/App.tsx` — navigation
- `src/services/storageAdapter.ts` — persistance
- `src/data/seed.ts` — données et photographies
- `src/utils/*.test.ts` — tests
- [`EXISTING_STATE_AUDIT.md`](../05-EXECUTION/EXISTING_STATE_AUDIT.md) — état du dépôt avant le frontend
- [`ANBS_CREART_VISUAL_DIRECTION.md`](../02-DESIGN/ANBS_CREART_VISUAL_DIRECTION.md) — direction T2
