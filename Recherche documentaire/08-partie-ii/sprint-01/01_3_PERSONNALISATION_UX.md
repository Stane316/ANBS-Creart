# 01.3 — Personnalisation, lots, UX et accessibilité — Sprint 01

**Version :** 0.1 — proposition documentaire à relire  
**Date :** 26 décembre 2026 (UTC)  
**Statut :** champs, états et critères documentés comme **propositions** ; **aucun champ exact, consentement, parcours ou choix visuel n’est validé ; aucun test exécuté**  
**Décisions appliquées :** D-04, D-13, D-18, D-19, D-21, D-26, D-35, D-36, D-37, D-38, D-39, D-42 et D-43  
**Périmètre :** P2-B05 et P2-B10 ; liens avec P2-B01, P2-B02 et P2-B09

## 1. Principes retenus

- Le parcours reste un formulaire léger suivi d’une reprise WhatsApp ou d’un repli validé.
- La demande est examinée humainement par Vina ; elle n’est pas une commande confirmée.
- Les références sont facultatives et la photo de référence n’est jamais obligatoire.
- Le client peut choisir un lot existant proche ou aucun lot.
- Les informations essentielles ne dépendent ni d’une couleur, ni d’une animation, ni d’une photo.
- T2 — Violet d’Atelier reste une direction préférée, sans palette finale imposée (D-19).
- Tailwind CSS pour les utilitaires et CSS pour les tokens globaux, l’accessibilité et les adaptations est une convention documentaire (D-43), pas une implémentation.

## 2. Champs proposés pour le formulaire

Tous les champs ci-dessous sont des **propositions à valider avec Vina** (Q-107/R-07). Leur présence dans ce tableau ne les rend pas obligatoires ni définitifs.

| Champ proposé | Caractère proposé | Utilité | Condition, limite et responsable |
|---|---|---|---|
| Type de demande | Proposition de champ obligatoire | Distinguer création disponible et personnalisation | À valider par Vina ; ne pas créer de choix non fourni |
| Création ou contexte | Conditionnel | Identifier la pièce concernée ou décrire le besoin | Préremplissage seulement avec une donnée réelle ; Vina |
| Description ou inspiration | Facultatif | Donner du contexte sans imposer une fiche exhaustive | Inviter à ne pas inclure de données personnelles inutiles ; Vina |
| Lot de référence | Facultatif | Montrer un lot existant proche du besoin | Liste simple, choix « aucun lot » possible ; Vina |
| Variante, couleur ou dimensions | Conditionnel | Préciser uniquement les choix réellement proposés | Attributs et formats à valider ; Vina |
| Photo de référence | Facultatif | Apporter un exemple si le client le souhaite | Jamais obligatoire ; consentement, droits, formats, stockage privé et suppression à valider ; Vina/conseil compétent |
| Coordonnées de contact | Minimum nécessaire, à préciser | Permettre la réponse si nécessaire | Champ exact et base de traitement à valider ; aucune coordonnée réelle recopiée ; Vina/conseil compétent |
| Consentement et intention | À définir | Expliquer l’usage des informations et le canal choisi | Formulation et preuve à valider ; aucune formulation juridique inventée ; Vina/conseil compétent |

**Règle de minimisation :** ne demander que ce qui est nécessaire à la demande. Les champs superflus augmentent la friction et le risque de collecte excessive (SRC-49).

## 3. Sélecteur simple de lots

| Élément | Proposition documentaire | Limite |
|---|---|---|
| Source | Uniquement les lots réellement publiés et validés par Vina | Aucun lot fictif dans le dossier |
| Affichage | Nom ou libellé réel, description courte si disponible, lien ou aperçu si autorisé | Aucune image sans manifeste et droits |
| Choix | Un lot proche ou « aucun lot » | Le choix n’engage ni Vina ni le client |
| Effet | Préremplir une indication de contexte, sans figer les prix ou délais | Confirmation humaine requise |
| Recherche | Aucune recherche complète ni filtre avancé | P2-B13 exclu ; pas de favoris ni alertes |
| État vide | Expliquer qu’aucun lot n’est disponible et permettre de poursuivre sans lot | Ne pas bloquer la demande |

## 4. Parcours proposé

1. Le client ouvre **Personnalisation** depuis l’accueil ou une fiche.
2. Il lit que sa demande sera étudiée par Vina et qu’elle ne constitue pas une commande confirmée.
3. Il remplit les champs validés, avec des libellés visibles, des instructions persistantes et une photo facultative.
4. Il peut choisir un lot existant proche ou aucun lot.
5. Il vérifie un récapitulatif des réponses avant toute action de transmission.
6. Il déclenche explicitement la reprise WhatsApp ou utilise un repli validé si le canal est indisponible.
7. Vina étudie la faisabilité, le prix et le délai avant toute confirmation.
8. Aucun clic, aucune ouverture de canal et aucune réponse technique ne sont présentés comme une réception ou une commande confirmée.

La recommandation d’enregistrer la demande côté serveur à la soumission avant redirection reste une spécification à confirmer, puis à implémenter et vérifier seulement après autorisation G5 (Q-205/Q-503). Ce sprint ne réalise aucun de ces mécanismes.

## 5. États UX à documenter

| État | Contenu et action attendus | Message à ne pas produire | Accessibilité / preuve future |
|---|---|---|---|
| Chargement | Message bref et zone stable | Ne pas laisser une page vide sans explication | Statut compréhensible sans dépendre du mouvement |
| Formulaire incomplet | Résumé textuel, erreurs en ligne et focus sur la première erreur | Ne pas se contenter d’une bordure colorée | SRC-41, SRC-42, SRC-44, SRC-51 |
| Saisie conservée | Conserver les valeurs après une erreur récupérable | Ne pas effacer silencieusement la demande | Proposition à tester avec Vina |
| Photo refusée ou non prise en charge | Expliquer la limite et permettre de poursuivre sans image si validé | Ne pas exiger la photo ni prétendre qu’elle a été envoyée | Consentement et repli à valider |
| Lot absent | Proposer de poursuivre sans lot | Ne pas bloquer ni inventer un lot | État vide accessible |
| Réseau ou serveur indisponible | Expliquer l’état et préserver les saisies lorsque possible | Ne pas affirmer que la demande est enregistrée | Aucun test réalisé |
| Demande soumise | Confirmer uniquement l’action réellement effectuée selon le mécanisme validé | Ne pas affirmer la réception par Vina | Distinguer soumission, réception et confirmation |
| WhatsApp annulé ou indisponible | Rester sur une page compréhensible et proposer un repli validé | Ne pas affirmer l’envoi ou la réception | Repli texte + liens conditionnel Q-206 |
| Création devenue indisponible | Nommer l’état et préserver les autres lignes | Ne pas supprimer silencieusement la sélection | Alerte textuelle et action utile |
| Administration vide ou en erreur | Expliquer l’absence de données ou l’échec et proposer une récupération | Ne pas exposer de secret ou de donnée personnelle | Comportement futur à spécifier avec D-26 |

## 6. Responsive et accessibilité — critères documentaires

Cible : **WCAG 2.2 AA** pour les parcours publics et d’administration, avec évaluation automatisée et manuelle future. Aucune conformité n’est revendiquée (Q-602 ; SRC-32 à SRC-34, SRC-40 à SRC-52).

| Critère | Exigence documentaire à conserver | Référence |
|---|---|---|
| Reflow | Contenu utilisable sans perte à 320 pixels CSS de largeur, avec les exceptions applicables | SRC-45 |
| Libellés | Libellé visible et associé ; le texte d’exemple n’est pas le seul libellé | SRC-40, SRC-50 |
| Instructions | Format et règle utiles expliqués de façon persistante près du champ | SRC-40 |
| Groupes | Choix liés regroupés avec une légende lorsque pertinent | SRC-43, SRC-49 |
| Erreurs | Champ identifié en texte, correction proposée si connue et saisie conservée | SRC-41, SRC-42, SRC-51 |
| Focus | Focus clavier visible ; focus placé sur la première erreur après soumission | SRC-44, SRC-51 |
| Statuts | Changements importants annoncés sans déplacement involontaire du focus | SRC-47 |
| Contrastes | Texte courant 4,5:1 et grand texte 3:1 ; composants et états nécessaires 3:1, selon les exceptions applicables | SRC-33, SRC-34 |
| Cibles tactiles | Minimum 24 × 24 pixels CSS pour l’exigence AA de base, avec exceptions ; 44 × 44 pixels n’est pas présenté comme obligation AA de base | SRC-46 |
| Mouvement | Informations et actions disponibles sans animation non essentielle ; respecter `prefers-reduced-motion: reduce` | SRC-48, SRC-52 ; D-13 |
| Médias | Texte alternatif selon le rôle réel de l’image ; aucune information essentielle portée seulement par une photo | SRC-90, SRC-91 |
| Couleur | Aucune information essentielle communiquée par la couleur seule | SRC-32 à SRC-34 |

Ces critères sont des exigences de conception et de future évaluation. Ils ne constituent ni un audit WCAG, ni un test sur téléphone, ni une mesure de performance.

## 7. Direction visuelle et convention CSS — sans validation finale

- T2 — Violet d’Atelier reste la direction préférée ; la palette finale sera comparée avec les photos réelles et la mise en valeur du crochet (D-19, Q-303/Q-304/Q-402).
- Aucune police, palette ou actif n’est déclaré définitivement validé.
- La convention Tailwind CSS/CSS est documentée comme choix D-29/D-43 : utilitaires Tailwind, tokens globaux CSS, accessibilité et adaptations. Aucun fichier de style n’est créé.
- Les états, textes et actions doivent rester compréhensibles avant tout choix graphique final.

## 8. Scénarios de revue proposés, non exécutés

| ID | Scénario de revue documentaire | Résultat attendu |
|---|---|---|
| S01-UX-01 | Demande valide avec champ facultatif vide | Récapitulatif exact et action explicite possible |
| S01-UX-02 | Champ obligatoire manquant | Erreur textuelle, focus et saisie conservée |
| S01-UX-03 | Aucun lot disponible | Demande possible sans lot et message compréhensible |
| S01-UX-04 | Photo de référence refusée | Message honnête et poursuite sans image si validé |
| S01-UX-05 | WhatsApp annulé ou indisponible | Aucune affirmation d’envoi ou de réception |
| S01-UX-06 | Navigation clavier et zoom important | Focus visible, reflow et fonctionnalités conservées |
| S01-UX-07 | `prefers-reduced-motion: reduce` | Formulaire et récapitulatif utilisables sans animation non essentielle |
| S01-UX-08 | Création indisponible dans le récapitulatif | Alerte textuelle et autres lignes conservées |

Ces scénarios ne sont pas des tests applicatifs. Ils pourront servir de base à une future revue avec Vina et, seulement après autorisation, à des tests réels.

## 9. Bilan du sous-sprint 01.3

| Problème | Recommandation choisie | Action documentaire | Écart ou point restant |
|---|---|---|---|
| Champs exacts du formulaire inconnus | Proposer un formulaire minimal sans transformer les propositions en règles validées. | Table des champs, minimisation et responsables. | Vina doit valider les champs, le contact et le consentement. |
| Risque de rendre la photo obligatoire | Maintenir la photo facultative et documenter son traitement conditionnel. | Sections 2, 4 et 5. | Formats, droits, stockage, conservation et suppression à préciser. |
| Le sélecteur de lots pourrait devenir une recherche avancée | Limiter à une liste simple avec choix « aucun lot ». | Section 3 et exclusion explicite de P2-B13. | Lots réels et règles d’affichage à fournir par Vina. |
| Les états UX et l’accessibilité pourraient être supposés acquis | Documenter les états et les critères comme cibles futures. | Sections 5 à 8. | Aucun test, audit ou conformité réalisé. |

**Non réalisé :** maquette définitive, composant, code, formulaire fonctionnel, téléversement, test utilisateur, test mobile, audit WCAG, test WhatsApp, intégration ou déploiement.