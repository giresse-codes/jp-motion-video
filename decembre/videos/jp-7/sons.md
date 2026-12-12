# JP #7 — feuille de sons

Bande générée par `python3 scripts/decembre-sons.py 7` → `public/decembre/jp-7/bande.wav` (-14,4 LUFS, crête -1 dBFS). Mêmes secondes que `JP7.t` dans `src/decembre/config.ts`.

- **Voix** : `voix.mp3` (voix féminine calme) à 100 %.
- **Musique** : `chaleureux.mp3` très bas (passe-bas 2,5 kHz au début, 1,2 kHz pendant le plan intérieur), en clair à partir de 01:31.
- **Ambiance** : `ville.mp3` à 15 % pendant le plan intérieur P4 (13,4 → 18,95 s).
- **Pas de gros impact** au départ : une seule notification isolée.
- **Plan** : P4 de la banque (`public/jp-veo/p4-interieur.mp4`) ; la vidéo envoyée était identique à P3.

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.25 s | `notification` | image 0 : deux écrans, notification isolée, pas d'impact |
| 2.80 s | `ping` | « ce message. » |
| 6.60 s | `notification` | carte de réservation reçue (chauffeur + voiture) |
| 11.00 s | `whoosh-lent` | carte transférée à la sœur |
| 11.70 s | `notification` | notification douce côté sœur |
| 12.40 s | `tick` | « Vu », l'œil s'ouvre |
| 19.00 s | `frappe` | Lina tape « Bien arrivée 🏠 » |
| 19.90 s | `swoosh-texte` | message envoyé |
| 19.95 s | `notification` | notification chez la sœur |
| 20.60 s | `toggle` | l'écran de la sœur s'éteint |
| 21.00 s | `carillon` | logo JP (léger) |
| 26.48 s | `notification` | « Écrivez-nous sur WhatsApp » |
