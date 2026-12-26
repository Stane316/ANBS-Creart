# SPRINT 01 — Métier, catalogue, médias et UX

**Version :** 0.1 — dossier documentaire à relire  
**Date :** 26 décembre 2026 (UTC)  
**Statut :** **SPRINT 01 DOCUMENTAIRE EXÉCUTÉ POUR REVUE HUMAINE ; AUCUNE VALIDATION MÉTIER, CRÉATIVE, TECHNIQUE OU DE CONFORMITÉ N’EST PRÉSENTE**  
**Autorisation de base :** D-46/SRC-102 — prompt Sprint 01 autorisé en G4, uniquement en documentation/architecture de l’information  
**Directive de lancement :** D-52/SRC-108 — référence de consolidation proposée pour la demande récente du porteur de passer au Sprint 01 ; à confirmer lors de la revue  
**Limite de gouvernance :** la PARTIE II reste close comme phase documentaire par D-49/SRC-105 et la PARTIE III reste ouverte pour son audit documentaire par D-50/SRC-106. Le présent dossier exécute seulement la demande ciblée du Sprint 01 ; il ne rouvre pas l’ensemble de la PARTIE II et n’autorise ni G5 ni G6.

## 1. Périmètre réellement traité

Le sprint couvre les éléments suivants du backlog :

- **P2-B01 :** revue des validations et des points ouverts ;
- **P2-B02 :** catalogue, catégories, fiches, prix et règles par article ;
- **P2-B03 :** inventaire et manifeste des médias et de leurs droits ;
- **P2-B05 :** formulaire de personnalisation et sélecteur simple de lots ;
- **P2-B09 :** suivi financier manuel léger, sans paiement en ligne ;
- **P2-B10 :** UX, responsive et accessibilité documentaires.

**P2-B13 est exclu :** comptes clients/historique, filtres avancés, recherche complète, favoris et alertes restent des évolutions après le MVP. Aucun élément de ce type n’est introduit dans les livrables.

## 2. Livrables du dossier

| Sous-sprint | Livrable | Contenu et statut |
|---|---|---|
| 01.1 — Règles métier et cadrage | [Règles métier du Sprint 01](01_1_REGLES_METIER.md) | Cadres actés, règles à confirmer, responsables proposés et suivi financier manuel documenté ; à valider avec Vina. |
| 01.2 — Catalogue | [Catalogue et fiches du Sprint 01](01_2_CATALOGUE.md) | Structure d’information, taxonomie ouverte, modèle de fiche et règles d’association ; aucune catégorie, prix ou variante inventé. |
| 01.2 — Actifs et médias | [Manifeste documentaire des médias](01_2_MANIFESTE_MEDIAS.md) | Actifs réellement présents, originaux, auteurs, droits/consentements et manquants ; inventaire partiel faute de médias produit. |
| 01.3 — Personnalisation et UX | [Personnalisation, lots et UX](01_3_PERSONNALISATION_UX.md) | Champs proposés, photo facultative, sélecteur simple de lots, états UX et critères responsive/accessibilité ; aucune maquette ni test. |
| Revue | [Bilan du Sprint 01](BILAN_SPRINT_01.md) | Bilan problème → recommandation choisie → action documentaire → écart/reste à faire et demande de revue. |

## 3. Documents sources et liens de confiance

Les règles et propositions ci-dessus s’appuient notamment sur :

- [source de vérité des décisions](../../07-synthese/DECISIONS_ET_DIRECTIVES.md) ;
- [règles métier de cadrage](../../01-cadrage/REGLES_METIER.md) ;
- [inventaire des actifs](../../01-cadrage/INVENTAIRE_ACTIFS.md) ;
- [stratégie médias](../../03-marque/STRATEGIE_MEDIAS.md) ;
- [architecture de l’information](../../04-ux/ARCHITECTURE_INFORMATION.md) ;
- [parcours utilisateurs](../../04-ux/PARCOURS_UTILISATEURS.md) ;
- [personnalisation](../../04-ux/PERSONNALISATION.md) ;
- [spécifications des pages](../../04-ux/SPECIFICATIONS_PAGES.md) ;
- [registre des questions ouvertes](../../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md) ;
- [registre des risques](../../00-pilotage/REGISTRE_RISQUES.md) ;
- [registre des sources](../../00-pilotage/REGISTRE_SOURCES.md) ;
- [journal de recherche](../../00-pilotage/JOURNAL_RECHERCHE.md) ;
- [prompt Sprint 01](../prompts/PROMPT_SPRINT_01_METIER_CATALOGUE_UX.md).

## 4. Contraintes et exclusions vérifiées

- Documentation et architecture de l’information uniquement.
- React, TypeScript, Supabase/PostgreSQL et Tailwind CSS/CSS restent des choix documentaires, pas des installations ou configurations réalisées.
- Aucun code, script applicatif, POC, schéma SQL, compte, environnement technique, test applicatif, intégration WhatsApp, export, restauration ou déploiement.
- Aucun prix, montant, supplément, catégorie, variante, quantité, délai, règle d’annulation, photo, vidéo, logo ou droit n’est inventé.
- Aucune remise ni calcul de remise n’est introduit.
- Aucune donnée personnelle, coordonnée réelle, numéro WhatsApp ou secret n’est recopié.
- Pas de multilingue, multi-devises, paiement en ligne, module de livraison automatisé ou mini-CRM.
- La photo de référence reste facultative et jamais obligatoire ; son consentement et son traitement restent à préciser.
- `05-architecture/ARCHITECTURE_CIBLE.md` n’est pas créé.

## 5. Point de revue demandé

Le dossier est prêt à être **relu**, pas déclaré validé. La revue doit notamment trancher ou confirmer :

1. la référence D-52/SRC-108 et le périmètre du lancement ciblé du Sprint 01 ;
2. les règles métier encore ouvertes et les responsables proposés ;
3. le manifeste des médias et les preuves de droits/consentements à obtenir ;
4. les champs exacts du formulaire, le consentement photo et le sélecteur simple de lots ;
5. les rubriques du suivi financier manuel ;
6. les critères UX et accessibilité à conserver pour les futures évaluations.

**Aucun passage à une implémentation, à un test réel, à une intégration ou à une production n’est demandé par ce dossier.**