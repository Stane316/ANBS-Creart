# 01.2 — Catalogue, catégories et fiches — Sprint 01

**Version :** 0.1 — proposition d’architecture de l’information à relire  
**Date :** 26 décembre 2026 (UTC)  
**Statut :** structure documentaire préparée ; **taxonomie, prix, suppléments, variantes, quantités et disponibilité réels ouverts**  
**Décisions appliquées :** D-18, D-19, D-21, D-24, D-25, D-35, D-37, D-40 et D-44  
**Dépendance :** [manifeste des médias](01_2_MANIFESTE_MEDIAS.md) et [règles métier](01_1_REGLES_METIER.md)

## 1. Objectif et limite

Ce document décrit comment une fiche et une liste de catalogue pourront être comprises et relues. Il ne crée pas de catalogue réel, ne choisit pas de catégories et n’affecte aucune image à une création. Les noms de catégories, les articles et les prix restent à fournir par Vina (Q-101 à Q-104).

Le catalogue reste un parcours simple de découverte. Les filtres avancés, la recherche complète, les favoris, les alertes et l’historique client sont exclus du MVP et de ce sous-sprint (D-21 ; P2-B13).

## 2. Deux modes de présentation, trois règles d’offre

| Mode de présentation | Règles d’offre possibles | Présentation documentaire | Validation requise |
|---|---|---|---|
| Créations disponibles | Disponible, reproductible ou adaptée selon l’article | Carte avec nom, prix validé ou masqué, disponibilité réelle et médias autorisés ; fiche avec détails validés | Vina : correspondance et règles par article |
| Créations personnalisées | Adaptée à un client | Entrée vers le formulaire léger et l’étude humaine ; aucune promesse de faisabilité, prix ou délai | Vina : champs et règles d’étude |

La correspondance entre un mode et un type d’offre n’est pas figée par ce document. Elle doit être écrite article par article pour éviter qu’un stock générique ou une promesse commerciale soit déduit du classement.

## 3. Taxonomie ouverte

### 3.1 Ce qui peut être structuré maintenant

- une catégorie possède un nom réellement validé, une description si utile et une association explicite à des créations ;
- une création peut appartenir à une ou plusieurs catégories seulement si Vina le confirme ;
- une catégorie vide ou non publiée ne doit pas produire une promesse de contenu ;
- l’archivage ou la réattribution est privilégié à une suppression destructive lorsque des créations sont déjà associées, conformément à la recommandation existante ;
- le sélecteur simple de lots du formulaire reste distinct des catégories et des filtres avancés.

### 3.2 Ce qui reste ouvert

| Point | Statut | Responsable proposé | Preuve attendue |
|---|---|---|---|
| Noms et nombre de catégories | Ouvert — Q-101 | Vina / porteur | Liste réelle et volume prêt à publier |
| Correspondance catégorie/création | Ouvert — Q-101/Q-104 | Vina | Tableau d’association validé |
| Ordre d’affichage et mises en avant | Ouvert | Vina | Règle éditoriale validée |
| Comportement de suppression ou d’archivage | Ouvert | Vina / porteur | Règle de conservation et de réattribution |
| Attributs de filtrage éventuels | Ouvert — seulement attributs réels | Vina | Liste d’attributs utiles ; pas de filtre avancé |

Aucune catégorie telle qu’un type d’article, une couleur, une matière ou une occasion n’est créée par anticipation dans ce document.

## 4. Modèle conceptuel d’une fiche de création

| Bloc | Informations attendues | Règle de publication |
|---|---|---|
| Identification | Nom réel, identifiant stable, type d’offre, mode de présentation | Nom et règle validés par Vina |
| Description | Description réelle, matière, dimensions et finitions fournies | Ne rien déduire d’une image ou d’un moodboard |
| Catégories | Associations réelles validées | Aucune association supposée |
| Prix | Prix fixe validé en franc CFA ou masquage choisi par Vina | Aucun montant inventé ; supplément non défini signalé comme nécessitant une confirmation |
| Variantes | Choix réellement proposés, avec disponibilité éventuelle | Aucune variante par défaut ; erreur accessible si un choix obligatoire manque |
| Quantité | Règle et quantité propres à l’article | Pas de stock générique ; quantité inconnue non présentée comme illimitée |
| Disponibilité | État réel et conséquence pour la demande | Publication, disponibilité, réservation et confirmation restent distinctes |
| Médias | Originaux validés, association création/variante, texte alternatif réel | Aucun média sans provenance et droits documentés |
| Action | Ajouter au récapitulatif ou demander une étude | L’ajout n’est pas une commande ; la demande n’est pas une confirmation |
| Informations pratiques | Seulement les règles validées par Vina | Pas de délai, livraison, retour ou paiement inventé |

## 5. Règles d’affichage et d’états

| État | Comportement documentaire attendu | Limite |
|---|---|---|
| Brouillon | Non visible publiquement | Ne pas compter comme création publiée |
| Publiée sans disponibilité validée | Présenter les informations validées et une action cohérente avec l’état réel | Ne pas laisser croire qu’une réservation est acquise |
| Disponible | Permettre la sélection selon la règle et la quantité validées | Pas de quantité par défaut |
| Indisponible | Nommer l’état et préserver les autres lignes du récapitulatif | Ne pas supprimer silencieusement une ligne |
| Adaptée à un client | Orienter vers le formulaire et l’étude humaine | Pas de prix ou délai garanti avant validation |
| Prix masqué | Afficher le masquage de manière compréhensible | Ne pas afficher un prix fictif |
| Supplément non défini | Indiquer qu’une confirmation humaine est nécessaire | Ne pas calculer un total |
| Média absent ou non autorisé | Utiliser un emplacement honnête ou aucun média | Ne pas utiliser un moodboard comme photo produit |
| Catalogue vide | Expliquer l’absence de créations publiées et proposer une action utile | Pas de grille vide sans message |

## 6. Associations média/création/variante

Une association n’est valable que si elle est explicite et validée par Vina. Le manifeste doit permettre de retrouver :

1. l’original et son chemin ;
2. la création et, si pertinent, la variante ;
3. l’auteur, la source et la permission ou licence ;
4. le consentement des personnes reconnaissables lorsque nécessaire ;
5. l’usage prévu et le statut de publication ;
6. le texte alternatif rédigé à partir du contenu réel ;
7. les déclinaisons éventuelles, sans confondre déclinaison et original.

Aucune déclinaison web, compression ou recadrage n’a été produit dans ce sprint. Les dimensions et formats de la stratégie médias restent des propositions à mesurer avec les vrais fichiers.

## 7. Checklist documentaire avant publication future

- [ ] Nom et règle d’offre validés par Vina.
- [ ] Catégorie ou absence de catégorie explicitement décidée.
- [ ] Prix réel validé ou masquage décidé ; aucun montant inventé.
- [ ] Suppléments et variantes réels documentés, ou confirmation humaine prévue.
- [ ] Quantité et disponibilité renseignées selon la règle de l’article.
- [ ] Règle d’annulation et effet sur les autres lignes validée.
- [ ] Médias présents dans le manifeste avec droits et associations.
- [ ] Texte alternatif vérifié sur le contenu réel.
- [ ] États vide, erreur, indisponible et succès relus.
- [ ] Aucune remise, donnée personnelle ou coordonnée réelle ajoutée.

## 8. Bilan du sous-sprint 01.2 — catalogue

| Problème | Recommandation choisie | Action documentaire | Écart ou point restant |
|---|---|---|---|
| Absence de taxonomie et de catalogue réel | Ne pas créer de catégories ou d’articles fictifs ; fournir une trame de revue. | Sections 2 à 7 et liens avec le manifeste. | Vina doit fournir les contenus et valider les associations. |
| Risque de prix ou de stock inventé | Séparer cadre acté et valeurs ouvertes ; signaler la confirmation humaine. | Règles d’affichage et checklist. | Q-101 à Q-106 restent ouverts. |
| Risque d’utiliser un moodboard comme photo produit | Réserver les moodboards à la recherche et exiger un manifeste média. | Lien vers le manifeste et règles d’association. | Aucun média produit réel n’est disponible dans cette passe. |

**Non réalisé :** création de catégories réelles, import de produits, prix réel, stock réel, association image/produit, code, schéma SQL, test ou déploiement.