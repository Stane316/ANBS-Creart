# BLUEPRINT D'INGÉNIERIE --- ANBS' CRÉART

**Version :** 0.1\
**Date :** 25 décembre 2026\
**Statut :** Cadrage consolidé --- blueprint préliminaire à valider\
**Type de projet :** Expérience numérique de marque artisanale,
catalogue de produits et commandes personnalisées\
**Marque :** ANBS' Créart\
**Porteuse de la marque :** Vina\
**Marché prioritaire :** Bénin, avec ouverture envisagée vers l'Afrique
de l'Ouest\
**Document de référence :** Blueprint initial préparant le programme de
recherche technique et produit

> **Statut important.** Ce document traduit le cadrage actuellement
> disponible en une représentation structurée du produit et de son
> environnement. Il ne constitue pas encore un cahier des charges
> définitif, un choix de stack, une architecture validée, un backlog
> exhaustif ou un plan de sprints. Les éléments non confirmés sont
> explicitement signalés.

------------------------------------------------------------------------

# Comment lire ce document

Les marqueurs suivants permettent de distinguer le niveau de certitude :

-   **\[VALIDÉ\]** : décision explicitement retenue pendant le cadrage.
-   **\[FAIT FOURNI\]** : information communiquée dans le briefing.
-   **\[OBSERVATION À EFFECTUER\]** : élément qui devra être inspecté
    sur l'ancien site, les contenus ou les pratiques réelles.
-   **\[HYPOTHÈSE\]** : interprétation plausible, mais non confirmée.
-   **\[PROPOSITION\]** : piste de conception à évaluer.
-   **\[À RECHERCHER\]** : question nécessitant une investigation.
-   **\[À VALIDER\]** : arbitrage qui doit être confirmé par Vina ou le
    porteur du projet.
-   **\[HORS PÉRIMÈTRE INITIAL\]** : capacité non prévue au lancement,
    mais éventuellement envisageable ensuite.

Les informations commerciales, les règles de vente, les délais de
fabrication, les tarifs, les conditions de livraison et les politiques
de commande ne sont pas inventés. Lorsqu'ils ne sont pas connus, le
blueprint définit les questions auxquelles la recherche et les échanges
avec Vina devront répondre.

# PARTIE I --- IDENTITÉ, CONTEXTE ET VISION

## 1. Présentation du projet

### 1.1. De quoi s'agit-il ?

ANBS' Créart est une marque de créations artisanales au crochet portée
par Vina. Son univers de produits comprend notamment des vêtements et
accessoires faits main : bonnets, robes, pulls, trousses et autres
créations crochetées.

Le projet consiste à concevoir et réaliser une nouvelle expérience
numérique pour présenter cette marque, mettre en valeur ses créations et
faciliter la prise de commande. Il ne s'agit pas simplement de remettre
en ligne un catalogue : le site doit devenir une véritable vitrine de
marque, capable de raconter l'univers artisanal, de montrer la
singularité des pièces et de guider le visiteur vers une demande ou une
commande.

Un ancien site réalisé avec Base44 existe, mais sa reprise est envisagée
comme une reconstruction complète. Le code source de cet ancien site
n'est pas disponible. Il faudra donc traiter ce site comme une référence
à auditer --- contenus, parcours, identité, éléments récupérables --- et
non comme une base de code garantie réutilisable.

### 1.2. Vision synthétique

Construire une expérience web mobile-first, visuelle, interactive et
narrative, qui donne envie de découvrir les créations d'ANBS' Créart,
permet de comprendre les pièces disponibles et les possibilités de
personnalisation, puis conduit naturellement le visiteur vers une prise
de contact et une commande finalisée par WhatsApp.

En parallèle, fournir à Vina un espace d'administration simple, fiable
et utilisable depuis son téléphone pour gérer les produits, les prix,
les stocks ou disponibilités, les photos et les commandes selon le
périmètre réellement retenu.

### 1.3. Résultat attendu

À terme, le projet doit produire deux expériences liées :

1.  **L'expérience publique** : un site de marque destiné aux visiteurs
    et clients, qui valorise l'artisanat, présente les produits et
    facilite les commandes.
2.  **L'expérience de gestion** : un espace privé permettant à Vina de
    maintenir le catalogue et de suivre les demandes sans dépendre
    systématiquement d'un développeur.

Le premier lancement doit privilégier une boucle commerciale simple et
opérationnelle : découverte → consultation d'une création → demande ou
commande → échange WhatsApp → confirmation humaine. Un panier et un
paiement directement en ligne pourront être étudiés dans une évolution
ultérieure, en fonction du trafic, des besoins et de la viabilité
opérationnelle.

## 2. Origine et contexte

### 2.1. Informations établies

  -----------------------------------------------------------------------
  Élément                             État actuel
  ----------------------------------- -----------------------------------
  Nom de la marque                    ANBS' Créart

  Porteuse de la marque               Vina

  Activité                            Créations artisanales au crochet

  Exemples de produits                Vêtements, bonnets, robes, pulls,
                                      trousses et accessoires

  Existant numérique                  Ancien site créé avec Base44

  Code source de l'ancien site        Non disponible selon le cadrage

  Nature de l'intervention            Reprise complète / reconstruction

  Offre                               Créations disponibles et commandes
                                      personnalisées

  Marché prioritaire                  Bénin, puis Afrique de l'Ouest

  Commande au lancement               Catalogue et finalisation via
                                      WhatsApp

  Paiement en ligne                   Évolution possible, non requis au
                                      lancement

  Contenus visuels                    De nombreuses photos existent déjà

  Identité visuelle                   À auditer ; création ou
                                      formalisation probablement
                                      nécessaire

  Direction d'expérience              Très visuelle, interactive,
                                      narrative au scroll

  Administration                      Doit être fluide depuis le
                                      téléphone de Vina
  -----------------------------------------------------------------------

### 2.2. Ce qui reste inconnu

Le cadrage disponible ne permet pas encore d'affirmer : - le volume
exact du catalogue et sa fréquence de renouvellement ; - les catégories
commerciales définitives ; - les prix, les devises affichées et les
règles de variation des prix ; - les délais moyens de fabrication ; -
les capacités de production et les limites de commandes simultanées ; -
les règles de réservation d'une pièce disponible ; - les conditions
d'acompte ou de paiement ; - les zones et modalités de livraison ; - les
frais de livraison et les transporteurs ; - les politiques d'annulation,
de retour ou de remboursement ; - les canaux de communication autres que
WhatsApp ; - le niveau de visibilité publique souhaité pour les
coordonnées ; - les statistiques de fréquentation de l'ancien site ; -
le nom de domaine, l'hébergement et les accès existants ; - la charte
graphique, le logo et les droits d'utilisation des photos.

Ces éléments devront être clarifiés avant de figer les règles métier et
les choix d'architecture.

## 3. Problème à résoudre

Le besoin ne se limite pas à « avoir un site ». Il comporte plusieurs
dimensions liées.

### 3.1. Valorisation d'un produit artisanal

Une création au crochet se vend difficilement si le visiteur ne perçoit
que son nom et son prix. La matière, la texture, les détails, les
couleurs, les finitions, les dimensions, le rendu porté et le caractère
fait main participent à sa valeur perçue.

Le site doit donc permettre une présentation visuelle suffisamment riche
pour aider le visiteur à comprendre ce qu'il regarde et à se projeter.

### 3.2. Lisibilité de l'offre

Deux modes de vente coexistent : - les créations déjà réalisées et
proposées à la vente ; - les commandes personnalisées, qui nécessitent
une discussion sur le besoin, les caractéristiques et la faisabilité.

Ces deux modes ne doivent pas être confondus. Un produit disponible
immédiatement n'implique pas le même parcours qu'une création à
fabriquer sur demande.

### 3.3. Passage de l'intérêt à la commande

Le visiteur doit pouvoir passer d'une découverte inspirante à une action
concrète sans ambiguïté. Au lancement, WhatsApp constitue le canal de
finalisation prévu. Le site devra donc transmettre un contexte
suffisamment précis lors de l'ouverture de la conversation : produit
concerné, référence éventuelle, variante choisie et type de demande.

### 3.4. Autonomie de gestion

Une vitrine qui nécessite l'intervention d'un développeur pour changer
un prix, remplacer une photo ou retirer un article devient rapidement
coûteuse à maintenir. Vina doit pouvoir administrer les informations
essentielles depuis son téléphone.

### 3.5. Cohérence entre ambition visuelle et usage réel

Une expérience très animée peut renforcer l'identité de marque, mais
elle peut aussi ralentir le site, gêner la lecture ou rendre les
commandes difficiles, notamment sur mobile et avec une connexion
limitée. Le défi est d'obtenir une expérience distinctive sans sacrifier
la performance, l'accessibilité et la conversion.

## 4. Vision produit et proposition de valeur

### 4.1. Pour les visiteurs et clients

ANBS' Créart doit leur permettre de : - découvrir une marque artisanale
identifiable ; - explorer les créations par catégories ou univers ; -
consulter des photos détaillées et des informations utiles ; -
comprendre si une pièce est disponible ou réalisable sur commande ; -
connaître les informations essentielles avant de contacter la créatrice
; - initier une demande contextualisée via WhatsApp.

### 4.2. Pour Vina

Le système doit lui permettre, dans les limites qui seront validées : -
d'ajouter et modifier une création ; - de gérer les informations
descriptives et tarifaires ; - de publier, remplacer ou retirer des
photos ; - de signaler la disponibilité ou l'indisponibilité d'une pièce
; - de suivre les demandes et commandes reçues ; - de mettre à jour les
contenus de marque sans intervention technique.

### 4.3. Proposition de valeur provisoire

**Pour les personnes qui recherchent des créations crochetées
artisanales, ANBS' Créart propose un espace de découverte visuel et
chaleureux qui met en valeur chaque pièce, facilite les demandes
personnalisées et rapproche directement le client de la créatrice.**

Cette formulation est une proposition de travail. Elle devra être
confrontée à la manière dont Vina décrit elle-même sa marque, ses
clientes, son savoir-faire et sa différence.

## 5. Objectifs, non-objectifs et critères de réussite

### 5.1. Objectifs initiaux

1.  Représenter fidèlement l'identité et la qualité artisanale d'ANBS'
    Créart.
2.  Présenter clairement les créations disponibles.
3.  Expliquer et faciliter les commandes personnalisées.
4.  Transformer l'intérêt en demandes qualifiées via WhatsApp.
5.  Permettre à Vina de gérer les informations courantes depuis un
    téléphone.
6.  Fournir une expérience mobile-first performante.
7.  Construire une base évolutive qui ne rende pas obligatoire un
    commerce en ligne complet dès le premier jour.

### 5.2. Non-objectifs du premier lancement

Sauf nouvelle décision : - paiement en ligne intégré ; - panier et
tunnel de paiement complet ; - automatisation intégrale de la vente ; -
gestion logistique avancée ; - programme de fidélité ; - application
mobile native ; - expansion internationale complète ; - automatisation
complexe des devis personnalisés.

Ces éléments ne sont pas nécessairement exclus à long terme. Ils ne
doivent simplement pas être introduits dans le premier périmètre sans
justification.

### 5.3. Critères de réussite à formaliser

  -----------------------------------------------------------------------
  Dimension               Indicateur à définir    Pourquoi
  ----------------------- ----------------------- -----------------------
  Découverte              Visites, pages produits Mesurer l'intérêt
                          consultées              

  Conversion initiale     Clics WhatsApp et       Vérifier le passage à
                          demandes qualifiées     l'action

  Catalogue               Part des fiches         Maintenir la confiance
                          complètes et à jour     

  Administration          Temps et difficulté     Vérifier l'autonomie de
                          d'une mise à jour       Vina
                          courante                

  Expérience              Réussite des tâches sur Valider le mobile-first
                          téléphone               

  Performance             Temps de chargement et  Préserver l'accès sur
                          poids des pages         réseaux mobiles

  Qualité                 Erreurs fonctionnelles  Fiabiliser l'expérience
                          et visuelles            
  -----------------------------------------------------------------------

Aucune cible chiffrée ne doit être inventée avant de disposer d'une
baseline et d'un objectif commercial.

# PARTIE II --- MÉTIER, ACTEURS ET PARCOURS

## 6. Parties prenantes et rôles

### 6.1. Vina --- porteuse et gestionnaire de la marque

**\[FAIT FOURNI\]** Vina porte la marque. Elle doit pouvoir gérer le
contenu et les informations commerciales depuis son téléphone.

Ses responsabilités exactes restent à confirmer : création des produits,
validation des demandes, négociation, confirmation de disponibilité,
suivi de fabrication, encaissement et livraison.

### 6.2. Visiteur

Personne qui découvre le site sans nécessairement avoir l'intention
immédiate d'acheter. Il doit pouvoir comprendre rapidement la marque,
explorer les créations et accéder aux informations principales.

### 6.3. Client intéressé par une pièce disponible

Il consulte une création déjà réalisée et souhaite vérifier sa
disponibilité, son prix, ses caractéristiques et les modalités de
commande.

### 6.4. Client souhaitant une personnalisation

Il souhaite une création adaptée à ses préférences. Le système doit
faciliter la transmission du type de pièce, des dimensions, couleurs,
inspirations et autres détails pertinents, sans prétendre automatiser la
décision de faisabilité.

### 6.5. Administrateur technique

Rôle éventuel réservé à la maintenance technique, à la configuration et
à la gestion des accès. Il ne doit pas être confondu avec le rôle
quotidien de Vina.

**À valider :** Vina sera-t-elle l'unique gestionnaire ? Une autre
personne doit-elle pouvoir consulter ou gérer les commandes ?

## 7. Parcours utilisateurs principaux

### 7.1. Découvrir la marque

1.  Le visiteur arrive sur le site.
2.  Il comprend immédiatement qu'il s'agit d'une marque de créations
    artisanales au crochet.
3.  Il découvre l'univers visuel et le savoir-faire.
4.  Il accède au catalogue ou à une sélection de créations.
5.  Il consulte une fiche produit ou une page de présentation.

**Résultat attendu :** le visiteur comprend ce que propose la marque et
sait où poursuivre.

### 7.2. Commander une création disponible

1.  Le visiteur explore le catalogue.
2.  Il ouvre la fiche d'une création.
3.  Il consulte les photos, le prix, les caractéristiques et la
    disponibilité.
4.  Il choisit une variante si le produit en propose.
5.  Il déclenche l'action de contact/commande.
6.  WhatsApp s'ouvre avec un message prérempli et contextualisé.
7.  Vina échange avec le client et confirme les modalités.
8.  La commande est confirmée selon les règles commerciales définies.

**Point important :** un clic sur WhatsApp ne signifie pas qu'une
commande est enregistrée ou confirmée. Le système doit distinguer une
demande initiée d'une commande acceptée.

### 7.3. Demander une création personnalisée

1.  Le visiteur accède à la rubrique dédiée.
2.  Il comprend ce qui peut être personnalisé et ce qui doit être
    discuté.
3.  Il décrit son besoin à l'aide d'un formulaire léger ou d'un message
    guidé.
4.  Les informations sont transmises à Vina via le canal retenu.
5.  Vina étudie la faisabilité, le délai et le prix.
6.  Elle échange avec le client et confirme ou refuse la demande.

**À rechercher :** déterminer si un formulaire sur le site apporte une
réelle valeur ou si un message WhatsApp guidé suffit au lancement.

### 7.4. Gérer une création depuis le téléphone

1.  Vina ouvre l'espace d'administration.
2.  Elle s'authentifie.
3.  Elle accède à la liste des créations.
4.  Elle ajoute ou modifie un produit.
5.  Elle renseigne les champs nécessaires.
6.  Elle ajoute ou remplace des photos.
7.  Elle définit la disponibilité et publie ou enregistre en brouillon.
8.  Elle vérifie le rendu public sur mobile.

**Critère essentiel :** le parcours d'administration doit être testé sur
un vrai téléphone, et non seulement dans un navigateur desktop
redimensionné.

### 7.5. Suivre les demandes

Le besoin d'un tableau de suivi interne est probable, mais son périmètre
n'est pas encore validé. Il faudra déterminer si Vina souhaite : - une
simple liste de demandes ; - un suivi manuel de statuts ; - un
historique des échanges ; - ou si WhatsApp suffit au début.

Ne pas construire un mini-CRM sans preuve que cette charge de gestion
est nécessaire.

## 8. Processus métier et règles à confirmer

### 8.1. Deux types d'offre

  -----------------------------------------------------------------------
  Type                    Description             Parcours probable
  ----------------------- ----------------------- -----------------------
  Création disponible     Pièce déjà réalisée et  Fiche → disponibilité →
                          proposée                WhatsApp → confirmation

  Création personnalisée  Pièce à concevoir ou    Présentation des
                          fabriquer selon une     possibilités → demande
                          demande                 → étude de faisabilité
                                                  → devis/confirmation
  -----------------------------------------------------------------------

### 8.2. États possibles d'une création

**\[PROPOSITION À VALIDER\]** - Brouillon : non visible publiquement. -
Publié : visible dans le catalogue. - Disponible : peut être demandée
immédiatement. - Indisponible : visible mais non commandable, ou masquée
selon décision. - Sur commande : réalisable après échange. - Archivé :
conservé dans l'administration, absent du catalogue public.

La disponibilité ne doit pas être modélisée comme un simple booléen si
plusieurs situations commerciales doivent être distinguées.

### 8.3. États possibles d'une demande

**\[PROPOSITION À VALIDER\]** - Nouvelle demande. - En discussion. - En
attente d'informations. - Faisabilité à confirmer. - Proposition
envoyée. - Acceptée. - Refusée. - Annulée. - Terminée.

Ces statuts ne seront utiles que si les demandes sont effectivement
suivies dans l'administration. Si tout le suivi se fait dans WhatsApp,
leur implémentation initiale peut être inutile.

### 8.4. Règles commerciales inconnues

À faire préciser avec Vina : - prix fixe ou prix calculé selon la
taille, le fil, le motif et la complexité ; - possibilité de modifier
une pièce après publication ; - disponibilité limitée à une seule unité
ou possibilité de reproduire une création ; - réservation et durée de
réservation ; - acompte éventuel ; - modalités de paiement hors ligne
; - délai de fabrication ; - capacité maximale de commandes ; -
livraison, retrait ou remise en main propre ; - retours, échanges et
annulations ; - gestion des demandes non réalisables.

# PARTIE III --- EXPÉRIENCE DE MARQUE ET CONCEPTION

## 9. Direction d'expérience

### 9.1. Principes validés

-   **Mobile-first** : concevoir d'abord pour les usages sur téléphone.
-   **Visuel** : les photos et la matière doivent jouer un rôle central.
-   **Interactif** : l'expérience doit dépasser une succession de pages
    statiques.
-   **Narratif au scroll** : le défilement peut révéler progressivement
    l'univers, les créations et les informations.
-   **Commercialement clair** : les effets visuels ne doivent jamais
    masquer le produit, le prix, la disponibilité ou l'action de
    commande.
-   **Administrable** : le contenu doit pouvoir évoluer sans
    intervention développeur pour les opérations courantes.

### 9.2. Narration et scroll

Le scroll narratif peut être utilisé pour : - introduire l'univers de la
marque ; - mettre en scène le processus artisanal ; - révéler une
sélection de créations ; - présenter les détails et textures ; -
raconter l'approche de la personnalisation ; - conduire vers le
catalogue ou le contact.

Il ne doit pas devenir une contrainte imposant au visiteur de traverser
une longue animation avant de trouver les produits. Les accès au
catalogue, aux catégories et à la commande doivent rester évidents.

### 9.3. Hiérarchie de contenu suggérée

**\[PROPOSITION\]** 1. Accroche de marque et promesse. 2. Sélection de
créations / nouveautés. 3. Accès direct au catalogue. 4. Mise en valeur
du fait main et du processus. 5. Explication des commandes
personnalisées. 6. Présentation de la créatrice et de l'histoire de la
marque. 7. Réassurance : modalités, questions fréquentes, contact. 8.
Appel à l'action final.

L'ordre définitif dépendra des contenus réellement disponibles et des
priorités de Vina.

## 10. Photographies et identité visuelle

### 10.1. Photographies existantes

**\[FAIT FOURNI\]** De nombreuses photos sont disponibles.

Avant de les intégrer, réaliser un audit : - inventaire et classement
; - identification des produits et variantes ; - qualité, netteté et
résolution ; - cohérence des cadrages et arrière-plans ; - droits et
autorisations d'utilisation ; - doublons ; - photos adaptées aux
miniatures, fiches et visuels éditoriaux ; - besoin de recadrage,
retouche ou compression.

Une photo ne doit pas être associée à un produit sur la base d'une
supposition. Il faudra établir une correspondance fiable entre chaque
image, chaque création et ses variantes.

### 10.2. Identité visuelle

**\[FAIT FOURNI\]** L'identité actuelle doit être auditée et pourrait
nécessiter une création ou une formalisation.

L'audit devra rechercher : - logo existant et variantes ; - nom et
écriture officielle de la marque ; - couleurs ; - typographies ; - style
photographique ; - motifs ou éléments graphiques ; - ton éditorial ; -
cohérence entre les supports existants.

La direction visuelle finale devra être approuvée par Vina. Le blueprint
ne doit pas inventer une palette ou un logo et les présenter comme une
identité officielle.

### 10.3. Système de design

Le futur système de design pourra définir : - couleurs et contrastes ; -
typographies et échelle de texte ; - espacements et grille ; - boutons
et liens ; - cartes produit ; - galerie d'images ; - badges de
disponibilité ; - formulaires ; - navigation ; - états de chargement,
erreur et succès ; - règles de responsive design ; - comportements de
mouvement et d'animation.

Il faudra éviter de créer une bibliothèque de composants
disproportionnée pour un site de taille limitée. Le système doit
soutenir la cohérence et accélérer les évolutions.

## 11. Principes UX et accessibilité

-   Les informations essentielles doivent être lisibles sans animation.
-   Les boutons d'action doivent être explicites et suffisamment grands
    sur mobile.
-   Les images doivent avoir des textes alternatifs pertinents.
-   Les contrastes doivent permettre une lecture confortable.
-   Les animations doivent respecter la préférence de réduction des
    mouvements lorsque possible.
-   Les interactions ne doivent pas dépendre exclusivement du survol,
    peu disponible sur mobile.
-   Les formulaires doivent signaler clairement les erreurs et les
    champs attendus.
-   Les états de disponibilité doivent être compréhensibles.
-   Les liens WhatsApp doivent annoncer clairement leur fonction.
-   Le visiteur doit pouvoir revenir au catalogue et naviguer sans se
    perdre.

# PARTIE IV --- MODÈLE FONCTIONNEL ET ARCHITECTURE CONCEPTUELLE

## 12. Modèle mental du système

Le système peut être compris comme deux surfaces qui partagent les mêmes
informations :

``` text
                    ANBS’ CRÉART
                         |
          +--------------+--------------+
          |                             |
   Expérience publique             Administration
   Visiteurs / clients                 Vina
          |                             |
   Découvrir la marque           Gérer le catalogue
   Parcourir les créations       Gérer photos et prix
   Voir disponibilité            Mettre à jour les statuts
   Demander une création          Consulter les demandes*
          |                             |
          +--------------+--------------+
                         |
                 Données du projet
                         |
        Produits — Médias — Catégories — Paramètres
                         |
                Contact / WhatsApp
```

`*` Le suivi interne des demandes est à confirmer. Le schéma exprime une
architecture conceptuelle, pas une architecture technique décidée.

## 13. Domaines fonctionnels envisagés

  -----------------------------------------------------------------------
  Domaine                 Finalité                Priorité indicative
  ----------------------- ----------------------- -----------------------
  Présentation de marque  Exprimer l'univers et   Initiale
                          la proposition de       
                          valeur                  

  Catalogue               Organiser et présenter  Initiale
                          les créations           

  Fiche création          Détailler photos, prix, Initiale
                          caractéristiques et     
                          disponibilité           

  Commande via WhatsApp   Initier une demande     Initiale
                          contextualisée          

  Commandes               Expliquer et recueillir Initiale
  personnalisées          les besoins de          
                          personnalisation        

  Administration du       Permettre à Vina de     Initiale
  catalogue               gérer les créations     

  Gestion des médias      Ajouter et organiser    Initiale
                          les photos              

  Gestion des             Éviter de présenter une Initiale
  disponibilités          pièce indisponible      
                          comme disponible        

  Contenus éditoriaux     Présenter histoire,     À cadrer
                          savoir-faire et         
                          informations            

  Suivi des demandes      Centraliser les         À valider
                          demandes dans un espace 
                          privé                   

  Panier et paiement      Permettre une           Évolution ultérieure
                          transaction en ligne    

  Statistiques            Comprendre trafic et    À évaluer
                          demandes                
  -----------------------------------------------------------------------

## 14. Architecture logique préliminaire

L'architecture exacte dépendra de la recherche. À ce stade, il est plus
utile de définir les responsabilités que de choisir un framework.

### 14.1. Interface publique

Responsabilités : - afficher les pages de marque ; - présenter les
catégories et créations ; - charger les médias ; - afficher les prix et
disponibilités ; - construire les liens de contact contextualisés ; -
fonctionner correctement sur mobile et desktop.

### 14.2. Interface d'administration

Responsabilités : - authentifier Vina ; - permettre la création et la
modification des fiches ; - gérer les photos ; - gérer les statuts de
publication et de disponibilité ; - limiter l'accès aux personnes
autorisées ; - fournir une interface adaptée à l'écran tactile.

### 14.3. Logique métier

Responsabilités : - contrôler les champs obligatoires ; - gérer les
états d'un produit ; - différencier une création disponible d'une
création personnalisable ; - construire les informations nécessaires à
une demande ; - empêcher les incohérences de présentation.

### 14.4. Persistance des données

Un mécanisme de stockage sera nécessaire pour conserver les produits,
catégories, médias et paramètres. Le choix entre base de données
relationnelle, CMS ou service géré dépendra du niveau de complexité, du
coût et de l'autonomie attendue.

### 14.5. Stockage des images

Les photos devront être stockées et servies de manière fiable, avec des
formats et dimensions adaptés. Il faudra étudier les limites de
stockage, les coûts, la compression, les transformations d'images et les
sauvegardes.

### 14.6. Intégration WhatsApp

Au lancement, l'intégration peut se limiter à des liens de conversation
contenant un message prérempli. Cela ne doit pas être confondu avec une
intégration WhatsApp Business API, qui est un dispositif différent, plus
complexe et à justifier seulement si l'automatisation devient
nécessaire.

### 14.7. Hébergement et distribution

Le site devra être déployé sur un domaine accessible, avec HTTPS,
gestion des environnements et procédure de mise à jour. Les choix
d'hébergement, de domaine et de déploiement seront décidés après
comparaison.

## 15. Fonctionnement de bout en bout

### 15.1. Consultation d'une création

``` mermaid
flowchart TD
 A[Visiteur ouvre le catalogue] --> B[Choisit une catégorie ou une création]
 B --> C[Consulte la fiche]
 C --> D{Type de création}
 D -->|Disponible| E[Consulte prix et disponibilité]
 D -->|Personnalisable| F[Consulte les possibilités]
 E --> G[Initie une demande WhatsApp]
 F --> H[Décrit son besoin]
 H --> G
 G --> I[Échange avec Vina]
 I --> J[Confirmation humaine]
```

### 15.2. Mise à jour du catalogue

``` mermaid
flowchart TD
 A[Vina ouvre l'administration sur téléphone] --> B[Authentification]
 B --> C[Liste des créations]
 C --> D[Ajouter ou modifier]
 D --> E[Renseigner informations et prix]
 E --> F[Ajouter ou remplacer photos]
 F --> G[Définir publication et disponibilité]
 G --> H[Enregistrer]
 H --> I[Contrôler le rendu public]
```

### 15.3. Points de défaillance à anticiper

-   photo trop lourde ou téléversement interrompu ;
-   produit publié sans prix alors que le prix est requis ;
-   création indisponible encore présentée comme disponible ;
-   lien WhatsApp mal formé ;
-   message prérempli trop long ou contenant des caractères mal encodés
    ;
-   perte de connexion pendant une modification ;
-   accès administrateur compromis ;
-   erreur de suppression ou modification involontaire ;
-   affichage dégradé sur un appareil mobile ancien.

## 16. Modèle de données conceptuel initial

Ce modèle identifie les concepts métier probables. Il ne constitue pas
un schéma SQL.

### 16.1. Entités candidates

  -----------------------------------------------------------------------
  Entité                  Rôle                    Attributs possibles
  ----------------------- ----------------------- -----------------------
  Product / Création      Représente une création nom, description, prix,
                                                  type d'offre, statut,
                                                  disponibilité

  Category                Organise le catalogue   nom, description,
                                                  ordre, visibilité

  ProductImage            Associe une image à une fichier, texte
                          création                alternatif, ordre,
                                                  image principale

  ProductVariant          Décrit une variante     couleur, taille,
                                                  dimensions, référence

  CustomizationOption     Décrit une possibilité  type, valeurs
                          de personnalisation     possibles, contraintes

  BrandContent            Contenu éditorial       titre, texte, média,
                                                  ordre, publication

  AdminUser               Personne autorisée à    identifiant, rôle, état
                          gérer le site           

  Inquiry                 Demande client, si      date, type, produit,
                          suivi interne           message, statut

  SiteSetting             Paramètres généraux     coordonnées, liens,
                                                  devise, configuration
  -----------------------------------------------------------------------

### 16.2. Relations possibles

-   Une catégorie peut regrouper plusieurs créations.
-   Une création peut avoir plusieurs images.
-   Une création peut avoir plusieurs variantes.
-   Une création peut proposer plusieurs options de personnalisation.
-   Une demande peut concerner une création existante ou une demande
    libre.
-   Un compte administrateur peut gérer plusieurs créations.

### 16.3. Questions structurantes

-   Une création peut-elle appartenir à plusieurs catégories ?
-   Les variantes ont-elles chacune un prix et une disponibilité
    distincts ?
-   Les photos sont-elles réutilisables entre plusieurs créations ?
-   Les créations personnalisées doivent-elles être décrites comme des
    produits ou comme des prestations ?
-   Une demande doit-elle être enregistrée dans le site ou seulement
    transmise à WhatsApp ?
-   Les données de clients doivent-elles être conservées ? Si oui, pour
    quelle finalité et pendant combien de temps ?

## 17. Sécurité et fiabilité

Même un site vitrine avec administration contient des données et des
accès à protéger.

### 17.1. Authentification et autorisations

-   L'administration ne doit pas être accessible publiquement.
-   Les opérations de modification doivent être réservées aux comptes
    autorisés.
-   Les droits doivent être contrôlés côté serveur, et non uniquement
    par masquage d'éléments dans l'interface.
-   Les procédures de récupération d'accès doivent être définies.

### 17.2. Protection des données

Le site doit éviter de collecter des informations personnelles qui ne
sont pas nécessaires. Si des demandes ou coordonnées sont stockées, il
faudra préciser la finalité, les accès, la durée de conservation et les
modalités de suppression.

### 17.3. Médias et contenus

-   contrôler les types et tailles de fichiers ;
-   éviter l'exécution de fichiers téléversés ;
-   conserver des sauvegardes ;
-   prévenir les suppressions accidentelles ;
-   vérifier les droits d'utilisation des photos.

### 17.4. Fiabilité

-   valider les données avant enregistrement ;
-   gérer les erreurs de réseau ;
-   confirmer les opérations sensibles ;
-   prévoir des sauvegardes ;
-   documenter la restauration ;
-   tester les mises à jour avant publication.

### 17.5. Conformité

Les obligations applicables au commerce, à la protection des données,
aux cookies, aux communications commerciales et à la vente à distance
devront être étudiées selon le territoire réellement servi. Le présent
blueprint ne constitue pas un avis juridique.

# PARTIE V --- FONCTIONNALITÉS ET PÉRIMÈTRE

## 18. Périmètre fonctionnel initial proposé

### 18.1. Site public

-   page d'accueil ;
-   présentation de la marque ;
-   catalogue ;
-   catégories ou filtres simples ;
-   fiches détaillées ;
-   galerie photo ;
-   indication du type d'offre et de la disponibilité ;
-   présentation des commandes personnalisées ;
-   contact et liens WhatsApp ;
-   informations pratiques et questions fréquentes, si les règles sont
    fournies.

### 18.2. Administration

-   connexion sécurisée ;
-   tableau de bord simple ;
-   liste des créations ;
-   création et modification d'une fiche ;
-   ajout, remplacement et suppression contrôlée de photos ;
-   gestion des prix ;
-   gestion des catégories ;
-   gestion des états de publication et disponibilité ;
-   aperçu ou vérification du rendu public.

### 18.3. Commandes personnalisées

-   page expliquant le principe ;
-   informations utiles pour formuler une demande ;
-   action WhatsApp avec message guidé ;
-   éventuel formulaire minimal si la recherche confirme son utilité.

### 18.4. À différer

-   panier persistant ;
-   paiement en ligne ;
-   gestion automatisée des commandes et factures ;
-   calcul automatique de livraison ;
-   suivi transporteur ;
-   gestion de stock multi-entrepôt ;
-   comptes clients ;
-   fidélité ;
-   recommandations personnalisées ;
-   application mobile native.

## 19. Exigences non fonctionnelles préliminaires

  -----------------------------------------------------------------------
  Domaine                             Attente initiale
  ----------------------------------- -----------------------------------
  Mobile-first                        Parcours essentiels confortables
                                      sur smartphone

  Performance                         Images optimisées, animations
                                      maîtrisées, chargement progressif

  Accessibilité                       Contrastes, navigation clavier,
                                      textes alternatifs, mouvement
                                      réduit

  Sécurité                            Administration protégée, validation
                                      serveur, secrets non exposés

  Maintenabilité                      Structure claire, documentation et
                                      dépendances maîtrisées

  Fiabilité                           Sauvegarde et gestion des erreurs

  Évolutivité                         Possibilité d'ajouter
                                      panier/paiement sans reconstruire
                                      tout le système

  Simplicité opérationnelle           Gestion courante réalisable par
                                      Vina

  Compatibilité                       Navigateurs mobiles et desktop
                                      courants à définir

  Coût                                Coût total adapté à une petite
                                      activité artisanale
  -----------------------------------------------------------------------

Les seuils mesurables (temps de chargement, poids maximal des images,
navigateurs supportés, disponibilité) seront définis pendant la
recherche et la conception.

# PARTIE VI --- COMPÉTENCES ET TECHNOLOGIES À ÉTUDIER

## 20. Compétences nécessaires

### 20.1. Produit et métier

-   compréhension du modèle de vente ;
-   définition des parcours ;
-   distinction produit disponible / commande personnalisée ;
-   règles de disponibilité ;
-   rédaction des contenus et informations commerciales.

### 20.2. UX/UI et design

-   conception mobile-first ;
-   architecture de l'information ;
-   design visuel ;
-   conception de fiches produit ;
-   formulaires ;
-   accessibilité ;
-   micro-interactions et motion design ;
-   tests utilisateurs.

### 20.3. Développement web

-   HTML sémantique ;
-   CSS responsive ;
-   JavaScript ou framework adapté ;
-   gestion des états d'interface ;
-   formulaires et validation ;
-   routage et rendu des pages ;
-   intégration de médias.

### 20.4. Données et administration

-   modélisation de données ;
-   opérations CRUD (créer, lire, modifier, supprimer) ;
-   authentification et autorisation ;
-   gestion des fichiers ;
-   validation et cohérence des données.

### 20.5. Déploiement et maintenance

-   gestion de domaine et DNS ;
-   HTTPS ;
-   environnements de développement et production ;
-   déploiement ;
-   sauvegardes ;
-   journaux et diagnostic ;
-   gestion des secrets.

## 21. Familles de technologies à comparer

Aucune stack n'est validée à ce stade. La recherche devra comparer des
solutions dans les familles suivantes.

  -----------------------------------------------------------------------
  Besoin                  Familles à étudier      Critères principaux
  ----------------------- ----------------------- -----------------------
  Interface publique      Génération de site      Performance, SEO,
                          statique, rendu         complexité
                          serveur, application    
                          web                     

  Interface               CMS, back-office dédié, Facilité mobile,
  d'administration        plateforme gérée        autonomie, coût

  Données                 Base relationnelle, CMS Cohérence, simplicité,
                          structuré, service      évolutivité
                          backend géré            

  Authentification        Auth gérée,             Sécurité, récupération,
                          authentification        coût
                          intégrée au backend     

  Images                  Stockage objet, service Optimisation, quotas,
                          média, stockage intégré transformations

  Hébergement             Plateforme frontend,    Coût, disponibilité,
                          hébergement applicatif, déploiement
                          solution intégrée       

  Analytics               Mesure d'audience       Utilité, conformité,
                          respectueuse de la vie  simplicité
                          privée                  

  Contact                 Liens WhatsApp,         Friction, traçabilité,
                          formulaire, intégration maintenance
                          métier                  
  -----------------------------------------------------------------------

### 21.1. Questions de comparaison

-   La solution permet-elle à Vina d'administrer le catalogue depuis un
    téléphone ?
-   Les images peuvent-elles être optimisées automatiquement ?
-   Les données sont-elles exportables ?
-   Peut-on changer de fournisseur sans perdre le contenu ?
-   Quel est le coût réel à faible trafic puis à trafic croissant ?
-   Les limites du plan gratuit sont-elles compatibles avec un usage
    commercial ?
-   Les règles d'accès sont-elles contrôlables côté serveur ?
-   Le service est-il documenté et maintenu ?
-   Peut-on tester localement et déployer de façon reproductible ?

### 21.2. Pourquoi ne pas choisir immédiatement une stack ?

Le projet semble relativement simple en volume fonctionnel initial, mais
comporte une exigence de qualité visuelle, de gestion mobile et
d'évolution. Le choix doit éviter deux erreurs opposées : -
surconstruire une plateforme e-commerce complexe alors que les commandes
sont finalisées manuellement ; - choisir un outil trop limité qui
rendrait l'administration ou l'évolution future difficile.

Le programme de recherche devra déterminer le meilleur compromis.

# PARTIE VII --- QUALITÉ, TESTS ET ACCEPTATION

## 22. Stratégie qualité préliminaire

La qualité ne se résume pas à vérifier que le site compile.

Elle doit couvrir : 1. **Fonctionnelle** : les parcours répondent au
besoin. 2. **Visuelle** : les créations et l'identité sont correctement
mises en valeur. 3. **Expérience** : les utilisateurs trouvent et
accomplissent facilement les actions. 4. **Responsive** : les écrans et
interactions fonctionnent sur téléphone. 5. **Performance** : images,
animations et scripts ne pénalisent pas l'accès. 6. **Accessibilité** :
les contenus restent utilisables par différents profils. 7. **Sécurité**
: l'administration et les données sont protégées. 8. **Opérationnelle**
: Vina peut effectuer les tâches courantes sans aide technique.

## 23. Familles de tests

  -----------------------------------------------------------------------
  Type                                Exemple de vérification
  ----------------------------------- -----------------------------------
  Tests unitaires                     Validation d'un prix, d'un statut
                                      ou d'un message

  Tests d'intégration                 Enregistrement d'un produit et de
                                      ses images

  Tests end-to-end                    Parcours catalogue → fiche →
                                      WhatsApp

  Tests d'autorisation                Un visiteur ne peut pas modifier le
                                      catalogue

  Tests responsive                    Affichage et interactions sur
                                      plusieurs tailles

  Tests visuels                       Contrôle des pages, images,
                                      typographies et animations

  Tests d'accessibilité               Clavier, contrastes, alternatives
                                      textuelles, mouvement réduit

  Tests de performance                Chargement des pages et médias

  Tests d'acceptation                 Vina ajoute et modifie une création
                                      depuis son téléphone
  -----------------------------------------------------------------------

## 24. Critères d'acceptation initiaux

Ces critères sont des formulations de départ à raffiner après les
décisions métier.

### Catalogue

-   Un visiteur peut parcourir les créations publiées.
-   Une création présente au minimum les informations jugées
    obligatoires.
-   Les créations non publiées ne sont pas visibles publiquement.
-   L'état de disponibilité est compréhensible.

### Fiche création

-   Le visiteur peut consulter les images et informations d'une
    création.
-   Le prix est affiché selon une règle cohérente.
-   Le type d'offre (disponible ou personnalisable) est identifiable.
-   L'action principale est visible et fonctionne sur mobile.

### WhatsApp

-   Le lien ouvre le canal de contact attendu.
-   Le message contient un contexte fiable sur la création ou la
    demande.
-   Le site ne prétend pas qu'une commande est confirmée avant
    validation humaine.

### Administration

-   Une personne non authentifiée ne peut pas accéder aux opérations
    protégées.
-   Vina peut ajouter et modifier une création depuis un téléphone.
-   Une image peut être ajoutée et son rendu contrôlé.
-   Une modification enregistrée est correctement reflétée sur le site
    public.

### Expérience

-   Les contenus essentiels restent accessibles sans animation.
-   Les animations ne bloquent pas la navigation.
-   Les pages principales restent lisibles et utilisables sur mobile.
-   Les préférences de réduction des mouvements sont respectées lorsque
    cela s'applique.

# PARTIE VIII --- MVP ET ÉVOLUTION

## 25. MVP proposé

Le MVP devrait démontrer une boucle complète de découverte et de prise
de commande, tout en permettant à Vina de maintenir le catalogue.

### 25.1. Inclus dans le MVP

-   identité et présentation de marque ;
-   accueil visuel et narratif maîtrisé ;
-   catalogue structuré ;
-   fiches création ;
-   photos optimisées ;
-   indication de disponibilité et du type de commande ;
-   parcours de demande via WhatsApp ;
-   explication des commandes personnalisées ;
-   administration mobile du catalogue et des photos ;
-   protection de l'espace privé ;
-   déploiement public et domaine ;
-   mesure minimale des usages utiles, si elle peut être mise en place
    proprement.

### 25.2. Non inclus par défaut

-   paiement intégré ;
-   panier ;
-   compte client ;
-   automatisation de la confirmation de commande ;
-   gestion complète des livraisons ;
-   CRM avancé.

### 25.3. Démonstration du MVP

Une démonstration convaincante devra permettre de : 1. découvrir la
marque sur téléphone ; 2. ouvrir une création ; 3. comprendre son prix
et sa disponibilité ; 4. initier une demande WhatsApp contextualisée ;
5. accéder à l'administration en tant que Vina ; 6. ajouter ou modifier
une création et ses photos ; 7. vérifier que la modification apparaît
correctement sur le site public.

Cette démonstration vérifie à la fois la valeur côté client et
l'autonomie opérationnelle.

## 26. Évolution après le lancement

### Palier 1 --- Stabilisation

-   observer les demandes reçues ;
-   améliorer les fiches ;
-   corriger les points de friction ;
-   renforcer l'administration.

### Palier 2 --- Structuration commerciale

-   suivi des demandes si nécessaire ;
-   gestion plus précise des variantes ;
-   règles de réservation ;
-   informations de livraison ;
-   statistiques de conversion.

### Palier 3 --- Commerce en ligne

À envisager lorsque le trafic et les pratiques commerciales le
justifient : - panier ; - gestion de commande structurée ; - paiement en
ligne ; - confirmation et notifications ; - suivi de commande ; -
politiques de remboursement et de litige.

L'introduction de paiements impose une recherche spécifique sur les
prestataires disponibles, les frais, la sécurité, les obligations, les
devises et les processus de rapprochement.

# PARTIE IX --- DOCUMENTATION ET CAPITALISATION

## 27. Documentation à maintenir

Le projet devra conserver, au fil du travail : - le cadrage et les
décisions validées ; - le blueprint ; - les recherches et leurs sources
; - l'audit de l'ancien site ; - l'inventaire des photos ; - l'identité
visuelle ; - les parcours utilisateurs ; - les règles métier ; - le
modèle de données ; - l'architecture retenue ; - les décisions
techniques ; - les procédures de configuration et de déploiement ; - les
tests et preuves ; - les procédures d'administration ; - les limites
connues et pistes d'évolution.

## 28. Organisation documentaire préliminaire

Proposition à adapter à la structure réelle du dépôt :

``` text
Docs/
├── 00-Cadrage/
│   ├── BRIEF-ANBS-CREART.md
│   ├── BLUEPRINT-ANBS-CREART.md
│   └── DECISIONS-ET-HYPOTHESES.md
├── 01-Audit-Existant/
│   ├── AUDIT-ANCIEN-SITE.md
│   ├── INVENTAIRE-CONTENUS.md
│   └── INVENTAIRE-PHOTOS.md
├── 02-Recherche/
├── 03-Produit-et-UX/
├── 04-Identite-et-Design-System/
├── 05-Architecture/
├── 06-Specifications/
├── 07-Qualite-et-Tests/
├── 08-Implementation/
└── 09-Exploitation/
```

Cette arborescence est indicative. Elle ne doit pas être créée
intégralement avant que le programme de recherche ait établi les
livrables réellement nécessaires.

# PARTIE X --- INDICATEURS, RISQUES ET DÉCISIONS

## 29. Indicateurs à suivre

### Indicateurs de découverte

-   nombre de visites ;
-   pages et créations consultées ;
-   provenance du trafic, si mesurable ;
-   usage mobile.

### Indicateurs de conversion

-   clics WhatsApp ;
-   demandes par type (création disponible / personnalisation), si le
    suivi le permet ;
-   ratio entre consultation d'une fiche et initiation d'un contact ;
-   demandes aboutissant à une commande, si Vina accepte de suivre cette
    donnée.

### Indicateurs opérationnels

-   temps nécessaire pour publier une création ;
-   taux de fiches complètes ;
-   fréquence des erreurs de mise à jour ;
-   facilité d'administration déclarée par Vina.

Les cibles seront définies après une période d'observation.

## 30. Principaux risques

  -----------------------------------------------------------------------
  Risque                  Conséquence             Réduction envisagée
  ----------------------- ----------------------- -----------------------
  Identité de marque non  Site visuellement       Audit et validation
  clarifiée               incohérent              avec Vina

  Photos non classées     Mauvaise association    Inventaire et
                          image/produit           correspondance
                                                  contrôlée

  Animations excessives   Lenteur et friction     Budget de performance
                          mobile                  et tests réels

  Administration trop     Dépendance au           Tests de tâches avec
  complexe                développeur             Vina

  Disponibilité mal gérée Demandes impossibles à  Règles métier
                          satisfaire              explicites

  Commande mal            Échanges WhatsApp       Message prérempli
  contextualisée          répétitifs              structuré

  Données perdues         Reconstitution du       Sauvegardes et export
                          catalogue               

  Choix de plateforme     Refonte coûteuse        Comparaison et tests de
  limitant l'évolution                            sortie

  Ajout prématuré du      Complexité et coûts     Attendre un besoin
  paiement                inutiles                démontré

  Contenus commerciaux    Perte de confiance      Validation des
  incomplets                                      informations avant
                                                  publication
  -----------------------------------------------------------------------

## 31. Décisions ouvertes

  ------------------------------------------------------------------------
  ID                Décision           Pourquoi elle     Moment recommandé
                                       compte            
  ----------------- ------------------ ----------------- -----------------
  D-01              Nom, domaine et    Marque et         Recherche /
                    identité           publication       conception
                    officielle                           

  D-02              Catégories et      Navigation et     Analyse produit
                    structure du       données           
                    catalogue                            

  D-03              Champs             Qualité des       Spécification
                    obligatoires d'une informations      
                    fiche                                

  D-04              Règles de prix et  Affichage et      Cadrage métier
                    variantes          commande          

  D-05              Règles de          Éviter les        Cadrage métier
                    disponibilité et   demandes          
                    réservation        incohérentes      

  D-06              Processus de       Formulaire et     Cadrage métier
                    personnalisation   parcours WhatsApp 

  D-07              Suivi des demandes Périmètre backend Recherche /
                    dans                                 validation
                    l'administration                     

  D-08              Modalités de       Informations      Cadrage métier
                    livraison et       client            
                    paiement hors                        
                    ligne                                

  D-09              Rôle éventuel      Permissions       Cadrage
                    d'autres                             
                    gestionnaires                        

  D-10              Solution de        Autonomie et      Recherche
                    gestion de contenu maintenance       technique

  D-11              Architecture de    Coût et           Recherche
                    données et médias  évolutivité       technique

  D-12              Hébergement et     Publication et    Recherche
                    domaine            coût              technique

  D-13              Niveau d'animation Identité /        Prototypage
                    et stratégie       performance       
                    motion                               

  D-14              Analytics et       Pilotage du       Recherche
                    mesure             lancement         

  D-15              Conditions         Périmètre futur   Après observation
                    d'évolution vers                     
                    panier/paiement                      
  ------------------------------------------------------------------------

# PARTIE XI --- PROGRAMME DE RECHERCHE À PRÉPARER

## 32. Axes prioritaires

Le blueprint doit maintenant être approfondi par une recherche
structurée. Les axes suivants sont proposés dans un ordre logique.

### Axe A --- Audit de l'existant

Objectifs : - retrouver et examiner l'ancien site Base44 ; - inventorier
les pages et fonctionnalités visibles ; - relever les contenus, textes,
images et éléments de marque récupérables ; - distinguer ce qui doit
être conservé, amélioré ou abandonné ; - identifier le domaine, les
redirections et les éventuels services existants.

Livrables possibles : - audit fonctionnel et visuel ; - inventaire des
contenus ; - liste des éléments réutilisables ; - limites observées ; -
recommandations de reconstruction.

**Limite :** sans code source, l'audit ne doit pas prétendre décrire
l'architecture interne de l'ancien site.

### Axe B --- Découverte métier avec Vina

Objectifs : - comprendre les catégories et la gamme ; - documenter le
cycle de vie d'une création ; - clarifier les prix, variantes,
disponibilités et délais ; - comprendre comment une commande
personnalisée est reçue, évaluée et confirmée ; - documenter les
modalités de paiement et livraison ; - identifier les tâches
d'administration réellement fréquentes.

Livrable : règles métier et parcours validés.

### Axe C --- Contenus, photos et identité

Objectifs : - auditer les photos existantes ; - associer chaque image à
une création ; - définir les besoins photographiques manquants ; -
analyser l'identité actuelle ; - définir une direction artistique
validable ; - concevoir une stratégie de contenu et de narration.

Livrables : inventaire média, recommandations visuelles, direction
artistique et architecture de contenu.

### Axe D --- UX/UI et expérience mobile

Objectifs : - concevoir l'architecture de l'information ; - prototyper
accueil, catalogue, fiche et personnalisation ; - tester le parcours
WhatsApp ; - concevoir l'administration mobile ; - définir les
interactions et animations ; - tester les tâches auprès de Vina et de
personnes représentatives du public cible.

Livrables : parcours, wireframes, prototypes et spécifications UX/UI.

### Axe E --- Architecture et choix technologiques

Objectifs : - comparer les approches frontend ; - comparer CMS,
back-office et backend géré ; - évaluer authentification et
autorisations ; - comparer stockage et optimisation des médias ; -
évaluer hébergement, domaine, coûts et exportabilité ; - définir une
architecture proportionnée.

Livrables : matrice de comparaison, prototypes techniques si
nécessaires, architecture justifiée et décisions documentées.

### Axe F --- Sécurité, performance et qualité

Objectifs : - définir les risques et contrôles ; - tester les
performances sur réseau mobile ; - définir les critères d'accessibilité
; - préparer les stratégies de tests ; - définir sauvegardes et
restauration.

Livrables : exigences non fonctionnelles, stratégie de qualité et plan
de vérification.

### Axe G --- Faisabilité et périmètre du MVP

Objectifs : - confronter le périmètre à la capacité de gestion de Vina
; - mesurer les coûts récurrents ; - vérifier la faisabilité des choix
; - séparer le nécessaire au lancement des évolutions ; - formaliser les
critères de réussite.

Livrable : périmètre MVP validé et base de conception détaillée.

## 33. Sources à privilégier

Pour les recherches ultérieures : - ancien site et contenus directement
fournis par Vina ; - documentation officielle des services comparés ; -
documentation officielle des navigateurs et standards web ; - références
d'accessibilité reconnues ; - documentation des solutions d'hébergement,
CMS et stockage ; - documentation officielle de WhatsApp pour les
mécanismes réellement envisagés ; - sources officielles relatives aux
obligations commerciales et à la protection des données dans les
territoires concernés ; - études et références sectorielles crédibles
pour le commerce artisanal et mobile.

Les prix, quotas, fonctionnalités et conditions des fournisseurs devront
être vérifiés à la date de la recherche.

## 34. Prototypes potentiels

  -----------------------------------------------------------------------
  Prototype               Hypothèse testée        Critère de réussite
  ----------------------- ----------------------- -----------------------
  Page d'accueil animée   Le récit visuel         Compréhension rapide et
                          renforce la marque sans performance acceptable
                          ralentir la découverte  

  Fiche création mobile   Les informations et     Utilisateur comprend
                          photos suffisent à      l'offre et trouve
                          déclencher une demande  l'action

  Lien WhatsApp           Le contexte réduit les  Message correct et
  contextualisé           échanges initiaux       conversation
                                                  compréhensible

  Administration mobile   Vina peut gérer le      Ajout/modification
                          catalogue seule         réussis sur téléphone

  Téléversement photo     Le flux média est       Photo publiée avec
                          simple et fiable        rendu adapté

  Comparatif technique    Une option répond au    Coût, sécurité,
  minimal                 besoin sans             maintenance et export
                          surarchitecture         satisfaisants
  -----------------------------------------------------------------------

Ces prototypes sont des expériences à planifier, pas des travaux à
lancer pendant la rédaction du blueprint.

# PARTIE XII --- SYNTHÈSE ET MATURITÉ

## 35. Synthèse exécutive

ANBS' Créart est une marque artisanale de créations au crochet portée
par Vina. Le projet vise à reconstruire son expérience numérique afin de
présenter les créations disponibles et les possibilités de
personnalisation dans une vitrine mobile-first, visuelle, interactive et
narrative.

Le lancement repose sur un catalogue et une prise de commande finalisée
par WhatsApp. Le paiement en ligne et le panier sont envisagés comme des
évolutions futures, à condition que le trafic et les besoins les
justifient.

Le produit comprend deux dimensions indissociables : - une expérience
publique qui valorise la marque, les créations et facilite le contact
; - une administration mobile qui permet à Vina de gérer les produits,
prix, photos et disponibilités.

Les enjeux majeurs sont la qualité des contenus visuels, la
clarification des règles commerciales, la simplicité d'administration,
la performance mobile et la capacité à évoluer sans complexité
prématurée.

L'architecture, les technologies, les règles détaillées et le périmètre
exact de gestion des demandes restent à rechercher et à valider.

## 36. État de maturité

**État estimé : cadrage produit initial consolidé, blueprint
préliminaire en cours de validation.**

### Déjà établi

-   identité générale du projet ;
-   nature de l'activité ;
-   types d'offre ;
-   marché prioritaire ;
-   canal de finalisation des commandes au lancement ;
-   intention d'évolution vers le commerce en ligne ;
-   direction générale de l'expérience ;
-   besoin d'administration mobile ;
-   existence de photos ;
-   nécessité d'auditer l'identité et l'ancien site ;
-   pipeline de travail : cadrage → blueprint → recherche → conception
    par phases → backlog → sprint planning → implémentation →
    validation.

### Pas encore établi

-   règles commerciales complètes ;
-   contenu exact du catalogue ;
-   parcours précis de personnalisation ;
-   identité visuelle finale ;
-   architecture ;
-   stack ;
-   hébergement ;
-   coûts ;
-   modèle de données définitif ;
-   politique de confidentialité et conservation ;
-   critères quantifiés de réussite ;
-   backlog détaillé et roadmap.

## 37. Prochaine étape recommandée

La prochaine étape est la **construction du programme de recherche
approfondie**, en commençant par l'audit de l'ancien site et la
clarification métier avec Vina.

Ce programme devra : 1. transformer chaque incertitude importante en
question de recherche ; 2. identifier les sources et preuves nécessaires
; 3. organiser les investigations en phases indépendantes ; 4. produire
des livrables vérifiables ; 5. définir les critères de sortie de chaque
phase ; 6. préparer les décisions d'architecture et de conception ; 7.
aboutir à un cahier des charges validable avant l'implémentation.

Il ne faut pas commencer le développement sur la seule base de ce
blueprint. Les choix de technologie, les règles commerciales et les
parcours doivent d'abord être confrontés aux preuves et validés.

------------------------------------------------------------------------

# ANNEXE A --- QUESTIONS DE VALIDATION DU CADRAGE

Les questions ci-dessous sont les décisions les plus susceptibles de
modifier le périmètre ou l'architecture. Elles ne sont pas toutes
bloquantes pour ce blueprint, mais devront être traitées pendant la
recherche.

1.  **Ancien site :** quelle est son URL exacte et est-il encore
    accessible publiquement ?
2.  **Catalogue :** combien de créations environ sont déjà
    photographiées et prêtes à être publiées ?
3.  **Prix :** les prix sont-ils fixes, ou certaines créations
    sont-elles tarifées après discussion ?
4.  **Personnalisation :** quelles dimensions peuvent être
    personnalisées (couleur, taille, modèle, motif, matière, autre) ?
5.  **Disponibilité :** une création publiée est-elle généralement
    unique, reproductible ou les deux selon le cas ?
6.  **Commandes :** Vina souhaite-t-elle suivre les demandes dans
    l'administration, ou WhatsApp constitue-t-il le seul espace de suivi
    au lancement ?
7.  **Livraison :** quelles zones géographiques et modalités sont
    réellement desservies aujourd'hui ?
8.  **Paiement :** quelles méthodes sont utilisées actuellement lors de
    la confirmation d'une commande ?
9.  **Identité :** existe-t-il déjà un logo, des couleurs ou des
    supports de marque que Vina souhaite conserver ?
10. **Gestion :** Vina sera-t-elle l'unique personne à administrer le
    site ?

# ANNEXE B --- GLOSSAIRE INITIAL

  -----------------------------------------------------------------------
  Terme                   Explication simple      Rôle dans le projet
  ----------------------- ----------------------- -----------------------
  Mobile-first            Concevoir d'abord pour  Garantir un usage
                          le téléphone, puis      confortable sur
                          adapter aux écrans plus smartphone
                          grands                  

  CMS                     Système de gestion de   Peut faciliter la
                          contenu permettant de   gestion du catalogue
                          modifier des pages ou   
                          fiches sans coder       

  Back-office             Espace privé de gestion Permet à Vina
                          d'un site               d'administrer les
                                                  créations

  CRUD                    Create, Read, Update,   Opérations de gestion
                          Delete : créer, lire,   des produits
                          modifier, supprimer     

  API                     Interface permettant à  Peut relier le site à
                          deux logiciels          un service de données
                          d'échanger des données  

  Backend                 Partie qui traite les   Protège et fait
                          règles, les accès et    fonctionner
                          les données côté        l'administration
                          serveur                 

  Frontend                Partie visible et       Expérience publique et
                          interactive du site     interface de gestion

  Responsive design       Adaptation de           Téléphone, tablette et
                          l'interface aux tailles ordinateur
                          d'écran                 

  SEO                     Optimisation pour les   Aider les créations à
                          moteurs de recherche    être découvertes

  CDN                     Réseau de serveurs      Accélérer le chargement
                          distribuant les         des images
                          fichiers depuis des     
                          emplacements proches    
                          des visiteurs           

  Authentification        Vérification de         Protéger
                          l'identité d'une        l'administration
                          personne                

  Autorisation            Définition des actions  Limiter les
                          permises à une personne modifications aux
                                                  gestionnaires

  Stockage objet          Service spécialisé dans Héberger les photos des
                          la conservation de      créations
                          fichiers comme les      
                          images                  

  Webhook                 Mécanisme par lequel un Éventuellement utile
                          service avertit         pour des intégrations
                          automatiquement un      futures
                          autre service d'un      
                          événement               

  Analytics               Mesure de l'utilisation Comprendre les visites
                          d'un site               et les demandes

  MVP                     Première version        Lancer sans construire
                          suffisamment complète   toutes les évolutions
                          pour tester la valeur   
                          principale              

  Wireframe               Schéma simplifié de     Préparer les interfaces
                          l'organisation d'une    avant le design
                          page                    détaillé

  Prototype               Version de test d'une   Vérifier une hypothèse
                          interface ou d'un       avant de développer
                          mécanisme               

  Performance web         Rapidité et stabilité   Éviter qu'images et
                          de chargement et        animations pénalisent
                          d'interaction           l'expérience

  Accessibilité           Capacité d'un service à Rendre le site plus
                          être utilisé par des    utilisable
                          personnes aux besoins   
                          variés                  
  -----------------------------------------------------------------------

------------------------------------------------------------------------

**Fin du blueprint --- Version 0.1**

**Décision attendue :** validation du cadrage traduit dans ce blueprint,
correction des hypothèses et confirmation des questions structurantes
avant la rédaction du programme de recherche.
