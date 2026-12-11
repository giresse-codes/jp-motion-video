# JP #6 — feuille de sons

Bande générée par `python3 scripts/decembre-sons.py 6` → `public/decembre/jp-6/bande.wav` (-14,3 LUFS, crête -1 dBFS). Mêmes secondes que `JP6.t` dans `src/decembre/config.ts`. Pas de son tendance fourni : musique de la banque.

- **Voix** : `voix.mp3` (FR + EN) à 100 %.
- **Musique** : `ludique.mp3` pendant les galères (0 → 16,65 s) ; silence total 16,65 → 17,15 s (coupure nette, écran noir) ; puis la même musique étouffée (passe-bas 900 Hz) pendant la partie calme et sombre ; reprise en clair au logo (25,1 s).
- **Plans** : cri du plan `cri-gps.mp4` glissé entre « Observez » et « le conducteur » (0,82 s) ; son d'origine de P3 (poignée, portière) à 20,5 s, à la place de `portiere.mp3`.
- **Chemise intacte** : `public/decembre/jp-6/sueur-inverse.mp4` = `sueur.mp4` passé à l'envers (la tache disparaît).

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `impact-grave-1` | image 0 : gros plan, zoom brutal |
| 0.00 s | `glitch-1` | texte « Lui, c'est toi le 24 décembre. » |
| 3.58 s | `whoosh-rapide` | punch sur le visage + bandeau « Homo decembris » |
| 5.58 s | `whoosh-rapide` | coupe : auréole de sueur |
| 7.82 s | `erreur` | « Elle ne l'est plus. » |
| 8.98 s | `whoosh-rapide` | coupe : écran de GPS |
| 10.43 s | `erreur` | « Faites demi-tour » 1/6 |
| 10.75 s | `erreur` | 2/6 |
| 11.05 s | `erreur` | 3/6 |
| 11.35 s | `erreur` | 4/6 |
| 11.65 s | `erreur` | 5/6 |
| 11.95 s | `erreur` | 6/6, le compteur saute à 6 |
| 13.08 s | `whoosh-rapide` | coupe : parking vu de haut |
| 13.20 s | `tick` | time-lapse, il tourne en rond |
| 17.15 s | `whoosh-cinema` | après le silence : tout devient calme et sombre, plan P4 |
| 21.95 s | `whoosh-lent` | lignes d'air de la clim |
| 23.45 s | `succes` | la tache de sueur disparaît : chemise intacte |
| 25.10 s | `bass-drop` | logo JP |
| 25.10 s | `impact` | logo JP |
| 27.70 s | `swoosh-texte` | « Leave the wheel. » |
| 30.13 s | `notification` | « Réservez sur WhatsApp » |
