# Modèle de données proposé — ANBS’ Créart

**Version :** 0.6 — directives SRC-95/SRC-97 — réconciliation PARTIE II  
**Date :** 25 décembre 2026  
**Statut :** modèle conceptuel actualisé avec les directives ; aucun schéma SQL, développement ou test réalisé  
**Dépendances :** directives D-13 à D-26/SRC-95 ; règles R-01 à R-11 et questions restantes suivies dans le registre des questions

> Ce document décrit des concepts et des invariants, pas une base de données définitive. Les noms de tables, types et statuts sont des propositions. Ils ne valent pas choix de PostgreSQL, de CMS ou de fournisseur. Aucun secret, numéro réel ou donnée personnelle n’est inclus.

> **Directive SRC-95 historique :** le panier doit être persisté côté serveur (D-15), Supabase était la piste principale pour la base et l’authentification (D-16), le catalogue est mixte unique/reproductible/adapté (D-24), les prix sont généralement fixes avec suppléments à définir (D-25), et les médias peuvent inclure photos et vidéos avec droits/consentements.
> **Directive SRC-97 actuelle :** Supabase + PostgreSQL est retenu D-27, React + TypeScript + Tailwind CSS/CSS D-29, Cloud API D-30 ; Shopify et WordPress sont exclus D-28. Les anciennes mentions de panier local ou de prix sur devis ci-dessous sont des hypothèses initiales. Voir [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md).

## 1. Principes directeurs

1. **Un produit n’est pas une variante.** Une création peut avoir plusieurs variantes réellement proposées ; une variante sans attribut validé n’est pas inventée (Q-103/R-03).
2. **Un panier n’est pas une demande.** Le panier doit être persisté côté serveur (D-15) ; une demande est un enregistrement distinct.
3. **Une demande n’est pas une commande confirmée.** Ouverture WhatsApp, envoi, réception, confirmation et paiement restent distincts ; un échange de devis éventuel reste séparé si les règles le nécessitent.
4. **Une ligne de demande conserve un instantané.** Si un produit est ensuite renommé ou archivé, la demande historique doit rester compréhensible.
5. **Un média a un original stable et des déclinaisons.** Les photos et vidéos ont un original stable et un manifeste ; les URL publiques ne sont pas la seule référence durable.
6. **Les données personnelles sont séparées des contenus publics.** Coordonnées, références de personnalisation et journaux d’administration ne sont pas exposés dans le catalogue.
7. **Les exports couvrent les données et leurs relations.** Un CSV de produits seul ne suffit pas pour restaurer photos/vidéos, catégories, droits et demandes.

## 2. Vue d’ensemble relationnelle proposée

```text
category 1 ─── * category_product * ─── 1 product
product 1 ─── * product_variant
product 1 ─── * media_use * ─── 1 media
media 1 ─── * media_derivative

cart 1 ─── * cart_line * ─── 1 product_variant
request 1 ─── * request_item * ─── 1 product_variant
request 1 ─── * request_contact
request 1 ─── * request_reference_media * ─── 1 media

admin_user * ─── * role * ─── * permission
admin_user 1 ─── * audit_event
setting 1 ─── * setting_version
```

Les flèches représentent des relations conceptuelles. Les identifiants sont des propositions stables, indépendants des URL et des identifiants techniques du fournisseur.

## 3. Entités et champs minimaux

### 3.1 Catalogue et taxonomie

| Entité proposée | Champs minimaux | Règles et limites |
|---|---|---|
| `category` | `id`, `slug`, `name`, `description`, `status`, `created_at`, `updated_at` | Slug unique et lisible ; les catégories réelles sont Q-101/R-01, pas des catégories déduites des moodboards |
| `category_product` | `category_id`, `product_id` | Clé primaire composite proposée ; une création peut appartenir à plusieurs catégories si Vina le valide |
| `product` | `id`, `slug`, `name`, `description`, `offer_type`, `status`, `price_model`, `base_price_minor`, `currency`, `created_at`, `updated_at`, `archived_at` | `offer_type` mixte unique/reproductible/adapté ; prix généralement fixe avec suppléments à définir, jamais de zéro implicite ; devise franc CFA selon D-18 ; affichage/masquage admin à contrôler |
| `product_variant` | `id`, `product_id`, `sku`, `status`, `price_delta_minor`, `created_at`, `updated_at`, `archived_at` | `sku` facultatif et unique si utilisé ; les bornes de disponibilité dépendent de R-04/R-05 |
| `variant_attribute` | `id`, `key`, `name` | Attributs réels seulement : couleur, taille, dimensions ou autre, après Q-103 |
| `variant_value` | `id`, `attribute_id`, `label` | Valeur rattachée à un attribut, pas une couleur supposée à partir d’une image |
| `product_variant_value` | `product_variant_id`, `variant_value_id` | Clé composite proposée ; permet des variantes avec plusieurs attributs sans tout enfermer dans du texte libre |

**Principe D-24 validé ; libellés techniques proposés, non validés :** `unique`, `reproducible`, `personalizable`. Une création peut changer de type ou de règles sans supprimer ses demandes historiques. La disponibilité, la publication et la réservation sont des concepts séparés.

### 3.2 Média et droits

| Entité proposée | Champs minimaux | Règles et limites |
|---|---|---|
| `media` | `id`, `original_object_key`, `original_format`, `original_bytes`, `width`, `height`, `sha256`, `source_author`, `rights_status`, `rights_document_ref`, `alt_text`, `status`, `created_at`, `updated_at` | L’original est conservé ; la clé d’objet est interne et ne contient pas de donnée personnelle inutile ; les droits et l’association ne sont pas présumés |
| `media_derivative` | `id`, `media_id`, `format`, `width`, `height`, `object_key`, `bytes`, `sha256`, `created_at` | Déclinaisons WebP/AVIF/JPEG ou autres seulement après mesure ; elles peuvent être régénérées depuis l’original |
| `media_use` | `id`, `media_id`, `product_id`, `product_variant_id`, `role`, `sort_order`, `created_at` | Relation explicite produit/variante et rôle (`carte`, `galerie`, `détail`) ; ne pas laisser une association implicite dans une URL |
| `request_reference_media` | `id`, `request_id`, `media_id`, `purpose`, `access_status`, `rights_or_consent_ref`, `created_at` | Référence de personnalisation potentiellement privée ; contrôle d’accès et autorisation à valider, pas publication automatique |

Le registre des droits suit les besoins de la phase 3 : auteur, source, licence ou permission, usage prévu, texte alternatif réel et statut. Les moodboards génératifs ne sont pas des photos produit et ne doivent pas alimenter ce catalogue.

### 3.3 Panier

| Entité proposée | Champs minimaux | Règles et limites |
|---|---|---|
| `cart` | `id`, `owner_session_ref`, `status`, `version`, `created_at`, `expires_at`, `updated_at` | Panier serveur requis (D-15) : référence opaque aléatoire, pas de secret dans l’URL ou les journaux ; durée de conservation à définir |
| `cart_line` | `id`, `cart_id`, `product_id`, `product_variant_id`, `line_key`, `quantity`, `price_status`, `price_snapshot_minor`, `currency`, `added_at` | Quantité entière positive ; `line_key` composé pour éviter les doublons, y compris avec variante nulle ; prix fixe/supplément à définir, jamais de total inventé |

**Règle de fusion proposée :** deux ajouts de la même création et de la même variante peuvent fusionner en augmentant la quantité ; deux variantes restent deux lignes. La règle exacte de quantité pour une pièce unique reste conditionnée à R-04.

**Contrainte SQL à examiner :** une contrainte `UNIQUE` avec une colonne nullable peut avoir une sémantique particulière selon la base. Une clé `line_key` calculée ou une contrainte applicative+base doit être testée ; les expressions `CHECK` PostgreSQL peuvent aussi être satisfaites par `NULL` (SRC-74). Aucun schéma n’est fourni ici.

### 3.4 Demande et instantané

| Entité proposée | Champs minimaux | Règles et limites |
|---|---|---|
| `request` | `id`, `cart_id`, `kind`, `status`, `source`, `idempotency_key`, `created_at`, `updated_at`, `retention_expires_at` | `kind` = catalogue ou personnalisation à confirmer ; `source` distingue formulaire, import manuel WhatsApp ou autre ; `cart_id` peut être nul pour une demande sans panier ; `idempotency_key` évite les doublons |
| `request_item` | `id`, `request_id`, `product_id`, `product_variant_id`, `product_name_snapshot`, `variant_label_snapshot`, `quantity`, `price_status_snapshot`, `price_snapshot_minor`, `currency` | Instantané au moment de la demande ; les identifiants restent stables après archivage et les libellés restent lisibles |
| `request_item_media` | `id`, `request_item_id`, `media_id`, `alt_text_snapshot`, `sort_order` | Conserve les références visuelles utilisées dans la demande, sans exposer les originaux publics si la demande est privée |
| `request_contact` | `request_id`, `name`, `phone`, `email`, `address`, `lawful_basis`, `evidence_ref`, `created_at`, `updated_at` | Champs seulement si nécessaires et validés ; aucune donnée de carte ou identifiant national par défaut |
| `request_status_event` | `id`, `request_id`, `from_status`, `to_status`, `actor_ref`, `occurred_at`, `note_ref` | Traçabilité proposée ; les statuts avancés ne sont ajoutés que si Q-112 les justifie |

**Statuts techniques à arbitrer (Q-112/D-26) :** les propositions initiales `new`, `in_discussion`, `awaiting_information`, `accepted`, `refused`, `cancelled`, `completed` ne sont pas validées. La taxonomie doit distinguer demande, réception, confirmation humaine, commandes en cours/annulées et ventes validées ; un état de devis éventuel n’est ajouté que si les règles le nécessitent. Une transition `accepted` doit correspondre à une confirmation humaine, jamais à un simple clic WhatsApp.

### 3.5 Paramètres, utilisateurs et journal

| Entité proposée | Champs minimaux | Règles et limites |
|---|---|---|
| `setting` | `key`, `value_type`, `scope`, `effective_from`, `effective_to`, `version`, `updated_by`, `updated_at` | Paramètres de marque, devise, libellés, activation WhatsApp et rétention ; pas de secret dans `value` |
| `setting_version` | `id`, `setting_key`, `payload`, `version`, `effective_from`, `created_by`, `created_at` | Historique proposé pour retrouver une configuration ; payload versionné et exportable |
| `admin_user` | `id`, `email`, `status`, `mfa_status`, `created_at`, `updated_at` | Le mot de passe ou la clé n’est jamais stocké ici ; MFA et récupération à définir |
| `role` / `permission` / `role_permission` | identifiants, `key`, `label`, association | Rôles et permissions séparés de l’authentification ; matrice à valider avec Q-110/R-10 |
| `audit_event` | `id`, `actor_ref`, `action`, `entity_type`, `entity_id`, `occurred_at`, `request_ref_hash` | Journal minimisé, sans copier les coordonnées ou les contenus sensibles dans le message |

## 4. Classification des données

| Classe | Exemples | Visibilité proposée | Export et conservation |
|---|---|---|---|
| Publique | Produits publiés, catégories, descriptions, photos/vidéos validées, textes alternatifs | Tout visiteur | Export catalogue lisible ; droits/consentements et association dans le manifeste |
| Privée client | Panier serveur, coordonnées, description de personnalisation, références photos/vidéos | Propriétaire autorisé et Vina selon les rôles | Export contrôlé, minimisé ; durée à définir |
| Confidentielle administration | Comptes, rôles, journaux, configurations et accès de secours | Administrateurs technique et Vina selon permissions | Export sécurisé séparé ; jamais de secrets dans les documents |
| Externe | Messages WhatsApp et métadonnées du fournisseur | Selon le fournisseur et le consentement | Analyse contrat, sous-traitance, transfert et sortie avant intégration |

## 5. Invariants métier et transitions

| Invariant | Règle proposée | Preuve future à tester |
|---|---|---|
| IN-01 | Publication ≠ disponibilité ≠ réservation | Une fiche publiée n’est pas nécessairement disponible ou réservée |
| IN-02 | Une variante obligatoire doit être choisie | Aucun ajout sans variante si R-03 l’exige |
| IN-03 | Quantité positive et bornes validées | Entier positif ; borne unique seulement si R-04 le confirme |
| IN-04 | Prix fixes/suppléments ne produisent pas de total fictif | Prix et suppléments selon la règle validée ; masquage admin possible, jamais de total inventé |
| IN-05 | Une demande ne devient pas commande par un clic | Transition vers confirmation par acteur humain et événement tracés |
| IN-06 | Les lignes de demande restent lisibles après archivage produit | Instantanés de nom, variante, quantité et média conservés |
| IN-07 | Les doublons de soumission sont évités | Même `idempotency_key` ne crée qu’une demande |
| IN-08 | Les médias privés ne deviennent pas publics par association | Bucket/permission et URL signée refusent l’accès non autorisé |
| IN-09 | Les suppressions respectent les droits et la rétention | Archivage plutôt que suppression si historique requis ; purge selon politique validée |
| IN-10 | Les exports conservent les relations | Comptages et associations vérifiés après réimport |

## 6. Exportabilité et changement de produit

| Données | Format de sortie proposé | Points à ne pas perdre |
|---|---|---|
| Produits, catégories, variantes | CSV/JSON relationnel + dump si base relationnelle | Identifiants stables, slugs, relations catégories/produits/variantes, prix et statuts |
| Originaux et déclinaisons | Fichiers binaires + manifeste JSON/CSV | Clé d’objet, empreinte, dimensions, format, auteur/droits, associations et rôles |
| Panier | Export seulement si nécessaire et autorisé | Panier transitoire ; ne pas migrer des données personnelles inutiles |
| Demandes | JSON/CSV structurée + instantanés, accès restreint | Coordonnées minimisées, lignes, références, statuts, dates, preuves de confirmation |
| Paramètres et rôles | Export versionné et sécurisé | Configuration sans secrets ; comptes recréés avec nouveau processus d’authentification |
| Journal et preuves | Export d’audit minimisé | Événements nécessaires, sans copies inutiles de données personnelles |

### Exemple de manifeste média — fictif

```json
{
  "media_id": "media_exemple_001",
  "original_object_key": "originals/media_exemple_001.jpg",
  "sha256": "empreinte_fictive_a_remplacer",
  "product_id": "prod_exemple_001",
  "product_variant_id": null,
  "rights_status": "a_verifier",
  "derivatives": [
    {"format": "webp", "width": 640, "object_key": "derivatives/media_exemple_001_640.webp"}
  ]
}
```

La valeur `empreinte_fictive_a_remplacer` est volontairement fictive : aucun hash réel n’a été calculé. Le manifeste réel doit contenir les empreintes et les droits réels.

## 7. Processus de migration proposé — non exécuté et soumis à autorisation

1. Geler les écritures ou définir une fenêtre de synchronisation.
2. Exporter base/contenus, originaux, déclinaisons, manifestes et droits.
3. Contrôler les comptages, les empreintes et les associations avant import.
4. Importer dans le contexte de restauration explicitement autorisé et régénérer les déclinaisons.
5. Vérifier catalogue public, panier, demande, permissions et restauration.
6. Faire valider par Vina puis transférer le domaine si nécessaire.
7. Pour Shopify, conserver l’ancienne boutique et ses fiches produits publiques jusqu’à la fin de l’import, comme le décrit SRC-60 ; pour les autres fournisseurs, conserver un service accessible pendant la période de reprise si nécessaire.

Aucun export, import, test de restauration ou changement DNS n’a été réalisé.

## 8. Questions à trancher

- Q-103/R-03 : quels attributs et variantes existent réellement ?
- Q-104/R-04 et Q-105/R-05 : quelles règles de quantité, disponibilité et réservation ?
- Q-107/R-07 : champs minimaux, références facultatives et sélecteur simple de lots à spécifier.
- Q-110/R-10 : quels rôles, administrateurs et procédure de récupération ?
- Q-204/Q-502 : panier serveur validé (D-15, confirmé par D-34) ; Supabase + PostgreSQL retenu D-27/SRC-97.
- Q-205 : comment créer ou récupérer une demande issue de WhatsApp ?
- Q-112/Q-115 : statuts et récapitulatif des ventes validées à spécifier (D-26).
- Q-113/Q-304/Q-307 : quels médias, associations et droits ?

## 9. Sources techniques

- Panier et demandes : D-02 à D-05 et [SPECIFICATION_PANIER.md](../02-commande/SPECIFICATION_PANIER.md) ; scénarios SC-P-01 à SC-P-25 restent à exécuter.
- Médias et droits : [STRATEGIE_MEDIAS.md](../03-marque/STRATEGIE_MEDIAS.md) et Q-113/Q-304/Q-307.
- Contraintes PostgreSQL : SRC-74 ; dumps et restauration : SRC-75.
- Export Shopify : SRC-60 ; export WordPress : SRC-66/SRC-67.
- Stockage et permissions Supabase : SRC-62/SRC-63 ; compatibilité R2 : SRC-69.
- Confidentialité béninoise : SRC-55/SRC-56, détails dans [SECURITE_CONFIDENTIALITE.md](SECURITE_CONFIDENTIALITE.md).
