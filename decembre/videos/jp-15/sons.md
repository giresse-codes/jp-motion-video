# JP #15 — feuille de sons

Deux bandes, mêmes secondes que `JP15.t` (`src/decembre/config.ts`). Le texte se tape au rythme de la voix (décalée de 0,3 s), identique dans les deux versions :

- `python3 scripts/decembre-sons.py 15` → `bande.wav` (-14,2 LUFS) : voix + `minimal-tech.mp3` → **`out/decembre/jp-15.mp4`** (version Business, Facebook / Instagram).
- `python3 scripts/decembre-sons.py 15 tendance` → `bande-tendance.wav` (-14,0 LUFS) : **sans voix** (règle de la fiche), seulement le son de la trend (`son-tendance.mp3`, 23 s, 120,75 BPM, temps 0,4969 s, 1er temps 0,465 s), repris sur un temps à 19,84 s (logo) depuis 4,44 s du fichier, + impact, succès, notification → **`out/decembre/jp-15-tendance.mp4`** (TikTok). **Non commités** (droits de tiers).

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `impact-grave-1` | image 0 : la note s'ouvre, curseur |
| 0.20 s | `frappe` | « Pour eux, un taxi, c'est un taxi. » se tape |
| 3.09 s | `frappe` | « Moi, je veux savoir : » |
| 3.95 s | `frappe` | « Qui conduit. » |
| 5.22 s | `frappe` | « Quelle voiture. » |
| 6.63 s | `frappe` | « Combien. » |
| 8.05 s | `impact` | « AVANT DE MONTER. » en gros, secousse |
| 10.60 s | `swoosh-texte` | la note défile vers la page 2 |
| 13.42 s | `succes` | carte JP : « Prix dit avant ✓ · Chauffeur professionnel ✓ » |
| 17.28 s | `frappe` | « Rapide. Sûr. Confortable. » |
| 19.60 s | `whoosh-rapide` | défilement vers le logo |
| 23.26 s | `notification` | « Écrivez-nous sur WhatsApp » |
