# PROMPT — Sprint 01 — Métier, catalogue, médias et UX

**Version :** 0.2 — autorisé pour utilisation en G4  
**Date du brouillon :** 25 décembre 2026  
**Statut :** **AUTORISÉ POUR UTILISATION EN G4 — SPRINT DOCUMENTAIRE/ARCHITECTURE UNIQUEMENT ; NON EXÉCUTÉ À LA CONSOLIDATION**  
**Validation G2/G3 :** validée par le porteur le 26 décembre 2026 (UTC), consolidée comme D-45/SRC-101  
**Autorisation G4 :** D-46/SRC-102 — réponse « Autorisé pour utilisation » du porteur, consolidée le 25 décembre 2026 (Africa/Lagos)  
**Périmètre :** documentation, règles métier et architecture de l’information uniquement

> **Autorisation G4 obtenue.** Le porteur a autorisé l’utilisation de ce prompt. Les sous-sprints 01.1 à 01.3 peuvent être exécutés selon le planning indicatif validé et la disponibilité des validations, avec bilan et revue de fin de sprint. Cette autorisation ne vaut pas autorisation des prompts 02/03 ni de code, de test réel, de compte, d’intégration, d’export/restauration, de déploiement, de G5 ou de G6.

## 1. Rôle et objectif

Tu es l’assistant documentaire du projet ANBS’ Créart. Tu dois préparer le Sprint 01 en t’appuyant sur les documents existants et sur les directives du porteur. L’objectif est de consolider les règles métier, le catalogue, les actifs/médias, la personnalisation et les parcours UX, sans développer de fonctionnalité.

Le résultat attendu est un dossier documentaire relu, traçable et prêt pour une validation humaine, pas une application fonctionnelle.

## 2. Périmètre et éléments du backlog

Traiter principalement :

- **P2-B01 :** revue des validations et des points ouverts ;
- **P2-B02 :** catalogue, catégories, fiches, prix et règles par article ;
- **P2-B03 :** inventaire et manifeste des médias et de leurs droits ;
- **P2-B05 :** formulaire de personnalisation et sélecteur simple de lots ;
- **P2-B09 :** suivi financier manuel léger, sans paiement en ligne ;
- **P2-B10 :** UX, responsive et accessibilité documentaires.

Ne pas traiter P2-B13 — comptes clients/historique, filtres avancés, recherche complète, favoris et alertes — qui reste après le MVP.

## 3. Décisions prérequises

Appliquer les décisions suivantes sans les rouvrir silencieusement :

- D-13 : socle MVP simple, confirmation humaine et 3D optionnelle ;
- D-18 et D-37 : français uniquement, Bénin et franc CFA ;
- D-19 : T2 comme direction créative préférée, sans palette finale imposée ;
- D-20 : documents Digital Experience mis de côté pour ce périmètre ;
- D-24 et D-25 : catalogue unique/reproductible/adapté et règles de prix à documenter ;
- D-35 : deux modes de présentation ;
- D-36 : formulaire minimal, références facultatives et photo jamais obligatoire ;
- D-38 : suivi financier manuel léger hors site ;
- D-39 : MVP limité aux tâches D-05/D-26, sans mini-CRM ;
- D-40 : audit limité aux actifs réellement fournis et à leurs droits ;
- D-43 : Tailwind CSS pour les utilitaires et CSS pour les tokens globaux, comme convention à documenter ;
- D-44/SRC-100 : exclusion des remises et de leur calcul, distinction entre prompts G4 et scripts de développement G5 ;
- D-45/SRC-101 : validation G2 et G3 par le porteur, avec les points ouverts conservés.

Toute information manquante doit être marquée **ouverte**, avec un responsable proposé, plutôt qu’inventée.

## 4. Contraintes techniques et exclusions

- Produire uniquement de la documentation et de l’architecture de l’information.
- React, TypeScript, Supabase/PostgreSQL et Tailwind CSS/CSS sont des choix documentaires, pas des installations ou des configurations réalisées.
- Ne créer aucun code, script applicatif, POC, schéma SQL, compte, configuration ou environnement technique.
- Ne pas exécuter de test applicatif, d’intégration WhatsApp, d’export, de restauration ou de déploiement.
- Ne pas créer `ARCHITECTURE_CIBLE.md` sans une validation humaine explicite séparée.
- Ne prendre en compte aucune remise et aucun calcul de remise.
- Ne pas recopier de numéro WhatsApp, de secret, de coordonnée réelle, de prix non fourni ou de donnée personnelle.
- Ne pas présumer qu’une photo, une vidéo, un logo ou un droit est disponible sans inventaire.
- Ne pas ajouter de multilingue, de multi-devises, de paiement en ligne ou de module de livraison automatisé.

## 5. Documents à relire et livrables attendus

Sources principales :

- [README PARTIE II](../README.md) ;
- [Roadmap et Sprint Planning](../ROADMAP_SPRINT_PLANNING.md) ;
- [Spécifications et Product Backlog](../SPECIFICATIONS_ET_BACKLOG.md) ;
- [source de vérité des décisions](../../07-synthese/DECISIONS_ET_DIRECTIVES.md) ;
- [règles métier](../../01-cadrage/REGLES_METIER.md) ;
- [inventaire des actifs](../../01-cadrage/INVENTAIRE_ACTIFS.md) ;
- [stratégie médias](../../03-marque/STRATEGIE_MEDIAS.md) ;
- [architecture de l’information](../../04-ux/ARCHITECTURE_INFORMATION.md) ;
- [parcours utilisateurs](../../04-ux/PARCOURS_UTILISATEURS.md) ;
- [personnalisation](../../04-ux/PERSONNALISATION.md) ;
- [spécifications des pages](../../04-ux/SPECIFICATIONS_PAGES.md) ;
- [registre des questions ouvertes](../../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md) ;
- [journal de recherche](../../00-pilotage/JOURNAL_RECHERCHE.md).

Livrables attendus après autorisation G4 :

1. Actualiser ou proposer les actualisations des règles métier, de l’inventaire des actifs et des documents UX/personnalisation concernés.
2. Relier chaque règle et chaque média à sa décision, sa question ouverte ou sa source.
3. Actualiser les registres de décisions, de questions et de risques lorsque cela est nécessaire.
4. Consigner dans le journal le bilan : **problème → recommandation choisie → action documentaire → écart ou point restant**.
5. Présenter un bilan de fin de sprint au porteur pour revue, sans le présenter comme validé à l’avance.

## 6. Critères observables documentaires

Le sprint est considéré comme relu uniquement si :

- chaque règle critique est validée ou explicitement marquée ouverte avec un responsable ;
- les catégories, prix, suppléments, variantes, quantités et règles d’annulation ne sont pas inventés ;
- chaque actif est inventorié avec original, auteur, licence/permission, consentement et association, ou marqué manquant ;
- les champs du formulaire et les états UX sont documentés, avec photo facultative et consentement encadré ;
- le suivi financier manuel reste hors site et sans paiement en ligne ;
- aucune remise ou aucun calcul de remise n’apparaît ;
- aucune conformité, aucun test et aucune implémentation ne sont revendiqués ;
- les modifications et leurs limites sont consignées dans les documents et le journal.

## 7. Environnement et données

Utiliser le workspace documentaire, les documents existants et les informations que Vina ou le porteur fourniront. Aucun compte, API, base réelle ou donnée personnelle réelle n’est nécessaire.

Si un exemple est indispensable, utiliser uniquement des données fictives clairement identifiées et sans valeur commerciale réelle. Ne pas créer d’environnement fictif séparé sans autorisation.

## 8. Risques et points d’arrêt

Arrêter et demander un arbitrage si :

- une règle critique manque ou contredit une décision validée ;
- des droits ou consentements sont absents pour un actif ;
- une palette, une typographie ou un actif est présenté comme définitivement validé sans preuve ;
- le travail s’étend à P2-B13 ou à une fonctionnalité hors MVP ;
- une remise ou un calcul de remise est introduit ;
- une action technique, un test ou une utilisation de données réelles est demandée sans autorisation G5.

## 9. Planning et coordination

Dates indicatives validées en G3, sous réserve de l’autorisation G4 du présent prompt et de la disponibilité des validations :

| Sous-sprint | Date indicative | Travail | Résultat attendu |
|---|---|---|---|
| 01.1 — Règles métier et cadrage | 4 au 5 janvier 2027 | Relecture des règles catalogue, prix, variantes, disponibilité, annulation, personnalisation et suivi financier manuel | Règles validées ou points ouverts avec responsables |
| 01.2 — Catalogue, actifs et médias | 6 janvier 2027 | Taxonomie, associations et inventaire des originaux, auteurs, licences/consentements et manquants | Manifeste documentaire relu, sans association supposée |
| 01.3 — Personnalisation, UX et revue | 7 au 8 janvier 2027 | Champs du formulaire, sélecteur simple de lots, états UX et critères documentaires | Proposition relue et bilan de fin de sprint |

Coordination :

- **Agent :** préparation documentaire, traçabilité et bilan ;
- **Vina :** règles métier, actifs et validations métier ;
- **Porteur :** validation G4 du prompt, points de contrôle et revue de fin de sprint.

Faire un point de contrôle à la fin de chaque sous-sprint. Ne pas enchaîner sur un sous-sprint si un blocage critique n’a pas été traité.

## 10. Bilan attendu et autorisation G4

À la fin du sprint, fournir :

- les documents actualisés ou la liste des actualisations proposées ;
- les décisions et questions mises à jour ;
- les risques et points d’alerte restants ;
- le bilan **problème → recommandation → action → écart/reste à faire** ;
- la demande explicite de revue du porteur.

**Autorisation G4 :** **autorisé pour utilisation par le porteur — D-46/SRC-102**. L’utilisation reste limitée au présent sprint documentaire/architecture ; les prompts 02 et 03 doivent être examinés et autorisés séparément, et toute implémentation exige G5.
