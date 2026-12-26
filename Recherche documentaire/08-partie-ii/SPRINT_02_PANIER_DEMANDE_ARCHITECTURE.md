# PARTIE II — Sprint 02 : panier, demande, administration et architecture

**Version :** 0.1 — consolidation documentaire  
**Date :** 25 décembre 2026 (Africa/Lagos)  
**Statut :** **documentation consolidée pour revue — aucun code, schéma SQL, POC ou test réel**  
**Périmètre :** sous-sprints 02.1, 02.2 et 02.3 ; panier serveur, demande, administration mobile et sécurité conceptuelle

## 1. Entrées et limites

Cette consolidation s’appuie sur :

- [Spécification du panier](../02-commande/SPECIFICATION_PANIER.md) ;
- [Scénarios du panier](../02-commande/SCENARIOS_PANIER.md) ;
- [Administration mobile](../04-ux/ADMINISTRATION_MOBILE.md) ;
- [Personnalisation](../04-ux/PERSONNALISATION.md) ;
- [Modèle de données conceptuel](../05-architecture/MODELE_DONNEES.md) ;
- [Sécurité et confidentialité](../05-architecture/SECURITE_CONFIDENTIALITE.md) ;
- [Source de vérité des décisions](../07-synthese/DECISIONS_ET_DIRECTIVES.md).

Les concepts ci-dessous sont des **propositions documentaires**. Ils ne créent ni table, ni endpoint, ni compte, ni intégration. Le panier serveur est validé par D-15/D-34 ; le mécanisme exact de création de la demande avant redirection WhatsApp reste à confirmer/spécifier et toute implémentation exige G5.

## 2. Sous-sprint 02.1 — Panier serveur et modèle de données

### Concepts à conserver

| Concept | Contenu minimal documentaire | Invariant |
|---|---|---|
| Panier | ensemble de lignes persisté côté serveur selon un identifiant opaque et des autorisations | Le stockage local ne remplace pas D-15/D-34 |
| Ligne de panier | création, variante éventuelle, quantité, statut de prix et référence visuelle | Deux variantes restent deux lignes ; une même création/variante peut être fusionnée selon la règle validée |
| Demande | instantané des lignes, références et coordonnées strictement nécessaires | Une demande distincte du panier n’est pas une commande confirmée |
| Média | original stable, associations, droits/consentements et déclinaisons | Aucun média public ou privé n’est supposé disponible |

### Points de conception documentaires

- Conserver les identifiants stables et les instantanés de nom, variante, quantité, prix et média pour que la demande reste compréhensible après archivage.
- Prévoir une clé d’idempotence pour éviter les doublons de soumission, sans implémenter de mécanisme technique ici.
- Séparer publication, disponibilité, réservation et confirmation.
- Ne produire aucun total fictif pour un supplément ou une variante non définie.
- Conserver les règles de quantité et de pièce unique comme points ouverts tant que Vina ne les a pas validés.

**Ponts :** 01.1 fournit les règles métier ; 01.2 fournit les médias ; 02.2 utilise les instantanés pour la demande ; 02.3 applique les permissions ; 03.2 prévoit les exports et sauvegardes.

## 3. Sous-sprint 02.2 — Demande, administration et suivi manuel

### Cycle de vie conceptuel

| État conceptuel | Événement | Ce que l’état prouve | Ce qu’il ne prouve pas |
|---|---|---|---|
| Panier serveur | Ajout ou modification de lignes | Une sélection est persistée selon les règles validées | Une demande transmise ou une commande acceptée |
| Demande initiée | Action explicite « Demander » | L’initiation a été demandée | La réception par Vina |
| Conversation ouverte | WhatsApp ou page de conversation s’ouvre | Un canal peut être ouvert | Un envoi automatique |
| Réception humaine | Vina confirme avoir reçu/examiné la demande | Une preuve humaine peut être consignée | Un paiement ou une livraison |
| Commande confirmée | Vina confirme selon les règles commerciales | Une confirmation humaine est tracée | Un paiement ou une livraison |
| Paiement hors ligne | Vina traite un paiement/acompte sur WhatsApp | Une étape humaine est traitée hors site | Aucun paiement en ligne au MVP |

Les étiquettes exactes et les transitions restent à arbitrer avec Vina (Q-112/Q-115). Aucun statut ne doit être déduit d’un clic, d’une URL ou d’une réponse API.

### Administration mobile proposée

- **Liste :** identifiant lisible, type de demande, statut de base et action « Voir le détail ».
- **Détail :** articles, variantes, quantités, références visuelles validées, coordonnées minimisées, statuts et action d’annulation selon les règles validées.
- **États :** vide, chargement, erreur, hors ligne, permission refusée, demande introuvable et média absent/droits incertains.
- **Accessibilité :** navigation clavier, focus visible, libellés persistants, erreurs textuelles, reflow et mouvement réduit.

### Suivi financier manuel léger

Rubriques propositions à valider avec Vina : montant convenu, acompte, solde, date, statut et correction. Aucun montant réel, paiement en ligne, logiciel comptable complet ou CRM avancé n’est ajouté (D-38/D-39).

**Ponts :** 01.3 fournit les champs et états UX ; 02.1 fournit les instantanés ; 02.3 définit les permissions ; 03.1 traite la transmission WhatsApp ; 03.2 couvre les exports et la conservation.

## 4. Sous-sprint 02.3 — Sécurité et revue architecture

### Matrice des principaux proposée

| Principal | Authentification | Autorisations proposées | Interdictions |
|---|---|---|---|
| Visiteur | Aucune pour le catalogue public | Lire les contenus publics validés | Lire paniers, demandes, comptes ou configurations |
| Propriétaire d’un panier | Session opaque ou compte si validé | Lire/modifier uniquement son panier | Lire le panier d’un autre client |
| Vina, gestionnaire métier | Compte individuel, MFA proposé | Gérer catalogue/photos et lire les demandes selon son rôle | Gérer les secrets techniques sans rôle dédié |
| Administrateur technique | Compte individuel, MFA proposé | Gérer utilisateurs, configuration et sauvegardes selon autorisation | Lire les demandes par défaut |
| Service backend | Identité de service à privilèges limités | Accéder uniquement aux ressources nécessaires | Exposer `service_role` ou toute clé secrète |

### Contrôles documentaires à spécifier avant G5

- Refus par défaut et vérification des permissions à chaque requête.
- Séparation des médias publics du catalogue et des références privées de demande/personnalisation.
- URL signées courtes et expiration pour les médias privés, si cette solution est retenue.
- Comptes individuels, MFA, récupération contrôlée et révocation.
- Journaux minimisés, sans coordonnées complètes, jetons ou contenu sensible.
- Analyse des formalités, bases légales, durées et transferts béninois avant production.

Cette passe ne crée pas `05-architecture/ARCHITECTURE_CIBLE.md` : ce fichier exige une validation humaine explicite séparée.

**Ponts :** 02.1 fournit les objets ; 02.2 fournit les besoins de Vina ; 03.1 conditionne les transferts WhatsApp ; 03.2 couvre sauvegardes, exports et incident.

## 5. Tests futurs reliés — non exécutés

| Famille | Références existantes | Statut |
|---|---|---|
| Panier et persistance | SC-P-01 à SC-P-25, VAL-FONC-01/02/06 | À exécuter après implémentation et autorisation |
| Demande et administration | SC-P-22, ADM-T-04/05, VAL-FONC-03/04 | À exécuter après implémentation et autorisation |
| Sécurité et permissions | SEC-T-01 à SEC-T-08, VAL-SEC-01 à VAL-SEC-06 | À exécuter dans un contexte autorisé |
| Restauration et export | VAL-REST-01/02, SEC-T-06/07 | À exécuter uniquement si autorisé |

Aucun résultat de test n’est revendiqué dans ce document.

## 6. Bilan du sous-sprint

| Problème | Recommandation choisie | Action documentaire réalisée | Écart ou reste à faire |
|---|---|---|---|
| Panier, demande et commande confirmée risquent d’être confondus | Conserver trois concepts distincts et des instantanés | Cycle de vie et invariants consolidés dans le §2.1/§2.2 | Taxonomie et mécanismes techniques à valider |
| La demande issue de WhatsApp doit être visible et annulable | Documenter liste/détail et permissions | Cartographie admin et matrice de rôles proposée | Mécanisme de création serveur à confirmer/spécifier avant G5 |
| Les données privées et médias peuvent être exposés | Séparer publics/privés et appliquer le moindre privilège | Matrice AuthN/AuthZ et contrôles proposés | Tests allow/deny et analyse juridique avant production |
| Le suivi financier doit rester léger | Conserver les rubriques manuelles hors site | Rubriques proposées sans montants | Règles de paiement partiel, annulation et conservation à valider avec Vina |

## 7. Revue demandée

Vina et le porteur sont invités à relire les points ouverts, les rôles, les statuts et le mécanisme de demande. Cette consolidation ne vaut pas validation technique, test ou autorisation d’implémentation.
