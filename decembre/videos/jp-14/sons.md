# JP #14 — feuille de sons

Deux bandes, mêmes secondes que `JP14.t` (`src/decembre/config.ts`), voix décalée de 0,3 s, **coupure nette 7,62 → 7,90 s** (la foule se tait, puis la portière P3) :

- `python3 scripts/decembre-sons.py 14` → `bande.wav` (-14,3 LUFS) : `ludique.mp3` + `foule.mp3` de la banque (douce jusqu'à 3,55 s, à fond pendant l'explosion) → **`out/decembre/jp-14.mp4`** (Facebook, Instagram, compte Business).
- `python3 scripts/decembre-sons.py 14 tendance` → `bande-tendance.wav` (-14,5 LUFS) : les cris de la trend (`son-tendance.mp3`, 21 s, pas de rythme : pas de grille) ; le pic de cris (début du fichier) est posé sur « He's here! » à 3,55 s, puis la foule passe étouffée derrière la portière et revient au logo → **`out/decembre/jp-14-tendance.mp4`** (TikTok). **Non commités** (droits de tiers).
- Plans : son d'origine de la salle (`public/jp-14/salle.mp4`) au début ; son d'origine de P3 (poignée, portière) à 7,9 s, à la place de `portiere` absent de la banque.

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `impact-grave-1` | image 0 : la salle debout, bras en l'air, écran blanc |
| 1.81 s | `notification` | l'écran affiche « Votre chauffeur est arrivé. » |
| 3.55 s | `impact` | la foule explose : « He's here! », confettis, ralenti |
| 10.56 s | `pop` | carte Éco 3 000 |
| 12.49 s | `pop` | carte Confort 4 000 |
| 16.91 s | `succes` | logo JP |
| 19.15 s | `notification` | « Réservez sur WhatsApp » |

Version tendance : seulement l'impact du début et les deux notifications.
