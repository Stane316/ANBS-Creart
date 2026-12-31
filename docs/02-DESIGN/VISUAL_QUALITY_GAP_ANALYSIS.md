# Analyse des écarts de qualité visuelle — ANBS’ Créart

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** analyse — **aucune correction appliquée**

---

## 1. Objet

Ce document répond à une question précise :

> **Qu’est-ce qui sépare le rendu actuel d’un site de qualité professionnelle ?**

Il ne décrit pas ce qui manque en général. Il identifie **les écarts
mesurables**, leur **cause**, et **ce qu’il faudrait pour les combler**.

---

## 2. Méthode

| Étape | Ce qui a été fait | Limite |
|---|---|---|
| Mesure des tokens | Comparaison pixel par pixel avec T2 | — |
| Lecture du code | `src/styles/index.css`, composants, pages | — |
| Mesure du build | Taille du bundle, nombre de tests | — |
| Observation des références | Contenu textuel extrait | **Pas de rendu** |
| Observation du rendu actuel | **Impossible** | Pas de navigateur |

> **Limite centrale :** je n’ai jamais vu le site rendu. Je ne peux donc pas
> affirmer qu’il « manque de vie » — je peux seulement identifier les causes
> techniques qui produisent cette impression.

---

## 3. Les écarts, par ordre d’impact

### Écart 1 — Aucune photographie réelle

| | |
|---|---|
| **Gravité** | **Critique** |
| **Mesurable** | Oui — 0 image produit dans le dépôt |
| **Cause** | Q-402 ouvert ; dépend de Vina |
| **Impact** | Un site de créations artisanales sans créations n’est pas crédible |

**Pourquoi c’est le premier écart.** Le moodboard T2 est un collage
photographique. La palette en est le support. Sans image, le site est une
coquille.

**Ce qu’il faudrait :** une séance photo — créations finies, mains au travail,
matières en gros plan, ambiance de l’atelier.

---

### Écart 2 — Aucune police web chargée

| | |
|---|---|
| **Gravité** | **Élevée** |
| **Mesurable** | Oui — défaut R-01 confirmé |
| **Cause** | Polices déclarées dans le CSS mais jamais chargées |
| **Impact** | Le site rend avec des polices de repli système |

**Le problème en détail.** `Cormorant Garamond` et `Jost` apparaissent dans
les familles déclarées, mais :

- aucun `@font-face` n’existe ;
- aucun lien vers Google Fonts ou Adobe Fonts n’est présent ;
- aucun fichier `.woff2` n’est dans le dépôt.

Le navigateur utilise donc **Arial ou une police équivalente**. Une palette
juste avec Arial reste une maquette.

**Ce qu’il faudrait :** trancher Q-305, puis charger **deux familles au
maximum**, en `.woff2`, avec `font-display: swap`.

---

### Écart 3 — L’accent de couleur est hors famille

| | |
|---|---|
| **Gravité** | **Moyenne à élevée** |
| **Mesurable** | Oui — distance 31,8 pour `--creart-thread` |
| **Cause** | Accent brun doré hérité, jamais confronté à T2 |
| **Impact** | Le violet de T2 est absent ; l’identité visuelle est incomplète |

**Nuance importante.** Cet écart est **réel mais secondaire**. Il ne se voit
que si la palette est comparée à T2 — ce que le visiteur ne fait pas. Il
compte parce que la direction retenue est T2.

**Ce qu’il faudrait :** remplacer la famille d’accent, en conservant les
neutres qui sont conformes.

---

### Écart 4 — Le blanc pur

| | |
|---|---|
| **Gravité** | **Faible** |
| **Mesurable** | Oui — `--creart-surface: #FFFFFF` |
| **Cause** | Valeur par défaut héritée |
| **Impact** | Rupture avec le fond crème ; contraste trop dur entre les surfaces |

**Ce qu’il faudrait :** un neutre chaud légèrement plus sombre que le fond.

---

### Écart 5 — Une composition uniforme

| | |
|---|---|
| **Gravité** | **Moyenne** |
| **Mesurable** | Partiellement — structure des pages lue dans le code |
| **Cause** | Utilisation systématique de `Grid` avec le même motif |
| **Impact** | Sensation de grille de produits générique |

**Le problème.** La page d’accueil enchaîne des sections de même rythme.
C’est lisible, mais **prévisible**. Un site artisanal se distingue par la
variation de rythme.

**Ce qu’il faudrait :** alterner les compositions — pleine largeur, asymétrie,
bloc texte seul, image seule.

---

### Écart 6 — Aucun mouvement

| | |
|---|---|
| **Gravité** | **Moyenne** |
| **Mesurable** | Oui — aucune animation dans le code |
| **Cause** | Choix délibéré du Sprint 2 (socle d’abord) |
| **Impact** | Sensation de page statique, de document plutôt que d’expérience |

**Nuance.** C’est un **choix**, pas un oubli. Le Sprint 2 a posé les
fondations. Le mouvement vient ensuite — mais il faut qu’il vienne.

**Ce qu’il faudrait :** des révélations au scroll sobres, une transition de
page, des survols de cartes. Voir le référentiel interactions.

---

### Écart 7 — Aucune texture, aucun motif

| | |
|---|---|
| **Gravité** | **Faible à moyenne** |
| **Mesurable** | Oui — aucun SVG de texture dans le dépôt |
| **Cause** | Non traité |
| **Impact** | Surfaces parfaitement lisses, sans matière |

**Nuance.** Les références consultées (leel.in) obtiennent la profondeur par
**la couleur et l’espace**, pas par la texture. L’absence de texture n’est
donc pas un défaut en soi. Elle devient un manque si le site paraît plat.

**Ce qu’il faudrait :** éventuellement une texture de papier très discrète,
ou rien du tout. **Décision à prendre après la photographie.**

---

## 4. Classement par effort et impact

| Écart | Impact | Effort | Dépendance | Priorité |
|---|---|---|---|---|
| Photographies | **Critique** | Élevé | **Vina** | **1** |
| Polices | Élevé | Moyen | Q-305 | **2** |
| Accent couleur | Moyen-élevé | Faible | Q-303 | **3** |
| Composition | Moyenne | Moyen | Aucune | **4** |
| Mouvement | Moyenne | Moyen | Aucune | **5** |
| Blanc pur | Faible | Très faible | Aucune | 6 |
| Textures | Faible-moyen | Faible | Photographies | 7 |

**Lecture :** les deux premiers écarts sont **bloqués par des décisions
humaines**, pas par du code. Les écarts 3 à 6 peuvent être traités sans
dépendance.

---

## 5. Ce qui n’est pas un écart

Il est important de ne pas tout remettre en cause.

| Élément | Pourquoi ce n’est pas un défaut |
|---|---|
| Les neutres | **Conformes à T2** (distance 0 à 3) |
| L’architecture en couches | Conforme au référentiel Digital Experience |
| L’accessibilité de base | Contrastes mesurés, focus visible, skip link, cibles ≥ 44 px |
| Le poids du bundle | 325 kB de JavaScript, 29 kB de CSS — raisonnable |
| L’absence de dépendances | Un choix délibéré, pas une lacune |
| La structure des pages | Fonctionnelle et sémantique |

> **Principe :** le socle est sain. Le travail porte sur **la matière et la
> composition**, pas sur la refonte.

---

## 6. Le risque principal

**Le risque n’est pas technique. Il est de traiter les symptômes.**

Remplacer l’accent par du violet, ajouter des animations, choisir des
polices — tout cela peut être fait en une semaine. Sans photographies
réelles, le résultat restera une **maquette mieux habillée**.

**Ordre de traitement recommandé :**

```text
1. Photographies réelles        ← prérequis, dépend de Vina
2. Polices chargées             ← débloque toute la hiérarchie
3. Accent violet                ← aligne sur T2
4. Composition                  ← casse l'uniformité
5. Mouvement                    ← donne de la vie
6. Détails (blanc, textures)    ← finitions
```

---

## 7. Sources

- [`VISUAL_REFERENCE_EVIDENCE/00_MOODBOARD_MEASUREMENTS.md`](VISUAL_REFERENCE_EVIDENCE/00_MOODBOARD_MEASUREMENTS.md) — mesures
- `src/styles/index.css` — tokens actuels
- `docs/04-QUALITY/TEST_AND_ISSUE_REGISTER.md` — défaut R-01
- `docs/02-DESIGN/DIGITAL_EXPERIENCE_DESIGN_SYSTEM.md` — référentiel
- `Recherche documentaire/03-marque/TERRITOIRES_CREATIFS.md` — T2
