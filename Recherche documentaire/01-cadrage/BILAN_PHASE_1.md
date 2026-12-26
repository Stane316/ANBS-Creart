# Bilan de la phase 1 — Cadrage métier, publics et actifs

> **Note de transition PARTIE II (25 décembre 2026) :** les formulations antérieures ci-dessous sont conservées comme historique à SRC-96/SRC-97. Les statuts courants sont : PARTIE II documentaire autorisée (D-32/SRC-98) ; panier serveur confirmé (D-34) ; Bénin, français uniquement et franc CFA confirmés (D-37) ; Q-606 reste ouvert pour le fournisseur final ; Q-607/Q-608 sont encadrés par D-42/D-43. Les spécifications, le backlog et la roadmap restent à valider ; aucune implémentation.

**Version :** 0.3 — statut mis à jour avec SRC-97 — réconciliation PARTIE II  
**Date :** 25 décembre 2026  
**Statut :** bilan validé par le porteur de projet le 25 décembre 2026  
**Phase suivante :** phase 2 seule autorisée à cette date ; phase 3 non autorisée à cette date

> **Note SRC-97 et arrêt PARTIE I :** la stack courante est tracée dans [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md) : Supabase + PostgreSQL D-27, React + TypeScript + Tailwind CSS/CSS D-29, Cloud API D-30, exclusions D-28 et benchmark D-31. Ces choix ne rouvrent pas la validation historique de la phase 1 et ne valent ni implémentation ni PARTIE II ; Q-606 reste ouvert pour le fournisseur final ; Q-607/Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier.
>
> **Note de suivi postérieure, sans modification de la validation historique :** les mentions « phase 3 non autorisée » ci-dessous décrivent l’état au moment de la validation de phase 1. D-09 a ensuite autorisé la phase 3 documentaire. La note SRC-95 du 25 décembre 2026 actualise ensuite les règles : catalogue unique/reproductible/adapté (D-24), prix généralement fixes avec suppléments à définir (D-25), panier serveur (D-15), paiement/acompte sur WhatsApp hors site sans paiement en ligne (D-14), T2 préféré (D-19) et documents Digital Experience mis de côté (D-20). Les informations ci-dessous restent l’état historique de la phase 1 ; voir [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md).

## 1. Objectif

Consolider les règles métier, les profils, les scénarios et les actifs disponibles pour ANBS’ Créart, sans inventer les règles commerciales ni lancer les recherches techniques de la phase 2 à ce moment de la phase 1.

## 2. Travaux réellement réalisés

- Lecture du blueprint et du prompt maître.
- Vérification des fichiers accessibles dans le workspace.
- Validation du plan directeur par le porteur de projet (SRC-04).
- Validation explicite de ce bilan et autorisation de la phase 2 uniquement, le 25 décembre 2026 (SRC-21).
- Collecte de quatre réponses métier partielles.
- Rédaction des brouillons `REGLES_METIER.md`, `PROFILS_SCENARIOS.md` et `INVENTAIRE_ACTIFS.md`.
- Création et mise à jour des registres de pilotage.
- Vérification des liens Markdown locaux : aucun lien local cassé détecté.

## 3. Résultats établis

### Décisions de cadrage

- Le plan directeur est validé.
- Le panier multi-articles est inclus au MVP.
- Le récapitulatif destiné à Vina doit être visuellement fiable.
- La personnalisation suit un parcours formulaire léger + WhatsApp.
- L’administration doit permettre la liste et le détail des demandes.
- Marvin Cream Shop est exclu de l’audit de conception.

### Informations métier fournies à la phase 1 — statuts actualisés par SRC-95

- À la phase 1 : catalogue mixte de pièces uniques et créations reproductibles. **Directive actuelle D-24 :** ajout des adaptations à un client, avec règle et quantité par article.
- À la phase 1 : prix variables ou sur devis. **Directive actuelle D-25 :** prix généralement fixes et visibles, suppléments possibles à définir, masquage par Vina ; aucun montant inventé.
- À la phase 1 : finalisation selon les cas. **Directives actuelles :** paiement/acompte par Vina sur WhatsApp hors site (D-14), livraison manuelle (Q-109), annulation à écrire avec Vina.
- La priorité administrative exprimée dans le cadrage est le catalogue et les photos.

### Observation documentaire

Le blueprint était le seul fichier source accessible avant la création des livrables. Aucun fichier photo, logo ou catalogue produit validé n’a été ajouté. Les documents Digital Experience sont mis de côté pour le périmètre actuel (D-20). L’inventaire reste partiel ; originaux photos et droits/consentements photos/vidéos sont à inventorier.

## 4. Hypothèses confirmées, rejetées et inconnues

- **Confirmées :** aucune hypothèse technique n’a été confirmée par un test.
- **Rejetées :** aucune hypothèse technique n’a été rejetée.
- **Confirmées comme constats documentaires :** les actifs photographiques et les droits ne sont pas disponibles dans le workspace ; les règles commerciales détaillées restent à documenter. Les principes D-13 à D-26 sont maintenant consolidés, sans test technique.
- **Inconnues restantes :** volume et catégories, règles et quantités par article, suppléments et variantes exactes, réservation/annulation, règles d’acompte, informations de livraison/retours, capacité/délais, champs exacts, droits/consentements des médias, permissions, propriété/transfert des comptes et taxonomie des statuts.

## 5. Livrables créés ou mis à jour

- `01-cadrage/REGLES_METIER.md`
- `01-cadrage/PROFILS_SCENARIOS.md`
- `01-cadrage/INVENTAIRE_ACTIFS.md`
- `00-pilotage/REGISTRE_DECISIONS.md`
- `00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md`
- `00-pilotage/REGISTRE_RISQUES.md`
- `00-pilotage/REGISTRE_SOURCES.md`
- `00-pilotage/JOURNAL_RECHERCHE.md`
- `README.md` et `INDEX.md`
- Mise à jour du statut du plan directeur et de l’audit de cadrage.

## 6. État des critères d’acceptation

| Critère | État |
|---|---|
| Les types d’offre et leurs parcours sont décrits | Fait historiquement pour deux types ; D-24 ajoute les adaptations et trois types sont maintenant documentés |
| Chaque règle critique est validée ou marquée ouverte avec un responsable | Fait : réponses partielles et questions ouvertes tracées |
| Les décisions sont distinguées des propositions | Fait |
| Les tâches d’administration sont cartographiées | Fait dans le brouillon, fréquence à observer |
| Les photos ne sont pas associées sans preuve | Fait : aucune photo accessible ou associée |
| L’inventaire des actifs est complet | Non : fichiers photos, logo et contenus non transmis |
| Vina a validé les règles et les scénarios | Non : validation encore demandée |

**État global :** bilan validé par le porteur le 25 décembre 2026 pour autoriser la phase 2. Cette validation ne clos pas les règles R-01 à R-11, la transmission des actifs ou la validation des scénarios par Vina. À cette date, la phase 3 n’était pas autorisée.

## 7. Risques et contradictions

- Les règles commerciales partielles peuvent encore produire des incohérences si elles sont figées trop tôt.
- L’absence de photos et de droits bloque la préparation des contenus, sans bloquer la recherche documentaire.
- La priorité catalogue/photos/prix et la liste/détail seront confirmées par des tests futurs avec Vina sur un vrai téléphone, après implémentation et autorisation.
- D-17 est historique/repli encadré D-42/Q-607 ; Cloud API est retenu D-30/SRC-97. Le récapitulatif stable, la page stable, l’enregistrement serveur avant transmission (recommandation technique à valider en G2) et le repli conditionnel restent à spécifier pour G2, puis à implémenter/vérifier après autorisation explicite.
- Les divergences C-01 et C-04 sont résolues par les arbitrages ; C-02 reste tracée avec l’exclusion de Marvin Cream Shop.

## 8. Décisions possibles et décisions à reporter

**Reste à préciser avec Vina ou le porteur pendant l’implémentation :** volume et catégories, règles et quantités par article, suppléments et variantes, annulation/capacité, informations de livraison/retours, champs exacts, tâches d’administration, actifs/droits et taxonomie des statuts. Les principes déjà actés ne sont pas rouverts.

**À reporter ou à documenter :** architecture complète, hébergement/coûts, palette et typographie finales, taxonomie exacte des statuts et roadmap de sprints. La méthode WhatsApp est encadrée par D-42 : Cloud API D-30 après consentement/configuration et click-to-chat D-17 comme repli ; implémentation et tests restent à faire après autorisation.

## 9. Questions ouvertes et dépendances

Les questions Q-101 à Q-115 sont suivies dans `../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md`. Les dépendances principales sont la disponibilité de Vina, la transmission des photos et contenus, et la validation des règles commerciales.

## 10. Condition de passage à la phase 2

La condition de passage a été levée le 25 décembre 2026 par validation explicite de ce bilan et autorisation de la phase 2 uniquement.

Cette validation ne vaut pas validation des règles R-01 à R-11, des actifs ou d’une solution WhatsApp. Les livrables de phase 2 sont des propositions documentaires, sans test ni développement ; à cette date, la phase 3 restait non autorisée.
