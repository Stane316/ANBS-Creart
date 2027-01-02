# Journal des interventions

**Version :** 1.0
**Date de création :** 26 décembre 2026 (UTC)
**Branche :** `arena/7f26b3c2-anbs-creart`

---

## Règle

Ce journal consigne **uniquement les interventions réellement réalisées**.

- Une entrée est ajoutée **après** l’intervention, jamais avant.
- Chaque entrée cite le commit correspondant.
- Une intervention non vérifiée est marquée comme telle.
- Aucune entrée ne décrit un travail anticipé.

---

## Format d’une entrée

```markdown
### JJ/MM/AAAA — <titre>

- **Vague :** n
- **Chantier :** C-xx
- **Commit :** <sha>
- **Fichiers modifiés :** …
- **Vérifications exécutées :** …
- **Résultat :** …
- **Problèmes restants :** …
- **Validation humaine :** demandée / obtenue / non requise
```

---

## Interventions

### 26/12/2026 — Vague 1 : assainissement

- **Vague :** 1
- **Chantiers :** C-01, C-02, C-03, C-15
- **Commit :** `ab4456f`
- **Fichiers modifiés :** 150 — 128 suppressions, 18 renommages, 4 modifications

**Suppressions**

| Élément | Volume |
|---|---|
| `.aistudio/` | 118 fichiers, 15 Mo |
| Fichiers `Paste_*` | 4 fichiers, 339 Ko |
| `src/assets/images/` | 6 fichiers, 4,7 Mo |

**Déplacements**

| De | Vers |
|---|---|
| `public/assets/aistudio/WhatsApp_Image_*.jpeg` (17) | `public/assets/photos/` avec noms lisibles |
| `public/assets/aistudio/T2_VIOLET_D_ATELIER_49381c0d.png` | `public/assets/photos/atelier-moodboard-t2.png` |

**Modifications**

| Fichier | Changement |
|---|---|
| `src/data/seed.ts` | 18 chemins mis à jour |
| `src/components/admin/AdminProductModal.tsx` | Placeholder mis à jour |
| `.gitignore` | Règle `.aistudio/` ajoutée |
| `package.json` | 3 dépendances retirées + `esbuild` corrigé |

**Vérifications exécutées**

| Vérification | Résultat |
|---|---|
| `npm install` | **Succès** — 0 vulnérabilité |
| `npm run build` | **Succès** — 2150 modules, 515 ms |
| `npm run lint` (`tsc --noEmit`) | **Succès** — exit 0 |
| `grep -r "assets/aistudio" src/` | **0 référence** |
| `grep -r "assets/images" src/` | **0 référence** |
| `git ls-files .aistudio` | **0 fichier** |

**Problèmes restants**

| Problème | Gravité | Suite |
|---|---|---|
| `bun.lock` toujours présent | Moyen | C-05 (vague 2) |
| `package-lock.json` généré | Information | À conserver — voir ci-dessous |
| Bundle JS de 653 Ko (gzip 195 Ko) | Moyen | C-14 / vague 5 |
| Rendu visuel non vérifié | **Élevé** | **Revue humaine requise** |
| 1 photographie non référencée (`photo-non-referencee-01.jpeg`) | Faible | À identifier |

**Validation humaine : obtenue** (D1 à D4 validées avant exécution).

---

### 26/12/2026 — Vague 2 : outillage et fiabilisation

- **Vague :** 2
- **Chantiers :** C-05, C-06, C-07, C-18
- **Commit :** `d466db3`
- **Fichiers modifiés :** 8 — 1 suppression, 2 créations, 5 modifications

**Suppressions**

| Élément | Volume |
|---|---|
| `bun.lock` | 1 fichier, 68 Ko |

**Créations**

| Fichier | Contenu |
|---|---|
| `LICENSES.md` | Notices de licences tierces |
| `docs/consolidation/vagues/vague-02-outillage.md` | Bilan de la vague (§9 à §12) |

**Modifications**

| Fichier | Changement |
|---|---|
| `package.json` | Nom, version, description, 3 scripts ajoutés, `clean` corrigé |
| `README.md` | Réécriture complète — le modèle AI Studio est remplacé |
| `.gitignore` | Règle `bun.lock` / `bun.lockb` |
| `src/components/ui/Dock.tsx` | Notice de provenance React Bits ajoutée |
| `docs/consolidation/` | Backlog, journal, README de consolidation mis à jour |

**Vérifications exécutées**

| Vérification | Résultat |
|---|---|
| `npm ci` | **Succès** — 63 paquets, 0 vulnérabilité |
| `npm test` | **14 tests, 14 réussis**, 0 échec, 0 sauté |
| `npm run typecheck` | **Succès** — exit 0 |
| `npm run build` | **Succès** — 2150 modules |
| `npm run verify` | **Succès** — exit 0 |

**Constat notable**

Les 14 tests existaient mais **n’étaient jamais exécutables** : aucun script
ne les lançait, et `node --test` seul échoue sur les imports TypeScript sans
extension. Le runner `tsx`, déjà installé, les résout.

**Problèmes restants**

| Problème | Gravité | Suite |
|---|---|---|
| `.env.example` obsolète (`GEMINI_API_KEY`) | Faible | Signalé, non corrigé |
| `metadata.json` obsolète (capacité Gemini) | Faible | Signalé, non corrigé |
| `autoprefixer` inutilisé | Faible | Signalé, non corrigé |
| Outils de build en `dependencies` | Faible | Signalé, non corrigé |
| Aucun linter installé | Faible | Signalé, non corrigé |
| Bundle JS de 653 Ko (gzip 195 Ko) | Moyenne | C-14 / vague 5 |

**Validation humaine : obtenue** (vague 2 lancée sur demande explicite).

---

### 26/12/2026 — Clôture de la vague 2 : décisions du propriétaire

- **Vague :** 2
- **Chantiers :** C-18, C-05
- **Commit :** `68619c3`
- **Fichiers modifiés :** 8 — 0 suppression, 0 création, 8 modifications

**Décisions enregistrées**

| # | Décision | Portée |
|---|---|---|
| **D-18.1** | Corbel **conservé tel quel** — usage autorisé. **Contrainte :** l’effet visuel du composant est l’objet de la recherche ; il ne doit jamais être réduit, simplifié ou affaibli. | C-18 |
| **D-18.2** | Le projet est **propriétaire**. Aucun fichier `LICENSE`. | C-18 |
| **D-05.1** | Le plugin mort `copy-unbundled-src-assets` est **supprimé** de `vite.config.ts`. | C-05 |
| **D-01.1** | La **revue visuelle de la vague 1 est validée**. | Vague 1 |

**Modifications**

| Fichier | Changement |
|---|---|
| `LICENSES.md` | Version 2.0 — §0 décisions, §3 et §4 résolus |
| `vite.config.ts` | Plugin mort supprimé ; import `fs` retiré |
| `src/components/ui/Dock.tsx` | Contrainte de préservation ajoutée à la notice |
| `src/components/admin/CorbelAdminDashboard.tsx` | Notice de provenance + contrainte de préservation |
| `src/components/admin/CorbelPrimitives.tsx` | Idem |
| `src/components/admin/corbel.css` | Idem |
| `docs/consolidation/vagues/vague-02-outillage.md` | Version 1.2 — §10 décisions, §11 validée |
| `docs/consolidation/suivi/backlog-consolidation.md` | C-18 → Terminé |

**Vérifications exécutées**

| Vérification | Résultat |
|---|---|
| `grep "fs\." vite.config.ts` | **0 référence** hors commentaire |
| `npm run verify` | **Succès** — 14/14 tests, build vert |
| Variables `--cb-*` dans `corbel.css` | **313, inchangées** |
| Notices présentes | **4 fichiers sur 4** |

**Aucune modification visuelle.** Les notices sont des commentaires ; les
313 variables CSS de Corbel sont intactes.

**Validation humaine : obtenue** (D-18.1, D-18.2, D-05.1, D-01.1).

---

### 26/12/2026 — Vague 3 : modèle de données métier

- **Vague :** 3
- **Chantier :** C-08
- **Commit :** `cbb5c93`
- **Fichiers modifiés :** 5 — 2 créations, 3 modifications

**Créations**

| Fichier | Contenu |
|---|---|
| `supabase/migrations/0003_align_frontend_model.sql` | 14 instructions — colonnes, enums, remplissage, contrainte |
| `supabase/migrations/0004_replace_request_enums.sql` | 9 instructions — remplacement des enums + correction RLS |

**Modifications**

| Fichier | Changement |
|---|---|
| `docs/consolidation/vagues/vague-03-modele-donnees.md` | Version 1.1 — bilan complet |
| `docs/consolidation/suivi/backlog-consolidation.md` | C-08 → En attente de validation |
| `docs/consolidation/README.md` | Vague 3 → Migrations écrites, non appliquées |

**Aucun fichier existant du schéma n'a été modifié.** `0001_init.sql`,
`0002_rls.sql` et `seed.sql` sont intacts — une migration appliquée fait foi
d'histoire.

**Défaut découvert pendant l'exécution**

La politique RLS `requests_update_own` (`0002_rls.sql` ligne 205) filtre sur
`status in ('draft', 'submitted')`. Ces valeurs disparaissent avec `0004`.
Sans correction, **chaque mise à jour d'une demande par sa propriétaire aurait
levé une erreur**. Corrigée en `0004` §4.

Ce défaut **n'était pas dans le plan initial**.

**Vérifications exécutées**

| Vérification | Méthode | Résultat |
|---|---|---|
| Syntaxe des 5 fichiers SQL | `pglast` v8.9 — parseur officiel PostgreSQL | **5/5 sans erreur** |
| Colonnes référencées | Script comparant chaque référence au schéma `0001` + `0003` | **Aucune colonne inexistante** |
| Valeurs d'enum orphelines | `git grep` sur tout le dépôt | **Aucune hors `0001`/`0002`** |
| Politiques RLS impactées | Revue des 30 politiques | **1 trouvée, 1 corrigée** |
| Correspondance TS ↔ SQL | Script sur `src/types/index.ts` | **66 champs, 3 écarts** |
| Build frontend | `npm run verify` | **Vert** — 14/14 tests |

**Non vérifié**

| Élément | Raison |
|---|---|
| **Exécution réelle des migrations** | Aucun serveur PostgreSQL disponible |
| Comportement de la contrainte `check` | Idem |
| Résultat du `using case` sur données réelles | Idem |
| Politiques RLS avec de vrais rôles | Idem |

**Problèmes restants**

| Problème | Gravité | Suite |
|---|---|---|
| **Aucune migration appliquée** | **Élevée** | Sauvegarde + fenêtre de maintenance ; **0004 hors transaction** |
| Remplissage `is_available = false → 'sur_commande'` | Moyenne | Hypothèse à valider |
| `CartItem` : 3 champs sans colonne | Moyenne | Instantanés ou jointure — à trancher |
| Machine à états non contrainte en base | Moyenne | `with check` ou application seule — à trancher |
| `financial` jsonb non validé | Moyenne | Trois options — à trancher |
| `price` TS encore obligatoire | Information | Exception n°2 non appliquée |

**Validation humaine : demandée** — 8 points en §12 du bilan.

---

### 26/12/2026 — Vague 3 : réexamen exhaustif du périmètre

- **Vague :** 3
- **Chantier :** C-08
- **Commit :** `bbbbfb8`
- **Fichiers modifiés :** 5 — 1 création, 4 modifications

**Motif.** Le bilan initial couvrait le périmètre de façon incomplète. Le
demande explicite a été de le reprendre entièrement.

**Création**

| Fichier | Contenu |
|---|---|
| `supabase/migrations/0005_rls_hardening.sql` | 7 instructions — droits d’accès |

**Modifications**

| Fichier | Changement |
|---|---|
| `docs/consolidation/vagues/vague-03-modele-donnees.md` | Version 2.0 — bilan exhaustif, 13 points avec recommandations |
| `docs/consolidation/suivi/backlog-consolidation.md` | C-08 → 13 points |
| `docs/consolidation/README.md` | Vague 3 → périmètre couvert |

**Trois défauts découverts à la réexamen**

| # | Défaut | Gravité | Corrigé par |
|---|---|---|---|
| A | `request_items` **n’a aucune politique d’écriture** — table inutilisable | **Élevée** | `0005` §1 |
| B | `internal_notes` et `financial` **lisibles par la cliente** | **Élevée** | `0005` §2 |
| C | **Aucun profil ne peut être créé** — rôles `manager`/`admin` inatteignables, politiques mortes | **Élevée** | `0005` §3 |

Le défaut B est **né de la vague 3 elle-même** : `0003` a ajouté les deux
colonnes sensibles sans vérifier qui pouvait les lire.

**Quatre types frontend manquants dans l’analyse initiale**

| Type | Couvert maintenant |
|---|---|
| `ShopSettings` (12 champs) | §5.7 — clés proposées, aucune ne correspond au seed |
| `FinancialRecord` (4 champs) | §5.6 |
| `StoreState` (6 champs) | §5.8 — agrégat client, pas d’équivalent SQL |
| 6 énumérations + `AppRoute` + `ProductSort` + `ProductFilterOptions` | §5.8 — sans équivalent SQL, assumé |

**Vérifications exécutées**

| Vérification | Méthode | Résultat |
|---|---|---|
| Syntaxe des 6 fichiers SQL | `pglast` v8.9 | **6/6 sans erreur** |
| Références de `0005` | Script sur le schéma | **Toutes valides** |
| Politiques par table et par commande | Script sur `0002` | **`request_items` sans écriture** |
| Colonnes sensibles exposées | Revue des politiques de lecture | **2 colonnes exposées** |
| Création de profil | Recherche de trigger sur `auth.users` | **Aucun** |
| Inventaire des contraintes | Script sur les 5 migrations | **10 `check`, 8 `unique`, 63 `not null`** |
| Impact de `price: number \| null` | `grep` sur `src/` | **11 occurrences, 7 fichiers** |
| Build frontend | `npm run verify` | **Vert** — 14/14 tests |

**Non vérifié**

| Élément | Raison |
|---|---|
| **Exécution réelle des migrations** | Aucun serveur PostgreSQL disponible |
| Effet du `revoke` colonne sur le client | Idem |
| Déclencheur `handle_new_user` | Idem |

**Validation humaine : demandée** — 13 points en §13 du bilan, chacun avec une
recommandation.

---

### 26/12/2026 — Vague 3 : application des décisions validées

- **Vague :** 3
- **Chantier :** C-08
- **Commit :** `b40993a`
- **Fichiers modifiés :** 10 — 5 créations, 5 modifications

**Les treize points ont été validés par le propriétaire, sans exception.**

**Créations**

| Fichier | Contenu |
|---|---|
| `supabase/migrations/0006_cart_items_snapshots.sql` | Point 3 — instantanés du panier |
| `supabase/migrations/0007_request_constraints.sql` | Points 4 et 5 — machine à états et finances |
| `src/data/settingsKeys.ts` | Point 12 — douze clés, source unique de vérité |
| `scripts/generate-settings-seed.ts` | Génération du SQL depuis la constante |
| `src/data/settingsKeys.test.ts` | 4 tests de verrouillage |

**Modifications**

| Fichier | Changement |
|---|---|
| `supabase/seed.sql` | Bloc settings régénéré — douze clés, quatre obsolètes supprimées |
| `package.json` | Script `seed:settings` ; intégré à `verify` |
| `docs/consolidation/vagues/vague-03-modele-donnees.md` | Version 2.1 — §7.4 à §7.6, §14 décisions, §16 procédure |
| `docs/consolidation/suivi/backlog-consolidation.md` | C-08 → Décidé |
| `docs/consolidation/README.md` | Vague 3 → Décidé |

**Point 12 — la dérive est rendue impossible**

| Mécanisme | Effet |
|---|---|
| `satisfies Record<keyof ShopSettings, string>` | Un champ ajouté sans clé fait échouer `tsc --noEmit` |
| `npm run seed:settings -- --check` | Un seed désynchronisé fait échouer `npm run verify` |
| Test sur les clés obsolètes | `site.name`, `site.currency`, `site.locale`, `demo.mode` ne peuvent pas revenir |

**Bug trouvé et corrigé pendant l’exécution**

Le générateur produisait un point-virgule **avant** `on conflict`, ce qui
coupait l’instruction `INSERT` en deux. `pglast` l’a détecté :

```text
ERREUR supabase/seed.sql: syntax error at or near "on", at index 3450
```

Sans le parseur officiel, ce défaut serait passé inaperçu jusqu’à
l’exécution réelle.

**Vérifications exécutées**

| Vérification | Méthode | Résultat |
|---|---|---|
| Syntaxe des 8 fichiers SQL | `pglast` v8.9 | **8/8 sans erreur** |
| Références de `0006` et `0007` | Script sur le schéma | **Aucune inexistante** |
| Synchronisation du seed | `npm run seed:settings -- --check` | **Synchronisé** |
| Tests unitaires | `npm test` | **18/18** — 4 nouveaux |
| Chaîne complète | `npm run verify` | **Vert** |

**Non vérifié**

| Élément | Raison |
|---|---|
| **Exécution des migrations `0003` à `0007`** | Aucun serveur PostgreSQL disponible |
| Contrainte `?&` sur des données réelles | Idem |
| Effet du `revoke` colonne sur le client | Idem |
| Déclencheur `handle_new_user` | Idem |

**Validation humaine : obtenue** — les treize points sont validés. Une
procédure d’application est fournie en §16 du bilan.

### 26/12/2026 — Vague 4 : intégration Supabase (C-09, C-10, C-11)

- **Vague :** 4
- **Chantiers :** C-09, C-10, C-11
- **Commit :** en cours
- **Fichiers créés :** `src/data/supabase/` (`config.ts`, `config.test.ts`,
  `client.ts`, `errors.ts`, `mappers.ts`, `mappers.test.ts`,
  `repositories/catalog.ts`, `repositories/requests.ts`,
  `repositories/settings.ts`), `src/services/connectedAdapter.ts`
- **Fichiers modifiés :** `src/services/storageAdapter.ts`, `src/main.tsx`,
  `src/types/index.ts`, `src/utils/logic.ts`, `src/components/layout/Footer.tsx`,
  `src/data/settingsKeys.ts`, `.env.example`, `package.json`, `package-lock.json`

**Décision architecturale**

`StoreAdapter` est synchrone, Supabase ne l’est pas. Plutôt que de rendre
l’interface asynchrone — ce qui aurait réécrit ses douze points d’appel —
l’hydratation a lieu **une fois au démarrage** ; les lectures sont ensuite
servies par un cache synchrone et les écritures diffusées par diff.

Conséquence assumée : une écriture peut échouer après le retour de
`saveState()`. L’erreur passe par un gestionnaire injecté plutôt que d’être
ignorée.

**Vérifications exécutées**

| Contrôle | Méthode | Résultat |
|---|---|---|
| Typecheck | `tsc --noEmit` | **exit 0** |
| Tests unitaires | `tsx --test` | **51/51** — 31 nouveaux |
| Build | `vite build` | **OK** |
| Chaîne complète | `npm run verify` | **Vert** |
| Synchronisation du seed | `npm run seed:settings -- --check` | **Synchronisé** |
| Audit sécurité (6 contrôles) | `grep` ciblés | **6/6 OK** |

**Non vérifié**

| Élément | Raison |
|---|---|
| Parcours lecture réel | Aucun projet Supabase accessible |
| Parcours écriture réel | Idem |
| RLS avec de vrais rôles | Idem |
| Rendu de l’écran d’erreur de démarrage | Aucun navigateur |
| Rendu de l’indicateur de mode | Idem |

**Points ouverts transmis au propriétaire**

1. 🔴 **RLS** — `requests_insert_own` exige `owner_id = auth.uid()` ; le
   formulaire public échouera. Trois options documentées.
2. 🟠 **Bundle +228 Ko** — `supabase-js` entre dans le bundle même en mode
   démo.
3. 🟠 **Modifications de catalogue non écrites** — aucun `upsertCreation` ;
   le manque est signalé explicitement.
4. 🟡 Table `carts` non exploitée.
5. 🟡 Table `categories` non lue.

**Statut : code complet, non éprouvé. Aucune suite autorisée.**

---

| Date | Action | Commit |
|---|---|---|
| 26/12/2026 | Création du programme de consolidation et de sa structure documentaire | `57824f8` |

> Cette entrée concerne la **documentation du programme**, pas une
> intervention sur le code.
