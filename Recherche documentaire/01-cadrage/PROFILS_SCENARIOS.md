# Profils et scénarios — ANBS’ Créart

**Version :** 0.4 — scénarios actualisés avec SRC-95/SRC-97 — réconciliation PARTIE II  
**Date :** 25 décembre 2026  
**Statut :** brouillon actualisé avec les directives ; à valider avec Vina lors de l’implémentation, aucun test réalisé  
**Phase :** 1 — cadrage métier, publics et actifs ; scénarios SC-02/SC-05 reliés à la phase 2


> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL (D-27), React + TypeScript + Tailwind CSS/CSS (D-29) et WhatsApp Cloud API (D-30) ; Shopify et WordPress sont exclus (D-28) ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare reste un comparateur (D-31). Les formulations historiques « Supabase piste principale », « Cloud API non retenu » et les options Shopify/WordPress restent tracées comme historique. Q-606 reste ouvert pour le fournisseur final ; Q-607 et Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier. Cette note ne vaut ni code, test, compte, intégration, déploiement ni implémentation ; la PARTIE II documentaire est autorisée par D-32/SRC-98.

## 1. Parties prenantes et profils de travail

| Profil | Besoin principal | Statut de la connaissance |
|---|---|---|
| Vina, porteuse de la marque | Créer, présenter, vendre, personnaliser et gérer catégories, photos, prix et demandes depuis son téléphone | Rôle et priorités consolidés ; comptes, taxonomie et règles détaillées à confirmer (D-26) |
| Visiteur | Comprendre la marque et découvrir les créations sans engagement immédiat | Profil déduit du blueprint, à confronter aux usages réels |
| Client intéressé par une pièce disponible | Examiner photos, prix, caractéristiques, variantes et disponibilité | Profil fourni, règles commerciales à confirmer |
| Client souhaitant une personnalisation | Décrire un besoin et recevoir une réponse sur faisabilité, prix et délai | Profil fourni ; formulaire et échanges à préciser |
| Administrateur technique éventuel | Maintenir les accès et la configuration sans se confondre avec la gestion quotidienne | Rôle éventuel, non confirmé |

Le marché prioritaire est le Bénin selon les documents. Les usages mobiles, les connexions et les habitudes de contact seront à étudier avec des sources locales et une validation terrain ; aucune statistique n’est supposée.

## 2. Scénarios clients

### SC-01 — Découvrir la marque

1. Le visiteur arrive sur le site depuis un téléphone.
2. Il comprend rapidement qu’ANBS’ Créart présente des créations artisanales au crochet.
3. Il accède au catalogue ou à une sélection sans traverser une animation obligatoire.
4. Il ouvre une fiche pour examiner les photos et les informations utiles.

**Résultat attendu :** comprendre l’offre et savoir où poursuivre.  
**Statut :** scénario de travail, non testé.

### SC-02 — Sélectionner plusieurs créations et demander

1. Le client consulte plusieurs fiches.
2. Il ajoute plusieurs articles au panier, avec leurs variantes ou options lorsque celles-ci existent.
3. Il revient au catalogue sans perdre inutilement sa sélection.
4. Il modifie les quantités ou choix lorsque cela est pertinent, ou retire un article.
5. Il ouvre le récapitulatif et vérifie les noms, photos et choix.
6. Il transmet une demande globale avec récapitulatif stable via Cloud API retenu D-30 ; click-to-chat D-17 reste historique/repli encadré D-42/Q-607, sans envoi automatique présumé.
7. Vina reçoit une sélection compréhensible et confirme humainement les modalités.

**Résultat attendu :** une demande globale, sans contact séparé pour chaque article, et sans confondre demande et commande confirmée.  
**Statut :** récapitulatif stable et persistance serveur selon D-15, panier serveur confirmé par D-34 ; Supabase + PostgreSQL retenu D-27/SRC-97 et Cloud API D-30 avec click-to-chat D-17 comme repli encadré D-42/Q-607. Variantes exactes et enregistrement avant transmission (recommandation technique à valider en G2) restent à spécifier ; les tests restent à exécuter après autorisation explicite.

### SC-03 — Demander une création personnalisée

1. Le client accède à la présentation des créations personnalisées.
2. Il comprend ce qui peut être personnalisé et ce qui doit être discuté.
3. Il remplit un formulaire minimal avec les données utiles et des références facultatives, puis peut choisir un lot existant proche ou aucun lot ; les champs définitifs restent à valider.
4. Il poursuit la discussion via WhatsApp.
5. Vina étudie la faisabilité, le prix et le délai avant de confirmer.

**Résultat attendu :** une demande structurée sans formulaire inutilement complexe.  
**Statut :** parcours hybride validé (D-04) avec transmission encadrée par D-42 ; champs exacts, formats et traitement restent ouverts Q-107/R-07.

## 3. Scénarios d’administration

### SC-04 — Modifier une création depuis le téléphone

1. Vina se connecte avec un compte individuel et une récupération/révocation documentée ; Supabase Auth est retenu avec Supabase + PostgreSQL D-27/SRC-97, sans configuration testée.
2. Elle consulte la liste des créations.
3. Elle ajoute ou modifie une fiche.
4. Elle gère les catégories et ajoute, remplace ou organise les photos/vidéos avec originaux et droits/consentements.
5. Elle renseigne prix généralement fixes/visibles, suppléments à définir, masquage, variantes et disponibilité selon les règles validées (D-25).
6. Elle vérifie le rendu public sur mobile.

**Résultat attendu :** une mise à jour autonome et fiable.  
**Statut :** besoin fourni ; tâches exactes et fréquence à confirmer avec Vina.

### SC-05 — Consulter une demande

1. Vina ouvre la liste des demandes dans l’administration.
2. Elle consulte le détail d’une demande.
3. Elle retrouve les articles, variantes, quantités, références visuelles et statuts distincts, et peut annuler la demande.
4. Elle reprend l’échange avec le client via le canal validé.

**Résultat attendu :** identifier rapidement toute la sélection sans ambiguïté.  
**Statut :** liste/détail validés (D-05/D-26) ; la demande doit apparaître et être annulable. La création serveur avant redirection est une recommandation technique à valider en G2 ; implémentation/vérification seulement après autorisation explicite ; aucun statut automatique déduit du clic.

## 4. Carte des tâches d’administration à valider

| Tâche | Fréquence actuelle | Besoin ou proposition | Validation |
|---|---|---|---|
| Se connecter et récupérer son accès | Inconnue | Comptes individuels, récupération/révocation documentées | Exigence D-26 ; propriété/transfert à confirmer |
| Consulter et ajouter/modifier une création | Inconnue | Gestion mobile du catalogue | Priorité administrative exprimée |
| Gérer les catégories et photos | Inconnue | Ajout/suppression contrôlée, archivage/réattribution, originaux et droits/consentements | Exigence D-26 ; taxonomie à définir |
| Modifier prix, variantes et disponibilité | Inconnue | Prix fixes/visibles, suppléments à définir et masquage possible | D-25 ; règles à confirmer |
| Consulter, annuler et suivre la liste/détail des demandes | Inconnue | Liste/détail, statuts distincts et annulation | D-05/D-26 ; taxonomie à spécifier |
| Changer les statuts des demandes | Inconnue | Demande/réception/confirmation et commandes lancées/en cours/annulées | Exigence D-26 ; étiquettes à confirmer |
| Gérer les catégories et contenus de marque | Inconnue | À cadrer selon le catalogue | Ouvert |

La fréquence ne doit pas être estimée sans observation. Un test avec Vina sur un vrai téléphone sera nécessaire avant de valider l’ergonomie.

## 5. Réponses métier reçues pendant la phase 1

- Le catalogue est unique, reproductible et adapté à un client (D-24) ; les règles et quantités par article restent à confirmer.
- Les prix sont généralement fixes et visibles, avec suppléments possibles et masquage par Vina (D-25) ; les règles de calcul restent à documenter.
- Paiement/acompte sont gérés par Vina sur WhatsApp hors site (D-14), livraison manuellement (Q-109) ; réservation, remise, annulation et informations pratiques restent à préciser.
- La priorité administrative exprimée dans le cadrage est le catalogue et les photos.

## 6. Questions encore à poser pendant l’atelier phase 1

1. Quel volume et quelles catégories sont prêts à publier, et quelles règles et quantités s’appliquent à chaque article unique, reproductible ou adapté ?
2. Quelles règles de prix fixes, suppléments et masquage s’appliquent, et quelles variantes utiles doivent réellement être gérées ?
3. Quelles règles de réservation/annulation, de paiement/acompte sur WhatsApp, de remise, de livraison et de retour s’appliquent manuellement ?
4. Quels champs Vina utilise-t-elle réellement pour qualifier une demande personnalisée ?
5. Quelles autres tâches Vina fait-elle sur son téléphone, et quelles étiquettes de demande/réception/confirmation et de commandes sont utiles ?
6. Qui d’autre que Vina doit pouvoir administrer le site ?

## 7. Critères de validation des scénarios

- Chaque scénario a un résultat métier explicite.
- Les étapes dépendant d’une règle commerciale inconnue sont marquées comme telles.
- Aucun test utilisateur ou test sur téléphone n’est affirmé sans preuve.
- Les scénarios SC-02 et SC-05 restent liés à la phase 2 pour la faisabilité technique de la transmission visuelle.
