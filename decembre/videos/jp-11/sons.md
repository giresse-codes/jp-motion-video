# JP #11 — feuille de sons

Deux bandes, mêmes secondes que `JP11.t` (`src/decembre/config.ts`), voix décalée de 0,3 s :

- `python3 scripts/decembre-sons.py 11` → `public/decembre/jp-11/bande.wav` (-14,2 LUFS) : musique `trap-sombre.mp3` de la banque → **`out/decembre/jp-11.mp4`** (Facebook, Instagram, compte Business).
- `python3 scripts/decembre-sons.py 11 tendance` → `public/decembre/jp-11/bande-tendance.wav` (-14,4 LUFS) : son de la trend « Wearing vs Styling » (`son-tendance.mp3`, extrait de la vidéo fournie par Giresse) → **`out/decembre/jp-11-tendance.mp4`** (TikTok). **Non commités** (droits de tiers, voir `.gitignore`) : pour le refaire, remettre `son-tendance.mp3` dans ce dossier.
- Son de la trend : ~104,3 BPM, un temps = 0,5755 s, temps forts à 0,57 / 1,72 / 2,87 / 4,02 s. Bouclé sur 4 mesures (1,72 → 10,92 s de la source) pour couvrir 28 s sans casser la grille. 20 % sous la voix, remonté hors voix.
- Coupes sur les temps : 2,30 · 4,60 · 5,18 · 7,48 · 9,78 · 10,36 s (basique / JP en alternance, de plus en plus rapide). Logo à 19,57 s (temps fort).
- Dans TikTok, idéalement : remettre le son de la trend dans l'appli au moment de publier (lien avec la trend).

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `impact-grave-1` | image 0 : le prix change (2 500 barré, 6 000), secousse |
| 0.00 s | `erreur` | prix barré |
| 2.30 s | `whoosh-rapide` | coupe : version basique « Le premier » |
| 4.60 s | `whoosh-rapide` | coupe : version JP (un temps) |
| 5.18 s | `whoosh-rapide` | coupe : basique, le compteur s'emballe |
| 7.48 s | `whoosh-rapide` | coupe : version JP « Le deuxième » |
| 9.78 s | `whoosh-rapide` | coupe : basique (un temps) |
| 10.36 s | `whoosh-rapide` | coupe : « Annoncé avant. » |
| 10.40 s | `tick` | tic-tac qui s'arrête pile |
| 11.95 s | `impact` | « Point. » |
| 12.66 s | `pop` | carte ÉCO 3 000 |
| 13.97 s | `pop` | carte CONFORT 4 000 |
| 19.57 s | `impact` | logo JP |
| 22.01 s | `notification` | « Écrivez-nous sur WhatsApp » |

Version tendance : mêmes effets, whooshes plus bas (0,2), sans pop ni impact du logo (le son porte la fin).
