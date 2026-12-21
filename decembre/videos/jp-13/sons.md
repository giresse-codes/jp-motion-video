# JP #13 — feuille de sons

Deux bandes, mêmes secondes que `JP13.t` (`src/decembre/config.ts`), voix décalée de 0,3 s, **silence total 5,39 → 5,89 s** avant les yeux « calme » :

- `python3 scripts/decembre-sons.py 13` → `bande.wav` (-14,4 LUFS) : `trap-sombre.mp3` jusqu'au silence, puis `chaleureux.mp3` → **`out/decembre/jp-13.mp4`** (Facebook, Instagram, compte Business).
- `python3 scripts/decembre-sons.py 13 tendance` → `bande-tendance.wav` (-14,3 LUFS) : son de la trend fourni (`son-tendance.mp3`, 10,3 s) → **`out/decembre/jp-13-tendance.mp4`** (TikTok). **Non commités** (droits de tiers).
- Son de la trend : ~72,5 BPM, un temps = 0,8276 s, temps forts 0,10 / 0,93 / 1,76 / 2,59 / 3,41 s. Bouclé de 0,10 à 9,20 s (11 temps) pour couvrir 25,6 s. Coupes sur les temps : compteur à 1,76, retour aux yeux à 3,41, yeux « calme » à 5,89. Version tendance : seulement l'impact du début et la notification de fin.
- Bruit de route : son d'origine du plan `yeux-peur.mp4` pendant la peur (pas de `moteur` dans la banque).
- Plans : `public/jp-13/yeux-peur.mp4` (Veo 10 s) ; `yeux-calme.mp4` = 9,8 → 20 s du plan Veo de 20 s (clignement puis regard apaisé, même visage).

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `impact-grave-2` | image 0 : yeux « peur » dans le rétroviseur |
| 1.76 s | `whoosh-rapide` | coupe sèche : compteur, « HE'S SPEEDING » |
| 3.41 s | `whoosh-rapide` | retour aux yeux |
| 4.60 s | `riser` | riser court avant le silence |
| 5.89 s | `whoosh-lent` | yeux « calme », lumière ambre |
| 7.45 s | `succes` | ✓ Pro driver |
| 9.09 s | `succes` | ✓ Clean car |
| 10.53 s | `succes` | ✓ Price first |
| 19.03 s | `notification` | « Message us on WhatsApp » |
