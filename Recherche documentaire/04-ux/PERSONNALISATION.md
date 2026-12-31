# Personnalisation — formulaire léger et WhatsApp

**Version :** 0.7 — Sprint 01 documentaire à relire
**Date :** 26 décembre 2026 (UTC)
**Phase :** 4 — architecture de l’information et UX ; actualisation Sprint 01
**Statut :** spécifications actualisées avec SRC-95 ; parcours validé ; champs exacts et enregistrement à spécifier ; dossier Sprint 01 à relire
**Périmètre :** choix du parcours, champs, accessibilité, aperçu des données et repli
**Livrable Sprint 01 :** [01_3_PERSONNALISATION_UX.md](../08-partie-ii/sprint-01/01_3_PERSONNALISATION_UX.md)


> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL (D-27), React + TypeScript + Tailwind CSS/CSS (D-29) et WhatsApp Cloud API (D-30) ; Shopify et WordPress sont exclus (D-28) ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare reste un comparateur (D-31). Les formulations historiques « Supabase piste principale », « Cloud API non retenu » et les options Shopify/WordPress restent tracées comme historique. Q-606 reste ouvert pour le fournisseur final ; Q-607 et Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier. Cette note ne vaut ni code, test, compte, intégration, déploiement ni implémentation ; la PARTIE II documentaire est autorisée par D-32/SRC-98.

## 1. Ce qui est validé et ce qui reste ouvert

| Élément | Statut | Conséquence |
|---|---|---|
| D-04 | Parcours formulaire léger + WhatsApp validé | Conserver une combinaison des deux canaux comme base de travail |
| Q-107 / R-07 | Formulaire minimal, données utiles et références facultatives actés ; champs exacts ouverts | Ajouter un sélecteur simple de lots existants, avec choix du plus proche ou aucun choix ; ne pas figer les formats/téléversements |
| D-17 / D-42 / Q-206 | Récapitulatif stable et action explicite actés ; Cloud API D-30 après consentement/configuration et click-to-chat D-17 comme repli ; repli texte + liens conditionnel | Ne pas promettre d’envoi automatique d’images ; page stable à spécifier |
| Q-205 | La demande doit apparaître dans l’administration et pouvoir être annulée | Recommandation technique à valider en G2 : création serveur à la soumission avant redirection, puis implémentation/vérification après autorisation ; aucun statut déduit du clic |
| Q-401 / Q-402 | Réserves historiques ; T2 préféré mais actifs/palette finaux ouverts | Ne pas transformer cette spécification en choix visuel définitif |

## 2. Comparaison des parcours proposés

| Option | Structure | Apport potentiel | Risque et limite | Statut |
|---|---|---|---|---|
| A — Formulaire guidé puis WhatsApp | Le site structure la demande, puis le client active la reprise sur WhatsApp | Réponses vérifiables, formulation accessible et contexte pour Vina | Champs et transmission à valider ; pas d’envoi automatique présumé | **Proposition alignée avec D-04** |
| B — WhatsApp guidé puis formulaire de synthèse | La conversation guide d’abord le besoin, puis un récapitulatif est composé sur le site | Peut convenir à un client déjà à l’aise avec WhatsApp | Dépendance au canal ; aucun formulaire natif WhatsApp garanti ; traçabilité et accessibilité à vérifier | **Alternative non validée** |
| C — Formulaire seul | Le site collecte la demande sans reprise WhatsApp | Simple à structurer | Non aligné avec le parcours hybride validé par D-04 | **Hors périmètre du parcours principal, sans décision de remplacement** |

**Directive SRC-97 et cadre D-42 :** l’option A reste alignée avec D-04 et le récapitulatif stable ; Cloud API est retenu D-30 pour WhatsApp, tandis que click-to-chat D-17 reste historique/repli encadré D-42/Q-607, sans envoi automatique présumé. L’ordre exact et les champs seront spécifiés avec Vina. Supabase + PostgreSQL est retenu pour la persistance D-27/SRC-97, sans architecture implémentée.

## 3. Champs proposés pour le formulaire léger

Tous les champs ci-dessous sont des **propositions à valider avec Vina** (Q-107/R-07). Ils ne constituent pas une liste définitive.

| Champ proposé | Caractère proposé | Utilité | Condition et limite |
|---|---|---|---|
| Type de demande | Obligatoire si validé | Distinguer création disponible et personnalisation | Ne pas confondre les deux parcours |
| Création ou contexte | Obligatoire si applicable | Identifier la pièce ou le besoin | Préremplir seulement avec une donnée réelle |
| Variante, couleur ou dimensions | Conditionnel | Préciser les choix réellement proposés | Uniquement si Vina confirme ces attributs |
| Description ou inspiration | Facultatif | Donner du contexte à Vina | Inviter à ne pas inclure de données personnelles inutiles |
| Photo de référence | Facultatif et conditionnel | Apporter un exemple si utile | Formats, limites, droits et traitement à valider ; aucun téléversement promis |
| Coordonnées de contact | Minimum nécessaire | Permettre la réponse si nécessaire | Ne pas demander d’informations supplémentaires sans utilité démontrée |
| Consentement et intention | À définir avec Vina | Expliquer l’usage des informations et le canal choisi | Ne pas inventer une formulation juridique béninoise |

**Principe de minimisation :** ne demander que ce qui est nécessaire à la demande. Le tutoriel W3C recommande de ne demander que les informations requises pour terminer la transaction ; les champs superflus augmentent le risque d’abandon ([SRC-49](https://www.w3.org/WAI/tutorials/forms/)).

## 4. Comportement accessible du formulaire

| Besoin | Spécification proposée | Source |
|---|---|---|
| Libellés | Libellé visible et associé à chaque champ ; ne pas utiliser le texte d’exemple comme unique libellé | W3C Labels or Instructions SRC-40 et Labeling Controls SRC-50 |
| Instructions | Expliquer le format ou la règle utile avant ou près du champ, de façon persistante | SRC-40 |
| Groupes | Regrouper les choix liés avec une légende lorsqu’ils forment un ensemble | W3C Forms Tutorial SRC-49 et Info and Relationships SRC-43 |
| Erreurs | Identifier le champ en erreur en texte et proposer une correction connue | Error Identification SRC-41 et Error Suggestion SRC-42 |
| Résumé des erreurs | Placer un résumé en haut du formulaire avec des liens vers les champs | W3C User Notification SRC-51 |
| Focus | Placer le focus sur la première erreur et rendre tout focus visible | Focus Visible SRC-44 et User Notification SRC-51 |
| Saisies | Conserver les valeurs saisies après une erreur | Proposition UX à tester |
| Statuts | Annoncer les changements importants sans voler le focus | Messages de statut SRC-47 |
| Temps | Ne pas imposer de limite de temps sans justification et possibilité d’adaptation | W3C Forms Tutorial SRC-49 |

**Règle proposée :** ne pas soumettre automatiquement le formulaire après chaque champ. Le client relit son récapitulatif et déclenche explicitement l’action de reprise.

## 5. Aperçu avant la reprise WhatsApp

Avant de quitter la page, le client doit voir :

1. le type de demande et la création ou le contexte ;
2. les choix et informations réellement saisis ;
3. les photos de référence uniquement si leur traitement est validé ;
4. les coordonnées strictement nécessaires ;
5. l’explication que Vina devra confirmer faisabilité, prix et délai ;
6. l’action que le client doit effectuer pour transmettre ou discuter.

**Limite WhatsApp :** un clic ou une URL ne prouve ni l’envoi automatique d’images, ni la réception par Vina. Le repli texte + liens reste conditionnel si la page stable est indisponible (Q-206). La demande doit être enregistrée et annulable dans l’administration ; la création serveur avant redirection est une recommandation technique à valider en G2. Voir `../02-commande/ETUDE_WHATSAPP.md`.

## 6. Si l’option WhatsApp guidée est choisie

- Définir manuellement les questions et leur ordre avec Vina ; ne pas supposer qu’un formulaire natif existe dans WhatsApp.
- Fournir un repli sur le site si le canal est indisponible ou si le partage est annulé.
- Ne pas promettre la réception d’une photo ou d’un fichier sans preuve technique et consentement.
- Faire vérifier comment la demande sera enregistrée dans la liste et le détail de l’administration (Q-205).

## 7. Traçabilité dans l’administration

| Besoin | Spécification proposée | Statut |
|---|---|---|
| Liste des demandes | Permettre à Vina de repérer chaque demande et de distinguer demande/réception/confirmation | D-05/D-26 ; étiquettes exactes Q-112 à spécifier |
| Détail | Retrouver type de demande, création, choix, quantités, références visuelles et possibilité d’annulation | Besoin acté D-26 ; enregistrement à implémenter/vérifier |
| Demande issue d’un clic | Ne pas déduire une réception du clic ; vérifier la création serveur avant redirection | Q-205 partielle ; recommandation à valider en G2, puis à implémenter/tester après autorisation |
| Données personnelles | Minimiser les champs et définir conservation, accès et export en phase 5 | Hors périmètre de cette spécification UX |

## 8. Scénarios de test proposés, non exécutés

| ID | Scénario | Résultat attendu |
|---|---|---|
| PER-T-01 | Demande valide avec champ facultatif vide | Récapitulatif exact et action explicite possible |
| PER-T-02 | Champ obligatoire manquant | Erreur textuelle, focus et saisie conservée |
| PER-T-03 | Format de dimensions invalide | Suggestion de correction compréhensible |
| PER-T-04 | Photo de référence refusée ou non prise en charge | Message honnête et possibilité de poursuivre sans image si validé |
| PER-T-05 | Partage WhatsApp annulé | Aucune affirmation d’envoi ou de réception |
| PER-T-06 | Navigation clavier et `prefers-reduced-motion: reduce` | Formulaire utilisable sans animation non essentielle |
| PER-T-07 | Soumission suivie d’une redirection WhatsApp | Demande visible et annulable dans l’administration si la recommandation serveur est implémentée ; aucun statut de réception déduit du clic |

Les tests viendront après spécification et implémentation (D-22) ; aucun environnement fictif séparé n’est présumé. Comptes réels ou intégrations restent soumis à autorisation explicite.

## 9. Sources et non-réalisé

- D-04, Q-107/R-07, Q-205 et Q-206 dans `../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md`.
- Phase 2 : [ETUDE_WHATSAPP.md](../02-commande/ETUDE_WHATSAPP.md) et [SPECIFICATION_PANIER.md](../02-commande/SPECIFICATION_PANIER.md).
- W3C : SRC-40 à SRC-51 ; MDN : SRC-52 ; [registre des sources](../00-pilotage/REGISTRE_SOURCES.md) pour les dates et les limites de lecture.
- Autorisation de phase 4 : D-10 et SRC-53, sans clôture automatique de la phase 2 ; T2 est la direction préférée (D-19), mais palette et actifs finaux restent ouverts.

**Non réalisé :** atelier de validation des champs, test utilisateur, test WhatsApp, téléversement réel, développement, stack complète, POC ou déploiement.
