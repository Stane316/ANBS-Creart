# DESIGN_BRIEF — ANBS’ Créart

**Version :** 1.0 — consolidation opérationnelle
**Date :** 26 décembre 2026 (UTC)
**Statut :** brief de conception consolidé ; **G5 non autorisée** ; aucune maquette, aucun test de rendu
**Sources :** [`PLATEFORME_MARQUE.md`](../../Recherche%20documentaire/03-marque/PLATEFORME_MARQUE.md), [`ARCHITECTURE_INFORMATION.md`](../../Recherche%20documentaire/04-ux/ARCHITECTURE_INFORMATION.md), [`PARCOURS_UTILISATEURS.md`](../../Recherche%20documentaire/04-ux/PARCOURS_UTILISATEURS.md), [`STRATEGIE_MEDIAS.md`](../../Recherche%20documentaire/03-marque/STRATEGIE_MEDIAS.md)

> **Limite.** Ce document ne constitue **ni une charte validée, ni un logo,
> ni une palette définitive, ni une typographie définitive**. Il ne contient
> aucune photo de création. Les trois moodboards PNG présents dans le corpus
> sont des **références génératives de recherche**, pas des actifs produit.

## 1. Direction créative

| Élément | État |
|---|---|
| Direction préférée | **T2 — Violet d’Atelier** (D-19) |
| Contrainte | Le violet n’est **pas imposé sur tout le site** |
| Palette finale | **Ouverte** — à choisir selon la mise en valeur du crochet avec les photos réelles |
| Typographie | **Ouverte** — lisibilité prioritaire ; choix après rendu, vérification des licences et des poids |
| Territoires comparés | T1 — Fil et Terre, T2 — Violet d’Atelier, T3 — Lin et Encre |
| Documents Digital Experience | Mis de côté (D-20) |

### Principes de direction artistique

- Raconter une **histoire authentique**, sans mensonge ni verbiage.
- Appel à l’action clair.
- Mettre en valeur la **singularité des pièces** artisanales.
- Transitions fluides mais **sobres** si retenues (D-13).
- Mouvement réduit prévu.
- 3D **optionnelle**, non imposée (D-13).

### Points ouverts design

| Référence | Point | Responsable |
|---|---|---|
| Q-301 | Publics prioritaires et vocabulaire de Vina | Vina |
| Q-302 | Promesse et différence réellement affirmables | Vina |
| Q-303 | Place du violet et comparaison des palettes | Vina / porteur |
| Q-304 | Logo, supports, photos et droits disponibles | Vina / porteur |
| Q-305 | Usages typographiques prioritaires | Vina / porteur |
| Q-307 | Photos manquantes et prises de vue réalisables | Vina |
| Q-402 | Direction créative et actifs validés par Vina | Vina / porteur |

## 2. Architecture de l’information

- **Arborescence simple** à valider avant spécialisation.
- Séparation des espaces **public** et **privé**.
- Catégories gérées depuis l’administration ; taxonomie réelle à valider.
- Navigation et hiérarchie des contenus à confirmer avec Vina.
- États requis sur les parcours : **vide, erreur, chargement, succès, indisponible**.

### Deux modes de présentation

| Mode | Contenu | Référence |
|---|---|---|
| Créations disponibles | Pièces existantes, uniques ou reproductibles | D-35 |
| Créations personnalisées | Adaptations à un client | D-35 |

Chaque article est rattaché à un mode de présentation et à une règle
**unique, reproductible ou adapté** (D-24).

## 3. Parcours critiques

Les quatre parcours critiques sont à valider avant spécialisation. Aucun
test utilisateur n’a été réalisé.

| Parcours | Déroulé attendu | États à prévoir |
|---|---|---|
| Découverte | Accueil → catalogue → fiche produit | Vide, chargement, indisponible |
| Ajout au panier | Fiche → sélection variante/quantité → panier | Erreur, succès, indisponible |
| Personnalisation | Formulaire léger → références facultatives → récapitulatif | Vide, erreur, chargement, succès |
| Demande | Récapitulatif stable → action explicite → WhatsApp | Succès, erreur, indisponible |

> **Point de vigilance.** Un clic ou une requête ne prouve ni enregistrement,
> ni livraison, ni réception, ni confirmation. Le repli **texte + liens**
> reste conditionnel si la page stable ne peut pas être garantie.

## 4. Médias et droits

### Inventaire réellement disponible

| Fichier | Nature | Statut |
|---|---|---|
| `BLUEPRINT_ANBS_CREART.md` | Document de cadrage | Source historique, non modifié |
| `03-marque/moodboards/T1_FIL_ET_TERRE.png` | Moodboard génératif | Référence de recherche, **pas une photo produit** |
| `03-marque/moodboards/T2_VIOLET_D_ATELIER.png` | Moodboard génératif | Référence de recherche, **pas une photo produit** |
| `03-marque/moodboards/T3_LIN_ET_ENCRE.png` | Moodboard génératif | Référence de recherche, **pas une photo produit** |

### Actifs manquants

- Photos de créations (bats, robes, sacs, chouchous, trousses — liste non exhaustive).
- Logo.
- Vidéos éventuelles.
- Originaux conservés par Vina.
- Droits, licences et consentements.

### Règles

- Conserver les **originaux** des photos de Vina.
- Inventorier **originaux, associations, auteurs, licences et consentements** avant publication.
- Les vidéos (par exemple Vina portant un article ou des retours clients) peuvent enrichir les fiches, mais leur inventaire, leurs droits et leur consentement doivent être validés avant utilisation.
- Les références de personnalisation restent **privées** et **minimisées**.
- Les trois moodboards ne sont **jamais** assimilés à des actifs produit.

## 5. Accessibilité

| Élément | Cible |
|---|---|
| Niveau | **WCAG 2.2 AA** |
| Périmètre | Parcours publics **et** administration |
| Évaluation | Automatisée **et** manuelle |
| État | Cible validée ; **aucune conformité revendiquée** avant évaluation |

Exigences à intégrer dès la conception :

- Navigation clavier complète.
- Alternatives textuelles documentées.
- Contrastes suffisants.
- Cibles tactiles dimensionnées.
- Reflow et zoom.
- États d’erreur compréhensibles.
- Mouvement réduit respecté.

## 6. Styling et tokens

Convention validée (D-43) :

| Couche | Usage |
|---|---|
| **Tailwind CSS** | Utilitaires |
| **CSS** | Tokens globaux, accessibilité, adaptations |

La convention doit être **documentée avant implémentation**. Aucun code
n’a été créé.

## 7. Administration mobile

Vina doit pouvoir gérer le catalogue et les photos **depuis son téléphone**.
Les priorités déclarées sont : catalogue, photos, prix, liste et détail des
demandes. Les autres tâches seront ajoutées après observation.

## 8. Ce que ce document ne fait pas

- Il ne crée pas de charte graphique validée.
- Il ne choisit pas de palette finale ni de typographie.
- Il ne fournit aucune photo, aucun logo, aucune vidéo.
- Il ne revendique aucune conformité accessibilité.
- Il ne remplace pas les documents UX détaillés du corpus.

## 9. Sources

- [`PLATEFORME_MARQUE.md`](../../Recherche%20documentaire/03-marque/PLATEFORME_MARQUE.md) — positionnement, personnalité, territoires.
- [`TERRITOIRES_CREATIFS.md`](../../Recherche%20documentaire/03-marque/TERRITOIRES_CREATIFS.md) — T1, T2, T3.
- [`ETUDE_TYPOGRAPHIE.md`](../../Recherche%20documentaire/03-marque/ETUDE_TYPOGRAPHIE.md) — usages typographiques.
- [`STRATEGIE_MEDIAS.md`](../../Recherche%20documentaire/03-marque/STRATEGIE_MEDIAS.md) — stratégie médias.
- [`sprint-01/01_2_MANIFESTE_MEDIAS.md`](../../Recherche%20documentaire/08-partie-ii/sprint-01/01_2_MANIFESTE_MEDIAS.md) — manifeste des actifs présents.
- [`ARCHITECTURE_INFORMATION.md`](../../Recherche%20documentaire/04-ux/ARCHITECTURE_INFORMATION.md) — arborescence et navigation.
- [`PARCOURS_UTILISATEURS.md`](../../Recherche%20documentaire/04-ux/PARCOURS_UTILISATEURS.md) — parcours et états.
- [`ADMINISTRATION_MOBILE.md`](../../Recherche%20documentaire/04-ux/ADMINISTRATION_MOBILE.md) — administration mobile.
- [`MOTION_ET_INTERACTIONS.md`](../../Recherche%20documentaire/04-ux/MOTION_ET_INTERACTIONS.md) — mouvement et interactions.
- [`SPECIFICATIONS_PAGES.md`](../../Recherche%20documentaire/04-ux/SPECIFICATIONS_PAGES.md) — spécifications de pages.
- [`sprint-01/01_3_PERSONNALISATION_UX.md`](../../Recherche%20documentaire/08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md) — formulaire et états.
