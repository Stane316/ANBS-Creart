# TECH_STACK_REFERENCE — ANBS’ Créart

**Version :** 1.0 — référentiel technologique synthétique
**Date :** 26 décembre 2026 (UTC)
**Statut :** référentiel à trois niveaux ; **aucune technologie installée** ; **G5 non autorisée**
**Sources :** [`DECISIONS_ET_DIRECTIVES.md`](../../Recherche%20documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md), [`COUTS_DEPENDENCIES.md`](../../Recherche%20documentaire/05-architecture/COUTS_DEPENDENCIES.md), [`ETUDE_OPTIONS.md`](../../Recherche%20documentaire/05-architecture/ETUDE_OPTIONS.md)

> **Règle de classement.** Une ressource n’entre pas dans ce référentiel
> parce qu’elle est populaire ou innovante. Elle y entre parce qu’elle est
> **décidée**, **utile à un besoin identifié**, ou **exploratoire avec une
> finalité nommée**. Aucune technologie n’est installée par ce document.

## Niveau 1 — Essentielles

Ressources dont le choix est **acté** par une décision du porteur, ou sans
lesquelles le MVP ne peut pas être construit.

| Ressource | Utilité potentielle | Coût ou contraintes connus | Pertinence pour ANBS’ Créart | Conditions d’adoption |
|---|---|---|---|---|
| **React** | Construction de l’interface publique et de l’administration | Aucun coût de licence ; nécessite un outillage de build et une convention de composants | Socle frontend retenu (D-29) ; adapté à un catalogue, un panier et une administration | Choix acté. Bundler et conventions à trancher avant installation |
| **TypeScript** | Typage du code, réduction des erreurs sur les règles métier | Aucun coût ; configuration initiale et discipline de typage | Socle frontend retenu (D-29) ; utile pour les règles de prix, variantes et quantités | Choix acté. Configuration à définir |
| **Tailwind CSS** | Utilitaires de style rapides et cohérents | Aucun coût ; convention d’usage nécessaire | Retenu pour les utilitaires (D-29, D-43) | Choix acté. Convention à documenter |
| **CSS** (couche dédiée) | Tokens globaux, accessibilité, adaptations | Aucun coût ; nécessite une discipline de tokens | Retenu pour les tokens, l’accessibilité et les adaptations (D-43) | Choix acté. Convention à documenter |
| **PostgreSQL** | Base relationnelle du catalogue, du panier et des demandes | Aucun coût de licence ; administration et sauvegardes à organiser | Retenu pour la persistance (D-27) ; modèle relationnel adapté aux variantes, prix et associations | Choix acté. Schéma et migrations à spécifier |
| **Supabase** | Base, authentification et persistance serveur gérées | Free : base 500 Mo, fichiers 1 Go, pause après 1 semaine d’inactivité, pas de sauvegardes automatiques. Pro : à partir de 25 $/mois, base 8 Go, fichiers 100 Go, sauvegardes quotidiennes 7 jours. Team : à partir de 599 $/mois. PITR : 100 $/mois pour 7 jours | Retenu pour base, authentification et persistance (D-27) ; réduit l’exploitation à porter | Choix acté. Compte, région, quotas et coûts à valider avant création |
| **WhatsApp Cloud API** | Transmission de la demande avec récapitulatif fiable | Nécessite compte, numéro, consentement, jetons, webhooks, quotas et coûts ; fenêtres et templates à respecter | Canal retenu (D-30) ; adapté au parcours de commande personnalisée | Choix acté. **Q-607 ouvert** : configuration et consentement à documenter avant toute intégration |
| **Git** | Versionnement du code et de la documentation | Aucun coût | Déjà en place ; indispensable à la traçabilité | En place. Branche de travail existante |
| **Dépôt distant GitHub** | Hébergement du dépôt et revue | Offre gratuite pour dépôts publics et privés selon les conditions en vigueur | Dépôt `Stane316/ANBS-Creart` déjà configuré | En place. Ne pas pousser vers `main` sans autorisation |

## Niveau 2 — Utiles

Ressources qui répondent à un besoin identifié du MVP, mais dont le choix
n’est pas encore acté ou dont la configuration reste ouverte.

| Ressource | Utilité potentielle | Coût ou contraintes connus | Pertinence pour ANBS’ Créart | Conditions d’adoption |
|---|---|---|---|---|
| **Supabase Storage** | Stockage des originaux et déclinaisons d’images | Inclus dans les quotas Supabase ; les sauvegardes de base ne couvrent pas les objets Storage | Nécessaire pour les photos produit et les références de personnalisation | Choisir buckets public/privé, signatures, limites de taille et export |
| **Supabase Auth** | Authentification de l’administration | Inclus ; MAU inclus selon l’offre | Nécessaire pour les comptes individuels et la récupération (D-26) | Matrice des rôles, récupération, révocation et MFA à définir |
| **Row Level Security (RLS)** | Autorisations fines côté base | Aucun coût ; complexité de conception et de test | Nécessaire pour séparer public et privé, panier et demandes | Politique allow/deny à spécifier et tester |
| **Stockage objet compatible S3** | Alternative ou complément pour les médias | Coût par Go-mois et par opération ; egress variable selon le fournisseur | Utile si les médias dépassent les quotas ou si la portabilité est recherchée | Comparer avec Supabase Storage ; vérifier export et compatibilité |
| **Cloudflare R2** | Stockage objet avec egress gratuit affiché | Free : 10 Go-mois/mois. Standard : 0,015 $/Go-mois (changelog) ou 0,0185 $/Go-mois (page tarifaire) — divergence à confirmer. Opérations facturées | Comparateur identifié (D-31) ; pertinent pour les originaux | Comparaison datée avant choix ; confirmer le tarif applicable au compte |
| **Netlify** | Hébergement statique et edge | Offres gratuites et payantes selon les conditions en vigueur ; quotas à vérifier | Privilégié pour le benchmark (D-31) | **Q-606 ouvert** ; benchmark actualisé puis arbitrage |
| **Vercel** | Hébergement statique et edge | Offres gratuites et payantes selon les conditions en vigueur ; quotas à vérifier | Privilégié pour le benchmark (D-31) | **Q-606 ouvert** ; benchmark actualisé puis arbitrage |
| **Cloudflare Pages/Workers** | Hébergement statique et fonctions edge | Requêtes statiques gratuites et illimitées affichées ; Workers Free 100 000 requêtes/jour ; Workers Paid minimum 5 $/mois | Comparateur identifié (D-31) ; pertinent si fonctions edge nécessaires | Comparaison datée avant choix |
| **Domaine `.bj`** | Nom de domaine de la marque | Tarif non retenu ; enregistrement via registraire accrédité ; renouvellement, transfert et restitution des accès à chiffrer | Nécessaire pour la mise en production | Devis registraire accrédité ; propriété et transfert documentés |
| **Outils de mesure de performance** (Lighthouse, Core Web Vitals) | Mesurer LCP, INP, CLS et les poids de page | Aucun coût pour Lighthouse ; mesure terrain nécessitant un service autorisé | Cibles de performance (Q-601) | Mesure de laboratoire datée ; terrain seulement si service autorisé |
| **Outils d’audit d’accessibilité** | Détecter les écarts WCAG 2.2 AA | Aucun coût pour les outils automatisés ; revue manuelle indispensable | Cible WCAG 2.2 AA (Q-602) | Revue automatisée **et** manuelle ; aucune conformité déduite d’un score |
| **Migrations de schéma versionnées** | Reproduire et faire évoluer le schéma PostgreSQL | Aucun coût de licence ; discipline de versioning | Nécessaire pour un schéma maintenable et une restauration fiable | Outil à choisir ; migrations commitées et rejouables |

## Niveau 3 — Exploratoires

Ressources à examiner seulement si une finalité est démontrée, avec un
cadre d’évaluation et une autorisation.

| Ressource | Utilité potentielle | Coût ou contraintes connus | Pertinence pour ANBS’ Créart | Conditions d’adoption |
|---|---|---|---|---|
| **Rendu 3D** | Mise en valeur interactive des créations | Coût de production et de performance ; valeur non démontrée | Optionnelle et non imposée (D-13) | Réexaminer seulement si valeur réelle et budget démontrés |
| **Assistants documentaires à validation humaine** | Relecture, classement, résumé de documents | Nécessite un cadre de données, de permissions et d’évaluation | Usages PI3-A-01, PI3-A-02, PI3-A-06 identifiés comme défendables | Commencer par des données locales et une validation humaine ; aucune action autonome |
| **Assistants sur les demandes réelles** | Triage et structuration d’une demande | Données personnelles, confidentialité, Cloud API, autorisation G5 | Usage PI3-A-04 conditionnel | Cadre explicite, permissions, analyse de confidentialité et autorisation G5 |
| **Assistance à l’administration mobile** | Résumé et recherche dans l’administration | Comptes, rôles, données privées, journalisation | Usage PI3-A-05 conditionnel | Cadre explicite et autorisation G5 |
| **Brouillons de contenus et textes alternatifs** | Accélérer la préparation des contenus | Nécessite des données produit validées et des droits documentés | Usage PI3-A-03 futur | Validation humaine systématique ; aucune publication automatique |
| **Multilingue** | Ouverture à d’autres marchés | Hors périmètre actuel | Non retenu (D-18, D-37) | Nouvel arbitrage explicite requis |
| **Multi-devises** | Affichage dans d’autres devises | Hors périmètre actuel | Non retenu (D-18, D-37) | Nouvel arbitrage explicite requis |
| **Paiement en ligne** | Encaissement sur le site | **Exclu en aucun cas au MVP** | Non retenu (D-14) | Nouvelle décision explicite et règles validées |
| **Module de livraison automatisé** | Calcul de zones et de frais | Hors périmètre | Non retenu ; livraison manuelle par Vina | Nouvel arbitrage explicite requis |
| **Outils de suivi complexe** | CRM, suivi commercial avancé | Coût et complexité inutiles au MVP | Non retenu (D-13) | Observation de Vina puis arbitrage |
| **Shopify** | Commerce géré | Abonnement et frais de transaction ; adaptation du parcours WhatsApp nécessaire | **Exclu** (D-28) | Aucune adoption prévue |
| **WordPress** | CMS auto-hébergé | Maintenance, extensions, sauvegardes base + fichiers | **Exclu** (D-28) | Aucune adoption prévue |
| **Documents Digital Experience** | Référentiels de conception | Non applicable au périmètre actuel | **Mis de côté** (D-20) | Réutilisation seulement sur demande explicite |

## Choix techniques non tranchés

Ces éléments ne sont **ni décidés ni documentés** dans le corpus. Ils ne
doivent pas être choisis par défaut.

| Choix | Pourquoi il faut l’arbitrer |
|---|---|
| Bundler et outillage de build | Conditionne l’installation et la performance |
| Framework de test unitaire et d’intégration | Conditionne la stratégie de validation |
| Framework de test bout en bout | Conditionne les parcours critiques |
| Lint et formatage | Conditionne la qualité du code |
| Gestion d’état et récupération de données | Conditionne le panier serveur et la synchronisation |
| Routage | Conditionne l’arborescence et le SEO |
| Gestion des variables d’environnement | Conditionne les secrets et la configuration |
| Outil de migration de schéma | Conditionne la maintenabilité et la restauration |

Chacun fait l’objet d’une recommandation motivée, puis d’une validation
humaine avant installation.

## Règles d’adoption

1. Une ressource n’est adoptée que si elle répond à un besoin identifié du MVP.
2. Une ressource populaire ou innovante n’entre pas par défaut.
3. Chaque adoption vérifie : licence, coût, quotas, portabilité, sortie de service.
4. Chaque adoption vérifie la compatibilité avec les décisions D-27 à D-31.
5. Aucune ressource n’est installée sans autorisation G5.
6. Aucune ressource n’est ajoutée si elle contredit une exclusion actée (D-14, D-28).

## Ce que ce document ne fait pas

- Il n’installe aucune technologie.
- Il ne choisit aucun fournisseur d’hébergement final.
- Il ne tranche aucun choix technique non documenté.
- Il ne vaut pas autorisation G5.

## Sources

- [`DECISIONS_ET_DIRECTIVES.md`](../../Recherche%20documentaire/07-synthese/DECISIONS_ET_DIRECTIVES.md) — décisions D-27 à D-31 et §3.
- [`COUTS_DEPENDENCIES.md`](../../Recherche%20documentaire/05-architecture/COUTS_DEPENDENCIES.md) — coûts, quotas, dépendances.
- [`ETUDE_OPTIONS.md`](../../Recherche%20documentaire/05-architecture/ETUDE_OPTIONS.md) — familles d’architecture comparées.
- [`AUDIT_ECOSYSTEME_ET_AGENTIQUE.md`](../../Recherche%20documentaire/09-partie-iii/AUDIT_ECOSYSTEME_ET_AGENTIQUE.md) — usages agentiques et garde-fous.
- [`EXIGENCES_MVP.md`](../../Recherche%20documentaire/07-synthese/EXIGENCES_MVP.md) — périmètre MVP.
