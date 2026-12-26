# Spécification du panier multi-articles — ANBS’ Créart

**Version :** 0.5 — directives SRC-95/SRC-97 — réconciliation PARTIE II  
**Date :** 25 décembre 2026  
**Statut :** spécification actualisée avec les directives ; panier serveur validé, aucune implémentation ou test réalisé  
**Périmètre :** panier multi-articles inclus au MVP, variantes, quantités, références visuelles, persistance et demande via WhatsApp

## 0. Comment lire ce document

Les mentions suivantes sont volontaires et ne se confondent pas :

- **Décision validée** : arbitrage explicitement reçu du porteur de projet.
- **Information fournie** : réponse métier reçue, mais encore incomplète.
- **Fait documenté** : affirmation appuyée par une source consultée, avec ses limites.
- **Proposition** : comportement proposé pour la suite, non approuvé.
- **Question** : arbitrage encore nécessaire.
- **Hors périmètre actuel** : paiement en ligne au MVP, CRM automatisé complet et module de livraison automatisé ; les autres exclusions du §2 décrivent le livrable historique de phase 2, sauf révision par D-22.

Les sources techniques et leurs dates sont consignées dans [ETUDE_WHATSAPP.md](ETUDE_WHATSAPP.md) et dans `../00-pilotage/REGISTRE_SOURCES.md`.

## 1. Entrées validées et limites

| Référence | Élément | Statut et conséquence |
|---|---|---|
| D-02 | Le panier multi-articles est inclus au MVP initial. | **Décision validée.** Le panier ne peut pas être relégué à une évolution sans nouvelle décision. |
| D-03 / D-17 / D-30 | Vina doit recevoir un récapitulatif visuellement fiable ; Cloud API retenu D-30, click-to-chat D-17 historique/repli encadré D-42/Q-607 avec photos/liens possibles, sans envoi automatique présumé. | **Exigence conservée.** Page stable et médias à spécifier ; mécanisme d’enregistrement = recommandation technique à valider en G2, puis à implémenter/vérifier après autorisation explicite. |
| D-04 | La personnalisation suit un parcours formulaire léger + WhatsApp. | **Parcours validé.** Formulaire minimal, références facultatives et sélecteur simple de lots existants ou aucun choix ; champs exacts à préciser. |
| D-05 / D-26 | L’administration doit fournir la liste et le détail des demandes, avec des statuts distincts et la possibilité d’annuler. | **Besoin validé.** La demande doit apparaître dans l’administration ; un clic WhatsApp ne prouve pas sa réception. |
| I-01 / D-24 | Le catalogue mélange des créations uniques, reproductibles et adaptées à un client. | **Principe validé.** Règle et quantité par article restent à documenter. |
| I-02 / D-25 | Prix généralement fixes et visibles, avec suppléments possibles pour lots/tailles/variantes. | **Exigence validée.** Règles de suppléments et masquage par Vina à définir ; aucun montant inventé. |
| I-03 / D-14 | Paiement et acomptes sont gérés par Vina sur WhatsApp, hors site ; livraison gérée manuellement. | **Périmètre validé.** Aucun paiement en ligne ; règles d’annulation et informations pratiques à documenter. |
| I-04 | La priorité administrative exprimée est le catalogue et les photos. | **Information partielle.** Les autres tâches ne sont pas observées. |

La validation du bilan de phase 1 autorise la phase 2 ; elle ne transforme pas les règles R-01 à R-11 en règles validées.

## 2. Objet et non-objectifs

### Objet

Décrire le comportement attendu d’une sélection contenant plusieurs créations, de sa conservation pendant la navigation et du passage à une demande compréhensible par Vina.

### Non-objectifs historiques du livrable documentaire de phase 2

Ces exclusions décrivent la phase 2 documentaire. D-22/SRC-95 demandait historiquement l’implémentation directe, mais SRC-96 imposait alors l’arrêt après PARTIE I ; SRC-98 autorise ensuite la PARTIE II documentaire. Comptes réels, intégrations Cloud API, exports/restaurations, déploiement et implémentation restent soumis à autorisation explicite distincte.

- coder le site, le panier, le formulaire ou l’administration ;
- valider le détail de l’architecture, du CMS et de l’hébergeur ; Supabase + PostgreSQL est retenu pour la base/auth/persistance (D-27/SRC-97), sans architecture implémentée ;
- déployer une page de demande ou un endpoint ;
- intégrer Cloud API en production uniquement après autorisation explicite ; Cloud API est retenu documentairement par D-30/SRC-97, avec click-to-chat D-17 en historique/repli encadré D-42/Q-607 ;
- créer un dossier `02-commande/poc/` sans autorisation explicite ;
- ajouter le paiement en ligne, les comptes clients ou un CRM avancé.

## 3. Modèle conceptuel proposé

Ce modèle décrit des concepts, pas un schéma de base de données.

| Concept | Contenu minimal proposé | Statut |
|---|---|---|
| Création | identifiant stable, nom, type d’offre, disponibilité, règles de prix, variantes et références de médias validés | Proposition ; dépend de R-01 à R-05 |
| Variante | identifiant, attribut réellement proposé (couleur, taille, dimensions ou autre), disponibilité éventuelle | Proposition ; les variantes exactes sont Q-103 |
| Ligne de panier | création, variante si applicable, quantité, référence visuelle et état de disponibilité au moment de l’ajout | Proposition |
| Panier | ensemble de lignes, version ou horodatage de la sélection, persistance serveur | **Directive D-15 :** serveur obligatoire ; Supabase + PostgreSQL retenu D-27/SRC-97 |
| Demande | identifiant, lignes, références visuelles, coordonnées strictement nécessaires, statut métier | Proposition à enregistrer côté serveur ; ne pas la confondre avec le panier |
| Média | identifiant stable, référence de stockage, texte alternatif, association création/variante et statut des droits/consentements | Proposition pour photos et vidéos ; originaux et inventaire requis |

Une ligne est identifiée, en proposition, par la création et la variante. Deux variantes d’une même création doivent rester deux lignes distinctes. Deux ajouts de la même création et de la même variante peuvent être fusionnés en augmentant la quantité, sans créer de doublon.

## 4. Règles fonctionnelles proposées

| ID | Comportement attendu | Statut |
|---|---|---|
| FR-01 | **Ajout** : le client choisit les informations requises, puis une action explicite ajoute la ligne. Le message de confirmation indique ce qui a été ajouté. | Proposition |
| FR-02 | **Variantes** : si une variante est obligatoire, l’ajout est bloqué avec une erreur accessible tant qu’elle n’est pas choisie. Aucune variante par défaut n’est inventée. | Proposition ; R-03 ouverte |
| FR-03 | **Quantités** : la quantité est un entier positif. Les bornes dépendent de la disponibilité et des règles validées par Vina ; aucune limite globale n’est présumée. | Proposition ; R-04/R-05 ouvertes |
| FR-04 | **Pièce unique** : si Vina confirme qu’une création est unique, proposer une quantité bornée à 1 et expliquer pourquoi. Tant que cette règle n’est pas confirmée, ne pas l’appliquer silencieusement. | Proposition conditionnée à R-04 |
| FR-05 | **Suppression** : retirer une ligne ne modifie pas les autres lignes. La suppression est explicite et peut être annulée dans l’interface si cela est techniquement simple. | Proposition |
| FR-06 | **Retour au catalogue** : la sélection persistée côté serveur doit être retrouvée selon l’identifiant et les autorisations lors de la réouverture du panier. | **Directive D-15** ; tests futurs |
| FR-07 | **Rafraîchissement** : la sélection serveur est rechargée selon l’identifiant et les autorisations. Si le serveur est indisponible, afficher un avertissement et ne pas prétendre à une persistance effective. | **Directive D-15** ; tests futurs |
| FR-08 | **Panier vide** : afficher un message clair et un lien vers le catalogue ; ne pas proposer une demande WhatsApp vide. | Proposition |
| FR-09 | **Article indisponible** : marquer la ligne comme indisponible, ne pas la supprimer silencieusement et empêcher ou conditionner explicitement la demande selon la règle validée. Préserver les autres lignes. | Proposition ; R-05 ouverte |
| FR-10 | **Prix et suppléments** : afficher le prix fixe validé ou le masquage choisi par Vina ; calculer uniquement les suppléments dont les règles sont définies, sans total fictif. | **Directive D-25** ; règles à préciser |
| FR-11 | **Références visuelles** : utiliser uniquement des photos dont l’association et les droits sont validés. À défaut, afficher un emplacement réservé honnête et, si une page stable est disponible, son lien. | Exigence D-03 ; actifs non transmis |
| FR-12 | **Demande globale** : une seule demande regroupe les lignes, au lieu d’ouvrir une conversation distincte pour chaque article. | Proposition cohérente avec SC-02 |
| FR-13 | **Personnalisation** : conserver le parcours formulaire léger + WhatsApp ; ne pas supposer que les champs ou photos de référence sont déjà définis. | D-04 ; Q-107/R-07 ouverts |
| FR-14 | **Administration** : la liste et le détail doivent retrouver lignes, variantes, quantités, références visuelles et statuts ; Vina doit pouvoir annuler la demande. | **D-05/D-26** ; création serveur avant redirection = recommandation technique à valider en G2, puis à implémenter/vérifier après autorisation explicite |

## 5. Persistance : quatre niveaux à ne pas confondre

| Option | Comportement documenté | Limite pour ANBS’ Créart | Statut |
|---|---|---|---|
| Mémoire de la page | Conserve l’état pendant que la page reste ouverte. | Ne survit pas à un rafraîchissement ou à une fermeture. | Possible comme appoint, insuffisant seul pour FR-06/FR-07 |
| `sessionStorage` | Partitionné par onglet et par origine ; survit aux rechargements de l’onglet, mais est effacé à sa fermeture. | Ne garantit ni réouverture après fermeture ni synchronisation entre appareils. | Conditionnelle |
| `localStorage` | Partitionné par origine et conservé après fermeture du navigateur. | Dépend de l’origine, du navigateur, du mode privé et des réglages de stockage ; ne synchronise pas les appareils. | Conditionnelle ; hypothèse H-01, non décision |
| Persistance serveur | Retient une sélection et peut la retrouver depuis un autre contexte si un identifiant et des autorisations sont gérés. | Exige backend, identifiant de session ou compte, autorisation, synchronisation, confidentialité et sauvegardes. | **Requise par D-15** ; Supabase + PostgreSQL retenu D-27/SRC-97, architecture non implémentée |

Sources : Web Storage API et HTML Standard, consultés le 25 décembre 2026 ; voir SRC-18 à SRC-20 dans le registre des sources. Le stockage local n’est pas une preuve de disponibilité, de prix ou de réception de la demande par Vina.

**Directive actuelle :** le panier est persisté côté serveur (D-15), confirmé pour le MVP par D-34. Le stockage local peut être un appoint de confort, mais ne remplace pas la persistance serveur. Supabase + PostgreSQL est retenu pour la base, l’authentification et la persistance (D-27/SRC-97), sans architecture implémentée.

## 6. Cycle de vie : demande, échanges humains, confirmation et paiement

Les états sont conceptuels, pas une taxonomie validée (D-26). Un devis n’est pas une étape obligatoire du MVP : il n’est envisagé que si les règles commerciales le nécessitent, notamment lorsqu’un prix est masqué.

| État conceptuel | Événement qui le fait entrer | Ce que cela prouve | Ce que cela ne prouve pas |
|---|---|---|---|
| `PANIER_SERVEUR` | Le client ajoute ou modifie des lignes. | Une sélection est persistée côté serveur selon son identifiant et ses autorisations. | Une demande transmise ou une commande acceptée |
| `DEMANDE_INITIEE` | Le client clique explicitement sur « Demander » ; la recommandation technique est à valider en G2 : créer la demande côté serveur avant redirection. | L’action d’initiation et, si la recommandation est implémentée, l’enregistrement ont été demandés. | La réception par Vina, sauf preuve séparée |
| `CONVERSATION_OUVERTE` | WhatsApp ou une page de conversation s’ouvre. | Une conversation peut être ouverte. | Que le message a été envoyé |
| `MESSAGE_TRANSMIS` | Le client confirme l’envoi dans WhatsApp ou Vina confirme avoir reçu la demande. | Un élément de preuve externe ou humaine doit être consigné. | Une commande confirmée |
| `DEVIS_PROPOSE` (conditionnel) | Vina communique, si nécessaire, disponibilité, prix masqué, délai ou modalités. | Un échange humain a été fait, sans étape de devis obligatoire. | Un paiement ou une acceptation du client |
| `COMMANDE_CONFIRMEE` | Vina confirme la commande selon les règles commerciales validées. | La confirmation humaine est enregistrée. | Le paiement ou la livraison |
| `PAIEMENT_HORS_LIGNE` | Vina traite le paiement ou l’acompte sur WhatsApp selon les règles qu’elle écrit. | Une étape humaine a été traitée hors site. | Ne prouve ni la livraison ni une acceptation supplémentaire du client ; aucun paiement en ligne au MVP |

Une réponse API acceptée par Cloud API ne prouve pas la livraison ; les webhooks de statut sont nécessaires pour suivre les événements techniques. Voir [ETUDE_WHATSAPP.md](ETUDE_WHATSAPP.md), SRC-09.

## 7. Exigences pour le récapitulatif visuel

La page ou le récapitulatif proposé doit, lorsque l’architecture le permet :

1. afficher pour chaque ligne le nom de la création, la variante, la quantité et le statut du prix ;
2. afficher les références visuelles validées avec un texte alternatif pertinent, ou un emplacement réservé explicite si aucune photo n’est disponible ;
3. contenir un identifiant de demande et une URL stable, sans exposer de coordonnées ou d’adresses dans l’URL ;
4. indiquer la date de la sélection et le fait qu’il s’agit d’une demande, pas d’une commande confirmée ;
5. conserver les liens vers les fiches publiques lorsque les médias ne peuvent pas être joints ;
6. éviter l’indexation des pages contenant des données de demande, par exemple avec une directive d’indexation à examiner ;
7. prévoir un contrôle d’accès et une durée de conservation si des données personnelles sont enregistrées ; ces règles restent à définir dans les spécifications futures.

**Limite importante :** un lien vers une page ne joint pas automatiquement ses images à un message WhatsApp. La joignabilité d’une URL et la réception par Vina doivent être prouvées séparément. Aucune photo ANBS’ Créart n’a été fournie ou testée dans cette phase.

## 8. Exigences transverses proposées

- **Mobile et accessibilité :** cibles tactiles suffisantes, navigation clavier, focus visible, erreurs annoncées, textes alternatifs et respect de `prefers-reduced-motion`.
- **Performance :** images responsives et chargements différés lorsque pertinent, sans sacrifier la lisibilité du récapitulatif.
- **Sécurité :** validation des données côté serveur si un serveur existe, minimisation des données, protection de l’administration et aucun secret dans les documents ou l’URL.
- **Fiabilité :** revérifier disponibilité et prix au moment de la demande lorsque le catalogue change ; ne pas présenter un instantané local comme un stock réservé.
- **Sauvegardes/export :** à traiter dans les phases architecture et qualité, sans les promettre ici.
- **SEO :** les fiches publiques peuvent être indexées ; les pages de demande ou d’administration ne doivent pas devenir du contenu public.

Ces exigences sont des propositions de spécification, pas des résultats de tests.

## 9. Critères d’acceptation de la spécification

| Critère | Preuve attendue | Référence |
|---|---|---|
| Ajout de plusieurs créations | Deux lignes distinctes avec leurs choix et quantités | SC-P-01 à SC-P-03 |
| Variantes et quantités | Pas de fusion accidentelle ; bornes et erreurs explicites | SC-P-08 à SC-P-10 |
| Suppression et panier vide | Ligne retirée sans toucher aux autres ; état vide sans bouton de demande | SC-P-06/SC-P-07 |
| Retour au catalogue et réouverture | Les deux créations et leurs choix sont conservés dans le contexte choisi | SC-P-04 |
| Rafraîchissement et persistance | Persistance serveur retrouvée selon l’identifiant/autorisation, avec avertissement si serveur indisponible | SC-P-05/SC-P-14/SC-P-15/SC-P-16 |
| Article indisponible | Alerte et traitement explicite, sans suppression silencieuse | SC-P-11/SC-P-12 |
| Distinction des états | Demande, conversation, échanges humains éventuels, confirmation et paiement ne sont pas confondus | SC-P-17, SC-P-20, SC-P-21 et SC-W-01 à SC-W-07 |
| Références visuelles | Actifs validés ou emplacement réservé honnête ; aucun média annoncé joignable sans preuve | SC-P-19 |
| Administration | Liste et détail reliés à la demande enregistrée ; Vina peut l’annuler ; statuts distincts | SC-P-22 |
| Personnalisation hybride | Formulaire léger + WhatsApp, sans champs ni téléversement présumés | SC-P-25 |

Les scénarios détaillés et leurs résultats attendus sont dans [SCENARIOS_PANIER.md](SCENARIOS_PANIER.md). Tous restent **à exécuter**.

## 10. Arbitrages à soumettre à Vina

Les choix suivants sont actés ou tracés sans effacer l’historique : panier serveur (D-15, confirmé par D-34 ; indication SRC-96 historique), Supabase + PostgreSQL (D-27/SRC-97), Cloud API (D-30) avec click-to-chat/récapitulatif stable D-17 en historique/repli encadré D-42/Q-607, paiement/acompte sur WhatsApp hors site (D-14), Bénin, français et franc CFA confirmés par D-37, catalogue mixte et prix généralement fixes (D-24/D-25).

Les points restant à spécifier sont : champs exacts du formulaire, règles de quantité/prix/suppléments, page stable et médias, recommandation d’enregistrement serveur avant redirection à valider en G2, statuts/annulation, règles d’annulation et informations pratiques. Voir [REGISTRE_QUESTIONS_OUVERTES.md](../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md) et [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md).

Le repli texte + liens reste conditionnel si la page stable ne peut pas être garantie ; il sera vérifié lors de l’implémentation, sans test revendiqué.
