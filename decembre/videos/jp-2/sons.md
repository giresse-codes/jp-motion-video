# JP #2 — feuille de sons

Bande : `public/decembre/jp-2/bande.wav`, générée par `python3 decembre/scripts/sons.py 2` depuis `sons.json` (mêmes secondes).
Mix : voix 100 % · musique `cinematique.mp3` (à partir de 0:30, montée qui culmine sur le CTA) 35 % hors voix, 18 % sous la voix · ambiance `pluie.mp3` 22 % de 0 à 18,4 s · effets 45 à 75 %. Normalisé à -14 LUFS, crête vraie -1 dBTP.

| Temps | Effet | À l'écran |
|---|---|---|
| 0,00 | `impact-grave-2` | Tableau des arrivées qui défile + « 11:40 PM. » |
| 1,42 | `swoosh-texte` | « YOUR FAMILY LANDS. » |
| 3,30 | `ping` | Relance : « LANDED » passe au vert et clignote |
| 3,60 | `swoosh-texte` | « WHO'S WAITING FOR THEM? » |
| 4,72 | `whoosh-lent` | Plongée vers la porte vitrée |
| 8,60 | `whoosh-cinema` (à la place de `moteur`) | La voiture JP arrive sous la pluie |
| 9,55 | `scintillement` | Phares qui s'allument |
| 12,05 | `papier` | Pancarte « WELCOME HOME · FAMILLE NDJOCK » |
| 14,12 | `whoosh-rapide` | Plan serré clim « A/C. » |
| 15,50 | `whoosh-rapide` | Coffre, valise « BAGS IN. » |
| 16,60 | `impact` court (à la place de `portiere`) | Portière qui claque, « STRAIGHT HOME. » |
| 17,42 | `riser-long` (fin) | Montée vers l'offre |
| 18,32 | `impact` | Bloc offre « AIRPORT PICKUP » |
| 19,45 | `tick` | 0 → 8 000 FCFA |
| 20,60 | `tick` | 0 → 10 000 FCFA (Comfort) |
| 22,00 | `whoosh-rapide` | Coupe vers la fin |
| 22,30 | `notification` | Pilule rouge « TEXT "JP" » |
| 24,15 | `pop` | Numéro géant |
| 28,05 | `impact` + `etincelle` | Logo, image finale fixe |

Manquent dans la banque (fiche « À télécharger ») : `ambiances/aeroport.mp3`, `effets/moteur.mp3`, `effets/portiere.mp3`.
Remplacés comme indiqué ci-dessus. Une fois déposés, changer `sons.json` et relancer le script.
