# Preuve — Mesure des trois archives visuelles

**Date :** 26 décembre 2026 (UTC)
**Méthode :** analyse pixel par pixel des fichiers PNG avec Pillow 13.0.0
**Fichiers mesurés :** `Recherche documentaire/03-marque/moodboards/`

> **Pourquoi cette preuve.** Je n’ai pas de capacité de vision : je ne peux
> pas « regarder » une image. J’ai donc mesuré les pixels pour obtenir des
> données objectives plutôt que de décrire de mémoire ce que je n’ai pas vu.
> Les chiffres ci-dessous sont **calculés**, pas interprétés.

---

## 1. Mesures globales

| Moodboard | Dimensions | Luminance moy. | Contraste (σ) | Saturation moy. | Part violette |
|---|---|---:|---:|---:|---:|
| T1 — Fil & Terre | 832 × 1248 (portrait) | 109,3 | 48,5 | 0,407 | 0,0 % |
| **T2 — Violet d’Atelier** | **1248 × 832 (paysage)** | **176,3** | **50,0** | **0,149** | **18,0 %** |
| T3 — Lin & Encre | 832 × 1248 (portrait) | 169,4 | 63,1 | 0,197 | 0,0 % |

Lecture :

- **T2 est le plus clair et le moins saturé** des trois. C’est cohérent avec
  l’intention documentée (« fonds clairs »).
- **T2 est le seul à contenir du violet**, et seulement 18 % des pixels colorés.
- **T1 est le plus sombre et le plus saturé** — cohérent avec « terracotta et olive ».
- **T3 a le contraste le plus élevé** — cohérent avec « lin et encre ».

## 2. Couleurs dominantes mesurées

| Rang | T2 — couleur mesurée | Part |
|---|---|---:|
| 1 | `#D5C9BC` | 8,7 % |
| 2 | `#BCAC9E` | 5,7 % |
| 3 | `#CEC2B5` | 5,5 % |
| 4 | `#C6B9AB` | 4,1 % |
| 5 | `#45353C` | 3,2 % |
| 6 | `#EFE8E1` | 2,1 % |

**Constat :** T2 est dominé par des **gris-beige chauds**, pas par du violet.
Le nom « Violet d’Atelier » surévalue la présence du violet dans l’image.

## 3. Vérification de la palette documentée

`TERRITOIRES_CREATIFS.md` §3 publie une palette pour T2. Je l’ai confrontée
aux pixels réels (distance euclidienne RGB, 0 = identique) :

| Couleur documentée | HEX | Plus proche dans l’image | Distance |
|---|---|---|---:|
| Crème | `#FCF8F1` | `#FCF8F1` | **0,0** |
| Lavande | `#EEE7F3` | `#F1EEEB` | 11,0 |
| Prune | `#4B2E5A` | `#4A3754` | 10,9 |
| Violet | `#6E4B7E` | `#6A547B` | 10,3 |
| Terracotta | `#9A513A` | `#836242` | 29,7 |

**Conclusion : la palette documentée est fidèle à l’image.** Les distances
sont faibles (≤ 11) sauf pour la terracotta, qui est un accent marginal.
Le document est donc une source fiable pour T2.

## 4. Confrontation avec la palette implémentée

`src/styles/index.css` (Sprint 2) contre l’image T2 :

| Token implémenté | HEX | Plus proche dans T2 | Distance | Lecture |
|---|---|---|---:|---|
| `--creart-paper` | `#FAF7F2` | `#FAF7F2` | **0,0** | Identique |
| `--creart-ink` | `#2B2622` | `#2B2621` | **1,0** | Identique |
| `--creart-ink-muted` | `#5F574F` | `#5E5752` | **3,2** | Identique |
| `--creart-surface` | `#FFFFFF` | `#FEFBF8` | 8,1 | Proche, mais blanc pur |
| `--creart-thread-strong` | `#7D5327` | `#715635` | 18,7 | Éloigné |
| `--creart-thread` | `#A8763E` | `#927655` | **31,8** | **Très éloigné** |

**Conclusion : mes neutres sont ceux de T2. Mon accent ne l’est pas.**

## 5. Répartition des teintes dans T2

Sur 13 053 pixels colorés (saturation > 0,15) :

| Famille | Part |
|---|---:|
| Rouge / orange (0–45°) | **68,4 %** |
| Violet / mauve (250–320°) | **27,9 %** |
| Rose / rouge (320–360°) | 2,8 % |
| Jaune / olive (45–90°) | 0,8 % |
| Vert (90–160°) | 0,0 % |
| Bleu (160–250°) | 0,0 % |

**Conclusion : T2 est une composition chaude (68 %) contrepointée par du
violet (28 %).** Le violet n’est pas la couleur dominante : c’est le
contrepoint. C’est exactement ce que D-19 demande (« le violet n’est pas
imposé sur tout le site »).

## 6. Ce que cette mesure change

| Constat | Conséquence |
|---|---|
| Mes neutres ≈ ceux de T2 | **Ne pas repartir de zéro** : la base neutre est bonne |
| Mon accent est brun chaud, celui de T2 est violet | **L’accent doit changer de famille**, pas de teinte |
| T2 est 68 % chaud / 28 % violet | Le violet doit rester un **contrepoint**, pas un fond |
| T2 est le moins saturé des trois | Viser une saturation basse ; éviter les accents criards |
| `--creart-surface` est du blanc pur | À remplacer par un neutre chaud |

## 7. Reproductibilité

```bash
python3 -m venv /tmp/imgenv
/tmp/imgenv/bin/pip install Pillow
/tmp/imgenv/bin/python /tmp/moodboard_audit.py   # mesures globales
/tmp/imgenv/bin/python /tmp/t2_compare.py        # confrontation des palettes
```

Les scripts sont conservés dans `/tmp` (hors dépôt) : ils ne sont pas des
livrables du projet.

## 8. Limites

- L’analyse est **chromatique** : elle ne dit rien de la composition, du
  cadrage, des sujets photographiés ou de la texture.
- La quantification à 8 couleurs peut masquer des nuances fines.
- **Je n’ai pas vu les images.** Toute affirmation sur leur contenu
  visuel (sujets, disposition, ambiance) reste une **interprétation du
  document textuel**, pas une observation.
