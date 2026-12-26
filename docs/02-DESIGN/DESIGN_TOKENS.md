# Design tokens — ANBS’ Créart

**Version :** 1.0 — Sprint 2
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Fichier source :** [`src/styles/index.css`](../../src/styles/index.css)
**Stories :** P2-B18 (bibliothèque de composants), P2-B10 (accessibilité — critères transversaux)

> **Statut des valeurs : PROVISOIRES.** La palette, la typographie et les
> rayons ci-dessous sont des **propositions de mise en œuvre** de la
> direction artistique. Ils ne sont ni une charte validée ni un choix
> arrêté. Les points Q-101 (palette), Q-303 (place du violet), Q-305
> (usages typographiques) et Q-402 (validation des actifs par Vina)
> restent **ouverts**.

---

## 1. Où vivent les tokens

Un seul fichier porte les valeurs : `src/styles/index.css`, bloc `:root`,
préfixe `--creart-`.

```css
:root {
  --creart-ink: #2b2622;
}
```

Le bloc `@theme inline` qui suit **mappe** ces variables vers les
namespaces de Tailwind. Il ne définit aucune valeur propre :

```css
@theme inline {
  --color-ink: var(--creart-ink);
}
```

Conséquence : `var(--creart-ink)` et `text-ink` désignent la même valeur.
Modifier un token modifie partout, sans chercher dans les composants.

**Règle.** Aucune valeur visuelle (couleur, taille, rayon, ombre) ne
s'écrit dans un composant ou une page. Un test automatisé
(`tests/tokens.test.ts`) échoue si une couleur hexadécimale apparaît hors
du bloc `:root`, ou sous forme de classe arbitraire `-[#…]` dans
`src/components` et `src/pages`.

---

## 2. Couleur

### 2.1 Neutres

| Token | Valeur | Usage |
|---|---|---|
| `--creart-paper` | `#faf7f2` | Fond de page |
| `--creart-surface` | `#ffffff` | Surface surélevée : carte, champ, modale |
| `--creart-surface-muted` | `#f2ede6` | Surface discrète : zone inerte, badge neutre |
| `--creart-ink` | `#2b2622` | Texte principal |
| `--creart-ink-muted` | `#5f574f` | Texte secondaire |
| `--creart-ink-subtle` | `#8a8178` | Texte discret — **réservé aux éléments désactivés** |
| `--creart-line` | `#e3dcd2` | Bordure standard |
| `--creart-line-strong` | `#c9beb0` | Bordure marquée, contrôle de formulaire |

### 2.2 Marque et accent

| Token | Valeur | Usage |
|---|---|---|
| `--creart-thread` | `#a8763e` | Accent décoratif, anneau de focus |
| `--creart-thread-strong` | `#7d5327` | Accent lisible en texte courant |
| `--creart-thread-soft` | `#f3e8db` | Fond d'accent discret (badge de marque) |

> **Point ouvert Q-303.** La direction préférée est **T2 — Violet
> d'Atelier** (D-19), mais le violet n'est pas imposé au site et la
> palette finale n'est pas choisie. L'accent ci-dessus est un **accent de
> repli neutre**, pas une décision contre T2. Remplacer
> `--creart-thread*` suffira à basculer l'accent, sans toucher aux
> composants — c'est précisément l'intérêt des tokens.

### 2.3 Sémantique

Réservée à sa fonction. Jamais utilisée à des fins décoratives.

| Fonction | Texte | Surface |
|---|---|---|
| Succès | `--creart-success` `#2e6b3e` | `--creart-success-surface` `#e6f2e9` |
| Avertissement | `--creart-warning` `#8a5a00` | `--creart-warning-surface` `#fdf0d5` |
| Erreur | `--creart-error` `#b3261e` | `--creart-error-surface` `#fbe6e4` |
| Information | `--creart-info` `#1f5f8b` | `--creart-info-surface` `#e4eff7` |

États interactifs explicites : `--creart-ink-hover`, `--creart-ink-active`,
`--creart-surface-hover`, `--creart-surface-active`,
`--creart-error-hover`, `--creart-error-active`.

### 2.4 Focus

`--creart-focus` `#a8763e` — anneau de 2 px, décalé de 2 px, **jamais
retiré**. Le focus est l'élément le plus important de l'accessibilité
clavier : il ne se négocie pas.

---

## 3. Typographie

**Aucune police web n'est chargée.** Les familles déclarées ne sont pas
téléchargées : le rendu utilise la pile de secours (Georgia / système).
C'est l'anomalie **R-01** du registre des tests, figée par un test plutôt
que masquée. Le chargement des polices dépend de Q-305 (usages) et de la
vérification des licences — non résolus.

| Token | Famille |
|---|---|
| `--creart-font-display` | `"Cormorant Garamond", "Georgia", "Times New Roman", serif` |
| `--creart-font-body` | `"Jost", "Inter", system-ui, -apple-system, "Segoe UI", sans-serif` |

### Échelle

| Token | Taille | Interligne |
|---|---|---|
| `display` | `clamp(2.25rem, 1.6rem + 2.8vw, 3.25rem)` | 1.05 |
| `heading-xl` | `clamp(1.875rem, 1.35rem + 2.2vw, 2.5rem)` | 1.1 |
| `heading-l` | `clamp(1.5rem, 1.3rem + 0.9vw, 2rem)` | 1.15 |
| `heading-m` | `1.5rem` | 1.25 |
| `heading-s` | `1.25rem` | 1.3 |
| `body-l` | `1.125rem` | 1.6 |
| `body-m` | `1rem` | 1.6 |
| `body-s` | `0.875rem` | 1.55 |
| `caption` | `0.8125rem` | 1.45 |
| `label` | `0.8125rem` | 1.4 |
| `micro` | `0.75rem` | 1.4 |

Les trois premiers niveaux sont **fluides** : la typographie s'adapte à la
largeur sans point d'arrêt, conformément à la section 04.6 du Design
System. Les tailles de texte courant restent fixes pour préserver la
lisibilité.

Graisses : `--creart-weight-regular` (400), `-medium` (500),
`-semibold` (600). Interlettrage : `--creart-tracking-tight`,
`-wide`, `-label`.

---

## 4. Espacement

Base 4 px, échelle strictement croissante (vérifiée par test).

| Token | Valeur | Token | Valeur |
|---|---|---|---|
| `2xs` | `0.25rem` | `xl` | `2rem` |
| `xs` | `0.5rem` | `2xl` | `3rem` |
| `sm` | `0.75rem` | `3xl` | `4rem` |
| `md` | `1rem` | `4xl` | `6rem` |
| `lg` | `1.5rem` | | |

Tokens structurels :

| Token | Valeur | Usage |
|---|---|---|
| `--creart-gutter` | `clamp(1.25rem, 1rem + 2vw, 3rem)` | Marges latérales des conteneurs |
| `--creart-section-y` | `clamp(3rem, 2rem + 4vw, 6rem)` | Rythme vertical des sections |
| `--creart-measure` | `68ch` | Largeur maximale de lecture |

---

## 5. Rayons

| Token | Valeur | Usage |
|---|---|---|
| `--creart-radius-none` | `0` | Angles droits assumés |
| `--creart-radius-control` | `0.375rem` | Boutons, champs, badges rectangulaires |
| `--creart-radius-card` | `0.75rem` | Cartes, modales, alertes, notifications |
| `--creart-radius-pill` | `9999px` | Badges pilule |

> L'ancien token `--creart-radius` a été **supprimé**. Huit usages
> existants (`PersonalizationForm`, `HomePage`) pointaient dessus et
> seraient passés silencieusement à un rayon nul : ils ont été migrés vers
> `rounded-control` dans le même commit.

---

## 6. Élévation

| Token | Usage |
|---|---|
| `--creart-shadow-sm` | Repos très discret |
| `--creart-shadow-card` | Carte surélevée — **exception**, pas la règle |
| `--creart-shadow-raised` | Notification, menu |
| `--creart-shadow-overlay` | Modale |
| `--creart-overlay` | Fond de superposition `rgb(43 38 34 / 0.5)` |

La profondeur renforce la hiérarchie ; elle ne transforme pas chaque
élément en surface flottante.

---

## 7. Mouvement

| Token | Valeur |
|---|---|
| `--creart-duration-fast` | `120ms` |
| `--creart-duration-base` | `200ms` |
| `--creart-duration-slow` | `320ms` |
| `--creart-ease-standard` | `cubic-bezier(0.2, 0, 0, 1)` |
| `--creart-ease-emphasized` | `cubic-bezier(0.3, 0, 0, 1)` |
| `--creart-ease-exit` | `cubic-bezier(0.4, 0, 1, 1)` |

Animations : `creart-fade-in`, `creart-slide-up`, `creart-spin`.

Le mouvement est **sobre** (D-13) et **désactivable** : le bloc
`@media (prefers-reduced-motion: reduce)` ramène toutes les durées à
`0.01ms` et désactive le défilement lisse. La page reste entièrement
utilisable sans aucune animation.

---

## 8. Z-index

Ordre strict, aucune valeur arbitraire dans les composants.

| Token | Valeur |
|---|---|
| `--creart-z-base` | 0 |
| `--creart-z-raised` | 10 |
| `--creart-z-sticky` | 100 |
| `--creart-z-overlay` | 900 |
| `--creart-z-modal` | 1000 |
| `--creart-z-toast` | 1100 |

---

## 9. Dimensions de composants

| Token | Valeur | Usage |
|---|---|---|
| `--creart-control-h-sm` | `2.25rem` (36 px) | Bouton compact |
| `--creart-control-h-md` | `2.75rem` (44 px) | **Taille par défaut** — cible tactile confortable |
| `--creart-control-h-lg` | `3rem` (48 px) | Action principale sur mobile |
| `--creart-container-sm/md/lg/xl` | 40 / 48 / 64 / 80 rem | Conteneurs de page |
| `--creart-modal-sm/md/lg` | 26 / 36 / 48 rem | Largeurs de modale |

---

## 10. Vérification des contrastes

Valeurs **mesurées** sur les tokens livrés, par
[`tests/tokens.test.ts`](../../tests/tokens.test.ts). Un test échoue si un
rapport descend sous son minimum.

| Paire | Rapport | Minimum | Verdict |
|---|---|---|---|
| `ink` sur `paper` | 14,01:1 | 4,5:1 | AAA |
| `ink` sur `surface` | 14,97:1 | 4,5:1 | AAA |
| `ink-muted` sur `paper` | 6,63:1 | 4,5:1 | AA |
| `ink-muted` sur `surface` | 7,09:1 | 4,5:1 | AA |
| `ink-muted` sur `surface-muted` | 6,09:1 | 4,5:1 | AA |
| `thread-strong` sur `paper` | 6,26:1 | 4,5:1 | AA |
| `success` sur `success-surface` | 5,55:1 | 4,5:1 | AA |
| `warning` sur `warning-surface` | 5,25:1 | 4,5:1 | AA |
| `error` sur `error-surface` | 5,46:1 | 4,5:1 | AA |
| `info` sur `info-surface` | 5,86:1 | 4,5:1 | AA |
| `thread-strong` sur `thread-soft` | 5,54:1 | 4,5:1 | AA |
| `paper` sur `ink` (bouton principal) | 14,01:1 | 4,5:1 | AAA |
| `paper` sur `error` (bouton danger) | 6,12:1 | 4,5:1 | AA |
| `focus` sur `paper` | 3,69:1 | 3:1 | OK non textuel |
| `focus` sur `surface` | 3,94:1 | 3:1 | OK non textuel |
| `ink-subtle` sur `surface` | 3,82:1 | — | **Sous AA, volontaire** |

> **`ink-subtle` est volontairement sous le seuil AA.** Il ne doit porter
> **aucun texte informatif** : uniquement des éléments désactivés,
> exemptés par WCAG 1.4.3. Le test vérifie qu'il reste ≥ 3:1 (distinction
> minimale) **et** < 4,5:1 (garde-fou contre une réutilisation abusive).

### Correction de défaut hérité

L'ancien formulaire de personnalisation utilisait `--creart-thread`
(`#a8763e`) pour les messages d'erreur : **3,70:1**, sous le seuil AA pour
un texte de petite taille. Les messages d'erreur utilisent désormais
`--creart-error`, et les mentions « obligatoire / facultatif » passent en
`--creart-ink-muted`.

---

## 11. Ajouter un token

1. Ajouter la valeur dans `:root`, avec un commentaire d'usage.
2. L'exposer dans `@theme inline` si un utilitaire Tailwind est utile.
3. Si c'est une couleur de texte, ajouter sa paire de contraste dans
   `tests/tokens.test.ts`.
4. Documenter ici, y compris son statut (provisoire ou validé).

Un token sans usage réel ne doit pas être créé « au cas où ».

---

## 12. Sources

- [`DIGITAL_EXPERIENCE_DESIGN_SYSTEM.md`](DIGITAL_EXPERIENCE_DESIGN_SYSTEM.md) §02 (tokens), §03 (couleur), §04 (typographie), §05 (espacement), §06 (grille), §17 (rayons), §18 (mouvement), §21 (accessibilité), §22 (mouvement réduit)
- [`DESIGN_BRIEF.md`](DESIGN_BRIEF.md) §5 (accessibilité WCAG 2.2 AA), §6 (convention Tailwind/CSS)
- `Recherche documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md` — D-13, D-19, D-43
- `Recherche documentaire/00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md` — Q-101, Q-303, Q-305, Q-402
