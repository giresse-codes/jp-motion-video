# JP #2 — feuille de sons

Bande générée par `python3 scripts/decembre-sons.py 2` → `public/decembre/jp-2/bande.wav` (-14 LUFS, crête -1 dBFS). Mêmes secondes que `JP2.t` dans `src/decembre/config.ts`.

- **Voix** : `voix.mp3` (EN) à 100 %.
- **Musique** : `cinematique.mp3`. 0 → 11,1 s : nappe grave seule (passe-bas 320 Hz), pendant le noir et blanc. 15,13 s → fin : la montée, qui démarre sur l'impact quand la couleur arrive. 35 % sans voix, 18 % sous la voix.
- **Silence** : 11,1 → 15,13 s, écran noir « Now. Same night. Same flight. » (voix seule).
- **Ambiances** : `foule.mp3` filtré et réverbéré (hall d'aéroport lointain, à la place de `aeroport.mp3` absent de la banque) 0 → 11,1 s à 22 % ; `pluie.mp3` 15,13 → 23,95 s à 20 %.
- **Plan Veo P8** : son d'origine (pluie, portière) à 15,13 s.

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `impact-grave-1` | image 0 : horloge du hall en time-lapse |
| 0.00 s | `tick` | tic-tac rapide du time-lapse, compteur 00:00 → 02:07 |
| 2.95 s | `papier` | affiche 1 « 12 H OF FLIGHT » |
| 4.45 s | `papier` | affiche 2 « 3 SUITCASES » |
| 5.80 s | `papier` | affiche 3 « 4 % » |
| 7.65 s | `whoosh-rapide` | capture de message qui glisse |
| 9.00 s | `notification` | « I'm on my way » reçu, étouffé |
| 10.15 s | `erreur` | zoom sur 21:02 « AT 9 PM. » |
| 15.10 s | `whoosh-cinema` | bascule en couleur, plan P8 |
| 15.13 s | `bass-drop` | bass-drop léger avec l'ambre |
| 20.20 s | `pop` | carte « CAR COOLED DOWN » |
| 20.30 s | `tick` | 34 °C → 18 °C |
| 21.40 s | `tick` | compteur « 2 MIN » qui défile |
| 23.00 s | `succes` | coche, bagages dans le coffre |
| 23.92 s | `impact` | logo JP, bloc offre |
| 26.75 s | `tick` | prix qui compte jusqu'à 8 000 FCFA |
| 28.72 s | `pop` | pastille « Book on WhatsApp » |
