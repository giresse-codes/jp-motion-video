# Banque de plans Veo — JP Service (à générer UNE seule fois)

**Pourquoi :** la photo détourée `public/motion/voiture.png` (petit SUV bleu figé, 786 px) n'est plus utilisée dans les vidéos de décembre. Une image fixe agrandie, recadrée en « gros plan » et répétée dans 20 vidéos, ça pixelise et ça fait faux. À la place : 8 vrais plans vidéo de la voiture, générés une fois sur Veo, que chaque vidéo réutilise avec des coupes différentes (début, milieu ou fin du plan, recadrage, vitesse, étalonnage). Personne ne voit deux fois la même image.

**Règles :**
- Format vertical 9:16, 6 à 8 s, sans texte, sans logo, sans plaque lisible, sans visage reconnaissable.
- Toujours le même véhicule pour rester cohérent : **un SUV premium bleu nuit** (comme la voiture de JP).
- Enregistre chaque plan sous le nom exact indiqué, dans `public/jp-veo/`.
- Si un plan manque au moment du rendu, Claude Code le remplace par une version abstraite en code (phares et traînées de lumière, silhouette de voiture dessinée au trait). **Jamais par la photo `voiture.png`.**
- Sur les cartes et les trajets, la voiture est un **pictogramme simple dessiné en code** (forme arrondie blanche avec un point rouge), pas une photo.

| Plan | Fichier | Prompt Veo (à copier tel quel) |
|---|---|---|
| **P1 · Arrivée de nuit** | `public/jp-veo/p1-arrivee-nuit.mp4` | Vertical 9:16, cinematic night shot in an African city street after rain, wet asphalt reflecting neon and warm street lights, a dark navy blue premium SUV slowly pulls up toward the camera and stops, headlights on, light rain, shallow depth of field, slow dolly-in, no text, no logos, no readable license plate, 8 seconds. |
| **P2 · Phares** | `public/jp-veo/p2-phares.mp4` | Vertical 9:16, extreme close-up macro of the LED headlight of a dark navy blue premium SUV switching on in total darkness, raindrops on the glass and the bodywork, a slow light sweep across the curved metal, cinematic, high contrast, no text, no logos, 6 seconds. |
| **P3 · Portière** | `public/jp-veo/p3-portiere.mp4` | Vertical 9:16, close-up of a chauffeur's hand in a dark suit sleeve opening the rear door of a dark navy blue premium SUV at night, warm golden light spilling from the clean leather interior, slow motion, cinematic, no face visible, no text, no logos, 6 seconds. |
| **P4 · Intérieur arrière** | `public/jp-veo/p4-interieur.mp4` | Vertical 9:16, inside the back seat of a premium SUV at night, clean beige leather seats, a passenger's hands holding a smartphone, colorful city lights and bokeh passing through the side window, soft ambient light, calm and luxurious mood, no face visible, no text, no logos, 8 seconds. |
| **P5 · Volant** | `public/jp-veo/p5-volant.mp4` | Vertical 9:16, over-the-shoulder shot of a professional chauffeur's hands on the steering wheel of a premium SUV, glowing dashboard, night road and city lights through the windshield, steady and smooth, cinematic, no face visible, no text, no logos, 8 seconds. |
| **P6 · Route de nuit** | `public/jp-veo/p6-route-nuit.mp4` | Vertical 9:16, drone tracking shot from above and behind a dark navy blue premium SUV driving on a highway at night in Africa, long red and white light trails from other cars, city lights in the distance, smooth motion, cinematic, no text, no logos, 8 seconds. |
| **P7 · Route côtière** | `public/jp-veo/p7-route-cotiere.mp4` | Vertical 9:16, golden hour drone shot of a dark navy blue premium SUV driving on a coastal road along a tropical beach with palm trees in Cameroon, the ocean sparkling, warm light, smooth tracking, cinematic, no text, no logos, 8 seconds. |
| **P8 · Aéroport** | `public/jp-veo/p8-aeroport.mp4` | Vertical 9:16, cinematic night shot outside an African international airport terminal, light rain, wet asphalt reflecting warm and red lights, a dark navy blue premium SUV pulls up to the curb, headlights on, a chauffeur in a dark suit steps out holding a blank white welcome sign, face not visible, shallow depth of field, slow dolly-in, no text, no logos, 8 seconds. |

Plans spéciaux (une seule vidéo chacun, prompts dans la fiche) : `public/jp-27/kribi.mp4`, `public/jp-37/route-limbe.mp4`, `public/jp-42/feux-douala.mp4`.

**Où chaque plan sert :** P1 → vidéos 1, 15, 22, 25, 32 · P2 → 7, 35, 37, 40 · P3 → 2, 7, 22, 32 · P4 → 22, 42 · P5 → 17, 37 · P6 → 5, 12, 17, 22 · P7 → 27 · P8 → 2, 12.
