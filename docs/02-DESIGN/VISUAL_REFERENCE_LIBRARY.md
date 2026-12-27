# Bibliothèque de références visuelles — ANBS’ Créart

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** référentiel — **aucune décision de design**, aucune implémentation

---

## 1. Classification

| Classe | Définition | Usage |
|---|---|---|
| **A** | Référence principale | Peut fonder une recommandation du référentiel |
| **B** | Référence complémentaire | Apporte un contexte, pas une règle |
| **C** | Référence exploratoire | Signal de piste ; **ne fonde aucune recommandation** |

### Règle d’admission

Une référence ne devient **A** que si elle satisfait **toutes** les conditions :

1. Le site ou une analyse détaillée a été **consulté directement** ;
2. Au moins un élément concret a été **extrait** (code, texte, mesure, capture) ;
3. La source est **identifiable** par URL et date.

---

## 2. Références de classe A

### A1 — Boehme

| Champ | Valeur |
|---|---|
| URL | `https://boehme.com.es/` |
| Type | Marketplace de produits artisanaux |
| Pays | Espagne |
| Plateforme | Shopify |
| Consulté le | 26 décembre 2026 |
| Preuve | [`VISUAL_REFERENCE_EVIDENCE/01_BOEHME_OBSERVATIONS.md`](VISUAL_REFERENCE_EVIDENCE/01_BOEHME_OBSERVATIONS.md) |

**Ce qui est observé**

- Textes alternatifs descriptifs et complets
- Provenance inscrite dans le texte alternatif (« tejida a mano en Guatemala »)
- Prix affichés publiquement
- Images servies à 2000 px de large
- Série éditoriale distincte des images produit

**Principe transférable**

> **La provenance et la technique appartiennent au texte alternatif, pas
> seulement au visuel.** Un visiteur qui n’entend pas l’image reçoit la même
> information qu’un visiteur qui la voit.

**Ce qui n’est pas transférable**

- L’identité visuelle (non observée)
- Le modèle économique (place de marché multi-vendeurs ≠ atelier unique)
- Les prix (aucun prix réel n’existe côté projet)

---

### A2 — leel.in (via analyse Fudge)

| Champ | Valeur |
|---|---|
| URL analysée | `https://design.withfudge.com/share/leel.in-design` |
| Site réel | `https://leel.in` |
| Type | Marque textile |
| Consulté le | 26 décembre 2026 (analyse tierce) |
| Niveau de preuve | **Moyen** — analyse d’un studio, pas inspection du code |

**Ce qui est documenté**

| Élément | Valeur |
|---|---|
| ink | `#1a1a1a` |
| muted-ink | `#4a4a4a` |
| canvas | `#f5f3ef` |
| surface | `#e8e6e1` |
| forest | `#2d3b2d` |
| sage | `#c5c9b8` |
| action | `#7a8a6e` |
| Typographies | IvyPresto Headline (100) / Calluna (corps) / Halyard Display (libellés) |
| Rayon le plus fréquent | 7 px |
| Espacements | 8, 10, 12, 20, 24 px |

**Interdits explicites documentés**

- Fond blanc pur
- Rayons supérieurs à 0,25 rem
- Ombres portées
- Icônes décoratives
- Texte centré dans les panneaux éditoriaux

> La profondeur visuelle est obtenue **par la couleur et l’espace**, pas par
> les effets.

**Principe transférable**

> **Un système restreint de tokens (7 couleurs, 1 rayon, 5 espacements) peut
> produire une qualité perçue élevée.** La contrainte est une méthode, pas une
> limitation.

**Réserve**

Le site `leel.in` lui-même n’a pas été inspecté. Les valeurs sont celles
**rapportées par Fudge**. Elles sont cohérentes et détaillées, mais restent
une source secondaire.

---

## 3. Références de classe B

### B1 — Magic Textiles

| Champ | Valeur |
|---|---|
| Fiche Awwwards | `https://www.awwwards.com/sites/magic-textiles` |
| Site | `https://www.magictextiles.co.uk/` — **non consulté** |
| Statut | Nominee, 20 octobre 2022 |
| Preuve | [`VISUAL_REFERENCE_EVIDENCE/02_AWWWARDS_MAGIC_TEXTILES.md`](VISUAL_REFERENCE_EVIDENCE/02_AWWWARDS_MAGIC_TEXTILES.md) |

**Apport principal**

- Preuve qu’un site textile primé est en **WordPress + Adobe XD**, donc pas
  en React.
- Les tags « Transitions » et « Responsive Design » montrent que ces deux
  dimensions sont **jugées**, pas seulement la statique.

**Limite**

Le site n’a pas été consulté. Seule la fiche Awwwards l’est.

---

### B2 — Pelumi Ofere

| Champ | Valeur |
|---|---|
| URL | `https://pelumiofere.com/` |
| Consulté | **Non** |
| Source | Extrait de moteur de recherche uniquement |

**Apport potentiel**

Contexte géographique et commercial très proche : luxe artisanal africain,
commande sur mesure, Afrique de l’Ouest.

**Limite**

Aucune preuve directe. Ne peut pas fonder une recommandation.

---

### B3 — textile-artistry-atelier (dépôt GitHub)

| Champ | Valeur |
|---|---|
| URL | `https://github.com/aravindkrishnan12-pixel/textile-artistry-atelier` |
| Consulté | Oui — README lu |
| Type | Brief de conception pour site textile premium |

**Apport**

Consigne explicite : **« NOT a generic Shopify-style towel store »** et
interdiction des « huge bold sans-serif startup-style headlines » et du
« everything inside rounded rectangles ».

**Limite**

C’est un **brief de conception**, pas un site en production. Il décrit une
intention, pas un résultat.

---

## 4. Références de classe C — non vérifiées

Aucune de ces références ne fonde une recommandation. Elles sont conservées
uniquement comme **pistes à explorer** lors d’une prochaine passe.

| Référence | Pourquoi elle est en classe C |
|---|---|
| HIKNIT | Domaine identique (crochet) mais site **inaccessible** lors de la mission |
| Iana Makes | Mentionnée via extrait uniquement |
| FATAMAN | Idem |
| Selyn Textiles | Idem |
| BOYDE | Idem |
| Ajabeng | Idem |
| Ywande | Idem |
| Maison Kebe | Idem |

---

## 5. Références écartées

| Référence | Motif d’écart |
|---|---|
| **bklit.com** | Bibliothèque de **graphiques React** (26 composants : candlestick, sankey, treemap, heatmap…). Aucun rapport avec l’expérience d’un site artisanal. Voir le livrable technique. |
| **kriesh-creations** | Dépôt GitHub décrivant une palette. La palette est cohérente avec nos neutres, mais le dépôt ne contient pas de preuve de rendu. Conservé en annexe du livrable technique. |

---

## 6. Tableau de synthèse

| Référence | Classe | Consultée | Preuve | Apport principal |
|---|---|---|---|---|
| Boehme | **A** | Oui | Textes alternatifs, prix, images | Provenance dans le texte alternatif |
| leel.in | **A** | Analyse tierce | 7 tokens, 5 interdits | Système restreint et cohérent |
| Magic Textiles | **B** | Fiche Awwwards | Tags technologiques | WordPress ≠ niveau inférieur |
| Pelumi Ofere | **B** | Non | Aucune | Contexte géographique proche |
| textile-artistry-atelier | **B** | Oui (README) | Consignes de brief | Anti-patterns explicites |
| HIKNIT + 7 autres | **C** | Non | Aucune | Pistes à explorer |

---

## 7. Ce que la bibliothèque ne contient pas

- **Aucune capture d’écran** : je n’ai pas de navigateur.
- **Aucune observation d’interaction** : aucun site n’a été manipulé.
- **Aucune mesure responsive** : aucune page n’a été rendue à plusieurs largeurs.
- **Aucune analyse de composition** : je n’ai pas de capacité de vision.

Ces lacunes sont **structurelles**, pas des oublis. Elles sont documentées
comme telles dans le livrable d’écarts.
