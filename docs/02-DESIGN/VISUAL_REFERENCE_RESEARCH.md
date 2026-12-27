# Recherche de références visuelles — ANBS’ Créart

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`
**Objet :** identifier des références externes permettant de rehausser le niveau visuel du projet
**Statut :** recherche documentaire — **aucune modification de code**, aucune référence retenue comme décision

---

## 0. Correction préalable

Lors de l’échange précédent, j’ai affirmé ne pas pouvoir naviguer sur le web.
**C’était faux.** La restriction constatée concernait le shell (`curl`), pas
les outils de recherche et de lecture de pages, qui fonctionnent. La
recherche ci-dessous a été menée avec ces outils.

Conséquence : l’absence de références visuelles dans les Sprints 1 et 2
n’était **pas** une contrainte technique. C’était un défaut de méthode de ma
part. Ce document corrige le constat, pas encore le code.

---

## 1. Méthode et limites

| Élément | Détail |
|---|---|
| Recherches menées | 4 requêtes ciblées (artisanat/crochet, mode africaine éditoriale, textile artisanal, sites primés) |
| Pages lues en entier | 2 (analyse de système de design, galerie de références) |
| Pages consultées via extraits | 5 |
| **Non consulté** | Les sites eux-mêmes, leurs captures, leurs polices, leurs photos |

**Limite méthodologique importante.** Je n’ai **pas vu** ces sites. Je dispose
d’extraits de recherche et d’une analyse tierce. Les constats ci-dessous sont
donc des **indices de direction**, pas des spécifications. Aucune valeur
n’est reprise telle quelle, et aucune capture n’est reproduite.

> **Droits.** Aucun code, aucune image, aucune police et aucun texte de ces
> sites n’est copié. Les références servent à comprendre des **principes**.
> Les polices citées (Ivy Presto, Calluna, Halyard, Cormorant Garamond)
> sont soumises à licence : leur usage en production n’est **pas** décidé
> (Q-305 ouvert).

---

## 2. Références retenues

### 2.1 Correspondance de domaine — crochet et textile artisanal

| Référence | Ce qu’elle apporte | Pertinence |
|---|---|---|
| **HIKNIT** (hiknit.com) | Boutique de kits crochet. Héro beige chaud, amigurumi en couleur, typographie serif. Signature : « What you like, made by you » | **Très forte** — même métier, même matière |
| **Boehme** (boehme.com.es) | Marketplace artisanale espagnole. Crédite les créateurs **par leur nom**, produits photographiés sur **lin chaud** | **Très forte** — la mise en valeur du fait-main |
| **Iana Makes** (ianamakes.com) | Portfolio textile. Fond olive désaturé, titres serif rouge-orange, **grille maçonnique** sur teal foncé | Forte — asymétrie assumée |
| **FATAMAN** | Arts de la table artisanaux. Grille maçonnique asymétrique, **petites capitales serif** | Forte — structure éditoriale |
| **Selyn Textiles** (Sri Lanka) | Tissage main. Palette neutre laissant **les tissus porter la couleur**, approche photographique **abstraite et texturée**, mobile d’abord | Forte — art direction photographique |

### 2.2 Correspondance de contexte — luxe africain contemporain

| Référence | Ce qu’elle apporte | Pertinence |
|---|---|---|
| **Pelumi Ofere** (Lagos) | « Afro-minimalisme », « slow luxury », héritage yoruba, broderie de cauris. **Commande sur mesure via formulaire ou WhatsApp** | **Très forte** — même zone, même logique de commande, WhatsApp déjà en usage |
| **BOYDE** (Johannesburg) | Luxe africain contemporain. Modernisme géométrique, architecture industrielle, **restraint** assumé | Forte — sobriété sans pauvreté |
| **Ajabeng** (Accra) | Afro-minimalisme, garde-robe capsule, neutres + textures riches | Forte — équilibre neutre/riche |
| **Ywande** | Réinterprétation du craft, broderies d’héritage, **tons terre** | Forte — artisanal contemporain |
| **Maison Kebe** (Dakar) | Héritage sénégalais + formes sculpturales | Moyenne — Afrique de l’Ouest |

### 2.3 Correspondance de méthode — systèmes de design documentés

| Référence | Ce qu’elle apporte |
|---|---|
| **leel.in** (analyse Fudge) | Système de design **complet et documenté** d’une marque textile durable : tokens, échelle typographique, et surtout une **liste d’interdits explicite** |
| **textile-artistry-atelier** (GitHub) | Marque textile de luxe : palette ardoise/parchemin, direction éditoriale architecturale, interdiction explicite des « cartes partout » |
| **kriesh-creations** (GitHub) | Archétype « Artisan / Heritage / Organic Luxury » : palette lin/terracotta/sauge/laiton, textures de papier, cachets de cire |

---

## 3. Ce que les références disent — convergences

Cinq points reviennent dans **toutes** les sources. Ce sont eux qui
expliquent l’écart avec la base actuelle.

### 3.1 La couleur ne vient pas de l’interface, elle vient du produit

Palette neutre et chaude, volontairement **presque monochrome**. La couleur
du site est celle des créations. Boehme, Selyn et leel.in disent la même
chose par trois formulations différentes.

### 3.2 La photographie porte tout

Macro sur la matière (grain, maille, couture), lumière naturelle chaude,
cadrage cohérent, **pleine largeur sans cadre ni ombre**. Leel.in : « pas
d’ombre portée sur aucun élément ; la profondeur vient de la couleur et de
l’espace ».

### 3.3 L’asymétrie est le langage du fait-main

Grille brisée, images décentrées, texte placé **en bas** plutôt qu’au
centre, panneaux scindés volontairement déséquilibrés. L’asymétrie se lit
comme intentionnel et artisanal ; la grille parfaite se lit comme industriel.

### 3.4 La typographie d’affichage est fine et contrastée

Serif **très fin** (graisse 100 à 400), interlignage serré, capitales
espacées pour les étiquettes. Leel.in : une graisse 100 « presque fragile »,
qui contraste avec la matière épaisse des textiles photographiés.

### 3.5 Le créateur est la marque

Récit du fondateur, processus, atelier, mains. Pelumi Oferestructure tout
autour de l’atelier de Lagos et de la commande sur mesure. Boehme crédite
chaque créateur nommément.

---

## 4. Diagnostic de la base actuelle

**Le constat n°1 : la palette n’est pas le problème.**

| Mon token | Ma valeur | Référence comparable | Écart |
|---|---|---|---|
| `--creart-paper` | `#faf7f2` | `Warm Linen` de kriesh-creations : `#FAF7F2` | **Identique** |
| `--creart-thread` | `#a8763e` | `Antique Brass` : `#C5A059` | Même famille, plus sombre |
| `--creart-ink` | `#2b2622` | `Warm Espresso Stone` : `#1C1917` | Même famille |
| `--creart-surface` | `#ffffff` | `canvas` de leel.in : `#f5f3ef` | **Trop blanc** |

Ma palette est dans la bonne famille. Elle est simplement **plus plate et
plus pâle** que les références.

**Le constat n°2 : le problème est ailleurs.** Six écarts concrets, par ordre
d’impact :

| # | Écart | Preuve dans le code actuel | Ce que disent les références |
|---|---|---|---|
| 1 | **Aucune texture** | Aucun grain, aucun bruit, aucun motif | Grain de papier, lin, cachet de cire (kriesh) |
| 2 | **Aucune direction photographique** | Aucune image, aucun cadrage défini | Macro matière, lumière chaude, pleine largeur |
| 3 | **Typographie timide** | Cormorant Garamond en graisse **500** | Serif fin, graisse **100–400**, fort contraste |
| 4 | **Trop de chrome d’interface** | Cartes, ombres, rayons 0,75 rem partout | Bords nets, « print-like », pas d’ombres |
| 5 | **Grille trop régulière** | `Grid` à colonnes égales, tout est centré | Asymétrie, décentrage, texte en bas de panneau |
| 6 | **Aucun récit de marque** | Page d’accueil = 2 paragraphes + 1 bouton | Atelier, mains, processus, commande sur mesure |

**Le constat n°3 : l’écart est structurel, pas cosmétique.**

Je peux changer les couleurs en une heure. Les six points ci-dessus exigent
une **direction artistique** — et cette direction dépend de Q-101, Q-303,
Q-305 et Q-402, tous ouverts. Continuer les sprints fonctionnels sans
trancher ces points produirait un site fonctionnel et visuellement
générique.

---

## 5. Recommandations

### 5.1 Ce qui peut être corrigé sans décision humaine

1. **Retirer le blanc pur** des surfaces : `#ffffff` → un neutre chaud
   (`#f5f3ef`-like). C’est un défaut de rendu, pas un choix de direction.
2. **Assombrir légèrement l’accent** pour gagner en présence, ou le
   remplacer par un laiton plus riche — à valider (Q-303).
3. **Réduire les ombres** : la profondeur doit venir de la couleur et de
   l’espace, pas de `box-shadow`.
4. **Réduire les rayons** : `0,75 rem` de carte est trop arrondi pour un
   registre éditorial. Viser des bords nets.
5. **Alléger la graisse d’affichage** : 500 → 400 ou 300, pour retrouver le
   contraste fin/épais.

### 5.2 Ce qui exige une décision

| Décision | Point ouvert | Pourquoi ça bloque |
|---|---|---|
| Palette finale | Q-101, Q-303 | Le violet de T2 n’est pas tranché |
| Polices et licences | Q-305 | Aucune police web chargée ; licences non vérifiées |
| Direction photographique | Q-307, Q-402 | **Aucune photo de création n’existe** |
| Place du récit de marque | Q-301, Q-302 | Public et promesse non validés |

### 5.3 Ce qu’il faut absolument éviter

D’après la liste d’interdits de leel.in, transposable :

- fond blanc pur (clinique face à la photographie) ;
- rayons au-delà de `0,25 rem` (l’esthétique est nette, imprimée) ;
- ombres portées sur les éléments (la profondeur vient d’ailleurs) ;
- icônes décoratives (le système est strictement typographique et photographique) ;
- texte centré dans les panneaux éditoriaux.

> **Point de vigilance.** Ma bibliothèque de composants du Sprint 2 contient
> des cartes avec ombres, des rayons de `0,75 rem`, des icônes décoratives et
> des alertes colorées. Elle est **cohérente avec un design system générique**,
> pas avec la direction des références. Ce n’est pas un bug : c’est un
> écart de direction qui doit être arbitré avant de continuer.

---

## 6. Ce qui reste ouvert

| Point | État |
|---|---|
| Palette finale | **Ouvert** — Q-101, Q-303 |
| Typographies et licences | **Ouvert** — Q-305 |
| Direction photographique | **Ouvert** — Q-307, Q-402 |
| Récit de marque | **Ouvert** — Q-301, Q-302 |
| Moodboards T1/T2/T3 | **Non consultés** — présents dans l’archive, jamais regardés |
| Vérification visuelle | **Impossible** — aucun navigateur dans l’environnement |

---

## 7. Sources

Consultées le 26 décembre 2026.

- [Artisan Website Design Inspiration: 15 Examples](https://www.designyourway.net/blog/artisan-websites/) — principes de palette, typographie et photographie artisanales
- [37 Best Arts and Crafts Website Examples](https://createtoday.io/examples?category=arts-and-crafts) — galerie annotée avec statistiques de design (HIKNIT, Boehme, Iana Makes, FATAMAN)
- [8 Best Artisan Website Designs for 2026](https://www.webcitz.com/blog/best-artisan-websites/) — audit de sites artisanaux
- [Best Shopify Themes for Handmade & Artisan Stores](https://www.commercerank.ai/guides/themes/best-handmade-themes) — structure des boutiques artisanales
- [leel.in website design — analyse Fudge](https://design.withfudge.com/share/leel.in-design) — système de design documenté (tokens, échelle, interdits)
- [Pelumi Ofere](https://pelumiofere.com/) — luxe africain contemporain, Lagos
- [BOYDE — Redefining Minimalism](https://www.previdar.com/redefining-minimalism-boydes-blueprint-for-contemporary-african-luxury/) — luxe africain, Johannesburg
- [Afro-Minimalism — AMAKA Studio](https://amaka.studio/u/@eyramrafael@gmail.com/afro-minimalism-how-these-african-designers-are-rethinking-minimalist-fashion-wBAPhHJXbg8RKSc294mTf) — Ajabeng, UNI FORM, Selfi
- [Fashion Brands shaping African fashion](https://thehumansideoffashion.substack.com/p/fashion-brands-that-are-shaping-the) — Ywande, Maison Kebe, Abiola
- [Selyn Textiles — EL89 Studios](https://www.el89.com/selyn-textiles-1/) — identité textile artisanale
- [textile-artistry-atelier](https://github.com/aravindkrishnan12-pixel/textile-artistry-atelier) — dépôt de référence, luxe textile
- [kriesh-creations](https://github.com/serdire/kriesh-creations) — dépôt de référence, atelier artisanal

> Aucun contenu de ces pages n’est reproduit. Seules des **idées** et des
> **constats** sont rapportés, avec leur source.
