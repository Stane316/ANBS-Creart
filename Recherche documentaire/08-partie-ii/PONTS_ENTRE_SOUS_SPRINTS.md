# PARTIE II — Ponts entre les neuf sous-sprints

**Version :** 0.3 — lancement documentaire du Sprint 01
**Date :** 26 décembre 2026 (UTC) — directive D-52/SRC-108, référence de consolidation proposée
**Statut :** **ponts documentaires consolidés pour relecture ; Sprint 01 documentaire exécuté pour revue par D-52/SRC-108 (référence proposée) ; PARTIE II close par D-49/SRC-105 ; PARTIE III documentaire ouverte par D-50/SRC-106 ; aucune implémentation ni test réel**
**Périmètre :** relier les trois sprints documentaires et leurs neuf sous-sprints, sans créer de code, de POC, de compte, d’intégration, d’export/restauration réelle ou de déploiement

> **État courant — transition PARTIE III (D-49/SRC-105 et D-50/SRC-106) :** la PARTIE II est close. La PARTIE III est ouverte pour l’**audit documentaire de l’écosystème et de l’agentique**, avec une portée strictement documentaire. Le gate G6 est limité à cette documentation ; **G5 reste non autorisée**. Q-606 et les autres points ouverts restent tracés. Les formulations antérieures des sections historiques ne représentent pas l’état courant.

## 1. Règle de lecture

Les documents existants fournissent les entrées ; les nouveaux livrables de cette passe fournissent les sorties documentaires. Une flèche signifie **dépendance d’information ou de validation**, pas une exécution technique automatique.

Les points ouverts ne sont pas transformés en règles validées. Les responsables proposés sont Vina pour les règles métier, les actifs et l’administration ; le porteur pour les arbitrages, les autorisations et la revue finale.

## 2. Matrice des ponts

| Sous-sprint | Entrées principales | Sortie documentaire | Ponts vers les autres sous-sprints | Points à conserver ou à arbitrer |
|---|---|---|---|---|
| **01.1 — Règles métier et cadrage** | D-13 à D-47, règles métier, questions Q-101 à Q-115 | [Dossier 01.1](sprint-01/01_1_REGLES_METIER.md) : règles relues ou marquées ouvertes, avec responsables ; suivi financier manuel documenté | Alimente 01.2, 02.1, 02.2 et 03.2 | Catégories, prix et suppléments, variantes, quantités, réservation, annulation, capacité et informations pratiques |
| **01.2 — Catalogue, actifs et médias** | Inventaire des actifs, stratégie médias, manifeste existant | [Catalogue](sprint-01/01_2_CATALOGUE.md) et [manifeste](sprint-01/01_2_MANIFESTE_MEDIAS.md) : associations proposées, originaux, auteurs, licences/consentements et manquants inventoriés | Alimente 01.3, 02.1, 02.3 et 03.2 | Q-113/Q-304/Q-307 ; aucun actif, droit ou association supposé |
| **01.3 — Personnalisation, UX et revue** | Formulaire léger, sélecteur simple de lots, architecture de l’information et parcours | [Dossier 01.3](sprint-01/01_3_PERSONNALISATION_UX.md) : champs proposés, états UX et critères documentaires ; revue restante | Alimente 02.2, 02.3 et 03.2 | Q-107/Q-205, Q-401 à Q-403 ; champs exacts et validations UX |
| **02.1 — Panier serveur et modèle de données** | D-15/D-34, D-27, modèle conceptuel et specification du panier | Concepts panier, lignes, variantes, quantités et instantanés de demande, sans schéma SQL | Alimente 02.2, 02.3 et 03.2 | Q-204/Q-502 ; persistance serveur validée, mécanismes à spécifier avant G5 |
| **02.2 — Demande, administration et suivi manuel** | Panier, personnalisation, D-05/D-26/D-38 | Cycle de vie de la demande, liste/détail admin, statuts et rubriques du suivi financier manuel | Alimente 02.3, 03.1 et 03.2 | Q-205/Q-503, Q-112/Q-115 ; mécanisme de création serveur à confirmer/spécifier |
| **02.3 — Sécurité et revue architecture** | Modèle de données, administration et exigences de confidentialité | Matrice des rôles/permissions, médias publics/privés, révocation et proposition d’architecture | Alimente 03.1, 03.2 et 03.3 | Q-110/Q-505/Q-506 ; pas de `ARCHITECTURE_CIBLE.md` sans validation humaine séparée |
| **03.1 — WhatsApp et hébergement** | D-30/D-42, étude WhatsApp, benchmark D-41 | Parcours Cloud API/click-to-chat, consentement, récapitulatif stable et comparaison d’hébergement | Alimente 03.2 et 03.3 | Q-606 fournisseur final, Q-607 compte/consentement/quotas/coûts/webhooks |
| **03.2 — Qualité, sauvegardes et exploitation** | Exigences transverses, plan de validation, sécurité et coûts | Cibles qualité, sauvegarde base + originaux, exports, RPO/RTO et runbook minimal | Alimente 03.3 et toute future étape G5 | Q-601/Q-604/Q-605 ; aucun test, mesure ou restauration exécuté |
| **03.3 — Consolidation et revue PARTIE II** | Tous les livrables et registres | Dossier consolidé, questions/risques actualisés et bilan pour revue humaine | PARTIE II close par D-49 ; PARTIE III documentaire ouverte par D-50, sans implémentation | Q-606 ouvert ; G6 limité à la documentation ; G5 non autorisée |

## 3. Chaînes critiques à conserver

### Chaîne A — catalogue → panier → demande → administration

`01.1` fournit les règles ; `01.2` fournit les médias et leurs droits ; `02.1` conserve le panier serveur ; `02.2` crée et administre la demande ; `02.3` isole les données privées. Aucune étape ne prouve à elle seule une réception ou une commande confirmée.

### Chaîne B — médias → stockage → WhatsApp → sauvegarde

`01.2` documente original, auteur, licence/permission, consentement et associations ; `02.3` sépare médias publics et privés ; `03.1` traite les limites de transmission WhatsApp ; `03.2` couvre les originaux, manifestes, droits et permissions dans les exports et sauvegardes.

### Chaîne C — permissions → administration → exports → sécurité

`02.2` définit ce que Vina doit voir et annuler ; `02.3` définit les rôles et la révocation ; `03.2` définit les exports minimisés, journaux et procédures d’incident. Aucun secret ou donnée personnelle réelle ne doit être copié dans la documentation.

### Chaîne D — hébergement → quotas/coûts → exploitation

`03.1` compare Netlify/Vercel/Cloudflare sans choisir le fournisseur final ; `03.2` utilise les quotas, sauvegardes et exports pour définir la maintenance ; Q-606 reste ouvert et aucun tarif ou budget n’est inventé.

## 4. Autorisations et limites de cette consolidation

- G2 et G3 sont validés par D-45/SRC-101, avec les points ouverts conservés.
- Le prompt Sprint 01 est autorisé pour utilisation en G4 par D-46/SRC-102 ; **D-52/SRC-108, référence proposée, a lancé l’exécution documentaire du Sprint 01 pour revue** ; les livrables sont dans `sprint-01/`.
- La présente consolidation documentaire des sprints 02 et 03 répond à la directive actuelle du porteur de continuer ces sprints en documentation et de relier les sous-sprints.
- G5 — implémentation — reste non autorisée. G6 — PARTIE III documentaire — est ouvert par D-49/D-50 dans le seul périmètre de l’audit de l’écosystème et de l’agentique.
- Aucun prompt 02 ou 03 n’est généré dans cette passe : les livrables documentaires et leurs ponts sont produits directement.

## 5. Points de revue humaine

1. Vina : règles métier, taxonomie, prix/suppléments, variantes, disponibilité, annulation et champs de personnalisation.
2. Vina : originaux, auteurs, licences, consentements et associations des médias.
3. Vina/porteur : statuts de demande, annulation, comptes, rôles et propriété des accès.
4. Porteur : fournisseur final Q-606, configuration WhatsApp Q-607, revue du dossier PARTIE III documentaire et autorisations G5 si une implémentation est demandée.
5. Porteur/conseil compétent : analyse juridique applicable avant production ou données réelles.
