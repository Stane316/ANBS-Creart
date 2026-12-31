# Sprint 2 — Design system et composants

> **Branche :** `arena/7f26b3c2-anbs-creart`
> **Stories :** P2-B18 (bibliothèque de composants), P2-B10 (critères transversaux)
> **Statut :** implémenté, en attente de validation humaine
> **Date :** 26 décembre 2026

---

## 1. Périmètre exécuté

| Élément | Statut | Livrable |
|---|---|---|
| Tokens centralisés | Livré | `src/styles/index.css` |
| Primitives (8) | Livré | `src/components/ui/primitives/` |
| Composants (8) | Livré | `src/components/ui/components/` |
| Tests | Livré | 139 nouveaux tests |
| Guide des composants | Livré | [`COMPONENT_GUIDE.md`](../02-DESIGN/COMPONENT_GUIDE.md) |
| Référence des tokens | Livré | [`DESIGN_TOKENS.md`](../02-DESIGN/DESIGN_TOKENS.md) |

## 2. Tokens

**Fichier source unique :** `src/styles/index.css`, bloc `:root`, préfixe
`--creart-`. Le bloc `@theme inline` mappe ces variables vers Tailwind ;
il ne définit aucune valeur propre.

| Famille | Tokens | Contenu |
|---|---|---|
| Couleur | 26 | neutres, marque, sémantique, focus, états interactifs |
| Typographie | 11 tailles + 11 interlignes | 3 niveaux fluides, 8 fixes |
| Espacement | 9 + 3 structurels | base 4 px, gouttière et section fluides |
| Rayons | 4 | `none`, `control`, `card`, `pill` |
| Élévation | 5 | ombres et fond de superposition |
| Mouvement | 6 | 3 durées, 3 courbes |
| Z-index | 6 | ordre strict |
| Dimensions | 9 | hauteurs de contrôle, conteneurs, modales |

**Garde-fous automatisés** (`tests/tokens.test.ts`) :

- aucune couleur hexadécimale hors du bloc `:root` ;
- aucune classe arbitraire `-[#…]` dans `src/components` et `src/pages` ;
- échelle d’espacement strictement croissante ;
- bloc `prefers-reduced-motion` présent ;
- absence de `@font-face` (limite R-01 figée, pas masquée).

## 3. Composants livrés

### Primitives

`Container`, `Stack`, `Grid`, `Text`, `Heading`, `Button`, `Icon`, `Divider`.

`Button` expose aussi `buttonStyles()` pour habiller un lien sans
recopier les classes. `Icon` porte 13 icônes en ligne (trait 1,5, boîte
24 × 24) — aucune police d’icônes, aucun fichier externe.

### Composants

`Field`, `Select`, `Textarea`, `Card`, `Badge`, `Alert`, `Modal`,
`ToastProvider` / `useToast`.

Points d’attention :

- **Modale** : focus déplacé à l’ouverture, **restauré** à la fermeture,
  tabulation piégée dans les deux sens, Échap, clic sur le fond,
  verrouillage du défilement, `role="dialog"` + `aria-modal` + nom et
  description accessibles.
- **Notifications** : `role="status"` pour l’information, `role="alert"`
  pour l’erreur ; fermeture manuelle toujours possible ; `duration: null`
  pour une notification persistante.
- **Formulaires** : `<select>` natif conservé (clavier, lecteur d’écran,
  recherche de l’outil), jamais une liste personnalisée réimplémentée.

## 4. Accessibilité

| Exigence | Mise en œuvre |
|---|---|
| Libellé visible | `Field` : `<label htmlFor>` ; `placeholder` jamais seul |
| Obligation | Texte visible **et** attribut `required` |
| Erreur | `aria-invalid` + `aria-describedby` + `role="alert"` |
| Focus | `focus-visible:outline-2`, décalage 2 px, jamais retiré |
| Icône | `aria-hidden` par défaut ; nommée seulement si `title` |
| Séparateur nommé | `aria-labelledby` (le rôle `separator` n’est pas nommé par son contenu) |
| Cible tactile | Hauteur `md` = 44 px |
| Mouvement réduit | Toutes les animations ramenées à `0.01ms` |

**Aucune conformité WCAG n’est revendiquée.** La cible est l’AA
(DESIGN_BRIEF §5) ; l’évaluation manuelle reste à faire.

## 5. Tests

| Suite | Fichiers | Tests |
|---|---|---|
| Primitives | `tests/components/ui/primitives/*.test.tsx` | 55 |
| Composants | `tests/components/ui/components/*.test.tsx` | 71 |
| Tokens | `tests/tokens.test.ts` | 13 |
| **Nouveaux tests Sprint 2** | | **139** |
| Tests existants (moteur, composant de personnalisation) | | 61 |
| **Total projet** | | **200** |

Répartition du total : **55 unitaires** (`node:test`) + **145 de
composants** (`vitest`).

Chaîne complète : `npm run verify` → typecheck, lint, tests, tests de
composants, build. **Réussie, code de retour 0.**

Build : 325,28 kB JS (gzip 103,51 kB), 29,35 kB CSS (gzip 6,56 kB).

## 6. Défauts rencontrés et corrigés

| Défaut | Cause | Correction |
|---|---|---|
| **8 usages de `--creart-radius`** pointaient vers un token supprimé | Renommage en `--creart-radius-control` | Migration vers `rounded-control` dans `PersonalizationForm` et `HomePage`. Sans cela, les rayons seraient passés à zéro **sans erreur** |
| **Contraste 3,70:1** sur les messages d’erreur | `--creart-thread` utilisé comme couleur d’erreur | Passage à `--creart-error` (6,12:1 sur fond de page) |
| **Requêtes de test ambiguës** | `globals: false` désactive le nettoyage automatique du DOM | `afterEach(cleanup)` ajouté dans `tests/setup.ts` |
| **Séparateur nommé sans nom accessible** | `role="separator"` n’est pas un rôle « nommé par son contenu » | `aria-labelledby` vers le libellé visible |
| **`max-w-container-lg` inexistant** | Le namespace Tailwind est `--container-*`, pas `--container-container-*` | Renommage en `max-w-page-lg` (évite aussi d’écraser les valeurs par défaut) |
| **`role` absent de `TextProps`** | Prop non déclarée | Ajout de `role?: AriaRole` |
| **Avertissement `react-refresh`** | `Toast.tsx` exportait un hook et un composant | Contexte isolé dans `toast.context.ts` |

## 7. Migration des pages existantes

| Fichier | État |
|---|---|
| `Layout.tsx` | Migré — `Container`, `Text` |
| `HomePage.tsx` | Migré — `Stack`, `Heading`, `Text`, `buttonStyles` |
| `PersonalizationForm.tsx` | Tokens migrés et contraste corrigé ; composants non encore adoptés (Sprint 4) |
| `NotFoundPage.tsx` | Non migré — à reprendre avec le socle SEO (P2-B20) |

## 8. Points ouverts hérités

| Point | Incidence sur ce sprint |
|---|---|
| Q-101 (palette) | Les valeurs restent des propositions, marquées comme telles |
| Q-303 (place du violet, D-19) | L’accent `--creart-thread*` est un repli neutre, pas une décision contre T2 |
| Q-305 (typographie) | Aucune police chargée ; pile de secours utilisée |
| Q-402 (validation des actifs) | Aucun actif graphique produit |
| R-01 (polices) | Figé par test : absence de `@font-face` |

## 9. Ce qui n’a pas été fait

- **Aucune vérification visuelle** : impossible dans cet environnement
  (aucun binaire navigateur téléchargeable).
- **Aucun test responsive réel** : les classes fluides sont en place,
  leur rendu n’est pas observé.
- **Aucune évaluation d’accessibilité manuelle** : ni lecteur d’écran, ni
  audit WCAG.
- **`Input` non créé** : reporté au Sprint 4, premier usage réel.
- **`Tabs`, `Accordion`, `Pagination` non créés** : aucun parcours MVP ne
  les réclame.

## 10. Instructions de vérification humaine

1. **Lancer** `npm run dev` et ouvrir `/` puis `/personnalisation`.
2. **Vérifier trois largeurs** : 360 px (mobile), 768 px (tablette),
   1280 px (desktop). Contrôler le reflow, l’absence de
   défilement horizontal et la lisibilité.
3. **Naviguer uniquement au clavier** : Tabulation, Maj+Tabulation,
   Entrée, Échap. Le focus doit être visible en permanence.
4. **Tester la modale** (une fois une page l’utilisant) : focus piégé,
   Échap, restauration du focus sur le déclencheur.
5. **Activer le mouvement réduit** dans le système d’exploitation et
   vérifier qu’aucune animation ne subsiste.
6. **Vérifier les contrastes** avec un outil indépendant sur la page
   réelle, pas seulement sur les tokens.
7. **Confirmer l’absence de polices web** : le rendu doit utiliser Georgia
   et la police système. C’est l’état attendu (R-01), pas un défaut à
   corriger dans ce sprint.

## 11. Conclusion

**Prêt pour validation humaine.** Le Sprint 2 livre un système de tokens
centralisé et vérifié, 8 primitives, 8 composants, 139 tests, et deux
documents de référence.

Deux limites doivent être connues : la **vérification visuelle est
impossible** dans cet environnement, et les **valeurs de design restent
provisoires** (Q-101, Q-303, Q-305 ouverts).

Aucune palette définitive, aucune typographie validée et aucun actif
graphique n’ont été inventés. Un défaut de contraste hérité (3,70:1) a été
corrigé, et une régression silencieuse sur les rayons a été évitée.

---

## 12. Sources

- [`COMPONENT_GUIDE.md`](../02-DESIGN/COMPONENT_GUIDE.md) — inventaire, API, règles, accessibilité
- [`DESIGN_TOKENS.md`](../02-DESIGN/DESIGN_TOKENS.md) — valeurs et contrastes mesurés
- [`SPRINT_PLAN.md`](SPRINT_PLAN.md) §3 — Sprint 2
- [`TEST_AND_ISSUE_REGISTER.md`](../04-QUALITY/TEST_AND_ISSUE_REGISTER.md) — registre des tests
