# PARTIE II — Recommandations pour chaque arbitrage

**Version :** 0.8 — transition PARTIE III
**Date :** 25 décembre 2026 (Africa/Lagos) — clarification D-50/SRC-106
**Statut :** **recommandations validées D-33 à D-43 ; G2/G3 validés par D-45/SRC-101 ; prompt 01 autorisé en G4 par D-46/SRC-102 ; sprints 02/03 consolidés pour revue ; PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte par D-50/SRC-106 ; Q-606 ouvert**
**Sources :** [Référentiel global — PARTIE I](../07-synthese/REFERENTIEL_GLOBAL_PARTIE_I.md), [source de vérité des décisions](../07-synthese/DECISIONS_ET_DIRECTIVES.md) et [registre des questions ouvertes](../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md)

> **Autorisation et feu vert tracés.** Le porteur a validé la PARTIE I et le bilan, puis a autorisé la PARTIE II documentaire (**SRC-98/D-32**). Il a ensuite donné son feu vert global aux recommandations (**SRC-99/D-33**) et a précisé CF-01 en faveur du **panier serveur** et CF-04 en faveur du **Bénin, français uniquement, franc CFA**. Les décisions correspondantes sont D-34 à D-43. La méthode de comparaison d’hébergement est validée, mais **le fournisseur final Q-606 reste ouvert**. **D-45/SRC-101 valide G2, G3 et les dates indicatives ; D-46/SRC-102 autorise le prompt Sprint 01 en G4 ; D-47/SRC-103 consolide les sprints 02/03 en documentation pour revue ; D-52/SRC-108, référence proposée, lance le Sprint 01 documentaire pour revue.** L’implémentation n’est pas autorisée ; la PARTIE III documentaire est ouverte par D-50/SRC-106 pour son audit.

> **État courant — transition PARTIE III (D-49/SRC-105 et D-50/SRC-106) :** la PARTIE II est close. La PARTIE III est ouverte pour l’**audit documentaire de l’écosystème et de l’agentique**, avec une portée strictement documentaire. Le gate G6 est limité à cette documentation ; **G5 reste non autorisée**. Q-606 et les autres points ouverts restent tracés. Les formulations antérieures des sections historiques ne représentent pas l’état courant.

## 1. Règle de lecture et de validation

- **Recommandation validée** : orientation approuvée par le porteur le 25 décembre 2026.
- **Cadre validé** : principe approuvé, mais les détails métier, techniques ou de configuration restent à spécifier.
- **Historique conservé** : les décisions antérieures et leurs contradictions restent visibles ; elles ne sont ni effacées ni réécrites silencieusement.
- Toute modification ou nouvelle réponse du porteur devra être consignée avec la date, l’ID et les conséquences ; elle ne sera pas appliquée silencieusement.

## 2. Arbitrages CF-01 à CF-08

### CF-01 — Panier multi-articles au lancement

> **Décision validée : conserver le panier multi-articles au MVP et sa persistance côté serveur, dans la continuité de D-02/D-15.**

- **Motivation :** le porteur a explicitement choisi l’option « conserver le panier serveur » lors de la confirmation CF-01. L’indication historique SRC-96 « sans panier au lancement » n’est pas retenue pour ce périmètre, sans effacer la contradiction ni l’historique.
- **Conséquence :** le MVP conserve les lignes, variantes, quantités et la persistance serveur à spécifier ; les identifiants, autorisations, confidentialité et tests restent à documenter avant toute implémentation.
- **Statut :** **validé — D-34/SRC-99 ; panier serveur conservé.**

### CF-02 — Deux modes d’offre et règles D-24

> **Recommandation validée : présenter deux modes de présentation — « créations disponibles » et « créations personnalisées » — et conserver D-24 comme règles d’article unique, reproductible ou adapté à un client, rattachées à ces modes sans créer une troisième taxonomie.**

- **Motivation :** les deux modes rendent le catalogue compréhensible, tandis que D-24 conserve les règles métier historiques.
- **Conséquence de la décision :** chaque article devra avoir un mode de présentation et une règle/quantité validée par Vina ; les correspondances exactes restent à écrire.
- **Statut :** **validé — D-35/SRC-99 ; correspondances et règles par article à documenter.**

### CF-03 — Formulaire et photo de référence

> **Recommandation validée : conserver un formulaire minimal avec les données réellement utiles et des références facultatives. Ne rendre une photo obligatoire dans aucun cas ; si elle est acceptée, définir avant tout téléversement son consentement, ses formats, son stockage privé, ses droits, sa conservation et sa suppression.**

- **Motivation :** le parcours formulaire léger + WhatsApp est validé, mais les champs exacts et le traitement d’une photo ne sont pas figés. Une photo locale ne peut pas être jointe automatiquement à un simple lien WhatsApp.
- **Conséquence de la décision :** les champs définitifs, le sélecteur simple de lots et le traitement média restent à spécifier avec Vina ; aucune donnée réelle n’est collectée dans cette partie.
- **Statut :** **cadre validé — D-36/SRC-99 ; champs exacts et traitement photo à spécifier.**

### CF-04 — Marché, langue et devise

> **Décision validée : limiter le lancement au Bénin, en français uniquement et en franc CFA, conformément au blueprint et à D-18, comme confirmé par le porteur dans CF-04.**

- **Motivation :** aucune extension multilingue ou multi-devises n’est validée ; l’ouverture possible vers l’Afrique de l’Ouest reste une étude future.
- **Conséquence de la décision :** les contenus et les informations pratiques seront écrits en français avec une seule devise ; tout changement de marché exigera un nouvel arbitrage.
- **Statut :** **validé — D-37/SRC-99 ; Bénin, français uniquement, franc CFA.**

### CF-05 — Suivi financier manuel

> **Recommandation validée : conserver un suivi financier manuel léger hors site, avec uniquement des rubriques validées avec Vina : référence de demande/commande, montant convenu, acompte attendu ou reçu, solde, date, statut et corrections. Aucun paiement en ligne et aucun logiciel comptable complet.**

- **Motivation :** le suivi manuel est conservé dans la consolidation, mais ses règles de calcul, paiements partiels, annulations, corrections, accès et conservation ne sont pas documentés.
- **Conséquence de la décision :** les rubriques et règles seront écrites avec Vina avant toute spécification fonctionnelle définitive ; aucun montant n’est inventé.
- **Statut :** **cadre validé — D-38/SRC-99 ; rubriques et règles à écrire avec Vina.**

### CF-06 — Administration et tâches supplémentaires

> **Recommandation validée : limiter le MVP aux tâches D-26 et aux besoins D-05 — catégories/photos, comptes individuels avec récupération/révocation, listes et détails, statuts, annulation et récapitulatif des ventes validées par Vina. Observer les tâches réelles avant d’ajouter préparation, production, livraison ou CRM.**

- **Motivation :** cela préserve l’administration mobile demandée sans créer un mini-CRM non validé.
- **Conséquence de la décision :** les étiquettes de statuts et les règles des ventes validées restent à confirmer ; les tâches supplémentaires sont séquencées comme évolutions.
- **Statut :** **cadre validé — D-39/SRC-99 ; tâches supplémentaires à observer ou séquencer.**

### CF-07 — Audit d’identité et actifs

> **Recommandation validée : limiter tout audit aux actifs réellement fournis et à leurs droits. Ne pas auditer Marvin Cream Shop et ne reprendre ni son identité ni ses contenus, conformément à D-06. Les trois moodboards génératifs restent des références de recherche, pas des photos produit.**

- **Motivation :** aucun logo, catalogue ou photo produit réel n’est accessible ; un audit ne doit pas supposer l’existence de ces actifs.
- **Conséquence de la décision :** un inventaire des originaux, associations, auteurs, licences et consentements sera établi avant publication.
- **Statut :** **cadre validé — D-40/SRC-99 ; inventaire des actifs réellement fournis à réaliser.**

### CF-08 — Arrêt après PARTIE I et autorisation de PARTIE II

> **Décision validée : enregistrer l’autorisation de la PARTIE II documentaire comme une décision distincte, puis soumettre les trois livrables à validation. Conserver les points encore ouverts, notamment le fournisseur final Q-606 et les détails à spécifier avec Vina.**

- **Motivation :** le porteur a bien validé la PARTIE I et le bilan et a autorisé cette partie documentaire ; cette autorisation ne vaut pas implémentation ni PARTIE III. G2/G3 ont ensuite été validés par D-45/SRC-101, avec les points ouverts conservés.
- **Conséquence :** la traçabilité SRC-98/D-32 est inscrite dans les registres avec sa date et son périmètre ; les décisions D-34 à D-43 sont tracées, sans fermer le fournisseur final Q-606 ni les détails métier.
- **Statut :** **autorisation tracée — D-32/SRC-98 ; G2/G3 et dates indicatives validés par D-45/SRC-101 ; prompt 01 autorisé en G4 par D-46/SRC-102 ; sprints 02/03 documentaires consolidés pour revue par D-47/SRC-103.**

## 3. Arbitrages techniques Q-606 à Q-608

### Q-606 — Fournisseur final d’hébergement

> **Recommandation validée : réaliser une comparaison documentaire des trois options, puis faire un choix final explicite du porteur. La méthode est validée ; aucun fournisseur final n’est choisi à ce stade.**

- **Motivation :** D-31 privilégie Netlify/Vercel pour la comparaison et conserve Cloudflare comme comparateur, mais ne choisit pas le fournisseur final. Les tarifs, quotas, permissions, propriété des comptes et compatibilités doivent être revérifiés avec des sources datées.
- **Conséquence de la décision :** la comparaison couvrira la compatibilité React/Supabase, le rendu, le domaine, les médias, les quotas, les coûts, la portabilité et le transfert des comptes. La formulation « Netlify versel » reste à confirmer.
- **Limite :** la méthode de comparaison est validée par D-41, mais Q-606 n’est pas fermé : le choix du fournisseur final exige une nouvelle décision explicite du porteur.
- **Statut :** **méthode validée — D-41/SRC-99 ; fournisseur final encore ouvert.**

### Q-607 — Cloud API et click-to-chat

> **Recommandation validée : conserver le récapitulatif stable et un parcours initié par une action explicite du client. Garder le click-to-chat D-17 comme repli sans envoi automatique ; utiliser Cloud API D-30 uniquement pour des messages ou médias explicitement autorisés après consentement et configuration.**

- **Motivation :** cette orientation rapproche D-17 et D-30 sans effacer l’historique. Un clic, une requête ou une réponse API acceptée ne prouve ni envoi, ni livraison, ni réception, ni commande confirmée.
- **Conséquence de la décision :** compte, numéro, consentement, jetons, templates, quotas, coûts, webhooks, médias et autorisations de test devront être spécifiés avant toute intégration réelle.
- **Statut :** **cadre validé — D-42/SRC-99 ; configuration et autorisations à spécifier.**

### Q-608 — Tailwind CSS et CSS

> **Recommandation validée : utiliser Tailwind CSS pour les utilitaires de composants et une petite couche CSS pour les tokens globaux, l’accessibilité, le mouvement réduit et les adaptations spécifiques, selon une convention écrite avant toute implémentation.**

- **Motivation :** cette répartition donne une règle lisible au choix D-29 React + TypeScript + Tailwind CSS/CSS sans mélanger arbitrairement deux systèmes.
- **Conséquence de la décision :** la convention et les exceptions seront documentées dans les spécifications ; aucun composant ni code n’est créé maintenant.
- **Statut :** **règle validée — D-43/SRC-99 ; convention à documenter, aucun code.**

## 4. Décisions enregistrées

| ID | Décision enregistrée | Statut courant |
|---|---|---|
| CF-01 | Panier multi-articles persisté côté serveur | **Validé — D-34** |
| CF-02 | Deux modes de présentation reliés aux règles D-24 | **Cadre validé — D-35** |
| CF-03 | Formulaire minimal et références facultatives | **Cadre validé — D-36** |
| CF-04 | Bénin, français uniquement, franc CFA | **Validé — D-37** |
| CF-05 | Suivi financier manuel léger hors site | **Cadre validé — D-38** |
| CF-06 | MVP limité aux tâches D-05/D-26 | **Cadre validé — D-39** |
| CF-07 | Audit limité aux actifs réellement fournis | **Cadre validé — D-40** |
| CF-08 | PARTIE II documentaire uniquement | **Autorisation tracée — D-32/SRC-98** |
| Q-606 | Comparaison des trois options validée | **Méthode validée — D-41 ; fournisseur final ouvert** |
| Q-607 | Récapitulatif stable, action explicite et repli click-to-chat | **Cadre validé — D-42** |
| Q-608 | Tailwind pour les utilitaires et CSS pour les tokens globaux | **Règle validée — D-43** |

Les autres questions historiques restent dans [le registre des questions ouvertes](../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md). Elles ne sont pas résolues par ce document.


## 5. Traçabilité des décisions de la PARTIE II

| Référence | Objet | Source |
|---|---|---|
| D-32 | Autorisation de la PARTIE II documentaire uniquement | SRC-98 |
| D-33 | Feu vert global aux recommandations, avec les précisions CF-01 et CF-04 | SRC-99 |
| D-34 | CF-01 — panier serveur conservé | SRC-99 |
| D-35 | CF-02 — deux modes de présentation et règles D-24 | SRC-99 |
| D-36 | CF-03 — formulaire minimal et photo facultative encadrée | SRC-99 |
| D-37 | CF-04 — Bénin, français uniquement, franc CFA | SRC-99 |
| D-38 | CF-05 — suivi financier manuel hors site | SRC-99 |
| D-39 | CF-06 — administration MVP limitée et tâches à observer | SRC-99 |
| D-40 | CF-07 — audit limité aux actifs réellement fournis | SRC-99 |
| D-41 | Q-606 — méthode de comparaison validée, fournisseur final ouvert | SRC-99 |
| D-42 | Q-607 — articulation Cloud API et click-to-chat | SRC-99 |
| D-43 | Q-608 — règle Tailwind CSS/CSS | SRC-99 |

Ces décisions actualisent les statuts sans effacer les sources et contradictions historiques. La PARTIE II est close par D-49/SRC-105 ; D-50/SRC-106 ouvre la PARTIE III documentaire pour l’audit de l’écosystème et de l’agentique. G5 reste non autorisée.
