# JP 24 : feuille de sons

Voix : `voix.mp3`, posée à 0,3 s. Mix fait par `python3 scripts/jp24-sons.py`, à -14 LUFS.

| Temps | Son | À l'écran |
|---|---|---|
| 0,0 s | `impact-grave-1` | Téléphone géant, 19:00, notifications qui tombent |
| 0 → 5,9 s | `ping`, `notification`, `pop` de plus en plus serrés | Chaque notification qui atterrit |
| 1,36 · 2,42 · 4,30 s | `erreur` ×3 | Recherche qui échoue |
| 3,0 s | `impact` | Recul : le téléphone déborde, « Tout le monde cherche un taxi. » |
| 4,8 s | `impact-grave-2` + `riser` coupé net | « Toi aussi. » |
| 5,98 s | tout se coupe, voix seule | Flash blanc, « Ou pas. » |
| 6,31 → 6,77 s | **silence total** (un demi-temps) | Écran blanc |
| 6,77 s | `whoosh-rapide`, `impact`, `carillon`, `etincelle` | Nuit bleue, guirlandes |
| 7,62 · 7,82 · 8,02 s | `touche` ×3 | Le client écrit sur son téléphone (`public/jp-24/message.mp4`) |
| 8,48 · 9,37 s | `notification`, `touche` | « Je suis devant chez toi. » « J'arrive. » |
| 10,35 · 11,0 · 11,2 s | `whoosh-rapide`, `clic`, `scintillement` | La portière s'ouvre |
| 12,07 s | `swoosh-texte` | « Le prix, dit avant. » |
| 13,95 s | `carillon`, `etincelle` | « Va fêter Noël. » |
| 15,17 s | `whoosh-lent` | « On s'occupe de la route. » |
| 16,86 → 18,44 s | `pop` ×2, `swoosh-texte` ×2 | Prix Éco et Confort, slogan |
| 19,62 s | `impact`, `carillon` | Logo JP |
| 22,07 → 26,65 s | `pop`, `whoosh-rapide`, `touche` ×4 | WhatsApp, numéro qui s'allume avec la voix |
| 27,35 s | `carillon`, `etincelle` | Image finale |

- `jp-24.mp4` : musique `cinematique.mp3`, 35 % sans voix et 18 % sous la voix, coupée sur « Ou pas », reprise sur la nuit, pleine sur le logo.
- `jp-24-tendance.mp4` : `son-tendance.mp3` (« It's time! », 150 BPM, un temps = 0,4 s) dès l'image 0, coupé sur « Ou pas », reprise du son pile sur la nuit (6,77 s). 34 % sous la voix pendant « It's time », 20 % ensuite, 100 % hors voix. Boucle de 4 mesures à 17,7 s car le son est trop court. Effets : temps forts seulement. Le fichier du son n'est pas versionné (droits, dépôt public).
