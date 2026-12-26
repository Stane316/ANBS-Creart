# Étude typographique — ANBS’ Créart

**Version :** 0.2 — directives SRC-95  
**Date :** 25 décembre 2026  
**Phase :** 3 — familles, usages, licences, poids et limites  
**Statut :** candidats à évaluer ; T2 est préféré (D-19), mais aucune famille, graisse ou association n’est validée  
**Contrainte :** aucun fichier de police n’a été téléchargé et aucun poids de fichier n’a été mesuré

## 1. Objet et méthode

Cette étude compare des candidats sur les usages qui compteront pour ANBS’ Créart : titres de marque, textes de fiches, prix/suppléments, formulaires de personnalisation et administration mobile. Elle ne remplace pas un rendu visuel avec les photos et les contenus réels.

**Méthode proposée, non exécutée :** produire un même jeu de contenus dans chaque famille, sur mobile et avec zoom, puis noter lisibilité, caractère, accents français, chiffres, formulaires et poids réel des fichiers. Les résultats seront consignés avant toute décision.

## 2. Candidats documentaires

| Candidat | Ce que les sources permettent d’affirmer | Usage proposé, non validé | Graisses / axes documentés | Poids du fichier | Licence et limites |
|---|---|---|---|---|---|
| **Fraunces** | Caractère serif display « Old Style » aux formes souples, conçu par Phaedra Charles et Flavia Zimbardi ; quatre axes `wght` (graisse), `opsz` (taille optique), `SOFT` (adoucissement) et `WONK` (caractères atypiques) selon Google Fonts et le dépôt Undercase Type. | Titres et moments de marque ; à tester avec peu d’expressivité pour éviter une lecture trop décorative. | `wght` 100–900, `opsz` 9–144 pt, `SOFT` 000–100, `WONK` 0–1 selon le dépôt consulté. | **Non mesuré** ; aucun téléchargement. | SIL OFL 1.1, mention « Copyright 2018 » dans le texte OFL du paquet Google Fonts consulté. Les formes « wonky » et les axes doivent être testés à petite taille. [SRC-22](https://fonts.google.com/specimen/Fraunces/about), [SRC-23](https://raw.githubusercontent.com/google/fonts/main/ofl/fraunces/OFL.txt). |
| **Source Serif 4** | Famille serif en open source destinée à accompagner une famille sans empattements ; la page Adobe présente des axes `wght` (graisse) et `opsz` (taille optique). Le dépôt Adobe documente l’introduction des tailles optiques dans Source Serif 4. | Texte courant, descriptions et éventuellement titres éditoriaux. | Page Adobe : `wght` (graisse) 200–900 et `opsz` (taille optique) 8–60 ; autres informations non lues au-delà de l’extrait consulté. | **Non mesuré** ; aucun téléchargement. | SIL OFL 1.1, mention « Copyright 2014 Source Serif 4 Project Authors » dans le texte OFL consulté. Vérifier le paquet exact, les styles et les noms réservés avant utilisation. [SRC-24](https://fonts.adobe.com/fonts/source-serif-4-variable), [SRC-25](https://github.com/adobe-fonts/source-serif), [SRC-26](https://raw.githubusercontent.com/google/fonts/main/ofl/sourceserif4/OFL.txt). |
| **Atkinson Hyperlegible — original** | Google Fonts présente une famille sans empattements conçue pour augmenter la lisibilité et la compréhension des lecteurs avec basse vision. Le Braille Institute présente l’original avec quatre styles et 27 langues dans l’extrait consulté. | Formulaires, prix, textes d’interface et administration mobile si les tests confirment le choix. | Quatre styles selon la page Braille Institute ; ne pas présumer qu’il s’agit d’une police variable. Graisses exactes à vérifier dans le paquet. | **Non mesuré** ; aucun téléchargement. | SIL OFL 1.1, mention « Copyright 2020 Braille Institute » dans le paquet Google Fonts consulté. Ne pas confondre cette licence avec celle du paquet Next. [SRC-27](https://fonts.google.com/specimen/Atkinson+Hyperlegible/about), [SRC-28](https://www.brailleinstitute.org/freefont/), [SRC-29](https://raw.githubusercontent.com/google/fonts/main/ofl/atkinsonhyperlegible/OFL.txt). |
| **Atkinson Hyperlegible Next** | Version raffinée d’Atkinson Hyperlegible : nouveaux poids, interlettrage amélioré, courbes affinées, symboles et langues supplémentaires selon Google Fonts. Le Braille Institute présente Next avec sept graisses, plus de 150 langues et une version variable dans l’extrait consulté. | Candidat pour les formulaires et l’administration si une version plus récente est nécessaire. | Sept graisses et variable selon la page Braille Institute ; vérifier les axes et les langues du fichier réellement choisi. | **Non mesuré** ; aucun téléchargement. | SIL OFL 1.1, mention « Copyright 2020–2024 The Atkinson Hyperlegible Next Project Authors » dans le texte OFL Next consulté. La licence du paquet Next/Mono choisi reste à vérifier séparément. [SRC-28](https://www.brailleinstitute.org/freefont/), [SRC-30](https://fonts.google.com/specimen/Atkinson+Hyperlegible+Next/about), [SRC-31](https://raw.githubusercontent.com/google/fonts/main/ofl/atkinsonhyperlegiblenext/OFL.txt). |

**Distinction importante :** Atkinson Hyperlegible original, Next et Mono ne sont pas interchangeables dans cette étude. Leur nom, leurs fichiers, leurs langues et leurs licences doivent être vérifiés dans le paquet exact. La page Braille Institute indique une gratuité pour les usages personnels et commerciaux, mais cela ne dispense pas de lire la licence du fichier choisi.

## 3. Scénarios d’association proposés

| Territoire | Association de test proposée | Justification | Réserve |
|---|---|---|---|
| T1 — Fil & Terre | Fraunces pour les titres + Atkinson Hyperlegible original pour textes et formulaires. | Le caractère serif de display apporte une personnalité marquée ; la famille sans empattements facilite les tâches. | Aucune validation visuelle ; Fraunces peut être trop expressif à petite taille. |
| T2 — Violet d’Atelier | Fraunces avec axes peu expressifs + Atkinson Hyperlegible Next ou original, selon le paquet validé. | Permet de tester une marque plus contemporaine sans faire porter le violet par la typographie. | La version Atkinson et sa licence doivent être fixées avant tout test de fichier. |
| T3 — Lin & Encre | Source Serif 4 pour titres/textes + Atkinson Hyperlegible pour formulaires et administration. | Convient à une direction éditoriale avec des tâches d’interface lisibles. | Les empattements à petite taille et sur mobile restent à tester. |

**Proposition de méthode, pas décision :** limiter l’expérimentation à deux familles par direction pour éviter une interface surchargée. Une famille unique peut être comparée si Vina privilégie la simplicité. Aucun choix définitif n’est fait ici.

## 4. Échelle typographique proposée pour les tests

Les valeurs suivantes sont des **hypothèses relatives**, pas une charte validée. Elles supposent un usage de `rem` et doivent être ajustées après test avec les réglages utilisateur, le zoom et les contenus réels.

| Niveau | Valeur de test | Interligne indicatif | Usage ANBS’ Créart à évaluer |
|---|---:|---:|---|
| Titre principal | `2rem` | 1,15–1,25 | Nom de marque ou titre de page, sans animation obligatoire. |
| Titre de section | `1,5rem` | 1,2–1,3 | Sections du catalogue et de la marque. |
| Sous-titre | `1,25rem` | 1,25–1,35 | Sous-sections et intitulés de fiches. |
| Texte courant | `1rem` | 1,5–1,65 | Descriptions, disponibilité et informations pratiques. |
| Texte secondaire | `0,875rem` | 1,4–1,5 | Aide et métadonnées ; ne pas rendre une information essentielle trop petite. |
| Prix ou supplément | `1,125rem` à `1,25rem` | 1,3–1,4 | Montant ou supplément selon les règles D-25 validées ; pas de couleur seule. |
| Libellé de formulaire | `1rem` | 1,4–1,5 | Champ, aide et erreur ; libellés associés au champ. |

Ces valeurs ne sont pas des seuils WCAG. Le contraste est traité séparément dans la section suivante. Aucun test de reflow, de zoom ou de lecture mobile n’a été réalisé.

## 5. Contraste, états et lisibilité

WCAG 2.2 est une Recommandation W3C du 12 décembre 2024. Les pages Understanding consultées donnent les repères suivants :

| Élément | Repère WCAG 2.2 AA consulté | Application proposée à ANBS’ Créart |
|---|---|---|
| Texte courant | Au moins **4,5:1**. | Titres petits, descriptions, prix, libellés, messages d’erreur et textes d’administration. |
| Grand texte | Au moins **3:1**, sous réserve de remplir la définition de grand texte. | Ne pas utiliser ce seuil pour du texte courant simplement parce qu’il est en gras ou coloré. |
| Composants et états nécessaires | Au moins **3:1** contre les couleurs adjacentes pour les informations visuelles nécessaires, hors exceptions prévues. | Focus, sélection, icônes et repères nécessaires à l’utilisation. |
| Graphiques significatifs | Au moins **3:1** lorsque leur présentation est nécessaire à la compréhension, hors présentation essentielle. | Icônes de disponibilité, pictogrammes et graphiques de catalogue. |

Sources : [SRC-32](https://www.w3.org/TR/WCAG22/), [SRC-33](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [SRC-34](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html). Les pages sont consultées par extraits ; le registre indique précisément les limites. Les exceptions pour logos, composants inactifs ou présentations essentielles ne doivent pas servir à masquer une information importante.

**Règle de conception proposée :** un choix de police ne corrige pas un contraste insuffisant. Les erreurs et les disponibilités doivent aussi être exprimées par du texte ou une icône, pas uniquement par une teinte.

## 6. Licences OFL 1.1 — repères à vérifier

Les textes OFL 1.1 des paquets Fraunces, Source Serif 4, Atkinson Hyperlegible original et Atkinson Hyperlegible Next ont été lus intégralement. En synthèse, le texte autorise notamment l’utilisation, l’étude, la modification et la redistribution sous conditions ; il encadre la vente du logiciel de police seul, l’inclusion de la notice et de la licence, les noms réservés pour les versions modifiées et la distribution des versions dérivées sous la même licence. Les documents créés avec la police ne sont pas eux-mêmes soumis à cette obligation de licence OFL selon le préambule du texte.

Cette synthèse n’est pas un avis juridique. Avant tout téléchargement ou redistribution, il faudra :

1. identifier le fichier et le paquet exacts ;
2. lire la notice de droits d’auteur et la licence complète ;
3. vérifier les noms réservés et les conditions de modification ou sous-ensemble de glyphes (subsetting) ;
4. conserver les notices avec les fichiers redistribués ;
5. ne pas supposer que la licence d’un paquet original couvre Next ou Mono.

## 7. Poids, performance et limites non mesurées

Il faut distinguer deux notions :

- **graisse typographique** (`wght`, regular, gras, etc.) : une caractéristique du dessin ;
- **poids du fichier** en Ko/Mo : une caractéristique du fichier téléchargé, qui dépend du format, des axes, des styles, des langues et du subsetting.

Aucun de ces fichiers n’a été téléchargé. Les poids en Ko/Mo, les temps de chargement, le subsetting et l’impact des axes variables sont donc **non mesurés**. Une police variable n’est pas automatiquement plus légère ou plus rapide qu’un ensemble de styles statiques. Ces points seront mesurés sur les fichiers réellement retenus, sans choisir de solution technique à ce stade.

## 8. Protocole d’évaluation à réaliser avec Vina

| Usage | Contenu de test proposé | Critère à consigner |
|---|---|---|
| Titres | Nom ANBS’ Créart, titre de collection et titre de fiche | Caractère, lisibilité à petite taille, comportement des axes. |
| Textes | Description d’un bonnet et d’une trousse, accents français | Confort de lecture, longueur de ligne, accents et chiffres. |
| Prix | Prix fixe, supplément défini et masquage par Vina selon D-25 | Alignement, compréhension et absence de couleur seule. |
| Formulaires | Champ couleur, taille, description et erreur | Libellés, aide, erreur, zoom et lisibilité mobile. |
| Administration mobile | Liste et détail d’une création ou d’une demande | Densité d’information, lisibilité et tâches réelles de Vina. |
| Fichiers | Paquet exact et styles réellement nécessaires | Taille en octets, formats, licences, notices et tests de chargement. |

**Non réalisé :** comparaison visuelle, rendu mobile, test avec Vina, téléchargement, mesure de poids, subsetting, choix de repli ou validation d’une association.

## 9. Sources

Les adresses URL, éditeurs, dates de consultation, affirmations supportées et limites sont consolidés dans [le registre des sources](../00-pilotage/REGISTRE_SOURCES.md), entrées SRC-22 à SRC-34. Les pages Google Fonts, Adobe, Braille Institute, GitHub et les textes OFL ont été consultés le 25 décembre 2026 ; les pages en plusieurs extraits n’ont pas toutes été lues intégralement.
