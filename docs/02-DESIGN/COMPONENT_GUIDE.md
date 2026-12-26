# Guide des composants — ANBS’ Créart

**Version :** 1.0 — Sprint 2
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Code :** [`src/components/ui/`](../../src/components/ui)
**Tests :** [`tests/components/ui/`](../../tests/components/ui)
**Stories :** P2-B18 (bibliothèque de composants), P2-B10 (accessibilité)

> **Ce document ne vaut pas validation visuelle.** La vérification en
> navigateur est **impossible** dans cet environnement (aucun binaire
> navigateur téléchargeable — voir le registre des tests). Ce qui est
> garanti ici : le rendu en jsdom, les interactions, la structure
> sémantique, les attributs ARIA et les contrastes mesurés. Le rendu
> réel, le responsive et le rendu typographique restent à vérifier par
> un humain.

---

## 1. Architecture

```text
Tokens (CSS)          src/styles/index.css          — valeurs, aucun composant
   ↓
Primitives            src/components/ui/primitives  — 8 briques sans logique métier
   ↓
Composants            src/components/ui/components  — 8 briques composées
   ↓
Patterns / pages      src/pages, src/components/*   — assemblage
```

Point d’entrée unique :

```tsx
import { Button, Card, Stack, Text } from '../components/ui'
```

Les barrels (`index.ts`) sont les seuls chemins d’import publics. Un
composant interne n’est pas importé directement par une page.

---

## 2. Inventaire

### 2.1 Primitives

| Composant | Fichier | Props principales | États couverts |
|---|---|---|---|
| `Container` | `primitives/Container.tsx` | `as`, `size` (`sm`/`md`/`lg`/`xl`/`full`) | — |
| `Stack` | `primitives/Stack.tsx` | `as`, `direction`, `gap`, `align`, `justify`, `wrap` | — |
| `Grid` | `primitives/Grid.tsx` | `as`, `columns` (1–6, 12, `auto`), `minItemWidth`, `gap` | — |
| `Text` | `primitives/Text.tsx` | `as`, `tone`, `size`, `weight`, `align`, `role` | — |
| `Heading` | `primitives/Heading.tsx` | `level` (1–6), `size`, `tone`, `font` | — |
| `Button` | `primitives/Button.tsx` | `variant`, `size`, `loading`, `loadingLabel`, `fullWidth` | repos, survol, focus, actif, désactivé, chargement |
| `Icon` | `primitives/Icon.tsx` | `name` (13 icônes), `size`, `title` | rotation du spinner |
| `Divider` | `primitives/Divider.tsx` | `orientation`, `label`, `tone` | — |

### 2.2 Composants

| Composant | Fichier | Props principales | États couverts |
|---|---|---|---|
| `Field` | `components/Field.tsx` | `id`, `label`, `required`, `hint`, `error` | normal, aide, erreur |
| `Select` | `components/Select.tsx` | `id`, `label`, `options`, `placeholder`, `hint`, `error`, `required` | normal, invalide, désactivé |
| `Textarea` | `components/Textarea.tsx` | `id`, `label`, `hint`, `error`, `required`, `rows` | normal, invalide, désactivé |
| `Card` | `components/Card.tsx` | `as`, `variant`, `title`, `titleLevel`, `description`, `meta`, `media`, `actions` | repos, survol (`interactive`) |
| `Badge` | `components/Badge.tsx` | `variant`, `size`, `icon` | — |
| `Alert` | `components/Alert.tsx` | `variant`, `title`, `dismissible`, `onDismiss` | information, succès, avertissement, erreur |
| `Modal` | `components/Modal.tsx` | `open`, `onClose`, `title`, `description`, `children`, `footer`, `size`, `dismissible` | ouvert, fermé, non dismissible |
| `ToastProvider` / `useToast` | `components/Toast.tsx`, `components/toast.context.ts` | `duration` | information, succès, avertissement, erreur, persistant |

---

## 3. Usage

### 3.1 Page

```tsx
import { Container, Heading, Stack, Text, buttonStyles } from '../components/ui'

export function ExemplePage() {
  return (
    <Container size="lg" className="py-2xl">
      <Stack gap="lg">
        <Heading level={1} size="display">Titre de page</Heading>
        <Text className="measure">Texte d’introduction.</Text>
        <a href="/suite" className={buttonStyles({ size: 'lg' })}>
          Continuer
        </a>
      </Stack>
    </Container>
  )
}
```

### 3.2 Formulaire

```tsx
<Field id="couleur" label="Couleur" required hint="Une teinte par demande.">
  <Select
    id="couleur"
    label="Couleur"
    required
    options={[{ value: 'bleu', label: 'Bleu' }]}
  />
</Field>
```

`Select` et `Textarea` intègrent déjà leur `Field` : ne pas les imbriquer
dans un second `Field`. Le `Field` seul sert aux contrôles qui n'ont pas
encore de composant dédié.

### 3.3 Confirmation

```tsx
<Modal
  open={open}
  onClose={() => setOpen(false)}
  title="Confirmer la demande"
  description="Vérifiez les informations avant envoi."
  footer={<Button onClick={envoyer}>Envoyer</Button>}
>
  <Text>Récapitulatif de la demande.</Text>
</Modal>
```

### 3.4 Notification

```tsx
const { push } = useToast()

push({ variant: 'success', message: 'Votre demande a été enregistrée.' })
```

---

## 4. Règles de composition

1. **Un seul `Button variant="primary"` par section.** Les autres actions
   sont `secondary` ou `ghost`.
2. **Niveau de titre ≠ taille.** `Heading level={2} size="heading-s"`
   reste un `h2`. Le plan du document prime sur l'apparence.
3. **Un seul `h1` par page.**
4. **Aucune valeur visuelle dans une page.** Pas de `text-[#…]`, pas de
   `rounded-[12px]`. Si un token manque, on l'ajoute au Design System.
5. **Un composant ne contient pas la logique d'une page.** Les patterns
   vivent dans `src/pages` ou `src/components/<domaine>`.
6. **Les liens habillés en bouton** utilisent `buttonStyles()` — jamais une
   recopie des classes.

---

## 5. Contrat d’accessibilité

Chaque composant respecte les points suivants, vérifiés par test :

| Exigence | Mise en œuvre |
|---|---|
| Libellé visible | `Field` : `<label htmlFor>` ; jamais de `placeholder` seul |
| Obligation | Texte « obligatoire » / « facultatif » **et** attribut `required` |
| Erreur localisée | `aria-invalid` + `aria-describedby` + `role="alert"` |
| Focus visible | `focus-visible:outline-2 outline-offset-2 outline-focus`, jamais retiré |
| Navigation clavier | Éléments natifs (`<button>`, `<select>`, `<textarea>`) |
| Modale | `role="dialog"`, `aria-modal`, nom + description, focus piégé, Échap, restauration du focus, verrouillage du défilement |
| Notification | `role="status"` (info/succès) ou `role="alert"` (avertissement/erreur), fermeture manuelle toujours possible |
| Icône | `aria-hidden` par défaut ; `role="img"` + `aria-label` seulement si `title` |
| Séparateur | `<hr>` sans libellé ; `aria-labelledby` quand il est nommé |
| Cible tactile | Hauteur `md` = 44 px par défaut |
| Contraste | Vérifié sur les tokens — voir [`DESIGN_TOKENS.md`](DESIGN_TOKENS.md) §10 |
| Mouvement réduit | Toutes les animations ramenées à `0.01ms` |

**Limite assumée :** aucune conformité WCAG n'est revendiquée. La cible
est l'AA (DESIGN_BRIEF §5), l'évaluation automatisée **et** manuelle reste
à faire.

---

## 6. Tests

| Suite | Fichiers | Tests |
|---|---|---|
| Primitives | `tests/components/ui/primitives/*.test.tsx` | 55 |
| Composants | `tests/components/ui/components/*.test.tsx` | 71 |
| Tokens | `tests/tokens.test.ts` | 13 |
| **Total Sprint 2** | | **139** |

Le projet totalise **200 tests** : 55 unitaires (`node:test`) + 145 de
composants (`vitest`).

Ce qui est vérifié : rendu, props, états, interactions (clic, clavier,
saisie), structure sémantique, attributs ARIA, contrastes, absence de
couleur brute.

Ce qui n'est **pas** vérifié : rendu réel, responsive, polices, contrastes
sur image, performance.

---

## 7. État de migration des pages existantes

| Fichier | État |
|---|---|
| `src/components/layout/Layout.tsx` | **Migré** — `Container`, `Text` |
| `src/pages/HomePage.tsx` | **Migré** — `Stack`, `Heading`, `Text`, `buttonStyles` |
| `src/components/personalization/PersonalizationForm.tsx` | **Partiellement** — tokens migrés, contraste corrigé ; composants non encore adoptés (reporté au Sprint 4, qui revient sur les formulaires) |
| `src/pages/NotFoundPage.tsx` | Non migré — page minimale, à reprendre avec le socle SEO (P2-B20) |

---

## 8. Ce qui n’est pas couvert

Volontairement, pour ne pas construire spéculativement :

- **`Input` (texte, email, nombre)** — nécessaire au Sprint 4 (panier,
  demande). Sera créé avec le premier usage réel.
- **`Tabs`, `Accordion`, `Pagination`** — aucun parcours MVP ne les
  réclame aujourd'hui.
- **`Menu` / `Dropdown` custom** — la liste native (`Select`) suffit et
  est plus accessible.
- **Composants 3D** — la 3D reste optionnelle (D-13) et non décidée.
- **Thème sombre** — non demandé ; les tokens le permettraient sans
  réécrire les composants.

---

## 9. Sources

- [`DIGITAL_EXPERIENCE_DESIGN_SYSTEM.md`](DIGITAL_EXPERIENCE_DESIGN_SYSTEM.md) §08 (système de composants), §09 (boutons), §11 (cartes), §12 (formulaires), §15 (iconographie), §21 (accessibilité), §22 (mouvement réduit), §23–25 (états)
- [`DIGITAL_EXPERIENCE_UX_QUALITY_SYSTEM.md`](DIGITAL_EXPERIENCE_UX_QUALITY_SYSTEM.md) — Quality Gates 01–05
- [`DESIGN_TOKENS.md`](DESIGN_TOKENS.md) — valeurs et contrastes
- [`DESIGN_BRIEF.md`](DESIGN_BRIEF.md) §5 — cible WCAG 2.2 AA
- `Recherche documentaire/08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md` — champs et états du formulaire
