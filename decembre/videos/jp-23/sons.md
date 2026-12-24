# JP #23 — feuille de sons

Grille : 108 BPM (un temps = 0,5556 s, depuis 0 s ; le son fourni mesure environ 107 BPM). Coupes sur les temps 6 (3,33 s), 9 (5,00 s), 14 (7,78 s, bascule en couleur) et 22 (12,22 s, P4). Voix décalée de 0,3 s.

- `python3 scripts/decembre-sons.py 23` → `bande.wav` (-14,1 LUFS) : voix + `chaleureux.mp3` étouffée pendant « Noël dernier », pleine à partir de la bascule, `pluie.mp3` sur les cadeaux, son d'origine de `public/jp-23/attente.mp4` au début → **`out/decembre/jp-23.mp4`** (compte pro).
- `python3 scripts/decembre-sons.py 23 tendance` → `bande-tendance.wav` (-14,1 LUFS) : **voix + effets, sans musique** → **`out/decembre/jp-23-tendance.mp4`**. *Last Christmas* s'ajoute dans TikTok depuis le compte perso, dès l'image 0, voix par-dessus (baisser le son à environ 25 % sous la voix dans l'appli). Le son fourni (`son-tendance.mp3`) n'a servi qu'à vérifier le tempo et n'est pas commité.

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `impact-grave-1` | image 0 : l'attente sous le lampadaire, téléphone qui cherche |
| 3.33 s | `impact-grave-2` | coupe (temps 6) : les cadeaux au sol, sous la pluie |
| 5.00 s | `impact` | coupe (temps 9) : gros plan du téléphone, la batterie tombe |
| 6.06 s | `erreur` | batterie à 10 % (« dix pour cent ») |
| 6.82 s | `glitch-doux` | « Aucun chauffeur disponible » / « Et personne. » |
| 7.43 s | `whoosh-cinema` | bascule en couleur sur le temps 14 (7,78 s) |
| 7.78 s | `scintillement` | les guirlandes dorées s'allument |
| 12.22 s | `clic` | coupe (temps 22) : plan P4, intérieur |
| 13.20 s | `pop` | carte Éco 3 000 |
| 14.98 s | `pop` | carte Confort 4 000 |
| 21.18 s | `succes` | logo JP |
| 23.55 s | `notification` | « Écrivez-nous sur WhatsApp » |
