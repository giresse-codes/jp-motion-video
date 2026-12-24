# JP #23 — feuille de sons

Grille : 108 BPM (un temps = 0,5556 s, depuis 0 s ; le son fourni mesure environ 107 BPM). Coupes sur les temps 6 (3,33 s), 9 (5,00 s), 14 (7,78 s, bascule en couleur), 19 (10,56 s, portière), 22 (12,22 s, P4), 33 (18,33 s, voie rapide) et 38 (21,11 s, fin). Voix décalée de 0,3 s.

- `python3 scripts/decembre-sons.py 23` → `bande.wav` (-14,1 LUFS) : voix + `chaleureux.mp3` étouffée pendant « Noël dernier », pleine à partir de la bascule, `pluie.mp3` sur les cadeaux, son d'origine de `public/jp-23/attente.mp4` au début → **`out/decembre/jp-23.mp4`** (compte pro).
- `python3 scripts/decembre-sons.py 23 tendance` → `bande-tendance.wav` : voix + effets + son de la trend (`son-tendance.mp3`, 107 BPM accéléré à 108, posé à 0,24 s pour que ses temps tombent sur les coupes, 80 % hors voix / 25 % sous la voix, fondu final) → **`out/decembre/jp-23-tendance.mp4`** (TikTok, compte perso). Son et bande **non commités** (droits de tiers).
- `python3 scripts/decembre-sons.py 23 sans-musique` → voix + effets seulement → `out/decembre/jp-23-sans-musique.mp4` (secours, son à ajouter dans TikTok).
- Plans : son d'origine de `portiere.mp4` à 11,18 s et de `voie-rapide.mp4` à 18,33 s (bas).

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
| 18.18 s | `whoosh-rapide` | coupe (temps 33) : la voiture file sur la voie rapide |
| 21.18 s | `succes` | logo JP |
| 23.55 s | `notification` | « Écrivez-nous sur WhatsApp » |
