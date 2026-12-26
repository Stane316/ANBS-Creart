# TECHNICAL_BASELINE — ANBS’ Créart

**Version :** 1.0 — consolidation opérationnelle
**Date :** 26 décembre 2026 (UTC)
**Statut :** socle technique documentaire ; **aucun code, aucun schéma SQL, aucune configuration** ; **G5 non autorisée**
**Sources :** [`ETUDE_OPTIONS.md`](../../Recherche%20documentaire/05-architecture/ETUDE_OPTIONS.md), [`MODELE_DONNEES.md`](../../Recherche%20documentaire/05-architecture/MODELE_DONNEES.md), [`SECURITE_CONFIDENTIALITE.md`](../../Recherche%20documentaire/05-architecture/SECURITE_CONFIDENTIALITE.md), [`COUTS_DEPENDENCIES.md`](../../Recherche%20documentaire/05-architecture/COUTS_DEPENDENCIES.md)

> **Limite essentielle.** Ce document consolide des **choix documentaires**.
> Aucun service n’est installé, configuré ou testé. `ARCHITECTURE_CIBLE.md`
> reste **absent** et ne doit pas être créé sans validation humaine explicite.

## 1. Stack retenue

| Couche | Choix | Référence | État |
|---|---|---|---|
| Frontend | **React + TypeScript** | D-29 | Choix validé, non implémenté |
| Styling | **Tailwind CSS** pour les utilitaires, **CSS** pour les tokens globaux, l’accessibilité et les adaptations | D-29, D-43 | Règle validée, convention à documenter |
| Base de données | **PostgreSQL** | D-27 | Choix validé, non configuré |
| Backend, authentification, persistance serveur | **Supabase** | D-27 | Choix validé, non configuré |
| Intégration demande | **WhatsApp Cloud API** | D-30 | Choix validé, non configuré |
| Repli transmission | **Click-to-chat** avec texte prérempli et récapitulatif stable | D-17, D-42 | Historique et repli encadré |
| Hébergement | **Netlify/Vercel** privilégiés pour le benchmark, **Cloudflare** comparateur | D-31, D-41 | **Fournisseur final ouvert (Q-606)** |
| Exclusions | **Shopify et WordPress** exclus | D-28 | Validé |

### Choix techniques non tranchés

Ces éléments ne figurent pas dans les décisions et ne doivent pas être
déduits d’une popularité :

- Bundler et outillage de build.
- Framework de test unitaire et d’intégration.
- Framework de test bout en bout.
- Lint et formatage.
- Gestion d’état et récupération de données côté client.
- Routage.
- Gestion des variables d’environnement.
- Outil de migration de schéma.

Chacun nécessite une recommandation motivée puis une validation humaine.

## 2. Modèle de données conceptuel

Le modèle est **conceptuel**. Les noms de tables, types et statuts sont des
propositions. **Aucun schéma SQL n’a été créé.**

### Entités conceptuelles

| Entité | Rôle | Remarques |
|---|---|---|
| Catégories | Classement du catalogue | Taxonomie réelle à valider ; privilégier l’archivage ou la réattribution plutôt que la suppression destructrice |
| Produits | Créations du catalogue | Règle unique / reproductible / adapté ; quantité disponible par article |
| Variantes | Options utiles par article | À limiter à celles qui ont une utilité réelle pour le prix, les photos ou la disponibilité |
| Médias | Photos et vidéos | Original stable, déclinaisons, manifeste, associations, droits |
| Panier | Sélection multi-articles | Persisté côté serveur, identifiant opaque, autorisations, instantanés de prix et de disponibilité |
| Demandes | Demandes de personnalisation | Privées, visibles et annulables par Vina ; création serveur avant redirection à confirmer |
| Commandes | Ventes confirmées | Distinctes des demandes ; seules les ventes validées alimentent le récapitulatif |
| Événements d’audit | Traçabilité minimisée | Pas de copie de données sensibles dans les journaux |

### Principes

- Identifiants stables.
- Séparation **public / privé**.
- Instantanés de prix et de disponibilité dans le panier.
- Aucun stock générique.
- Aucun total fictif pour un supplément non défini.

## 3. Sécurité et confidentialité

### Exigences actées

| Exigence | Détail |
|---|---|
| Authentification | Comptes individuels, récupération documentée, révocation |
| Autorisations | Contrôles **côté serveur**, moindre privilège, refus par défaut |
| Médias | Publics et privés **séparés** ; stockage privé pour les références de personnalisation |
| Secrets | Aucun `service_role` ni clé secrète exposée côté client |
| Données | Minimisation ; demandes et références personnelles privées |
| Journaux | Événements minimisés, sans copie de données sensibles |
| Conservation | Durées à définir avec le conseil compétent |

### Points ouverts

| Référence | Point | Responsable |
|---|---|---|
| Q-505 | Formalités APDP, base légale, durées de conservation, contrats, transferts | Vina / conseil compétent |
| Q-110 | Personnes administratrices, propriété et transfert des accès | Porteur / Vina |
| Q-604 | Périmètre complet des sauvegardes, rétention, RPO/RTO | Porteur / prestataire |

> **Aucun secret, mot de passe, jeton, clé privée ou donnée personnelle
> réelle** ne doit être inscrit dans le code, les documents, les exports ou
> les preuves. Cette analyse ne constitue pas un avis juridique.

## 4. Infrastructure et coûts

### Modèle de coût à utiliser

```text
coût mensuel = abonnement
             + calcul par projet
             + stockage de base et objets
             + egress et opérations
             + domaine/DNS
             + sauvegardes et exports
             + applications et messagerie
             + maintenance et support

coût de sortie = export + transfert + réimport + tests + temps de maintenance
```

### Repères tarifaires datés

Les montants ci-dessous sont des **relevés datés du 25 décembre 2026**, pas
des devis. Ils sont en USD ; taxes, frais locaux et conversion en franc CFA
ne sont pas inclus.

| Élément | Repère |
|---|---|
| Supabase Free | 0 $/mois ; base 500 Mo ; fichiers 1 Go ; pause après 1 semaine d’inactivité ; pas de sauvegardes automatiques |
| Supabase Pro | À partir de 25 $/mois ; base 8 Go ; fichiers 100 Go ; sauvegardes quotidiennes 7 jours |
| Supabase Team | À partir de 599 $/mois ; sauvegardes quotidiennes 14 jours |
| Supabase PITR | 100 $/mois pour 7 jours de rétention |
| Domaine personnalisé Supabase | 10 $/domaine/mois/projet sur Pro/Team |
| Cloudflare R2 Free | 10 Go-mois/mois ; egress gratuit |
| Cloudflare R2 Standard | 0,015 $/Go-mois (tarif actuel du changelog) ou 0,0185 $/Go-mois (tarif affiché) — divergence à confirmer |
| Cloudflare Workers Paid | Minimum 5 $/mois/compte |
| Domaine `.bj` | **Aucun montant retenu** — devis registraire accrédité obligatoire |

> **Aucun budget n’est validé.** Aucun plafond mensuel n’a été demandé par le
> porteur. Les coûts restent à revérifier avant production.

### Sauvegardes

- **Base et originaux** sont une exigence actée.
- Recommandation complémentaire : inclure déclinaisons, manifestes, droits et permissions.
- Les sauvegardes de base Supabase **ne contiennent pas les objets Storage**.
- Le Free ne doit pas être présenté comme une solution de sauvegarde complète.
- Aucun export ni test de restauration n’a été réalisé.

### Quotas à surveiller

Taille de base, stockage des originaux et déclinaisons, egress, MAU Auth,
requêtes Workers/Pages, opérations R2, rétention des sauvegardes, taille des
fichiers téléversés, journaux et rétention, domaine et DNS.

## 5. Hébergement et propriété

- Netlify/Vercel sont privilégiés pour le benchmark ; Cloudflare reste un comparateur.
- **Le fournisseur final n’est pas choisi (Q-606).**
- La méthode de comparaison est validée (D-41) : compatibilités, quotas, coûts, portabilité, propriété des comptes.
- Le porteur mettra en place puis remettra les accès à Vina si un fournisseur est retenu.
- La procédure de propriété et de transfert reste à définir.
- Aucun compte, domaine, quota ou coût contractuel n’est validé.

## 6. Points ouverts techniques

| Référence | Point | Responsable |
|---|---|---|
| Q-501 | Niveau d’architecture et d’autonomie | Porteur |
| Q-502 / Q-204 | Identifiant, autorisations, confidentialité et synchronisation du panier serveur | À spécifier |
| Q-503 / Q-205 | Enregistrement fiable de la demande avant redirection WhatsApp | Vina / porteur |
| Q-504 | Budget mensuel, plafond, devise, taxes | Porteur |
| Q-505 | Analyse juridique applicable | Vina / conseil compétent |
| Q-506 | Tests d’export, restauration, permissions et intégration autorisés | Porteur |
| Q-601 | Budgets de performance et conditions de mesure | Vina / porteur |
| Q-603 | Environnements, comptes et données fictives autorisés | Porteur |
| Q-604 | Sauvegardes, rétention, RPO/RTO | Porteur / prestataire |
| Q-605 | Observabilité, alertes, rétention | Porteur / prestataire |
| Q-606 | Fournisseur d’hébergement final | Porteur |
| Q-607 | Configuration Cloud API | Vina / porteur |
| Q-608 | Convention Tailwind CSS / CSS à documenter | À documenter |

## 7. Ce que ce document ne fait pas

- Il ne crée pas d’architecture cible.
- Il ne crée pas de schéma SQL.
- Il ne choisit pas de fournisseur d’hébergement.
- Il ne configure aucun service.
- Il ne revendique aucune mesure, aucun test ni aucune conformité.

## 8. Sources

- [`ETUDE_OPTIONS.md`](../../Recherche%20documentaire/05-architecture/ETUDE_OPTIONS.md) — familles d’architecture comparées.
- [`MODELE_DONNEES.md`](../../Recherche%20documentaire/05-architecture/MODELE_DONNEES.md) — modèle conceptuel.
- [`SECURITE_CONFIDENTIALITE.md`](../../Recherche%20documentaire/05-architecture/SECURITE_CONFIDENTIALITE.md) — sécurité et confidentialité.
- [`COUTS_DEPENDENCIES.md`](../../Recherche%20documentaire/05-architecture/COUTS_DEPENDENCIES.md) — coûts, quotas, dépendances.
- [`SPECIFICATION_PANIER.md`](../../Recherche%20documentaire/02-commande/SPECIFICATION_PANIER.md) — panier.
- [`ETUDE_WHATSAPP.md`](../../Recherche%20documentaire/02-commande/ETUDE_WHATSAPP.md) — WhatsApp.
- [`DECISIONS_ET_DIRECTIVES.md`](../../Recherche%20documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md) — source de vérité.
