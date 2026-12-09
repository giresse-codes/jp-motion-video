# JP #4 — feuille de sons

Bande générée par `python3 scripts/decembre-sons.py 4` → `public/decembre/jp-4/bande.wav` (-14,3 LUFS, crête -1 dBFS). Mêmes secondes que `JP4.t` dans `src/decembre/config.ts`.

- **Voix** : `voix.mp3` à 100 %.
- **Musique** : `chaleureux.mp3` du début, 35 % sans voix, 18 % sous la voix.
- **Ambiance** : `vagues.mp3` à 20 % à partir de 2,5 s.
- **Photo du polaroïd** : `public/decembre/jp-4/kribi-photo.jpg` = image du plan P7 à 9,8 s, recadrée sur la mer et le soleil, sans la voiture (`ffmpeg -ss 9.8 -i public/jp-veo/p7-route-cotiere.mp4 -frames:v 1 -vf crop=500:500:20:0,scale=900:900`).

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `whoosh-rapide` | image 0 : le polaroïd tombe en tournant |
| 0.00 s | `papier` | papier du polaroïd |
| 0.48 s | `pop` | arrêt net sur la table, pop sourd |
| 0.48 s | `impact-grave-1` | petit choc grave à l'arrêt |
| 2.50 s | `scintillement` | la photo commence à se révéler |
| 4.50 s | `papier` | le polaroïd glisse pour faire place au collage |
| 4.90 s | `papier` | ticket « Kribi · 3 jours » |
| 5.15 s | `papier` | liste manuscrite collée |
| 7.00 s | `clic` | tampon bleu « 1 JANV 2027 » |
| 9.85 s | `frappe` | « conduire » barré au feutre |
| 10.30 s | `papier` | page de la carte |
| 10.60 s | `frappe` | le feutre bleu trace le trajet |
| 14.90 s | `papier` | page du plan P7 dans un polaroïd |
| 19.10 s | `papier` | étiquette de prix qui se colle |
| 21.05 s | `pop` | « 100 000 FCFA » |
| 23.80 s | `papier` | page finale |
| 23.95 s | `succes` | le polaroïd est complet et net |
| 26.05 s | `pop` | logo JP collé comme un autocollant |
| 26.05 s | `papier` | autocollant |
