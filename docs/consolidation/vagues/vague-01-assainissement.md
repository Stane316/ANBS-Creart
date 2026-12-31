# Vague 1 — Assainissement

**Version :** 1.0
**Date :** 26 décembre 2026 (UTC)
**Statut :** **NON DÉMARRÉE** — plan à valider
**Chantiers :** C-01, C-02, C-03, C-15

---

## 1. Objectifs

Obtenir un repository propre, sans artefacts de génération ni ressources
inutiles, **en préservant les photographies réelles et les ressources utiles
au produit**.

---

## 2. Périmètre

| Chantier | Élément | Volume |
|---|---|---:|
| **C-01** | Purge de `.aistudio/` | 118 fichiers, 15 Mo |
| **C-02** | Tri de `public/assets/aistudio/` | 22 fichiers, 3,8 Mo |
| **C-03** | Retrait de 3 dépendances | `@google/genai`, `express`, `dotenv` |
| **C-15** | Suppression des images mortes | 6 fichiers, 4,7 Mo |

**Volume total concerné : ~23,5 Mo et 149 fichiers.**

---

## 3. Fichiers concernés

| Fichier | Action |
|---|---|
| `.aistudio/` (tout le dossier) | **Suppression** |
| `.gitignore` | Ajout de la règle `.aistudio/` |
| `public/assets/aistudio/WhatsApp_Image_*.jpeg` (17) | **Déplacement** |
| `public/assets/aistudio/Paste_*` (4) | **Suppression** |
| `public/assets/aistudio/T2_VIOLET_D_ATELIER_*.png` (1) | **Décision requise** |
| `src/data/seed.ts` | Mise à jour des 18 chemins |
| `src/components/admin/AdminProductModal.tsx` | Mise à jour du placeholder |
| `src/assets/images/` (6) | **Suppression** |
| `package.json` | Retrait de 3 dépendances |

---

## 4. Inventaire de sécurité

**À établir avant toute suppression.** Liste exhaustive et vérifiable des
fichiers concernés, avec leur taille et leur référence dans le code.

| Contrôle | Commande |
|---|---|
| Fichiers suivis par Git | `git ls-files .aistudio \| wc -l` |
| Références dans le code | `grep -rn "assets/aistudio" src/` |
| Références dans la documentation | `grep -rn "assets/aistudio" docs/` |
| Taille réelle | `du -sh .aistudio public/assets src/assets` |

---

## 5. Décisions requises avant exécution

| # | Décision | Options | Recommandation |
|---|---|---|---|
| **D1** | **Les 4 fichiers `Paste_*`** contiennent des prompts, dont le « MASTER PROMPT » du projet et une référence à un composant tiers. | Supprimer / Conserver ailleurs | **Supprimer** — ce ne sont pas des ressources applicatives et ils sont servis publiquement |
| **D2** | **Le moodboard T2** est dupliqué avec `Recherche documentaire/03-marque/moodboards/T2_VIOLET_D_ATELIER.png`. | Supprimer la copie / Conserver | **Supprimer la copie** — l’archive documentaire est la source |
| **D3** | **Nouveau chemin des 17 photographies** | `public/assets/photos/` / `public/photos/` | **`public/assets/photos/`** — cohérent avec l’existant |
| **D4** | **Le moodboard est-il utilisé dans l’interface ?** | `seed.ts` le référence (`atelierMoodT2`) | À vérifier avant suppression |

> **Aucune de ces décisions n’est appliquée.** Elles sont proposées.

---

## 6. Travaux prévus

### Étape 1 — Inventaire et sauvegarde

- [ ] Lister exhaustivement les fichiers à supprimer
- [ ] Vérifier les références dans `src/`, `docs/` et `public/`
- [ ] Confirmer l’absence de référence aux 6 images de `src/assets/images/`

### Étape 2 — Déplacement des photographies

- [ ] Créer `public/assets/photos/`
- [ ] Déplacer les 17 fichiers `WhatsApp_Image_*.jpeg`
- [ ] Renommer selon une convention lisible (à définir avec D3)
- [ ] Mettre à jour les 18 chemins dans `src/data/seed.ts`
- [ ] Mettre à jour le placeholder de `AdminProductModal.tsx`

### Étape 3 — Suppressions

- [ ] Supprimer `.aistudio/`
- [ ] Supprimer les 4 fichiers `Paste_*`
- [ ] Supprimer le moodboard dupliqué (selon D2)
- [ ] Supprimer `src/assets/images/` (6 fichiers)

### Étape 4 — Configuration

- [ ] Ajouter `.aistudio/` au `.gitignore`
- [ ] Retirer `@google/genai`, `express`, `dotenv` de `package.json`

### Étape 5 — Vérifications

- [ ] `npm install` puis `npm run build`
- [ ] `git ls-files` — confirmer l’absence des éléments supprimés
- [ ] `grep -rn "assets/aistudio" src/` — doit être vide
- [ ] Revue visuelle humaine

---

## 7. Dépendances

| Dépendance | Nature |
|---|---|
| Aucune | Première vague |
| Prérequis pour la vague 2 | Fort — les tests et le README portent sur un dépôt nettoyé |

---

## 8. Critères d’acceptation

| # | Critère | Vérification |
|---|---|---|
| 1 | `.aistudio/` absent du dépôt | `git ls-files .aistudio` → vide |
| 2 | `.gitignore` exclut `.aistudio/` | Lecture |
| 3 | 17 photographies préservées | Inventaire avant/après |
| 4 | 4 prompts supprimés | `git ls-files` |
| 5 | Moodboard dédupliqué | Un seul exemplaire |
| 6 | Aucun chemin `/assets/aistudio/` dans le code | `grep` → vide |
| 7 | 3 dépendances retirées | `package.json` |
| 8 | 6 images mortes supprimées | `git ls-files src/assets/images` → vide |
| 9 | Build vert | `npm run build` exécuté |
| 10 | Aucune régression visuelle | **Revue humaine** |

---

## 9. Tests

| Test | Méthode | Bloquant |
|---|---|---|
| Build | `npm run build` | Oui |
| Absence de référence morte | `grep` | Oui |
| Absence de fichier supprimé | `git ls-files` | Oui |
| Rendu visuel | Revue humaine | **Oui — non automatisable ici** |

**Aucun test automatisé ne peut valider le rendu visuel** dans cet
environnement (aucun navigateur).

---

## 10. Résultats

**Exécutée le 26 décembre 2026.**

| Chantier | Résultat |
|---|---|
| **C-01** | `.aistudio/` supprimé — 118 fichiers, 15 Mo. Règle `.aistudio/` ajoutée au `.gitignore`. |
| **C-02** | 18 fichiers déplacés vers `public/assets/photos/` avec noms lisibles. 4 prompts supprimés. `seed.ts` et `AdminProductModal.tsx` mis à jour. |
| **C-03** | `@google/genai`, `express`, `dotenv` retirés. `@types/express` retiré également. |
| **C-15** | 6 images mortes supprimées — 4,7 Mo. |

**Volume retiré du dépôt : ~20 Mo et 128 fichiers.**

### Vérifications exécutées

| Vérification | Résultat |
|---|---|
| `npm install` | Succès — 0 vulnérabilité |
| `npm run build` | Succès — 2150 modules, 515 ms |
| `npm run lint` (`tsc --noEmit`) | Succès — exit 0 |
| `grep -r "assets/aistudio" src/` | 0 référence |
| `grep -r "assets/images" src/` | 0 référence |
| `git ls-files .aistudio` | 0 fichier |
| `git ls-files public/assets/photos` | 18 fichiers |

### Déblocage nécessaire, hors périmètre initial

`npm install` échouait sur un conflit de dépendances **préexistant** :

```text
peerOptional esbuild@"^0.27.0 || ^0.28.0" from vite@8.4.6
dev esbuild@"^0.25.0" from the root project
```

`esbuild` n’est **pas utilisé directement** dans le code, mais sa version
déclarée était incompatible avec Vite 8. Corrigé en `^0.28.0`.

**Ce correctif n’appartenait pas à C-01/C-02/C-03/C-15** : il était nécessaire
pour rendre l’installation possible. Il est rattaché à **C-05** (vague 2).

---

## 11. Décisions prises

| # | Décision | Date | Par |
|---|---|---|---|
| **D1** | Supprimer les 4 fichiers `Paste_*` — prompts, pas des ressources applicatives | 26/12/2026 | Utilisateur |
| **D2** | Supprimer la copie du moodboard — **révisée en cours d’exécution** : le moodboard est utilisé par l’interface, il est donc **déplacé** et non supprimé | 26/12/2026 | Agent, sur le fondement de D4 |
| **D3** | Nouveau chemin : `public/assets/photos/` | 26/12/2026 | Utilisateur |
| **D4** | Vérifier l’usage du moodboard avant suppression — **vérification effectuée** : utilisé à `AtelierPage.tsx:91` et via `HERO_MEDIA` | 26/12/2026 | Agent |

> **Écart assumé sur D2.** La vérification demandée par D4 a révélé que le
> moodboard n’est pas un doublon inutile : il est affiché dans l’interface.
> Supprimer la copie aurait cassé la page Atelier. Il a donc été déplacé vers
> `public/assets/photos/atelier-moodboard-t2.png`.

---

## 12. Problèmes restants

| Problème | Gravité | Suite |
|---|---|---|
| **Rendu visuel non vérifié** | **Élevé** | Revue humaine requise — aucun navigateur disponible |
| `bun.lock` toujours présent | Moyen | C-05 (vague 2) |
| `package-lock.json` généré par l’installation | Information | À conserver — voir §10 |
| Bundle JS de 653 Ko (gzip 195 Ko) | Moyen | C-14 (vague 5) |
| 1 photographie non référencée (`photo-non-referencee-01.jpeg`) | Faible | À identifier par Vina |
| Images encore en JPEG, sans WebP/AVIF | Moyen | C-14 (vague 5) |

---

## 13. Statut de validation

| Élément | État |
|---|---|
| Plan | **Validé** |
| Exécution | **Terminée** |
| Build | **Vert** |
| Typecheck | **Vert** |
| Bilan | Produit (§10) |
| **Revue visuelle humaine** | **Requise — non effectuée** |
| **Passage à la vague 2** | **Non autorisé** — en attente de la revue visuelle |
