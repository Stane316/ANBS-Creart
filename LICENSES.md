# Notices de licences tierces

**Version :** 2.0
**Date :** 26 décembre 2026 (UTC)
**Chantier :** C-18 — Documentation des licences tierces
**Statut :** **Résolu** — les deux points ouverts sont tranchés par le propriétaire

Ce fichier recense le code tiers présent dans le dépôt, la licence qui
s’applique, et ce que cette licence autorise ou interdit.

> **Avertissement.** Les licences des paquets npm ont été **lues dans les
> paquets réellement installés** (`node_modules/*/package.json`). La licence
> de Corbel **n’a pas pu être identifiée** — voir §3, où la décision du
> propriétaire est consignée.

---

## 0. Décisions du propriétaire

Deux décisions ont été prises le 26 décembre 2026. Elles ferment les points
ouverts de la version 1.0 de ce fichier.

| # | Sujet | Décision | Portée |
|---|---|---|---|
| **D-18.1** | Composant Corbel | **Conservé tel quel.** Usage autorisé par le propriétaire. | §3 |
| **D-18.2** | Licence du projet | **Propriétaire.** Le projet n’est pas open source. | §4 |

### Contrainte associée à D-18.1

> **L’effet visuel du composant Corbel est l’objet de la recherche.**
> Toute intervention sur ce composant doit **préserver cet effet dans son
> intégralité**.
>
> **Ne jamais** le réduire, le simplifier, l’affaiblir ni le « nettoyer » au
> motif d’une préférence esthétique personnelle.

Cette contrainte s’applique à `CorbelAdminDashboard.tsx`,
`CorbelPrimitives.tsx` et `corbel.css`.

---

## 1. Code tiers intégré au dépôt

Deux composants tiers sont copiés dans `src/`. Ils ne sont pas installés via
npm : le code est présent dans le dépôt.

| Composant | Source | Fichiers | Volume | Licence |
|---|---|---|---:|---|
| **Dock** | React Bits — `Dock` | `src/components/ui/Dock.tsx`, `Dock.css` | 1 734 l. | MIT + Commons Clause |
| **Corbel** | 21st.dev — @codeandchill | `src/components/admin/CorbelAdminDashboard.tsx`, `CorbelPrimitives.tsx`, `corbel.css` | 3 691 l. | Non identifiée — usage autorisé |

### 1.1 React Bits — Dock

| Champ | Valeur |
|---|---|
| Projet | React Bits |
| Site | `https://reactbits.dev` |
| Dépôt | `DavidHDev/react-bits` |
| Copyright | David Haz, 2026 |
| Licence déclarée | **MIT + Commons Clause License Condition v1.0** |
| Signalement GitHub | `NOASSERTION` — non reconnue comme licence standard |
| Composant utilisé | `Dock` |
| Fichiers concernés | `src/components/ui/Dock.tsx` (1 211 l.), `src/components/ui/Dock.css` (523 l.) |

**Ce que la licence autorise :**

- usage commercial ;
- utilisation dans une application, un site ou un produit ;
- modification et redistribution **au sein** de ce produit.

**Ce qu’elle interdit :**

- vendre, sous-licencier ou redistribuer **les composants eux-mêmes**, seuls,
  en bundle ou sous forme de portage ;
- vendre les exports (code, images, vidéos, sons) **séparément** du produit ;
- proposer les outils comme service hébergé.

**Conséquence pour ANBS’ Créart :** l’usage dans le site est **permis**. Il
faut **conserver la notice de licence** et ne jamais publier un pack de
composants dérivés. Une notice de provenance est présente en tête de
`Dock.tsx`.

### 1.2 AtelierMotion — inspiré, pas copié

`src/components/ui/AtelierMotion.tsx` est **une implémentation originale**,
inspirée des concepts `SplitText`, `ScrollReveal` et `SpotlightCard` de
React Bits, mais **réécrite nativement** avec Motion for React. Le commentaire
du fichier le précise explicitement.

**Aucun code de React Bits n’est présent dans ce fichier.** Aucune obligation
de notice ne s’applique. Le crédit est conservé par courtoisie.

---

## 2. Paquets npm

Licences **lues dans les paquets installés**, pas déduites de la mémoire.

### 2.1 Dépendances de production

| Paquet | Version installée | Licence |
|---|---:|---|
| `react` | 19.3.1 | MIT |
| `react-dom` | 19.3.1 | MIT |
| `motion` | 15.1.0 | MIT |
| `lucide-react` | 0.546.0 | **ISC** |
| `vite` | 8.4.6 | MIT |
| `@vitejs/plugin-react` | 6.4.0 | MIT |
| `tailwindcss` | 4.3.5 | MIT |
| `@tailwindcss/vite` | 4.3.5 | MIT |

### 2.2 Dépendances de développement

| Paquet | Version installée | Licence |
|---|---:|---|
| `typescript` | 7.1.2 | **Apache-2.0** |
| `tsx` | 4.23.18 | MIT |
| `esbuild` | 0.28.2 | MIT |
| `autoprefixer` | 10.7.1 | MIT |
| `@types/react` | 19.3.4 | MIT |
| `@types/react-dom` | 19.3.4 | MIT |
| `@types/node` | 22.20.8 | MIT |

> **Deux licences sortent du lot habituel :** `lucide-react` est sous **ISC**
> et `typescript` sous **Apache-2.0**. Les deux sont permissives et
> compatibles avec un usage commercial. Elles sont signalées ici parce qu’une
> hypothèse « tout est MIT » serait fausse.

---

## 3. Corbel — licence non identifiée, usage autorisé

**Décision D-18.1 :** le propriétaire autorise le maintien du composant tel
quel. Le point est **fermé** au sens de C-18, mais la licence reste
**inconnue** — cette incertitude est conservée ici pour la mémoire.

| Champ | Valeur |
|---|---|
| Composant | Corbel — Sales Analytics Dashboard |
| Source | 21st.dev |
| Auteur | `@codeandchill` |
| Fichiers concernés | `CorbelAdminDashboard.tsx` (2 148 l.), `CorbelPrimitives.tsx` (766 l.), `corbel.css` (777 l.) |
| Licence | **Non identifiée** |
| Origine de l’intégration | Prompt `Paste_..._cbe488d9` (supprimé en vague 1) |
| Décision | **Usage autorisé** — D-18.1, 26/12/2026 |

**Vérifications effectuées avant la décision :**

- Recherche GitHub sur l’utilisateur `codeandchill` : 9 dépôts publics,
  **aucun nommé Corbel**, aucun ne correspond à un tableau de bord.
- Aucune notice, aucun en-tête de licence dans les trois fichiers concernés.
- `21st.dev` n’est pas joignable depuis l’environnement de travail.

**Contrainte de préservation — D-18.1 :**

> Le composant est conservé parce que **son effet visuel est l’objet de la
> recherche**. Il ne doit pas être réduit, simplifié ou affaibli.

Une notice de provenance rappelant cette contrainte est présente en tête de
chacun des trois fichiers concernés.

**Ce qui reste à faire si le projet change de statut :**

| Scénario | Action requise |
|---|---|
| Le projet reste privé et propriétaire | Aucune — situation actuelle |
| Le dépôt devient public | Obtenir la licence exacte de Corbel **avant** publication |
| Le composant est diffusé séparément | Interdit sans autorisation écrite de l’auteur |

---

## 4. Licence du projet

**Décision D-18.2 :** le projet est **propriétaire**. Le propriétaire est
l’auteur du projet. Aucun droit de réutilisation n’est concédé à des tiers.

| Champ | Valeur |
|---|---|
| Statut | **Propriétaire** |
| Décision | D-18.2, 26/12/2026 |
| Fichier `LICENSE` | Non créé — volontaire |

**Conséquence pratique :** le dépôt ne doit pas être publié en open source
sans réexamen. Voir la table de scénarios en §3.

---

## 5. Actions réalisées dans le cadre de C-18

| Action | État |
|---|---|
| Inventaire du code tiers dans `src/` | Fait |
| Licence de React Bits documentée | Fait |
| Notice de provenance ajoutée en tête de `Dock.tsx` | Fait |
| Notice de provenance ajoutée aux trois fichiers Corbel | Fait |
| Licences npm lues dans les paquets installés | Fait |
| Licence de Corbel identifiée | **Non** — usage autorisé par D-18.1 |
| Décision sur la licence du projet | **Fait** — propriétaire, D-18.2 |

---

## 6. Références

- `docs/03-TECHNICAL/CONSOLIDATION_AUDIT.md` — § « Code tiers » et C-18
- `docs/06-ECOSYSTEM/REACT_COMPONENTS_AND_LIBRARIES.md` — §3.2, analyse de la licence React Bits
- `docs/consolidation/vagues/vague-02-outillage.md` — plan et bilan de la vague
- `docs/consolidation/suivi/journal-interventions.md` — historique des décisions
