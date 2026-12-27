# Preuve — Observations Boehme

**URL consultée :** `https://boehme.com.es/`
**Date :** 26 décembre 2026 (UTC)
**Méthode :** lecture de la page d’accueil (contenu textuel et balisage)
**Référence :** Boehme — marketplace de produits artisanaux, Espagne

> **Limite.** Aucun navigateur. Les observations portent sur le **contenu
> extrait** de la page, pas sur son rendu visuel, ses interactions ou son
> comportement responsive.

---

## 1. Faits observés

| Élément | Observation brute |
|---|---|
| Plateforme | Shopify — ressources servies par `boehme.com.es/cdn/shop/files/` |
| Taille des images | Paramètre `width=2000` sur toutes les images produit |
| Nom de fichier | Descriptif et daté : `BoehmeTextilesAlfombras_090926-13.jpg` |
| Textes alternatifs | Rédigés, complets, en espagnol |
| Prix | Affichés publiquement : 630 €, 380 €, 1 000 €, 1 000 € |
| Devises | Sélecteur de 30 pays / devises |
| Série éditoriale | Fichiers dédiés `Boehme_Editorial-43.jpg`, `-03.jpg`, `-63.jpg` |

## 2. Textes alternatifs relevés

Ces quatre chaînes sont **copiées telles quelles** depuis la page, car elles
constituent la preuve principale :

1. `Alfombra Neblina de lana tejida a mano en Guatemala, gris y crudo – Boehme`
2. `Alfombra Tierra mojada de lana tejida a mano en Guatemala, marrón y crudo – Boehme`
3. `Alfombra Dos pueblos de lana bordada a mano en Guatemala, crudo y negro – Boehme`
4. `Alfombra Sierra de lana tejida a mano en Guatemala, color crudo – Boehme`

### Structure identifiée

```text
[Type de pièce] [Nom] de [matière] [technique] en [origine], [couleurs] – [Marque]
```

| Composante | Exemple |
|---|---|
| Type | Alfombra |
| Nom | Neblina |
| Matière | lana |
| Technique | tejida a mano |
| Origine | en Guatemala |
| Couleurs | gris y crudo |
| Marque | Boehme |

## 3. Interprétations

| Interprétation | Niveau de confiance |
|---|---|
| La provenance est portée dans le texte alternatif, donc accessible aux technologies d’assistance | **Élevée** — c’est littéralement dans la chaîne |
| Le modèle de texte alternatif est reproductible pour ANBS’ Créart | **Élevée** — structure explicite |
| La transparence tarifaire fait partie du positionnement | **Moyenne** — les prix sont affichés, mais l’intention n’est pas documentée |
| Les images éditoriales servent à raconter plutôt qu’à vendre | **Faible** — inférence à partir du nommage de fichiers |

## 4. Ce qui n’a pas été observé

- Rendu visuel, couleurs, typographies, espacements
- Interactions (survol, clic, filtres)
- Transitions et animations
- Comportement responsive sur mobile et tablette
- Structure de navigation réelle

## 5. Transférabilité à ANBS’ Créart

| Principe | Transférable ? | Condition |
|---|---|---|
| Modèle de texte alternatif à six composantes | **Oui** | Remplacer « Guatemala » par l’origine réelle ; ne pas inventer de matière ni de technique |
| Provenance dans le texte alternatif | **Oui** | Uniquement si Vina valide l’origine (Q-304) |
| Prix affichés | **Non** | Q-102 ouvert — aucun prix réel n’existe |
| Images à 2000 px | **Partiellement** | À mesurer : impact performance non évalué |

> **Règle.** Le modèle de texte alternatif est un **principe de rédaction**,
> pas une copie de contenu. Aucun texte de Boehme n’est repris dans le projet.
