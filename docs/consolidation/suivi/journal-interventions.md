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
- **Commit :** `à compléter après commit`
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

## Préparation documentaire (hors développement)

| Date | Action | Commit |
|---|---|---|
| 26/12/2026 | Création du programme de consolidation et de sa structure documentaire | `à compléter` |

> Cette entrée concerne la **documentation du programme**, pas une
> intervention sur le code.
