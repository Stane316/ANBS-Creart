# Audit visuel — ANBS’ Créart

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Mission :** audit critique du travail existant, du moodboard T2 et du rendu actuel
**Statut :** analyse — **aucune modification de code**, aucune décision de design prise

---

## 0. Confirmation de la direction retenue

**T2 — Violet d’Atelier est la direction visuelle de référence.** Cette
décision est acquise et n’est pas remise en cause dans ce document.

- Source : D-19, `Recherche documentaire/03-marque/TERRITOIRES_CREATIFS.md` §3
- Archive : `Recherche documentaire/03-marque/moodboards/T2_VIOLET_D_ATELIER.png`
- Contrainte D-19 : le violet **n’est pas imposé sur tout le site**
- Statut : direction préférée ; **palette, typographie et actifs restent ouverts** (Q-303, Q-305, Q-402)

T1 et T3 ne sont pas retenus et ne font l’objet d’aucune comparaison
concurrentielle dans les livrables suivants.

---

## 1. Insuffisances du rapport précédent — confirmées

Le rapport `VISUAL_REFERENCE_RESEARCH.md` (commit `e892329`) présentait des
faiblesses méthodologiques. Elles sont **confirmées**, et plus graves que
annoncé.

| Insuffisance annoncée | Confirmée ? | Précision |
|---|---|---|
| Références issues d’extraits de moteur de recherche | **Oui** | 10 références sur 10. Aucune n’a été visitée. |
| Sites non consultés directement | **Oui** | Seule la page d’analyse tierce `design.withfudge.com` a été lue en entier. |
| Compositions, interactions, animations non étudiées | **Oui** | Aucune interaction n’a été observée. Aucun comportement responsive non plus. |
| Caractéristiques visuelles sans preuves | **Oui** | Des affirmations comme « pas d’ombre portée sur aucun élément » proviennent d’une analyse tierce, pas d’une observation. |
| Recommandations non étayées | **Oui** | Le « diagnostic » reposait sur la description d’un dépôt GitHub, pas sur une mesure. |
| Conclusions non traduites en directives React | **Oui** | Aucune directive exploitable n’a été produite. |

### Erreur de fond identifiée

Le rapport précédent concluait : **« la palette n’est pas le problème »**,
en comparant `--creart-paper: #faf7f2` au `Warm Linen #FAF7F2` d’un dépôt
GitHub.

**Cette conclusion était à moitié fausse.** La mesure des pixels du moodboard
T2 (§3) montre :

- les **neutres** sont effectivement corrects (distance 0 à 3) ;
- l’**accent** est faux (distance 31,8) : mon accent est un brun chaud,
  celui de T2 est un violet.

Le rapport avait raison sur les neutres, tort sur l’accent, et n’avait aucune
base mesurée pour trancher.

---

## 2. Ce qui est observable, affirmé, interprété ou à valider

Distinction exigée par la mission. Chaque constat de ce livrable porte
l’un de ces statuts.

| Statut | Définition | Exemple dans ce livrable |
|---|---|---|
| **Observable** | Lu, mesuré ou constaté directement | Couleurs extraites du PNG T2 ; contenu de `boehme.com.es` |
| **Affirmé** | Rapporté par une source tierce, non vérifié | Scores Awwwards de Magic Textiles ; tags du site |
| **Interprété** | Déduction raisonnée à partir d’indices | « Boehme privilégie la provenance dans ses textes alternatifs » |
| **Recommandé** | Proposition du présent document | « Remplacer l’accent par une famille violette » |
| **À valider** | Décision réservée à l’humain | Palette finale (Q-303), polices (Q-305) |

---

## 3. Analyse de T2 — ce qui est mesuré

Méthode : analyse pixel par pixel avec Pillow 13.0.0.
Preuve complète : [`VISUAL_REFERENCE_EVIDENCE/00_MOODBOARD_MEASUREMENTS.md`](VISUAL_REFERENCE_EVIDENCE/00_MOODBOARD_MEASUREMENTS.md).

### 3.1 Mesures globales

| Indicateur | T1 | **T2** | T3 |
|---|---:|---:|---:|
| Dimensions | 832 × 1248 | **1248 × 832** | 832 × 1248 |
| Luminance moyenne | 109,3 | **176,3** | 169,4 |
| Contraste (σ) | 48,5 | **50,0** | 63,1 |
| Saturation moyenne | 0,407 | **0,149** | 0,197 |
| Part de pixels violets | 0,0 % | **18,0 %** | 0,0 % |

**Observable.** T2 est le moodboard le plus clair et le moins saturé des
trois. Il est le seul à contenir du violet.

### 3.2 Répartition des teintes dans T2

Sur 13 053 pixels colorés (saturation > 0,15) :

| Famille | Part |
|---|---:|
| Rouge / orange | **68,4 %** |
| Violet / mauve | **27,9 %** |
| Rose | 2,8 % |
| Jaune / olive | 0,8 % |
| Vert, bleu | 0,0 % |

**Observable.** T2 est une composition **chaude à 68 %**, contrepointée par
**28 % de violet**. Le violet est un contrepoint, pas une dominante.

**Conséquence directe :** D-19 (« le violet n’impose pas tout le site ») est
**déjà respecté par le moodboard lui-même**. Utiliser le violet comme couleur
de fond dominante irait contre T2, pas dans son sens.

### 3.3 Palette documentée contre palette mesurée

`TERRITOIRES_CREATIFS.md` §3 publie cinq couleurs pour T2. Confrontation aux
pixels réels :

| Couleur documentée | HEX | Plus proche mesuré | Distance |
|---|---|---|---:|
| Crème | `#FCF8F1` | `#FCF8F1` | **0,0** |
| Lavande | `#EEE7F3` | `#F1EEEB` | 11,0 |
| Prune | `#4B2E5A` | `#4A3754` | 10,9 |
| Violet | `#6E4B7E` | `#6A547B` | 10,3 |
| Terracotta | `#9A513A` | `#836242` | 29,7 |

**Observable.** La palette documentée est **fidèle** à l’image (distances
≤ 11, sauf la terracotta qui est marginale). Le document textuel est une
source fiable pour T2.

### 3.4 Palette implémentée contre T2

`src/styles/index.css` (Sprint 2) confronté à l’image T2 :

| Token | HEX | Plus proche dans T2 | Distance | Verdict |
|---|---|---|---:|---|
| `--creart-paper` | `#FAF7F2` | `#FAF7F2` | **0,0** | **Conforme** |
| `--creart-ink` | `#2B2622` | `#2B2621` | **1,0** | **Conforme** |
| `--creart-ink-muted` | `#5F574F` | `#5E5752` | **3,2** | **Conforme** |
| `--creart-surface` | `#FFFFFF` | `#FEFBF8` | 8,1 | Proche, mais blanc pur |
| `--creart-thread-strong` | `#7D5327` | `#715635` | 18,7 | Éloigné |
| `--creart-thread` | `#A8763E` | `#927655` | **31,8** | **Non conforme** |

**Observable.** Les trois neutres sont **identiques** à ceux de T2. L’accent
est **hors famille** : `#A8763E` est un brun doré, T2 n’a pas de brun doré
dominant.

---

## 4. Verdict sur les références du rapport précédent

Chaque référence est réévaluée. **Aucune n’est conservée par habitude.**

| Référence | Consultée directement ? | Verdict | Motif |
|---|---|---|---|
| **HIKNIT** | **Non** — `hiknit.com` injoignable (échec de fetch) | **C** — exploratoire | Domaine identique (crochet) mais **aucune preuve obtenue**. Ne peut pas fonder une recommandation. |
| **Boehme** | **Oui** — page d’accueil lue | **A** — principale | Preuves concrètes : textes alternatifs descriptifs, provenance, prix affichés, images 2000 px. Voir §5. |
| **Iana Makes** | Non | **C** — exploratoire | Mentionnée uniquement via un extrait. Non vérifiée. |
| **FATAMAN** | Non | **C** — exploratoire | Idem. |
| **Selyn Textiles** | Non | **C** — exploratoire | Idem. |
| **Pelumi Ofere** | Non (contenu via extrait de recherche) | **B** — complémentaire | Contexte très proche (Afrique de l’Ouest, luxe artisanal, commande sur mesure). Mais **non vérifié en direct**. |
| **BOYDE** | Non | **C** — exploratoire | Idem. |
| **Ajabeng** | Non | **C** — exploratoire | Idem. |
| **Ywande** | Non | **C** — exploratoire | Idem. |
| **Maison Kebe** | Non | **C** — exploratoire | Idem. |
| **leel.in** | **Oui**, via une analyse tierce | **A** — principale | Système de design documenté avec tokens et interdits explicites. **Réserve :** c’est une analyse de Fudge, pas le site. |

### Nouvelles références identifiées pendant cette mission

| Référence | Consultée ? | Verdict | Motif |
|---|---|---|---|
| **Magic Textiles** (Awwwards nominee) | **Oui** — fiche Awwwards lue | **B** — complémentaire | Textile haut de gamme, **WordPress + Adobe XD** : preuve qu’un site primé n’est pas nécessairement React. |
| **bklit.com** | **Oui** — page lue | **Rejetée** | Bibliothèque de **graphiques** React (26 composants : candlestick, sankey, treemap…). Aucun rapport avec un site artisanal. Voir le livrable technique. |

---

## 5. Preuve obtenue sur Boehme

Page consultée : `https://boehme.com.es/` le 26 décembre 2026.

### Ce qui est observable

| Élément | Observation |
|---|---|
| Plateforme | Shopify (CDN `cdn/shop/files`) |
| Images | Servies en `width=2000`, nommage descriptif (`BoehmeTextilesAlfombras_090926-13.jpg`) |
| Textes alternatifs | **Descriptifs et complets** : « Alfombra Neblina de lana tejida a mano en Guatemala, gris y crudo – Boehme » |
| Prix | Affichés : 630 €, 380 €, 1 000 €, 1 000 € |
| Sélection de devise | 30 pays / devises |
| Images éditoriales | Série dédiée `Boehme_Editorial-*.jpg` |

### Ce qui est interprété

- Le texte alternatif suit un **modèle réutilisable** : *nom de la pièce* +
  *matière* + *technique* + *origine* + *couleurs* + *marque*.
- La provenance (« tejida a mano en Guatemala ») est portée **dans le texte
  alternatif**, donc accessible aux technologies d’assistance — pas seulement
  dans un visuel.
- Les prix sont affichés sans discrétion : la transparence tarifaire fait
  partie du positionnement.

### Ce qui n’est PAS observable

- Les interactions, les transitions, le comportement responsive : **non
  observés** (pas de navigateur).
- La composition réelle des pages : seuls les blocs texte ont été extraits.
- Les polices, les couleurs, les espacements : **non mesurés**.

**Conséquence :** Boehme est retenue pour **un principe précis** (le modèle
de texte alternatif et la transparence tarifaire), pas pour son rendu visuel
que je n’ai pas vu.

---

## 6. Ce qui reste non vérifié

| Point | Raison |
|---|---|
| Rendu visuel de toutes les références | Aucun navigateur dans l’environnement |
| Interactions et animations | Idem |
| Comportement responsive | Idem |
| Polices réellement utilisées | Non mesurées |
| HIKNIT, Iana Makes, FATAMAN, Selyn, BOYDE, Ajabeng, Ywande, Maison Kebe | Non consultées (inaccessibles ou non tentées) |
| Contenu visuel des moodboards | Je n’ai pas de capacité de vision ; seules les mesures chromatiques sont disponibles |

---

## 7. Sources

- [`VISUAL_REFERENCE_RESEARCH.md`](VISUAL_REFERENCE_RESEARCH.md) — rapport précédent, audit ici
- [`VISUAL_REFERENCE_EVIDENCE/00_MOODBOARD_MEASUREMENTS.md`](VISUAL_REFERENCE_EVIDENCE/00_MOODBOARD_MEASUREMENTS.md) — mesures des moodboards
- [`VISUAL_REFERENCE_EVIDENCE/01_BOEHME_OBSERVATIONS.md`](VISUAL_REFERENCE_EVIDENCE/01_BOEHME_OBSERVATIONS.md) — observations Boehme
- [`VISUAL_REFERENCE_EVIDENCE/02_AWWWARDS_MAGIC_TEXTILES.md`](VISUAL_REFERENCE_EVIDENCE/02_AWWWARDS_MAGIC_TEXTILES.md) — fiche Awwwards
- `Recherche documentaire/03-marque/TERRITOIRES_CREATIFS.md` — description de T2
- `Recherche documentaire/03-marque/ETUDE_TYPOGRAPHIE.md` — candidats typographiques et licences
