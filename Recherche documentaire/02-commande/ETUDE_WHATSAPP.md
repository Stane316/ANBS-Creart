# Étude de faisabilité WhatsApp — ANBS’ Créart

**Version :** 0.5 — directives SRC-95 et SRC-97 — réconciliation PARTIE II  
**Date de consultation des sources :** 25 décembre 2026  
**Statut :** recherche documentaire actualisée ; Cloud API retenu D-30 ; aucune intégration, aucun déploiement, aucun test sur compte ou appareil  
**Décisions validées :** panier multi-articles et récapitulatif fiable ; **Cloud API retenu par D-30/SRC-97** ; click-to-chat D-17 conservé comme historique/repli encadré D-42/Q-607

## 1. Conclusion de recherche

Quatre mécanismes doivent être distingués :

1. **préremplir un texte** dans une conversation ;
2. **ouvrir** WhatsApp ou une page de conversation ;
3. **partager** du texte, un lien ou des fichiers avec une destination choisie par l’utilisateur ;
4. **envoyer par API** depuis l’infrastructure d’une entreprise authentifiée.

Ces mécanismes ne sont pas interchangeables. Un lien peut préremplir un message sans l’envoyer. Le partage natif dépend du navigateur, du système et des destinations disponibles. Cloud API permet des messages et des médias par programmation, mais exige un compte, un numéro configuré, des autorisations, un consentement et des règles de fenêtre et de tarification.

Un numéro WhatsApp a été fourni dans un espace privé, mais il n’est pas recopié ici. Aucun jeton, média produit validé ou test sur appareil n’est disponible. Par conséquent, aucun média ANBS’ Créart n’est annoncé comme joignable et aucun envoi n’est annoncé comme reçu. Le numéro devra être configuré uniquement dans un espace privé.

## 2. Légende des classifications

- **Possible** : le mécanisme est documenté pour l’usage décrit, avec les conditions indiquées ; cela ne vaut pas test réel.
- **Conditionnelle** : le résultat dépend d’un compte, d’un appareil, d’un navigateur, d’un réseau, d’un consentement ou d’une configuration.
- **Impossible** : impossible dans le périmètre et avec les preuves autorisées ici. Ce n’est pas un jugement que WhatsApp ne pourrait jamais évoluer.

Les sources sont identifiées par leurs identifiants `SRC-xx` du [registre des sources](../00-pilotage/REGISTRE_SOURCES.md).

> **Directive SRC-95 historique :** W-01 (click-to-chat) et W-06 (récapitulatif stable) étaient les principes retenus pour le MVP, sans envoi automatique. Cloud API (W-07 à W-09) n’était pas retenu par défaut.
>
> **Directive SRC-97 et cadre courant D-42 :** Cloud API est retenu par D-30. Les analyses click-to-chat ci-dessous restent utiles comme historique et comme repli encadré D-42/Q-607. Les classifications restent des analyses documentaires, pas des tests, des comptes configurés ou une architecture implémentée. La PARTIE II documentaire est autorisée par D-32/SRC-98. Voir [DECISIONS_ET_DIRECTIVES.md](../07-synthese/DECISIONS_ET_DIRECTIVES.md).

## 3. Comparaison des options

| ID | Option et usage ANBS’ Créart | Classification | Conditions et limites vérifiables | Source et date |
|---|---|---|---|---|
| W-01 | **Click-to-chat avec texte prérempli** : ouvrir une conversation avec un résumé de deux créations et un lien de récapitulatif. | **Historique D-17 ; repli encadré D-42/Q-607, possible avec action utilisateur** | Le numéro international et le paramètre `?text=` sont documentés dans un extrait officiel ; le client doit relire et envoyer. Comportement application/navigateur, longueur et encodage à tester. La page complète a renvoyé HTTP 403. | SRC-06 et SRC-07, consultation 25/12/2026 ; extraits officiels, pages non lues intégralement |
| W-02 | **Envoi automatique de texte ou d’images après un simple clic** | **Impossible comme promesse dans ce périmètre** | Le click-to-chat documenté ne prouve pas un envoi automatique ; aucun mécanisme autorisé et testé n’est disponible. Ne pas contourner cette limite. | SRC-06, consultation 25/12/2026 ; limite de preuve explicite |
| W-03 | **Lien court WhatsApp Business avec message par défaut** | **Conditionnelle** | Nécessite le compte et le numéro WhatsApp Business concernés ; l’extrait officiel décrit un message par défaut prérempli, pas un envoi automatique de médias. Comportement à tester. | SRC-07, consultation 25/12/2026 ; extrait officiel |
| W-04 | **Web Share API pour texte ou URL** : proposer à l’utilisateur de partager le récapitulatif, éventuellement vers WhatsApp. | **Conditionnelle** | HTTPS, geste utilisateur, support du navigateur/Système, Permissions Policy et choix d’une destination. La destination peut être une autre application que WhatsApp. | SRC-14 à SRC-17, W3C 30/05/2023 et MDN consultés 25/12/2026 |
| W-05 | **Web Share API pour fichiers/images** | **Conditionnelle** | Le partage de fichiers dépend de l’implémentation, du type de fichier et de la cible. `canShare()` valide les données, pas la réception par WhatsApp ni par Vina. | SRC-14 à SRC-17, consultation 25/12/2026 |
| W-06 | **Page de récapitulatif ou de demande hébergée avec lien stable** | **Principe D-03/D-17 validé ; faisabilité conditionnelle** | Nécessite hébergement, URL stable, médias accessibles, contrôle des données et maintenance. Aucun déploiement n’a été effectué ; ce n’est pas une preuve de réception WhatsApp. | Proposition ANBS’ Créart du 25/12/2026 ; exigence D-03 ; aucune page déployée ou testée |
| W-07 | **Cloud API — messages de service dans la fenêtre de 24 heures** | **Conditionnelle** | Compte/numéro configuré, jeton, permissions, opt-in et webhooks ; messages non préapprouvés seulement pendant la fenêtre. Une réponse API acceptée ne prouve pas la livraison. | SRC-08/SRC-09, pages mises à jour les 11/12/2026 et 04/11/2026 |
| W-08 | **Cloud API — templates hors fenêtre** | **Conditionnelle** | Templates préapprouvés, opt-in, catégories et limites ; ne pas utiliser un template pour contourner un besoin de demande initiée par le client sans validation. | SRC-08/SRC-09/SRC-12, consultation 25/12/2026 |
| W-09 | **Cloud API — message image par ID ou URL** | **Canal retenu D-30 ; conditions toujours valides** | Une image par message ; formats et tailles limités ; URL publique accessible ou média téléversé ; compte, consentement et fenêtre applicables. Aucun média ANBS’ Créart testé. | SRC-10/SRC-11, pages mises à jour les 04/11/2026 et 30/10/2026 ; SRC-97 |
| W-10 | **Business Management API comme canal de demande panier** | **Impossible pour cet usage** | Cette API gère les actifs du compte WhatsApp ; la messagerie client relève de Cloud API. Elle ne doit pas être présentée comme un bouton d’envoi de panier. | SRC-08, page mise à jour le 11/12/2026 |
| W-11 | **Automatisation non officielle, scraping ou contournement des restrictions** | **Impossible / hors périmètre** | Les outils non autorisés sont interdits par les conditions documentées ; aucun contournement ne sera réalisé. | SRC-08, section conditions et politiques, consultation 25/12/2026 |

La page d’aide WhatsApp étant inaccessible en lecture complète (HTTP 403), les affirmations issues de ses extraits sont marquées comme telles et devront être revérifiées avant implémentation. Les autres pages Meta, W3C, MDN et WHATWG ont été ouvertes et leurs sections pertinentes lues.

## 4. Pédagogie avec un exemple ANBS’ Créart

Dans un **exemple fictif**, un client ajoute deux créations ANBS’ Créart : création A, variante V-A1, quantité 1 ; création B, variante V-B1, quantité 2. Aucune donnée réelle n’est utilisée.

| Notion | Ce qui se passe dans l’exemple | Ce qui ne se passe pas |
|---|---|---|
| Préremplissage | Le champ WhatsApp contient un résumé des créations A et B et éventuellement l’URL du récapitulatif. | Le message n’est pas envoyé sans action du client. |
| Ouverture de conversation | WhatsApp ou une page de conversation s’ouvre pour que le client continue. | L’ouverture ne prouve ni envoi, ni réception, ni commande. |
| Partage natif | Le système propose les destinations disponibles ; le client choisit éventuellement WhatsApp. | Le site ne connaît pas à l’avance quelle destination sera choisie et ne peut pas garantir la réception. |
| Page hébergée | Le lien ouvre une page avec les deux lignes et leurs références visuelles. | Le lien ne joint pas automatiquement les images au message WhatsApp. |
| Cloud API | Un serveur authentifié peut envoyer un message ou une image selon les règles du compte. | Une requête acceptée ne prouve pas la livraison ; une fenêtre ou un template peut être requis. |

## 5. Click-to-chat et partage natif : limites précises

### 5.1 Click-to-chat

Les extraits du Centre d’aide WhatsApp décrivent l’utilisation d’un numéro international et d’un paramètre `?text=` pour préremplir le champ, ainsi qu’un message par défaut dans le lien court WhatsApp Business. Ils ne constituent pas une preuve d’envoi automatique ou de pièce jointe image. [SRC-06], [SRC-07].

Pour la phase suivante, il faudra tester : numéro valide, encodage du texte, longueur, ouverture avec et sans application, passage par WhatsApp Web et comportement sur Android/iOS. Aucun de ces tests n’a été réalisé.

### 5.2 Web Share API

La recommandation W3C du 30 mai 2023 définit le partage de texte, de liens et de fichiers vers une destination choisie par l’utilisateur. Les destinations sont fournies par l’agent utilisateur. La spécification prévoit une interface de confirmation et ne permet pas au site de découvrir silencieusement les destinations disponibles. [SRC-14].

MDN précise que l’API est à disponibilité limitée, nécessite un contexte sécurisé (HTTPS) et une activation transitoire pour `share()`, et est soumise à la Permissions Policy `web-share`. `canShare()` vérifie si les données peuvent être validées pour le partage ; il ne prouve pas que WhatsApp sera la cible ni que Vina recevra le contenu. Les erreurs possibles incluent annulation, absence de cible, permission refusée ou données non partageables. [SRC-15] à [SRC-17].

**Conséquence ANBS’ Créart :** le partage natif peut être un confort facultatif, jamais l’unique chemin garanti. Cloud API D-30 est le canal retenu ; le click-to-chat D-17 est le repli encadré par D-42 (Q-607), avec récapitulatif stable et action explicite ; les détails restent à documenter.

## 6. Cloud API : conditions et preuves

| Sujet | Fait documenté | Conséquence pour le projet |
|---|---|---|
| Compte et authentification | La plateforme décrit un portfolio d’entreprise, des comptes WhatsApp et de messaging, un numéro de téléphone d’entreprise, une application et des jetons/permissions. | Aucun envoi automatisé sans ces éléments et sans gestion sécurisée des secrets. SRC-08. |
| Opt-in | Avant de contacter des personnes, l’entreprise doit obtenir un consentement, identifier clairement son nom et l’intention, et respecter la loi applicable. | Prévoir une formulation et une preuve de consentement ; la conformité béninoise n’a pas été évaluée. SRC-13. |
| Fenêtre de service | Un message ou un appel du client ouvre et réinitialise une fenêtre de 24 heures. Les messages de service libres sont envoyés pendant cette fenêtre ; hors fenêtre, des templates préapprouvés sont requis. | Ne pas promettre une relance libre arbitraire après 24 heures. SRC-09. |
| Réponse API et livraison | Une réponse réussie ne signifie que la requête a été acceptée ; les statuts de livraison passent par les webhooks. | Ne pas transformer un ID de message en preuve de réception. SRC-09. |
| Images | Un message image contient une seule image et une légende facultative ; ID de média téléversé ou URL hébergée sont documentés. JPEG, PNG et WebP statique sont limités à 5 Mo ; les images de plus de 4 096 pixels sur un côté sont rejetées. | Prévoir un contrôle des fichiers et plusieurs messages si plusieurs images sont nécessaires ; tester chaque URL. SRC-10. |
| Cycle de vie des médias | La documentation Media décrit téléversement, identifiants et URL avec des durées de validité ; les identifiants et URL ne sont pas des liens permanents. | Ne pas stocker une URL temporaire comme référence durable sans stratégie de média. SRC-11. |
| Quotas et qualité | Des limites de débit, de messagerie et de qualité sont documentées. | Les valeurs effectives dépendent du compte et doivent être revérifiées avant tout volume. SRC-08. |

### Tarification documentée, sans estimation inventée

La page Meta consultée le 25 décembre 2026, mise à jour le 15 décembre 2026 et applicable aux grilles effectives au 1er octobre 2026 selon le fuseau du compte, indique :

- facturation **par message livré**, pour les messages de l’entreprise vers l’utilisateur, selon la catégorie et le marché ;
- absence de facturation pour les messages de l’utilisateur vers l’entreprise ;
- le Bénin (`BJ`, indicatif `+229`) est rattaché à la région **Rest of Africa** dans la table des marchés ;
- un palier gratuit de **1 000 messages de service livrés par mois et par numéro de téléphone d’entreprise** est décrit depuis le 1er octobre 2026, sans report ;
- la fenêtre gratuite d’entrée depuis une publicité cliquable vers WhatsApp concerne un cas particulier de publicité CTWA sur application Android/iOS, pas un lien de site ordinaire.

**Aucun montant béninois ou français n’a été extrait ou retenu.** Le tarif exact dépend de la grille applicable, de la devise du compte, de la catégorie, du marché du destinataire et de la date. Les grilles devront être revérifiées avant toute intégration. SRC-12.

## 7. Stratégie principale — cadre D-42 validé, implémentation future

**P-01 : page de demande stable + action explicite — cadre D-42 validé ; Cloud API D-30 après consentement/configuration, click-to-chat D-17 comme repli.**

1. Le client compose son panier et ouvre un récapitulatif avec les deux créations, leurs variantes, quantités et références visuelles validées.
2. La page de demande possède une URL stable et un identifiant de demande ; elle ne contient pas de coordonnées inutiles dans l’URL.
3. L’action « Demander via WhatsApp » initie explicitement le parcours. Avec Cloud API D-30, l’envoi d’un message ou d’un média reste conditionnel au consentement, au compte et à la configuration ; à défaut, le click-to-chat D-17 préremplit un texte que le client relit et envoie lui-même.
4. Le partage natif peut être proposé en complément lorsque W-04 est disponible, mais n’est pas indispensable ni une preuve de réception.
5. Vina ouvre le récapitulatif, examine les références et confirme humainement la demande et la commande selon les règles ; elle communique un devis seulement si nécessaire.

Cette stratégie ne présume pas l’envoi automatique des photos. Elle suppose une page hébergée et des médias accessibles, qui resteront à construire, héberger et tester uniquement dans une étape future explicitement autorisée.

## 8. Stratégie de repli conditionnelle — à vérifier

**P-02 repli historique encadré D-42/Q-607 : si le partage natif ou la page stable ne peut pas être garanti, documenter le click-to-chat avec un résumé texte et des liens vers les fiches, sans présumer son choix avec Cloud API D-30.**

- Si la page de récapitulatif est disponible, y ajouter le lien stable.
- Si aucune page stable n’est possible, inclure les identifiants, variantes, quantités et liens publics des fiches, puis faire récupérer les photos par Vina depuis le catalogue ou son administration, si elle y a accès.
- Ne pas annoncer que ce repli fournit la même expérience visuelle que des photos jointes.
- Le repli texte + liens est conditionnel si la page stable ne peut pas être garantie. Il sera vérifié avec Vina lors de l’implémentation ; aucune expérience visuelle identique n’est promise.

Cloud API est le canal retenu D-30 après consentement et configuration ; le click-to-chat D-17 reste le repli encadré D-42/Q-607. Le repli texte + liens reste conditionnel si la page stable ne peut pas être garantie.

## 9. Protocole de validation futur

Aucun test ci-dessous n’a été exécuté. Les tests restent futurs et soumis à autorisation explicite ; la PARTIE II documentaire ne vaut pas autorisation d’implémentation, de compte réel, d’intégration ou de déploiement.

| Test | Preuve à conserver | Critère de passage |
|---|---|---|
| Click-to-chat sur Android et iOS, application et navigateur | Date, version, résultat d’ouverture, capture assainie du champ prérempli | Le texte est prérempli, aucun envoi automatique n’est affirmé |
| Partage natif texte/URL et fichiers | Navigateur, OS, `canShare()`, erreur éventuelle, destination choisie | Le repli reste utilisable si le partage est absent ou annulé |
| Page de récapitulatif et médias | URL stable, statut HTTP des médias, droits et association validés | Chaque ligne et chaque référence sont lisibles ; aucune URL promise sans test |
| Cloud API avec compte de test autorisé | Réponse API, webhooks de statut, opt-in, fenêtre et template éventuel | Les états acceptation, livraison, échec et expiration sont distingués |
| Persistance serveur, stockage local seulement en appoint | Rafraîchissement, fermeture, réouverture et changement d’appareil selon les accès validés | Aucun silence sur une perte de panier ; limites documentées |
| Administration mobile | Liste et détail d’une demande de deux créations | Les lignes, variantes, quantités et références sont retrouvées |

Les journaux de test ne doivent contenir aucun jeton, mot de passe ou donnée personnelle inutile.

## 10. Questions à trancher avec Vina

Les principes récapitulatif stable et absence d’envoi automatique sont conservés ; Cloud API est retenu D-30 et click-to-chat D-17 reste historique/repli encadré D-42/Q-607. Les points restant à spécifier sont : le compte/responsable et la configuration privée du numéro, la page stable et ses médias, le repli conditionnel, la recommandation de création serveur de la demande avant transmission à valider en G2, les statuts/annulation et les règles de conservation.

Ces points sont tracés dans `../00-pilotage/REGISTRE_QUESTIONS_OUVERTES.md`. Cloud API est retenu par D-30/SRC-97 ; son articulation avec D-17 est encadrée par D-42/Q-607. Toute intégration réelle reste soumise aux autorisations, consentements, coûts et quotas applicables.

## 11. Sources principales

| ID | Source | Date de la page | Consultation |
|---|---|---|---|
| SRC-06 | [WhatsApp Help Center — How to use click to chat](https://faq.whatsapp.com/5913398998672934) | Non relevée dans l’extrait | 25/12/2026 ; HTTP 403 à la lecture complète |
| SRC-07 | [WhatsApp Help Center — How to create short links](https://faq.whatsapp.com/502291734918768/?cms_platform=android) | Non relevée dans l’extrait | 25/12/2026 ; HTTP 403 à la lecture complète |
| SRC-08 | [Meta — About the WhatsApp Business Platform](https://developers.facebook.com/documentation/business-messaging/whatsapp/about-the-platform) | 11/12/2026 affiché | 25/12/2026 ; page lue |
| SRC-09 | [Meta — Service messages](https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/send-messages) | 04/11/2026 affiché | 25/12/2026 ; page lue |
| SRC-10 | [Meta — Image messages](https://developers.facebook.com/documentation/business-messaging/whatsapp/messages/image-messages) | 04/11/2026 affiché | 25/12/2026 ; page lue |
| SRC-11 | [Meta — Media](https://developers.facebook.com/documentation/business-messaging/whatsapp/business-phone-numbers/media) | 30/10/2026 affiché | 25/12/2026 ; page lue |
| SRC-12 | [Meta — Pricing](https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing) | 15/12/2026 affiché ; grilles au 01/10/2026 | 25/12/2026 ; page lue |
| SRC-13 | [Meta — Get opt-in for WhatsApp](https://developers.facebook.com/documentation/business-messaging/whatsapp/getting-opt-in) | 16/06/2026 affiché | 25/12/2026 ; page lue |
| SRC-14 | [W3C — Web Share API](https://www.w3.org/TR/web-share/) | Recommandation du 30/05/2023 | 25/12/2026 ; page lue |
| SRC-15 à SRC-17 | [MDN — Web Share API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Share_API), [Navigator.share](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/share), [Navigator.canShare](https://developer.mozilla.org/en-US/docs/Web/API/Navigator/canShare) | Dernières modifications affichées : 13/03/2025, 16/07/2026 et 23/06/2025 | 25/12/2026 ; pages lues |
| SRC-18 à SRC-20 | [MDN — Web Storage API](https://developer.mozilla.org/en-US/docs/Web/API/Web_Storage_API), [MDN — localStorage](https://developer.mozilla.org/en-US/docs/Web/API/Window/localStorage), [WHATWG — Web storage](https://html.spec.whatwg.org/multipage/webstorage.html) | MDN : 22/02/2025 et 12/10/2026 ; standard WHATWG : version vivante, date de version non retenue | 25/12/2026 ; pages lues |

Les gammes `SRC-14 à SRC-17` et `SRC-18 à SRC-20` incluent respectivement les sources explicites SRC-16 et SRC-19, dont les pages sont listées dans le tableau ci-dessus. Les limites et les affirmations exactes de chaque source sont détaillées dans le registre des sources. Les documents Meta sont dynamiques et leurs dates ou contenus peuvent changer.
