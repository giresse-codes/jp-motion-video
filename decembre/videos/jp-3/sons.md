# JP #3 — feuille de sons

Bande générée par `python3 scripts/decembre-sons.py 3` → `public/decembre/jp-3/bande.wav` (-14,5 LUFS, crête -1 dBFS ; voix chuchotée). Mêmes secondes que `JP3.t` dans `src/decembre/config.ts`.

- **Voix** : `voix.mp3` (chuchotée, FR + EN) décalée de **0,5 s** (`voixDecalage`) : la portière s'entend seule d'abord.
- **Musique** : aucune pendant 9 s (sons seuls), puis `chaleureux.mp3` filtrée (passe-bas 2,6 kHz) à 15 % sans voix, 10 % sous la voix.
- **Ambiance** : `ville.mp3` de 30 % à 0 % entre 5,7 et 9 s (la ville disparaît) + son d'origine du plan P4 à 35 %.
- **Plan de la portière** : `public/decembre/jp-3/p3-fermeture.mp4` = P3 de 3 à 8 s passé à l'envers (`ffmpeg -ss 3 -t 5 -i public/jp-veo/p3-portiere.mp4 -vf reverse -an`), pour que la portière se referme.

| Temps | Effet | Ce qui se passe |
|---|---|---|
| 0.00 s | `impact-grave-2` | image 0, noir : « thunk » grave de la portière (à la place de portiere.mp3, absent) |
| 0.00 s | `clic` | le pêne de la serrure, avec le thunk |
| 5.30 s | `impact-grave-1` | la portière du plan P3 se referme, la lumière chaude se coupe |
| 9.00 s | `whoosh-lent` | souffle léger : A/C |
| 15.30 s | `clic` | câble de charge branché |
| 17.20 s | `scintillement` | onde dorée qui s'aplatit |
| 21.00 s | `carillon` | carte vitrée « JP Confort » |
