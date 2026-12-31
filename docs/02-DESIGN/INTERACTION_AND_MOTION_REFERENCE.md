# Référentiel interactions et mouvement — ANBS’ Créart

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** référentiel de méthode — **aucune implémentation**

---

## 1. Avertissement de méthode

**Je n’ai pas observé une seule interaction.** Aucun navigateur n’est
disponible dans cet environnement : je n’ai pas pu cliquer, faire défiler,
agrandir ou réduire une page.

Ce document décrit donc **des principes à appliquer**, pas des observations
de sites. Chaque principe est rattaché à une source identifiable — soit une
référence consultée, soit le référentiel projet existant.

Ce qui manque et doit être vérifié par un humain :

- le comportement réel des interactions des sites de référence ;
- le ressenti du mouvement (trop lent, trop rapide, saccadé) ;
- la qualité perçue sur mobile.

---

## 2. Ce qui existe déjà dans le projet

### 2.1 Tokens de durée

| Token | Valeur | Usage déclaré |
|---|---:|---|
| `--creart-duration-fast` | 120 ms | Micro-accusés de réception |
| `--creart-duration-base` | 200 ms | États d’interaction |
| `--creart-duration-slow` | 320 ms | Transitions de composants |

### 2.2 Protection existante

```css
@media (prefers-reduced-motion: reduce) {
  --creart-duration-fast: 0.01ms !important;
  --creart-duration-base: 0.01ms !important;
  --creart-duration-slow: 0.01ms !important;
}
```

**Vérifié au Sprint 2** : les trois durées sont neutralisées. Un test dédié
(`tokens.test.ts`) contrôle cette règle.

### 2.3 Ce qui n’existe pas encore

- Aucune animation d’entrée de section
- Aucune transition de page
- Aucune révélation au scroll
- Aucune animation de galerie

Le projet est **statique** aujourd’hui. C’est un état, pas un défaut — mais
c’est la source de la sensation de « manque de vie » signalée.

---

## 3. Principes

### P1 — Le mouvement sert la compréhension, pas la décoration

Source : `DIGITAL_EXPERIENCE_UX_QUALITY_SYSTEM.md` (référentiel projet).

| Question à se poser | Si la réponse est non |
|---|---|
| Cette animation explique-t-elle un changement d’état ? | La supprimer |
| Facilite-t-elle la localisation d’un élément ? | La supprimer |
| Compense-t-elle une contrainte technique ? | La documenter et la réduire |

### P2 — Les transitions les plus courtes sont les meilleures

| Type | Durée cible | Justification |
|---|---:|---|
| Accusé de réception (clic, focus) | 100–150 ms | En dessous, invisible ; au-dessus, lent |
| Changement d’état (ouverture, sélection) | 150–250 ms | Le temps de percevoir le changement |
| Transition de page | 250–350 ms | Au-delà, l’utilisateur attend |

Les tokens actuels (120 / 200 / 320 ms) sont **dans ces plages**. Aucun
changement n’est nécessaire.

### P3 — Toujours proposer une alternative sans mouvement

`prefers-reduced-motion` est déjà implémenté. Il faut l’étendre à toute
nouvelle animation :

```css
/* Modèle à suivre pour toute nouvelle animation */
@media (prefers-reduced-motion: no-preference) {
  .element { animation: reveal 320ms ease-out; }
}
```

**Règle :** écrire l’animation **à l’intérieur** du media query
`no-preference`, pas la désactiver après coup. C’est plus sûr.

### P4 — Animer les propriétés bon marché

| Propriété | Coût | Recommandation |
|---|---|---|
| `opacity` | Faible | **Privilégier** |
| `transform` | Faible | **Privilégier** |
| `filter` | Moyen | Avec modération |
| `height`, `width` | Élevé | Éviter (reflow) |
| `top`, `left`, `margin` | Élevé | Éviter |
| `box-shadow` | Élevé | Éviter en animation |

### P5 — Un seul élément animé à la fois par zone

Une page où six blocs apparaissent en cascade produit de l’agitation, pas de
l’élégance. **Un point focal animé, le reste statique.**

### P6 — Le responsive prime sur la richesse

Une animation coûteuse sur mobile est une animation à supprimer. Le test
n’est pas « est-ce joli sur ordinateur ? » mais « est-ce fluide sur un
téléphone moyen ? ».

---

## 4. Interactions à concevoir — et leur justification

Chaque interaction proposée est rattachée à un besoin utilisateur, pas à un
effet visuel.

| Interaction | Besoin | Justification | Risque |
|---|---|---|---|
| **Apparition des sections au scroll** | Montrer que la page continue | Guide la lecture, révèle la structure | Agitation si trop d’éléments |
| **Transition entre les pages** | Comprendre le changement de contexte | Réduit la sensation de rupture | Latence perçue si > 350 ms |
| **Survol des cartes produit** | Indiquer qu’un élément est cliquable | Affordance | Inutile sur tactile |
| **Ouverture de la galerie** | Passer de la vignette à l’image | Maintien du contexte spatial | Complexité technique |
| **Validation du formulaire** | Confirmer une action | Réassurance | Doit rester sobre |

### Interactions à ne pas faire

| Interaction | Motif |
|---|---|
| Curseur personnalisé | Gêne la précision, inutile sur tactile |
| Fond WebGL animé | Coût élevé, contraste avec le contenu |
| Texte qui se décompose lettre par lettre | Illisible, lent, inaccessible |
| Parallaxe multi-couches | Mal de mer, coût élevé |
| Son au survol | Surprend, agace, coupe l’attention |

---

## 5. Ce que les références suggèrent — avec prudence

| Référence | Signal | Usage |
|---|---|---|
| Magic Textiles | Tags « Transitions » et « Responsive Design » sur Awwwards | Confirme que **les transitions et l’adaptatif sont jugés**, pas seulement la statique |
| leel.in | Profondeur obtenue par **couleur et espace**, pas par les ombres | Le mouvement n’est pas le seul levier de profondeur ; l’espace le fait aussi |
| Boehme | Non observé | Aucune conclusion possible |

**Conclusion :** les références consultées **ne documentent pas** d’interactions
observables. Toute affirmation sur leurs animations serait une invention.

---

## 6. Critères de validation d’une animation

Avant d’intégrer une animation, elle doit passer ces cinq contrôles :

| # | Contrôle | Méthode |
|---|---|---|
| 1 | Elle respecte `prefers-reduced-motion` | Test automatisé sur la règle CSS |
| 2 | Elle n’anime que `opacity` et `transform` | Revue de code |
| 3 | Elle dure moins de 350 ms | Revue des tokens |
| 4 | Elle ne bloque pas le défilement | Test manuel sur mobile |
| 5 | Elle apporte une information | Revue UX — sinon supprimer |

> **Règle de rejet.** Une animation qui échoue au contrôle 5 est supprimée,
> même si elle est techniquement parfaite.

---

## 7. Ce que ce document ne couvre pas

- Les courbes d’accélération exactes (`ease-out`, `cubic-bezier`) : à définir
  à l’implémentation, selon le ressenti.
- Les animations 3D et WebGL : hors périmètre, non justifiées.
- Le son : exclu du projet.
- Les micro-interactions de formulaire : à traiter avec le Sprint 4.

---

## 8. Sources

- `docs/02-DESIGN/DIGITAL_EXPERIENCE_UX_QUALITY_SYSTEM.md` — principes d’interaction
- `docs/02-DESIGN/DIGITAL_EXPERIENCE_3D_MOTION_ENGINEERING_SYSTEM.md` — cadre 3D et mouvement
- `src/styles/index.css` — tokens de durée et règle `prefers-reduced-motion`
- `tests/tokens.test.ts` — contrôle automatisé de la règle
- `docs/02-DESIGN/VISUAL_REFERENCE_EVIDENCE/02_AWWWARDS_MAGIC_TEXTILES.md` — tags « Transitions »
- `docs/02-DESIGN/VISUAL_REFERENCE_LIBRARY.md` — référence leel.in
