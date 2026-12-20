# JP #12 — feuille de sons

Bande générée par `python3 scripts/decembre-sons.py 12` → `public/decembre/jp-12/bande.wav` (-14,6 LUFS, crête -1 dBFS). Mêmes secondes que `JP12.t` dans `src/decembre/config.ts`. Voix décalée de 0,3 s.

- **Version unique (banque)** : pas de son de la trend (« I'm With You », Avril Lavigne) fourni. Pour TikTok : remettre le son dans l'appli au moment de publier, ou envoyer `son-tendance.mp3` pour un export `jp-12-tendance.mp4`.
- **Musique** : `cinematique.mp3`, coupée dans les graves pendant le chaos, pleine à partir du ralenti.
- **Chaos (0 → 3,6 s)** : son d'origine du plan `arrivees-chaos.mp4` + `foule.mp3` (pas d'ambiance « aéroport » dans la banque) ; à 3,6 s le bruit est coupé net, il reste une foule ralentie et étouffée sous le ralenti.
- **Logo** : `logo-reveal.mp3` (ambiance de la banque).

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `impact-grave-1` | image 0 : la foule se rue vers les taxis |
| 1.00 s | `swoosh-texte` | « 3 taxis. » |
| 3.60 s | `whoosh-cinema` | coupure du bruit, bascule au ralenti : « He just walks. » |
| 7.70 s | `whoosh-lent` | passage au bleu acier : P8, « Un chauffeur l'attend. » |
| 9.79 s | `tick` | « à partir de 8 000 FCFA », tic-tac |
| 11.47 s | `impact` | « Le prix est dit avant. » |
| 17.95 s | `notification` | « Réservez sur WhatsApp » |
