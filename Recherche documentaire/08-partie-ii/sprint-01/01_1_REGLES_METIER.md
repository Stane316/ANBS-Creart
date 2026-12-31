# 01.1 — Règles métier et cadrage — Sprint 01

**Version :** 0.1 — propositions documentaires à relire  
**Date :** 26 décembre 2026 (UTC)  
**Statut :** cadres validés distingués des règles ouvertes ; **aucune règle commerciale manquante n’est inventée ; revue Vina/porteur requise**  
**Source de vérité :** [Décisions et directives](../../07-synthese/DECISIONS_ET_DIRECTIVES.md)  
**Autorisation :** D-46/SRC-102 ; lancement récent tracé comme D-52/SRC-108, référence de consolidation proposée  
**Périmètre :** P2-B01, P2-B02 et P2-B09 ; liens avec P2-B05 et P2-B10

## 1. Méthode de relecture

La relecture sépare quatre niveaux :

1. **cadre acté** : une décision du porteur existe déjà et ne doit pas être rouverte silencieusement ;
2. **règle à préciser** : le principe est acté, mais les valeurs ou le fonctionnement exact manquent ;
3. **proposition documentaire** : une structure est proposée pour faciliter la revue, sans devenir une règle validée ;
4. **point ouvert** : la donnée ou l’arbitrage manque ; un responsable proposé est indiqué.

Aucun prix, supplément, montant, stock, quantité, délai, catégorie ou règle d’annulation n’est déduit d’un moodboard, d’un exemple ou d’une préférence graphique.

## 2. Cadres décisionnels appliqués

| Référence | Cadre à appliquer | Conséquence dans ce sous-sprint |
|---|---|---|
| D-13 | MVP simple, confirmation humaine, 3D optionnelle, pas d’outil de suivi complexe. | Pas de moteur commercial complexe, pas de 3D imposée et pas de CRM. |
| D-14 | Aucun paiement en ligne ; paiement et acomptes gérés par Vina sur WhatsApp, hors site. | Le suivi financier reste externe au site. |
| D-18 / D-37 | Français uniquement, Bénin, franc CFA. | Les libellés et exemples restent en français ; aucune autre devise n’est proposée. |
| D-19 | T2 — Violet d’Atelier est une direction préférée, sans palette finale. | Aucun choix de couleur ne modifie une règle de prix ou de disponibilité. |
| D-20 | Documents Digital Experience mis de côté. | Aucun document de cette famille n’est utilisé comme preuve ou source de règle. |
| D-21 | Sélecteur simple de lots au MVP ; comptes clients/historique et fonctions avancées après le MVP. | Le lot est une référence facultative, pas une recherche avancée. |
| D-24 | Catalogue mixte unique, reproductible et adapté, avec règle et quantité par article. | Chaque article devra avoir une règle explicite ; pas de stock générique. |
| D-25 | Prix généralement fixes et visibles ; suppléments possibles ; Vina peut masquer ou afficher. | Les montants et suppléments restent ouverts ; aucun total fictif n’est calculé. |
| D-26 / D-39 | Administration limitée aux besoins D-05/D-26 ; demande et commande confirmée distinctes. | Pas de mini-CRM ni de statut déduit d’un clic WhatsApp. |
| D-35 | Deux modes de présentation reliés aux règles D-24. | Les modes de présentation ne sont pas confondus avec des catégories commerciales validées. |
| D-36 | Formulaire minimal, références facultatives, photo jamais obligatoire. | Les champs exacts et le consentement photo restent à valider. |
| D-38 | Suivi financier manuel léger hors site. | Une trame de suivi est proposée, sans compte, logiciel comptable ou paiement en ligne. |
| D-40 | Audit limité aux actifs réellement fournis et à leurs droits. | Voir le [manifeste des médias](01_2_MANIFESTE_MEDIAS.md). |
| D-43 | Tailwind CSS pour les utilitaires, CSS pour les tokens globaux, l’accessibilité et les adaptations. | Convention documentaire seulement ; aucun code n’est produit. |
| D-44 / D-45 | Exclusion des remises et de leur calcul ; G2/G3 validés avec points ouverts conservés. | Aucune réduction n’apparaît dans les trames ou les états. |

## 3. Types d’offre et modes de présentation

Les trois types d’offre sont des **règles d’article** ; les deux modes de présentation sont des **entrées de navigation**. Une correspondance précise par article reste à valider avec Vina (Q-101 à Q-104, R-01 à R-04).

| Type d’offre | Ce qui est acté | Ce qui reste ouvert | Responsable proposé |
|---|---|---|---|
| Création disponible | Une pièce peut être proposée avec sa règle et sa quantité disponibles. | Quantité, réservation, indisponibilité, annulation et correspondance avec les catégories réelles. | Vina |
| Création reproductible | Une création peut être reproduite selon des règles validées. | Capacité, quantité, limites de reproduction, délai et conditions de prix. | Vina |
| Création adaptée à un client | Une adaptation peut produire une pièce unique après étude humaine. | Faisabilité, prix, délai, champs nécessaires et règles de confirmation. | Vina / porteur |

| Mode de présentation | Rôle documentaire | Limite |
|---|---|---|
| Créations disponibles | Montrer les créations proposées à la sélection ou à la demande. | Ne pas affirmer qu’une création est disponible si sa règle ou sa quantité n’est pas renseignée. |
| Créations personnalisées | Orienter vers une étude de besoin et une discussion avec Vina. | Ne pas présenter la demande comme une commande confirmée ni promettre un délai. |

## 4. Règles par article — trame de revue

La trame suivante décrit les informations à renseigner. Elle ne fournit aucune valeur métier. Une fiche ne devient pas publiable tant que les champs obligatoires du processus n’ont pas été validés par Vina.

| Information | Règle documentaire proposée | Statut | Responsable proposé |
|---|---|---|---|
| Identifiant interne | Identifiant stable et non personnel, conservé lors des modifications. | Proposition à valider | Porteur / Vina |
| Nom public | Nom réellement choisi par Vina. | Ouvert | Vina |
| Mode de présentation | Créations disponibles ou créations personnalisées. | Cadre D-35 acté ; affectation par article ouverte | Vina |
| Type d’offre | Unique, reproductible ou adapté, selon D-24. | Cadre acté ; règle par article ouverte | Vina |
| Catégories | Uniquement les catégories réelles fournies par Vina. | Ouvert — Q-101 | Vina / porteur |
| Description | Matière, dimensions, finitions et contexte uniquement s’ils sont fournis. | Ouvert | Vina |
| Prix | Prix fixe validé ou masquage choisi par Vina ; franc CFA. | Cadre D-25 acté ; montants ouverts — Q-102 | Vina |
| Suppléments | Règle écrite par article, lot ou variante réelle. | Ouvert — Q-102 | Vina |
| Variantes | Attributs réellement utiles au prix, à la photo ou à la disponibilité. | Ouvert — Q-103 | Vina |
| Quantité disponible | Quantité et règle propres à l’article, sans stock générique. | Ouvert — Q-104 | Vina |
| Disponibilité | Publication, disponibilité, réservation et confirmation restent distinctes. | Cadre acté ; transitions ouvertes — Q-105 | Vina |
| Annulation | Règle écrite, conditions et effet sur les autres lignes. | Ouvert — Q-105 | Vina |
| Médias | Identifiants des originaux validés et association création/variante. | Ouvert — Q-113/Q-304/Q-307 | Vina |
| Délai | Aucune promesse avant validation de la capacité. | Contrainte actée ; capacité ouverte — Q-106 | Vina |

### 4.1 Prix et suppléments

- Le principe D-25 est conservé : prix généralement fixes et visibles, avec possibilité pour Vina de masquer ou d’afficher le prix.
- Aucun montant n’est repris dans ce document. Aucun supplément L/XL/lot n’est présumé.
- Si un supplément n’est pas défini, la fiche ou le récapitulatif doit indiquer qu’une confirmation humaine est nécessaire plutôt que d’afficher un total inventé.
- **Aucune remise ni calcul de remise n’est prévu dans la trame, les états ou le suivi financier.**

### 4.2 Variantes et quantités

- Une variante n’est structurée que si Vina confirme qu’elle existe et qu’elle a une utilité réelle.
- La laine, la taille, la corpulence, la couleur ou l’adaptation sont des pistes de discussion, pas une liste exhaustive validée.
- Une quantité par défaut n’est pas attribuée à une création unique, reproductible ou adaptée.
- Une adaptation personnalisée peut produire une pièce unique ; cela ne crée pas automatiquement un stock reproductible.

### 4.3 Disponibilité, réservation et annulation

Les notions restent séparées : brouillon, publié, disponible, indisponible, réservé, demande, réception et confirmation. Les noms d’étiquettes et les transitions exactes restent ouverts (Q-105/Q-112). Une redirection WhatsApp ne fait pas passer une demande à « reçue » ou « confirmée ».

Aucune règle d’annulation n’est rédigée par anticipation. Vina doit préciser qui peut annuler, à quel moment, avec quel effet sur les autres lignes et sur le suivi financier manuel.

## 5. Personnalisation et lots — règles à transmettre au sous-sprint 01.3

Le formulaire reste minimal. Les références et la photo de référence sont facultatives ; une photo n’est jamais obligatoire. Le client peut choisir un lot existant proche ou aucun lot. Le sélecteur ne doit pas devenir une recherche complète, un filtre avancé ou un historique client (D-21/D-36).

Les champs exacts, les formats, le consentement, le stockage privé, les droits, la conservation et la suppression sont à valider. Voir [Personnalisation, lots et UX](01_3_PERSONNALISATION_UX.md).

## 6. Suivi financier manuel léger — P2-B09

### 6.1 Cadre

Le suivi est **manuel, léger et hors site**. Vina gère les échanges de paiement et d’acompte sur WhatsApp, hors du site. Il n’y a aucun paiement en ligne, aucun module de paiement, aucun logiciel comptable complet et aucun champ financier automatisé dans le parcours public.

### 6.2 Trame de registre externe à valider

Cette trame est une proposition de support de travail, pas un fichier de comptabilité créé et pas une règle validée. Les valeurs seront saisies ou relues manuellement par Vina selon des règles à confirmer.

| Rubrique proposée | Utilité | Statut et limite | Responsable proposé |
|---|---|---|---|
| Référence interne de demande | Relier la ligne à une demande sans exposer de donnée inutile. | Proposition à valider ; format ouvert | Vina / porteur |
| Date de l’opération | Distinguer la demande, l’accord et le règlement. | Proposition à valider | Vina |
| Création ou demande concernée | Identifier le contenu convenu. | Proposition à valider ; aucune création inventée | Vina |
| Montant convenu | Tracer le montant réellement validé avec le client. | Ouvert — aucun montant fourni | Vina |
| Acompte éventuel | Tracer un versement partiel convenu hors site. | Ouvert — règles Q-108 | Vina |
| Solde restant | Permettre une relecture manuelle, sans automatisation revendiquée. | Ouvert — méthode de calcul et correction à valider | Vina |
| Statut manuel | Distinguer demande, accord, règlement partiel, solde ou annulation selon les étiquettes validées. | Ouvert — Q-112 | Vina |
| Correction | Conserver la trace d’une correction et son motif. | Proposition à valider | Vina |
| Preuve ou échange utile | Se référer à un échange privé sans recopier de donnée personnelle dans le dossier. | Proposition à valider ; conservation ouverte — Q-505 | Vina / conseil compétent |
| Accès et conservation | Définir qui consulte, pendant combien de temps et comment supprimer. | Ouvert — Q-505 | Porteur / Vina / conseil compétent |

### 6.3 Processus manuel proposé

1. Vina examine la demande et confirme humainement les éléments nécessaires.
2. Vina enregistre manuellement les informations utiles dans le support externe choisi.
3. Les paiements ou acomptes éventuels sont traités sur WhatsApp, hors site.
4. Les corrections sont tracées manuellement selon une règle à valider.
5. Aucun montant, acompte, solde ou statut n’est présenté comme automatiquement transmis au site.

## 7. Bilan du sous-sprint 01.1

| Problème | Recommandation choisie | Action documentaire | Écart ou point restant |
|---|---|---|---|
| Les anciens documents indiquaient le Sprint 01 comme non exécuté. | Consigner la demande récente comme D-52/SRC-108, référence proposée, sans prétendre qu’elle est déjà confirmée. | Mise à jour des registres, de la navigation et du présent dossier. | Le porteur doit confirmer la référence et la revue. |
| Les règles commerciales restent incomplètes. | Conserver les cadres D-24/D-25/D-35 et rendre chaque valeur manquante visible avec un responsable. | Trame d’article, table des ouverts et règles de non-invention. | R-01 à R-11 restent à valider avec Vina. |
| Le suivi financier pourrait être confondu avec un paiement en ligne. | Maintenir un registre manuel externe et ne créer aucun champ de paiement public. | Section 6 et registre des questions/risques actualisé. | Rubriques, corrections, accès et conservation à valider. |

## 8. Points ouverts et responsables

| Point | Question liée | Statut après cette passe | Responsable proposé |
|---|---|---|---|
| Catégories, volume et contenu des créations | Q-101 / R-01 | Ouvert | Vina / porteur |
| Prix, suppléments et affichage | Q-102 / R-02 | Partiel : cadre acté, valeurs ouvertes | Vina |
| Variantes réelles | Q-103 / R-03 | Ouvert | Vina |
| Règle et quantité par article | Q-104 / R-04 | Ouvert | Vina |
| Réservation, indisponibilité et annulation | Q-105 / R-05 | Partiel : notions séparées, règles ouvertes | Vina |
| Capacité et délais | Q-106 / R-06 | Contrainte actée ; capacité ouverte | Vina |
| Champs de personnalisation | Q-107 / R-07 | Cadre acté ; champs exacts ouverts | Vina |
| Paiements hors ligne et acomptes | Q-108 / R-08 | Canal acté ; règles ouvertes | Vina |
| Livraison, retraits et retours | Q-109 / R-09 | Gestion manuelle actée ; informations ouvertes | Vina |
| Accès et récupération | Q-110 / R-10 | Exigences actées ; personnes et procédure ouvertes | Porteur / Vina |
| Informations pratiques | Q-111 / R-11 | Français/Bénin/franc CFA actés ; contenus ouverts | Vina / porteur |

**Non réalisé dans ce sous-sprint :** atelier avec Vina, validation métier, prix réel, stock réel, règle d’annulation, paiement, logiciel comptable, code, test ou déploiement.