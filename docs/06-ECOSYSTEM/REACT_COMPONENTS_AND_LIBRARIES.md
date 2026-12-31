# Composants et bibliothèques React — référentiel technique

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** référentiel — **aucune dépendance ajoutée**, aucune installation

---

## 1. Méthode de vérification

Les versions et licences sont vérifiées par des sources de premier rang :

| Source | Usage |
|---|---|
| `api.github.com/repos/{owner}/{repo}` | Métadonnées, licence, date de mise à jour |
| `api.github.com/repos/{owner}/{repo}/git/trees` | Inventaire exhaustif des fichiers |
| `registry.npmjs.org/{package}` | Versions et `peerDependencies` |

**Règle :** une bibliothèque n’entre dans ce référentiel que si sa licence et
ses dépendances ont été **lues**, pas supposées.

---

## 2. État actuel du projet

Vérifié dans `package.json` :

| Paquet | Version |
|---|---|
| react | 19.3.1 |
| react-dom | 19.3.1 |
| react-router-dom | 7.18.8 |
| tailwindcss | 4.3.5 |
| @tailwindcss/vite | 4.3.5 |
| vite | 8.4.6 |
| typescript | 6.0.3 |

**Aucune bibliothèque d’animation, de composants UI ou de graphiques n’est
installée.** Le projet repose sur des composants maison (16 au Sprint 2) et
sur les transitions CSS natives.

---

## 3. React Bits — `DavidHDev/react-bits`

### 3.1 Métadonnées vérifiées

| Champ | Valeur |
|---|---|
| Dépôt | `DavidHDev/react-bits` |
| Description officielle | « The largest open-source library of animated, interactive, and customizable React & Next.js components » |
| Étoiles | 55 182 |
| Forks | 2 838 |
| Langage | JavaScript |
| Site | `https://reactbits.dev` |
| Créé | 6 août 2024 |
| Dernier push | 26 décembre 2026 |
| Archivé | Non |

### 3.2 Licence — point critique

**Licence déclarée : `MIT + Commons Clause License Condition v1.0`**
(copyright David Haz, 2026).

L’API GitHub la signale comme `NOASSERTION`, ce qui signifie qu’elle n’est
pas reconnue comme une licence standard.

Ce que la licence **autorise** :

- usage commercial ;
- utilisation dans une application, un site ou un produit ;
- modification et redistribution **au sein** de ce produit.

Ce qu’elle **interdit** :

- vendre, sous-licencier ou redistribuer **les composants eux-mêmes**, seuls,
  en bundle ou sous forme de portage ;
- vendre les exports (code, images, vidéos, sons) **séparément** du produit ;
- proposer les outils comme service hébergé.

> **Conséquence pour ANBS’ Créart :** l’usage dans le site est **permis**. La
> redistribution des composants ne l’est pas. Il faut **conserver la notice
> de licence** et ne jamais publier un pack de composants dérivés.

### 3.3 Inventaire exhaustif des composants

470 fichiers sous `src/content/`, répartis en cinq catégories :

| Catégorie | Nombre | Exemples |
|---|---:|---|
| Animations | 39 | `FadeContent`, `ScrollReveal`, `Magnet`, `ClickSpark` |
| Backgrounds | 69 | `Aurora`, `Particles`, `Threads`, `Grainient` |
| Components | 49 | `Carousel`, `Stepper`, `TiltedCard`, `Masonry` |
| Micro | 51 | `FlipCard`, `SwipeToast`, `WarmTooltip` |
| TextAnimations | 34 | `SplitText`, `BlurText`, `CountUp` |

### 3.4 Pertinence pour ANBS’ Créart

| Composant | Pertinence | Condition |
|---|---|---|
| `ScrollReveal`, `FadeContent` | **Haute** | Révélation au scroll, si `prefers-reduced-motion` respecté |
| `Carousel` | **Haute** | Galerie produit, avec navigation clavier |
| `Stepper` | **Haute** | Formulaire de personnalisation en étapes |
| `Masonry` | **Moyenne** | Galerie asymétrique, seulement si l’image est dominante |
| `TiltedCard`, `SpotlightCard` | **Faible** | Effet « démo » ; risque de gadgets |
| `Aurora`, `Particles`, `Galaxy` | **Très faible** | WebGL lourd ; contredit la contrainte de sobriété |
| `Threads` | **À examiner** | Fils animés — thème pertinent, mais coût à mesurer |

> **Avertissement.** La majorité des 242 composants sont des effets
> visuels destinés à impressionner. Le référentiel projet impose la
> **sobriété** et la **performance**. La pertinence doit être évaluée
> composant par composant, jamais par catégorie.

### 3.5 Recommandation

**Ne pas installer la bibliothèque.** Elle est distribuée comme un ensemble
de fichiers à copier, pas comme un paquet npm unique. L’approche recommandée :

1. Lire le code source du composant retenu sur GitHub ;
2. Le réécrire dans les conventions du projet (`.tsx`, Tailwind, tokens
   `--creart-*`) ;
3. Conserver la notice de licence MIT + Commons Clause ;
4. Ne jamais copier tel quel sans revue.

---

## 4. bklit.com — écarté

### 4.1 Ce que c’est

Vérifié par lecture de `https://bklit.com/docs/components` et
`https://bklit.com/` :

> « Design engineered charts for React and React Native. Open-source,
> animated charts for shadcn/ui and Expo (beta). »

26 composants de graphiques : area, bar, box plot, candlestick, choropleth,
composed, funnel, gantt, gauge, globe, heatmap, line, live line, particle
line, pie, profit/loss, radar, radial, ring, sankey, scatter, sparkline,
sunburst, treemap, violin, waterfall.

### 4.2 Pourquoi ce n’est pas pertinent

| Critère | Constat |
|---|---|
| Domaine | Visualisation de données (analytics, trading, tableaux de bord) |
| Besoin ANBS’ Créart | Présentation de créations artisanales |
| Adéquation | **Aucune** |
| Composants réutilisables | Aucun |

> **Conclusion :** bklit.com est une bibliothèque de **graphiques**, pas une
> bibliothèque de composants d’interface pour un site de marque. Elle est
> écartée. Si un besoin de tableau de bord d’administration apparaît un jour,
> elle pourra être réexaminée — ce n’est pas le cas aujourd’hui.

---

## 5. Motion — `motiondivision/motion`

### 5.1 Statut

| Champ | Valeur |
|---|---|
| Dépôt | `motiondivision/motion` (anciennement `framer/motion`) |
| Version vérifiée | `motion@12.40.0` |
| Licence | MIT |
| Dernière publication | 15 décembre 2026 |

### 5.2 Compatibilité vérifiée

```json
peerDependencies: {
  "@emotion/is-prop-valid": "*",
  "react": ">=18.0.0",
  "react-dom": ">=18.0.0"
},
peerDependenciesMeta: {
  "@emotion/is-prop-valid": { "optional": true }
}
```

**React 19.3.1 satisfait `>=18.0.0`.** Compatible.

### 5.3 Pertinence

| Usage | Pertinence |
|---|---|
| Transitions de page | Moyenne — React Router suffit pour des transitions simples |
| Révélation au scroll | **Haute** — API déclarative, respecte `prefers-reduced-motion` |
| Gestes tactiles | Moyenne — utile pour une galerie mobile |
| Animations de layout | Faible — risque de jank |

### 5.4 Recommandation

**Différer.** Aucune animation ne justifie aujourd’hui une dépendance. Les
transitions CSS natives couvrent les besoins actuels. Réexaminer au Sprint 4
(Interactions et personnalisation) si un besoin concret apparaît.

---

## 6. anime.js — `juliangarnier/anime`

### 6.1 Statut

| Champ | Valeur |
|---|---|
| Dépôt | `juliangarnier/anime` |
| Étoiles | 58 000+ |
| Version vérifiée | `animejs@4.5.4` |
| Dernière publication | 15 décembre 2026 |
| Nature | Bibliothèque JavaScript **indépendante de React** |

### 6.2 Pertinence

| Critère | Constat |
|---|---|
| Intégration React | Manuelle — pas de composants, pas de hooks fournis |
| Complexité | Élevée pour des besoins simples |
| Alternative | CSS et Motion couvrent les mêmes cas |

### 6.3 Recommandation

**Écarter.** Une bibliothèque impérative sans intégration React ajoute de la
complexité sans bénéfice démontré. Le projet privilégie le CSS et le DOM.

---

## 7. Synthèse

| Bibliothèque | Licence | Compatibilité | Recommandation |
|---|---|---|---|
| React Bits | MIT + Commons Clause | Compatible | **Lire le code, ne pas installer** |
| bklit.com | — | — | **Écartée** — graphiques, hors sujet |
| motion | MIT | React ≥ 18 ✓ | **Différer** au Sprint 4 |
| anime.js | MIT | Sans React | **Écarter** |

---

## 8. Principes de décision

1. **Aucune dépendance sans besoin documenté.** Le Sprint 2 n’en a ajouté
   aucune, et le build reste sous 330 kB de JavaScript.
2. **Aucune technologie choisie parce qu’un site primé l’utilise.** Magic
   Textiles est en WordPress : la technologie n’est pas le facteur de qualité.
3. **Préférer CSS, SVG et DOM.** Le WebGL n’est justifié que par une valeur
   d’expérience démontrée.
4. **Respecter la licence avant d’intégrer.** La licence de React Bits interdit
   la redistribution des composants.
5. **Mesurer avant d’ajouter.** Toute dépendance doit être évaluée sur le poids
   du bundle et l’impact sur le LCP.

---

## 9. Sources

- `https://api.github.com/repos/DavidHDev/react-bits` — métadonnées et licence
- `https://api.github.com/repos/DavidHDev/react-bits/contents/LICENSE.md` — texte intégral de la licence
- `https://api.github.com/repos/motiondivision/motion` — métadonnées
- `https://api.github.com/repos/juliangarnier/anime` — métadonnées
- `https://registry.npmjs.org/motion` — version et `peerDependencies`
- `https://registry.npmjs.org/animejs` — version
- `https://bklit.com/docs/components` — inventaire des composants
- `https://bklit.com/` — description de la bibliothèque
