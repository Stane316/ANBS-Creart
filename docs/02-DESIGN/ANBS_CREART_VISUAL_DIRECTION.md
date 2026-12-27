# Direction visuelle — ANBS’ Créart

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** **proposition à valider** — aucune valeur n’est définitive

> **Ce document ne tranche rien.** Il consolide T2 en une direction exploitable
> et explicite ce qui reste à décider. Aucune valeur publiée ici n’est une
> décision : elles sont des **hypothèses mesurées**, soumises à validation.

---

## 1. Le constat de départ

La direction T2 est acquise (D-19). La question n’est donc pas « quelle
direction ? » mais **« comment la consolider sans la dénaturer »**.

Trois mesures structurent la réponse :

| Mesure | Valeur | Conséquence |
|---|---|---|
| Part de violet dans T2 | **18 %** des pixels | Le violet est un **contrepoint**, pas un fond |
| Part chaude (rouge/orange) dans T2 | **68 %** | Le socle est **chaud** ; le violet vient en écho |
| Saturation moyenne de T2 | **0,149** | Très **désaturé** ; pas d’accents criards |

Et une mesure qui change la donne sur le travail existant :

| Élément | Écart à T2 | Verdict |
|---|---:|---|
| Neutres (`paper`, `ink`, `ink-muted`) | **0 à 3** | **Conformes** — ne rien changer |
| Accent (`thread`, `thread-strong`) | **18 à 32** | **Non conforme** — à remplacer |

**Le socle est bon. L’accent est faux.** La correction est donc **chirurgicale**,
pas une refonte.

---

## 2. Ce qui est identité, ce qui est adaptable

D-19 interdit d’imposer le violet partout. La mesure le confirme : T2 n’est
pas violette.

| Couche | Nature | Statut | Action |
|---|---|---|---|
| **Neutres chauds** (crème, encre, gris-beige) | **Identité** | Mesurés conformes | **Conserver** |
| **Violet** | **Contrepoint** | 18 % de l’image | **Introduire avec parcimonie** |
| **Terracotta** | Accent marginal | 29,7 de distance | **Ne pas utiliser** comme accent principal |
| **Blanc pur** (`#FFFFFF`) | Artefact | 8,1 de distance du fond réel | **Remplacer** par un neutre chaud |
| **Typographie** | Non décidée | Q-305 ouvert | **À trancher** |
| **Photographie** | Inexistante | Q-402 ouvert | **Bloquant** |

---

## 3. La direction proposée

### 3.1 Principe directeur

> **Un socle chaud et désaturé, une présence violette mesurée, et la
> photographie comme seul élément saturé.**

Concrètement :

| Rôle | Couleur | Part de l’écran |
|---|---|---|
| Fond principal | Crème chaud | ~70 % |
| Texte | Encre chaude | ~15 % |
| Surfaces secondaires | Gris-beige | ~10 % |
| Accent violet | Prune / violet | **~5 %** |
| Photographie | Couleur réelle | Variable |

**Pourquoi 5 % et pas 18 % :** l’image T2 a 18 % de violet parce qu’elle est
une **composition** (collage de plusieurs éléments). Un site a des zones
textuelles et fonctionnelles qui doivent rester neutres. Le violet doit être
**présent sans dominer** — un bouton, un lien, une marque, pas un fond.

### 3.2 Hiérarchie des couleurs

| Niveau | Usage | Exemple |
|---|---|---|
| **1 — Fond** | Arrière-plan de page | Crème `#FAF7F2` (déjà conforme) |
| **2 — Texte** | Corps, titres | Encre `#2B2622` (déjà conforme) |
| **3 — Surface** | Cartes, panneaux | Neutre chaud, **pas** de blanc pur |
| **4 — Accent** | Liens, CTA, focus | Violet |
| **5 — Signal** | Erreur, succès, avertissement | Teinte fonctionnelle, **jamais** violette |

> **Point de vigilance.** Le violet ne doit **jamais** porter une information
> fonctionnelle (erreur, succès). Il est décoratif et identitaire. Les
> signaux restent sémantiques.

### 3.3 Typographie

Les candidats documentés dans `ETUDE_TYPOGRAPHIE.md` :

| Famille | Rôle envisagé | Statut |
|---|---|---|
| Fraunces | Titres | Candidat, axes peu expressifs recommandés |
| Source Serif 4 | Corps | Candidat |
| Atkinson Hyperlegible | Interface | Candidat, deux versions (original et Next) |

**Problème connu (R-01) :** les polices Cormorant Garamond et Jost sont
déclarées dans le CSS mais **aucune n’est chargée**. Le site rend donc avec
des polices de repli système. **C’est un défaut, pas un choix.**

**Recommandation :** trancher Q-305 avant tout travail visuel. Une palette
juste avec des polices de repli système ne produira jamais le niveau attendu.

### 3.4 Composition

Principes dérivés de T2 et du référentiel projet :

| Principe | Traduction |
|---|---|
| L’espace est le premier outil | Sections espacées, pas de densité |
| Une image, un message | Un bloc = une idée |
| Asymétrie maîtrisée | Éviter la grille uniforme de cartes |
| Alignement sur une grille | Cohérence des marges |
| Pas d’ombre portée | Profondeur par la couleur et l’espace (principe leel.in) |

### 3.5 Photographie

**C’est le point le plus important et le moins avancé.**

Le moodboard T2 est un collage de **photographies**. La palette en est le
socle, pas le sujet. Un site sans photographie réelle restera un maquette,
quelle que soit la qualité des tokens.

| Besoin | Statut |
|---|---|
| Photos des créations | **Inexistantes** (Q-402) |
| Photos de Vina au travail | **Inexistantes** |
| Style directeur (lumière, cadrage, fond) | **Non défini** |
| Banque d’images de substitution | **Non autorisée** |

> **Conséquence :** aucun travail visuel ne peut être mené à bien sans un
> minimum de photographies réelles. C’est un **prérequis**, pas une étape
> optionnelle.

---

## 4. Ce que la direction change concrètement

| Élément | État actuel | Cible proposée | Effort |
|---|---|---|---|
| Neutres | Conformes à T2 | **Inchangés** | Nul |
| `surface` | `#FFFFFF` (blanc pur) | Neutre chaud | Faible |
| Accent | Brun doré `#A8763E` | Violet | Moyen |
| Polices | Non chargées (R-01) | Chargées et validées | Moyen |
| Photographies | Absentes | Réelles | **Élevé** — dépend de Vina |
| Composition | Grille uniforme | Asymétrie maîtrisée | Moyen |
| Textures | Absentes | À définir | Faible à moyen |

**Lecture :** trois éléments sur sept sont **rapides**. Le plus important —
la photographie — est **bloqué par une dépendance externe**.

---

## 5. Ce qui reste à valider

| Question | Contenu | Bloquant pour |
|---|---|---|
| **Q-303** | Palette définitive | Tout travail de couleur |
| **Q-305** | Polices définitives | Tout travail typographique |
| **Q-402** | Photographies réelles | Le rendu final |
| **Q-304** | Origine et histoire exactes | Les textes alternatifs (modèle Boehme) |
| **Q-102** | Prix réels | L’affichage tarifaire |

**Aucun de ces points ne peut être tranché sans Vina.**

---

## 6. Ce que ce document ne fait pas

- Il ne choisit pas la palette finale (Q-303 reste ouvert).
- Il ne choisit pas les polices (Q-305 reste ouvert).
- Il ne définit pas les textures, les illustrations ou les motifs.
- Il ne modifie aucun fichier de code.
- Il ne déclare aucune conformité accessibilité.

---

## 7. Sources

- `Recherche documentaire/03-marque/TERRITOIRES_CREATIFS.md` — description de T2
- `Recherche documentaire/03-marque/ETUDE_TYPOGRAPHIE.md` — candidats typographiques
- [`VISUAL_REFERENCE_EVIDENCE/00_MOODBOARD_MEASUREMENTS.md`](VISUAL_REFERENCE_EVIDENCE/00_MOODBOARD_MEASUREMENTS.md) — mesures des moodboards
- `docs/02-DESIGN/DESIGN_BRIEF.md` — D-19
- `src/styles/index.css` — tokens actuels
- [`VISUAL_REFERENCE_LIBRARY.md`](VISUAL_REFERENCE_LIBRARY.md) — références A
