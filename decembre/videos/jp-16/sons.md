# JP #16 — feuille de sons

Deux bandes, mêmes secondes que `JP16.t` (`src/decembre/config.ts`), voix décalée de 0,3 s :

- `python3 scripts/decembre-sons.py 16` → `bande.wav` (-14,3 LUFS) : AVANT froid (son d'origine de la gare + `ville.mp3` + musique étouffée), puis `chaleureux.mp3` à partir de la bascule (7,18 s) → **`out/decembre/jp-16.mp4`**.
- `python3 scripts/decembre-sons.py 16 tendance` → `bande-tendance.wav` (-14,7 LUFS) : son de la trend (`son-tendance.mp3`, 15,1 s, 108 BPM, temps 0,5556 s, 1er temps 0,515 s) à 70 % hors voix / 20 % sous la voix, repris par blocs de 16 temps depuis 4,96 s à 13,85 / 22,74 / 31,63 s ; bascule sur le temps n° 12 (7,18 s), coupe route sur le temps n° 21 (12,18 s) → **`out/decembre/jp-16-tendance.mp4`** (TikTok). **Non commités** (droits de tiers).
- Plans : son d'origine de P3 (poignée, portière) à 7,18 s, à la place de `portiere` absent de la banque.

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `impact-grave-1` | image 0 : gare à 4 h, le garçon sur son sac, grain |
| 3.32 s | `glitch-doux` | « AVANT » en gris |
| 7.00 s | `whoosh-cinema` | bascule lumineuse (sur le temps n° 12 de la trend) |
| 7.46 s | `impact` | « MAINTENANT. » |
| 12.58 s | `tick` | Yaoundé |
| 13.37 s | `tick` | Kribi |
| 14.16 s | `tick` | Limbé |
| 14.45 s | `tick` | Buea |
| 16.86 s | `paiement` | « 50 000 FCFA / jour » |
| 20.04 s | `pop` | « 3 jours : 100 000 FCFA » |
| 25.12 s | `succes` | logo JP |
| 27.36 s | `notification` | « Écrivez-nous sur WhatsApp » |

Version tendance : impact du début, whoosh de la bascule, notification de fin.
