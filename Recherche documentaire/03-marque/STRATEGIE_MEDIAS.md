# Stratégie médias et photographique — ANBS’ Créart

**Version :** 0.5 — manifeste Sprint 01 à relire
**Date :** 26 décembre 2026 (UTC)
**Phase :** 3 — direction photo, narration, optimisation et droits ; actualisation Sprint 01
**Statut :** propositions de travail ; manifeste partiel préparé ; originaux à conserver et droits/consentements photos/vidéos à inventorier ; aucun audit réel
**Dépendance :** inventaire des actifs et transmission des vraies photos par Vina
**Manifeste détaillé :** [01_2_MANIFESTE_MEDIAS.md](../08-partie-ii/sprint-01/01_2_MANIFESTE_MEDIAS.md)

> **Limite centrale.** Le blueprint indique que de nombreuses photos existent, mais aucun fichier photo ANBS’ Créart n’était accessible avant cette phase. Les trois moodboards génératifs de [TERRITOIRES_CREATIFS.md](TERRITOIRES_CREATIFS.md) ne sont pas des photos de création et ne doivent pas alimenter le catalogue. Aucun droit photographique n’a été vérifié.


> **Note SRC-97 :** le statut courant retient Supabase + PostgreSQL (D-27), React + TypeScript + Tailwind CSS/CSS (D-29) et WhatsApp Cloud API (D-30) ; Shopify et WordPress sont exclus (D-28) ; Netlify/Vercel sont privilégiés pour le benchmark et Cloudflare reste un comparateur (D-31). Les formulations historiques « Supabase piste principale », « Cloud API non retenu » et les options Shopify/WordPress restent tracées comme historique. Q-606 reste ouvert pour le fournisseur final ; Q-607 et Q-608 sont encadrés par D-42/D-43, avec leurs détails à spécifier. Cette note ne vaut ni code, test, compte, intégration, déploiement ni implémentation ; la PARTIE II documentaire est autorisée par D-32/SRC-98.

## 1. État des actifs et classification

| Élément | Classification | Conséquence |
|---|---|---|
| Existence de nombreuses photos | **Information fournie** par le blueprint, non vérifiée | Demander les fichiers, leur association et leurs droits. |
| Absence de fichiers photo accessibles avant la phase 3 | **Observation** de l’inventaire | Aucun audit de netteté, cadrage, résolution ou association image/produit n’a pu être fait. |
| Trois images génératives de moodboards | **Actifs de recherche créés en phase 3** | Références visuelles uniquement ; ne pas les présenter comme créations ou preuves de couleur. |
| Logo et documents Digital Experience | Logo non transmis ; documents Digital Experience mis de côté pour le périmètre actuel (D-20) | Aucune réutilisation ou adaptation d’identité n’a été réalisée ; pas de nouvelle demande de documents sans directive explicite |
| Correspondance photo / création / variante | **Question Q-113 et Q-307** | Ne pas associer aucune image à un produit sur une supposition. |
| Droits, auteur, source et autorisations | **Questions ouvertes** | Ne pas publier ou partager une image dont la provenance est incertaine. |

L’inventaire détaillé reste dans [l’inventaire des actifs](../01-cadrage/INVENTAIRE_ACTIFS.md).

## 2. Direction photographique proposée

**Proposition de narration :** « fil → geste → pièce → usage ». Elle doit être adaptée aux images réellement disponibles et ne raconte pas une histoire personnelle de Vina sans son accord.

| Besoin de contenu | Cadrage proposé | Usage prévu | Preuve à collecter |
|---|---|---|---|
| Voir la pièce entière | Vue de face, silhouette complète, fond neutre | Carte catalogue et ouverture de fiche | Création, variante, auteur et droits validés par Vina. |
| Comprendre le crochet | Gros plan sur les points, les finitions ou le dos | Détail de fiche et confirmation de la matière | Photo réelle, cadrage et droit d’usage. |
| Percevoir les dimensions | Vue avec repères ou informations de dimensions validées | Aide à la projection du client | Dimensions réelles fournies par Vina ; ne pas inventer de mesure. |
| Comparer les variantes | Mêmes conditions pour deux couleurs ou deux modèles | Choix d’une variante | Correspondance exacte avec chaque variante. |
| Montrer le rendu porté | Photo de la pièce portée si pertinent | Projection et contexte | Autorisation des personnes reconnaissables et contexte juridique à vérifier. |
| Montrer les finitions | Vue de dos, bord ou assemblage | Qualité du détail | Photo réelle et association validée. |
| Illustrer une personnalisation | Référence de couleur, inspiration ou exemple autorisé | Demande personnalisée | Consentement et droit d’utilisation de la référence. |

Ces prises de vue sont des **besoins potentiels**, pas une affirmation que tous les produits ou usages existent. Q-307 demande à Vina quelles photos manquent et quelles prises de vue elle peut réaliser.

## 3. Registre minimal d’un média

Chaque média réel (photo ou vidéo) devra avoir une fiche avant utilisation :

| Champ | Règle proposée |
|---|---|
| Identifiant stable | Nom de fichier sans donnée personnelle inutile. |
| Création et variante | Identifiant ou nom validé par Vina ; aucune association supposée. |
| Source et auteur | Origine et personne ayant produit ou fourni l’image. |
| Droits et consentement | Permission, licence, restriction, autorisation des personnes reconnaissables et consentement documenté avant publication. |
| Usage prévu | Miniature, fiche, galerie, réseaux ou demande. |
| Technique | Dimensions, format, poids en octets et déclinaisons produites. |
| Contenu accessible | Texte alternatif décrivant le contenu réel, pas une invention. |
| Statut | À trier, à associer, à retoucher, prêt ou refusé. |

Les moodboards génératifs seront suivis séparément comme références de recherche, avec leur chemin et leur statut « non produit / non validé ».

## 4. Pourquoi une photo de crochet nécessite plusieurs dimensions et formats

Prenons l’exemple hypothétique d’un **bonnet au crochet beige** dans le catalogue ANBS’ Créart. Ce bonnet n’est pas un actif fourni ; l’exemple sert uniquement à expliquer le principe.

- Sur une carte de catalogue, le bonnet peut être affiché en petite vignette.
- Sur sa fiche mobile, il peut occuper une largeur plus grande.
- Sur un écran dense, une même largeur CSS peut demander une version plus haute définition.
- Un cadrage vertical peut être utile sur mobile alors qu’un cadrage large convient à un ordinateur de bureau.
- Un gros plan peut montrer les points qu’une vignette ne permet pas de distinguer.

Un **seul fichier énorme** peut alourdir le téléchargement mobile sans améliorer la vignette. Un **seul fichier minuscule** peut sembler flou sur une fiche grande ou un écran dense. Un **seul cadrage** peut couper le bonnet ou rendre les points illisibles. Plusieurs dimensions et, lorsque pertinent, plusieurs formats permettent d’adapter le poids, la netteté et le cadrage au contexte.

| Exemple de contexte — **non validé** | Largeur de travail illustrative | Format à comparer |
|---|---:|---|
| Vignette de catalogue | 320 px | WebP avec repli JPEG à comparer |
| Fiche mobile | 640 px | WebP avec repli JPEG à comparer |
| Détail sur écran dense | 1 280 px | AVIF ou WebP avec repli JPEG à comparer |
| Cadrage vertical mobile | 480 × 640 px | Cadrage distinct, format à comparer |

Ces nombres illustrent seulement le principe. Les largeurs réelles devront être déduites de l’emplacement dans la page, de la densité d’écran et des tests, pas choisies arbitrairement.

### Mécanismes HTML documentés

| Mécanisme | Rôle | Exemple d’application proposé |
|---|---|---|
| `srcset` | Proposer plusieurs largeurs ou densités à choisir par le navigateur. | Fournir des versions du bonnet à différentes largeurs plutôt qu’un seul fichier. |
| `sizes` | Indiquer la largeur d’emplacement prévue dans la mise en page. | Distinguer une vignette de catalogue d’une image de fiche occupant toute la largeur. |
| `<picture>` et `<source>` | Faire de la direction artistique ou proposer des formats avec repli. | Choisir un cadrage vertical sur mobile et un cadrage large sur ordinateur de bureau. |
| `type` sur `<source>` | Permettre au navigateur de sélectionner un format compatible. | Proposer un format compressé avec un repli photographique si nécessaire. |
| `src` et `alt` sur `<img>` | Fournir l’image de repli et le texte alternatif. | Conserver une image de secours lisible et un texte décrivant le bonnet réel. |

Sources : MDN, *Using responsive images* ([SRC-35](https://developer.mozilla.org/en-US/docs/Web/HTML/Guides/Responsive_images), extraits 0 à 2 consultés) et *`<picture>`* ([SRC-37](https://developer.mozilla.org/en-US/docs/Web/HTML/Reference/Elements/picture), extrait 0 consulté). Les exemples sont documentaires ; aucun balisage ANBS’ Créart n’a été implémenté.

### Formats à comparer, sans garantie de compatibilité

MDN décrit JPEG et PNG comme formats photographiques courants, WebP et AVIF comme formats offrant une compression souvent supérieure, avec des différences de support et des recommandations de repli ([SRC-36](https://developer.mozilla.org/en-US/docs/Web/Media/Guides/Formats/Image_types), extrait 0 consulté). Pour ANBS’ Créart :

| Format candidat | Intérêt potentiel | Limite à tester |
|---|---|---|
| JPEG | Repli photographique courant pour les images sans transparence. | Compression et qualité à comparer sur les textures de crochet. |
| PNG | Préservation précise ou transparence selon le besoin. | Poids souvent supérieur pour une photo ; à mesurer. |
| WebP | Compression potentiellement intéressante pour le web. | Support et rendu à vérifier sur les navigateurs et appareils ciblés. |
| AVIF | Compression potentiellement très efficace. | Support, rendu et repli à vérifier ; ne pas le présenter comme universellement compatible. |

**Aucune déclinaison web, aucune compression et aucun test de format n’ont été réalisés.** Les dimensions et les formats ci-dessus sont des exemples de travail, pas des spécifications finales.

## 5. Processus d’optimisation proposé

1. **Conserver l’original et ses droits.** Ne pas écraser l’original avant d’avoir documenté sa provenance.
2. **Associer l’original à une création et une variante validées.**
3. **Produire des déclinaisons aux dimensions utiles**, avec des cadrages distincts si la direction artistique le justifie.
4. **Comparer les formats et les poids en octets** sur les textures réelles, sans fixer de budget chiffré sans mesures.
5. **Fournir `srcset`/`sizes` et, si nécessaire, `<picture>` avec repli.** Ne pas utiliser `media` pour la simple résolution si `srcset` suffit.
6. **Réserver le chargement prioritaire à l’image réellement nécessaire** et examiner le chargement différé des images secondaires ; ce point sera testé en phase de qualité.
7. **Vérifier le rendu mobile, les textes alternatifs, les droits et l’absence de données personnelles inutiles.**

Les budgets de performance, les tests Core Web Vitals et les seuils chiffrés restent à définir dans la phase qualité avec des appareils et des contenus réels.

## 6. Texte alternatif et droits de contenu

### Texte alternatif proposé, seulement après inspection de la photo réelle

- Photo d’un bonnet beige au crochet, vue de face : « Bonnet au crochet beige, vue de face, points et bordure visibles. »
- Gros plan sur des points : « Détail des points de crochet et de la texture du fil. »
- Moodboard génératif T2 : « Composition générative de pelotes violettes, de lavande et d’un ouvrage au crochet clair sur lin. »

Si une image est purement décorative, un texte alternatif vide peut être pertinent ; si elle explique un produit, une variante ou une disponibilité, son information doit rester disponible autrement. Les textes ci-dessus sont des exemples à réécrire d’après les images réelles, pas des descriptions de photos ANBS’ Créart existantes.

### Droits et confidentialité

- documenter auteur, source, licence ou permission avant réutilisation ;
- vérifier les autorisations des personnes reconnaissables lorsque pertinent, sans inventer une analyse juridique béninoise ;
- conserver le registre des droits avant toute suppression ou transformation de métadonnées ;
- minimiser les métadonnées et ne pas ajouter de données personnelles inutiles aux noms de fichiers ;
- ne pas utiliser un moodboard génératif comme preuve de droit sur une photo de création.

## 7. Lien avec WhatsApp et les références visuelles

L’optimisation d’images pour un site ne prouve pas qu’une image sera envoyée automatiquement via WhatsApp. D-03/D-17 exigent un récapitulatif stable avec photos/liens possibles et click-to-chat sans envoi automatique ; le repli texte + liens reste conditionnel si la page stable est indisponible.

Voir [l’étude WhatsApp](../02-commande/ETUDE_WHATSAPP.md) pour click-to-chat, Web Share, médias natifs, Cloud API, consentement, coûts et limites navigateur/appareil. **Aucun envoi automatique d’images n’est promis.**

## 8. Besoins manquants et critères de validation

- Q-113 : quelles photos, quel logo et quels droits sont disponibles ?
- Q-307 : quelles prises de vue manquent et lesquelles Vina peut-elle réaliser ?
- Q-304 : T2 est préféré (D-19), mais quelle palette et quels actifs finaux valider après comparaison avec les photos réelles ?

Le plan photographique sera considéré comme exploitable seulement si chaque image utilisée a une association validée, un statut technique, un texte alternatif et un statut de droits. À ce stade, ces critères ne sont pas remplis : aucun audit photographique réel n’a été effectué.

## 9. Sources et non-réalisé

- Inventaire et blueprint : SRC-01 et `../01-cadrage/INVENTAIRE_ACTIFS.md`.
- Images responsives : SRC-35, SRC-36 et SRC-37 ; consultation le 25 décembre 2026, extraits indiqués dans le registre.
- Contrastes et accessibilité : SRC-32 à SRC-34.
- Régime des demandes visuelles : [ETUDE_WHATSAPP.md](../02-commande/ETUDE_WHATSAPP.md), P-01/P-02 et Q-206.

**Non réalisé :** audit photo/vidéo, prises de vue, retouche, compression, génération de déclinaisons web, test de compatibilité, mesure de performance, validation des droits/consentements, code, POC ou déploiement.
