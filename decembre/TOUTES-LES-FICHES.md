# JP Service Express Urbaine — les 45 vidéos de décembre 2026

Chaque vidéo contient : le hook, la voix off à coller dans ElevenLabs, le déroulé plan par plan, les sons, ce qu'il faut télécharger, la légende et les hashtags.

## Comment produire une vidéo

1. Copie la voix off dans ElevenLabs (Eleven v3), exporte en MP3.
2. Dans Claude Code (branche `decembre-45`), tape `#jp <numéro>` et envoie la voix off.
3. Si la fiche demande un son, une image ou une vidéo Veo, télécharge-le et dépose-le à l'endroit indiqué.
4. Publie avec la légende et les hashtags de la fiche.

## Sons de Noël à télécharger UNE seule fois (Pixabay, gratuit)

| Fichier à créer | Site | Mots-clés |
|---|---|---|
| `sons/banque/musiques/noel-afro.mp3` | Pixabay Music | christmas afrobeat (sinon : christmas upbeat) |
| `sons/banque/effets/grelots.mp3` | Pixabay Sound Effects | sleigh bells |
| `sons/banque/effets/feux-artifice.mp3` | Pixabay Sound Effects | fireworks |
| `sons/banque/ambiances/aeroport.mp3` | Pixabay Sound Effects | airport terminal ambience |
| `sons/banque/effets/moteur.mp3` | Pixabay Sound Effects | car engine start |
| `sons/banque/effets/portiere.mp3` | Pixabay Sound Effects | car door close |
| `sons/banque/ambiances/cloches.mp3` | Pixabay Sound Effects | church bells |

Tous les autres sons sont déjà dans `sons/banque/`.

## Banque de plans Veo de la voiture (à générer UNE seule fois)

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


## Plan

| # | Date | Créneau | Série | Langue | Hook (exact, à l'écran + voix avant 1,5 s) | Sujet |
|---|---|---|---|---|---|---|
| 1 | Mer 9 déc. | Matin 7 h | J1 Le Chrono | FR | « Décembre à Douala… tu vas vraiment le passer au volant ? » | Chauffeur privé pour les fêtes · Éco 3 000 / Confort 4 000 FCFA l'heure |
| 2 | Mer 9 déc. | Soir 19 h | J2 Atterrissage | EN | « Your family lands at 11:40 PM. Who's waiting for them? » | Aéroport · accueil de la diaspora |
| 3 | Jeu 10 déc. | Matin 7 h | J3 Un seul message | MIX | « One message. Une voiture. » | Réservation en un seul message WhatsApp |
| 4 | Jeu 10 déc. | Soir 19 h | J4 La route des fêtes | FR | « Douala → Kribi. Le 31. Sans conduire. » | Voyage · offre 3 jours 100 000 FCFA |
| 5 | Ven 11 déc. | Matin 7 h | J5 Vu de l'écran | EN | « I made an ad for a Douala driver company… with code. » | Coulisses de la pub en code (POV écran) |
| 6 | Ven 11 déc. | Soir 19 h | J1 Le Chrono | MIX | « 4 000 FCFA l'heure. And the driver opens your door. » | Service Confort (clim, Wi-Fi, écran) |
| 7 | Sam 12 déc. | Matin 7 h | J2 Atterrissage | FR | « Il est 23 h. La fête est finie. Et toi, tu rentres comment ? » | Retour de soirée en sécurité |
| 8 | Sam 12 déc. | Soir 19 h | J3 Un seul message | EN | « Christmas shopping in Akwa? Don't park. Just text. » | Shopping des fêtes avec chauffeur à l'heure |
| 9 | Dim 13 déc. | Matin 7 h | J4 La route des fêtes | MIX | « Yaoundé, Buea, Limbé, Kribi… where to? On t'emmène. » | Les destinations du service Voyage |
| 10 | Dim 13 déc. | Soir 19 h | J5 Vu de l'écran | FR | « Devine combien coûte une journée avec chauffeur privé à Douala. » | Quiz prix · réponse à la fin |
| 11 | Lun 14 déc. | Matin 7 h | J1 Le Chrono | EN | « December traffic in Douala is not a joke. » | Gagner du temps dans les embouteillages de décembre |
| 12 | Lun 14 déc. | Soir 19 h | J2 Atterrissage | MIX | « Welcome home. Bienvenue au pays. » | Aéroport Confort 10 000 FCFA · diaspora |
| 13 | Mar 15 déc. | Matin 7 h | J3 Un seul message | FR | « Ton patron arrive demain. Sa voiture est réservée ? » | Entreprises · invités et séminaires de fin d'année |
| 14 | Mar 15 déc. | Soir 19 h | J4 La route des fêtes | EN | « 3 days. 100,000 FCFA. Car + driver. » | Offre Voyage 3 jours |
| 15 | Mer 16 déc. | Matin 7 h | J5 Vu de l'écran | MIX | « POV : tu demandes à l'IA une pub pour un chauffeur à Douala. Let's see. » | Coulisses IA + motion design |
| 16 | Mer 16 déc. | Soir 19 h | J1 Le Chrono | FR | « Le 24 au soir, il sera trop tard pour réserver. » | Urgence : réserver Noël maintenant |
| 17 | Jeu 17 déc. | Matin 7 h | J2 Atterrissage | EN | « The village is 5 hours away. Don't drive it tired. » | Voyage vers l'Ouest pour Noël |
| 18 | Jeu 17 déc. | Soir 19 h | J3 Un seul message | MIX | « Tape « JP ». C'est tout. That's it. » | Le mot-clé WhatsApp |
| 19 | Ven 18 déc. | Matin 7 h | J4 La route des fêtes | FR | « Fais le calcul : ta voiture, l'essence, le parking… ou 3 000 FCFA l'heure. » | Calcul Éco vs voiture perso |
| 20 | Ven 18 déc. | Soir 19 h | J5 Vu de l'écran | EN | « Which one are you? A) Late B) Lost C) Booked with JP » | Quiz engagement |
| 21 | Sam 19 déc. | Matin 7 h | J1 Le Chrono | MIX | « Mariage samedi ? Your guests deserve better. » | Mariages, dots, cortèges |
| 22 | Sam 19 déc. | Soir 19 h | J2 Atterrissage | FR | « Cette nuit, Douala brille. Toi, profite. On conduit. » | Sorties de fin d'année |
| 23 | Dim 20 déc. | Matin 7 h | J3 Un seul message | EN | « Wi-Fi. A/C. Music. And you didn't drive. » | Confort à bord |
| 24 | Dim 20 déc. | Soir 19 h | J4 La route des fêtes | MIX | « Aéroport de Douala : 8 000 FCFA. No stress. » | Aéroport Éco |
| 25 | Lun 21 déc. | Matin 7 h | J5 Vu de l'écran | FR | « Ce que tu ne vois pas avant chaque course JP. » | Coulisses : véhicule propre, chauffeur ponctuel |
| 26 | Lun 21 déc. | Soir 19 h | J1 Le Chrono | EN | « 4 days left before Christmas. » | Compte à rebours Noël |
| 27 | Mar 22 déc. | Matin 7 h | J2 Atterrissage | MIX | « Kribi. La plage. Le 1er janvier. Without driving back tired. » | Voyage Kribi Nouvel An |
| 28 | Mar 22 déc. | Soir 19 h | J3 Un seul message | FR | « Ta maman arrive du village. Envoie juste son heure. » | Famille · accueil à la gare routière ou à l'aéroport |
| 29 | Mer 23 déc. | Matin 7 h | J4 La route des fêtes | EN | « Your Christmas Day, in 4 stops. » | Journée de Noël : église, famille, resto, maison |
| 30 | Mer 23 déc. | Soir 19 h | J5 Vu de l'écran | MIX | « Commente ta destination des fêtes. We read everything. » | Engagement : où passes-tu les fêtes ? |
| 31 | Jeu 24 déc. | Matin 7 h | J1 Le Chrono | FR | « Ce soir, c'est le réveillon. Ne prends pas le volant. » | Sécurité du réveillon de Noël |
| 32 | Jeu 24 déc. | Soir 19 h | J2 Atterrissage | EN | « Christmas Eve. Midnight mass. Your ride is outside. » | Messe de minuit |
| 33 | Ven 25 déc. | Matin 7 h | J3 Un seul message | MIX | « Joyeux Noël. Merry Christmas. » | Vœux de Noël JP + rappel du service |
| 34 | Ven 25 déc. | Soir 19 h | J4 La route des fêtes | FR | « Noël en famille ? 1 voiture, 4 visites, 0 stress. » | Chauffeur à la journée pour les visites |
| 35 | Sam 26 déc. | Matin 7 h | J5 Vu de l'écran | EN | « The 3 worst things about December in Douala. » | Éditorial : les 3 galères de décembre |
| 36 | Sam 26 déc. | Soir 19 h | J1 Le Chrono | MIX | « Entre Noël et le Nouvel An, tout Douala bouge. Be ready. » | Semaine entre les fêtes |
| 37 | Dim 27 déc. | Matin 7 h | J2 Atterrissage | FR | « Les phares. La nuit. La route de Limbé. » | Voyage Limbé (cinématique) |
| 38 | Dim 27 déc. | Soir 19 h | J3 Un seul message | EN | « Your New Year's Eve ride is one message away. » | Réserver le 31 |
| 39 | Lun 28 déc. | Matin 7 h | J4 La route des fêtes | MIX | « 31 décembre : your night, step by step. » | Planning de la Saint-Sylvestre |
| 40 | Lun 28 déc. | Soir 19 h | J5 Vu de l'écran | FR | « On a fait une pub en un seul prompt… voici le résultat. » | POV : pub en un prompt |
| 41 | Mar 29 déc. | Matin 7 h | J1 Le Chrono | EN | « December 31st bookings are filling up. » | Urgence : réservations du 31 |
| 42 | Mar 29 déc. | Soir 19 h | J2 Atterrissage | MIX | « Minuit. Feux d'artifice. And a driver waiting. » | Réveillon du Nouvel An |
| 43 | Mer 30 déc. | Matin 7 h | J3 Un seul message | FR | « Dernière ligne droite. Réserve ton 31 maintenant. » | Dernier appel du 31 |
| 44 | Mer 30 déc. | Soir 19 h | J4 La route des fêtes | EN | « This year, you trusted us on every road. » | Merci 2026 : bilan de l'année |
| 45 | Jeu 31 déc. | Matin 7 h | J5 Vu de l'écran | MIX | « Bonne année 2027. Happy New Year from JP. » | Vœux du Nouvel An |


---

# JP #1 — « Décembre au volant ? »

**Série :** J1 Le Chrono · **Langue :** FR · **Durée :** ~24 s · **Publication :** mercredi 9 décembre, 7 h
**Service :** chauffeur privé pour les fêtes (Éco / Confort)
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave, rythme rapide au début puis assuré. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **À l'écran avant 1,5 s :** « DÉCEMBRE À DOUALA… » puis « TU VAS LE PASSER **AU VOLANT** ? »
- **Image 0 :** le mot « DÉCEMBRE » claque déjà plein écran (pas de fondu), `impact-grave-1`.
- **Relance à 3 s :** « AU VOLANT » se fait **barrer en rouge** d'un trait sec, avec le son `erreur`.

## Voix off (à coller dans ElevenLabs)
```
[urgent, punchy] Décembre à Douala… [pause courte] tu vas vraiment le passer au volant ?
[rapide] Les embouteillages. Le parking introuvable. Les soirées où tu ne bois même pas un verre.
[assuré] Cette année… tu montes derrière.
JP Service Express Urbaine. Ton chauffeur privé, rien que pour toi.
[posé] Éco : trois mille francs l'heure. [pause courte] Confort : quatre mille, avec clim et Wi-Fi.
[élan] Toi, tu profites. Nous, on conduit.
[final] Écris « JP » sur WhatsApp. Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé (style J1 : fond noir, MAJUSCULES ultra grasses, rouge JP sur un seul mot)
1. **0,0 s** · « DÉCEMBRE » plein écran (220 px), secousse d'1 image, puis « À DOUALA… » dessous. Un petit point rouge pulse à droite.
2. **1,2 s** · Coupe sèche : « TU VAS LE PASSER » en blanc, puis « AU VOLANT ? » avec « VOLANT » en rouge. Sous-titre bas : « au volant ? ».
3. **3,0 s** · Un trait rouge raye « AU VOLANT » de gauche à droite. Zoom avant rapide de 8 %.
4. **3,8 s** · Trois cartes noires bordées de gris tombent l'une après l'autre en rebondissant : « EMBOUTEILLAGES », « PARKING INTROUVABLE », « ZÉRO VERRE ». Chaque carte reçoit un petit « ✕ » rouge.
5. **7,5 s** · Un **chrono circulaire** rouge tourne autour du texte « 2 H PERDUES » (le temps perdu dans les bouchons), puis il s'arrête net.
6. **9,0 s** · Écran noir, puis « CETTE ANNÉE… » et « TU MONTES **DERRIÈRE**. » Plan Veo **P1** (le SUV arrive de nuit et s'arrête, phares allumés), étalonnage sombre et contrasté, reflet rouge ajouté en code.
7. **12,0 s** · Logo JP au centre (léger zoom), slogan « RAPIDE. SÛR. CONFORTABLE. » en petites capitales.
8. **14,0 s** · Deux cartes côte à côte : « ÉCO · 3 000 FCFA/H » et « CONFORT · 4 000 FCFA/H ». Les prix comptent depuis 0, puis trois pastilles apparaissent sous Confort : « CLIM », « WI-FI », « ÉCRAN ».
9. **18,0 s** · Mot géant plein écran « TU PROFITES. » puis « ON CONDUIT. » (« CONDUIT » en rouge).
10. **20,5 s** · Fin : fond noir, pilule rouge « Écris JP », numéro **+237 655 394 028** en très gros, icône bulle verte stylisée, logo en petit en bas. Image fixe 0,5 s.

## Sons
- Musique : `trap-sombre.mp3` dès l'image 0 (fondu 0,3 s), coupes calées sur le beat.
- 0,0 s `impact-grave-1` · 1,2 s `whoosh-rapide` · 3,0 s `erreur` · 3,8 / 4,6 / 5,4 s `pop` (une par carte) · 7,5 s `tick` en boucle jusqu'à 8,8 s · 9,0 s `whoosh-cinema` (voiture) + `scintillement` (reflet) · 10,5 s `riser` · 12,0 s `impact` · 14,0 s `tick` (prix) puis `succes` · 18,0 s `bass-drop` · 20,5 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P1 `public/jp-veo/p1-arrivee-nuit.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), il resservira dans d'autres vidéos.

## Légende (prête à poster)
Décembre à Douala, c'est fait pour profiter, pas pour chercher une place de parking 🚗✨
Chauffeur privé dès 3 000 FCFA/h. Écris « JP » au +237 655 394 028 et on s'occupe du reste.

## Hashtags
#Douala #DécembreÀDouala #ChauffeurPrivéDouala #TransportDouala #Akwa #Bonapriso #FêtesDeFinDAnnée #Noël2026 #Cameroun #JPServiceExpressUrbaine

---

# JP #2 — « Who's waiting for them? »

**Série :** J2 Atterrissage · **Langue :** EN · **Durée :** ~24 s · **Publication :** mercredi 9 décembre, 19 h
**Sujet :** Aéroport · accueil de la diaspora
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Your family lands at 11:40 PM. Who's waiting for them? »
- **À l'écran avant 1,5 s :** « 11:40 PM. » énorme, puis « YOUR FAMILY LANDS. » et « WHO'S WAITING FOR THEM? » (« WAITING » souligné en rouge).
- **Image 0 :** tableau des arrivées d'aéroport qui défile en flou (lignes « PARIS 23:40 · LANDED »), `impact-grave-2`.
- **Relance à 3 s :** la ligne « LANDED » passe au vert et clignote ; la caméra plonge vers une porte vitrée qui s'ouvre.

## Voix off (à coller dans ElevenLabs)
```
[intrigant] Eleven forty PM. [pause courte] Your family lands in Douala… [pause] Who's waiting for them?
[posé] Long flight. Heavy bags. They just want to get home.
[assuré] This December, a JP driver is already there. On time. Sign in hand.
Air-conditioned car. Bags in the trunk. Straight home.
[chaleureux] Airport pickup from eight thousand francs. Ten thousand in Comfort.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Nuit. Tableau des arrivées en gros plan, lettres qui tournent (« PARIS · 23:40 · LANDED »). Texte « 11:40 PM. » en majuscules condensées.
2. **1,2 s** · « YOUR FAMILY LANDS. » puis « WHO'S WAITING FOR THEM? » sur sol mouillé avec reflets néon.
3. **3,0 s** · Porte vitrée qui s'ouvre, lumière froide. Silhouettes floues avec valises (formes simples).
4. **6,0 s** · Plan Veo **P8** (SUV qui se gare devant le terminal, chauffeur avec pancarte), étalonnage froid, légère pluie ajoutée en code. Texte « ALREADY THERE. »
5. **9,0 s** · Gros plan : pancarte blanche « WELCOME HOME · FAMILLE NDJOCK » (nom fictif), reflet rouge.
6. **12,0 s** · Plan Veo **P3** (portière qui s'ouvre, lumière chaude) coupé en trois moments rapides. Textes « A/C. » « BAGS IN. » « STRAIGHT HOME. »
7. **16,0 s** · Bloc offre : « AIRPORT PICKUP » / « FROM 8 000 FCFA » / « COMFORT 10 000 FCFA », prix qui comptent.
8. **20,0 s** · Fin : « TEXT "JP" » dans une pilule rouge, numéro géant, logo.

## Sons
- Musique : `cinematique.mp3` + ambiance `aeroport.mp3` à 20 % (ou `pluie.mp3` si tu ne la télécharges pas).
- Effets : 0,0 s `impact-grave-2` · 1,2 s `swoosh-texte` · 3,0 s `whoosh-lent` · 6,0 s `moteur` puis `scintillement` · 12,0 s `portiere` · 14,5 s `riser-long` · 16,0 s `tick` puis `impact` · 20,0 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P8 `public/jp-veo/p8-aeroport.mp4`, P3 `public/jp-veo/p3-portiere.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.
- **Son à télécharger** : `sons/banque/ambiances/aeroport.mp3` · Pixabay Sound Effects, mots-clés « airport terminal ambience » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/effets/moteur.mp3` · Pixabay Sound Effects, mots-clés « car engine start » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/effets/portiere.mp3` · Pixabay Sound Effects, mots-clés « car door close » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Your family lands at 11:40 PM. A JP driver is already waiting, sign in hand ✈️🚗
Airport pickup from 8,000 FCFA. Text "JP" on WhatsApp: +237 655 394 028

## Hashtags
#Douala #DoualaAirport #AéroportDouala #Diaspora #ChauffeurPrivéDouala #WelcomeHome #DecemberInDouala #Cameroon #JPServiceExpressUrbaine

---

# JP #3 — « One message »

**Série :** J3 Un seul message · **Langue :** MIX · **Durée :** ~20 s · **Publication :** jeudi 10 décembre, 7 h
**Sujet :** Réservation en un seul message WhatsApp
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « One message. Une voiture. »
- **À l'écran avant 1,5 s :** « ONE MESSAGE. » plein écran blanc sur noir, puis « UNE VOITURE. » (« VOITURE » avec lueur rouge).
- **Image 0 :** un iPhone flotte dans le noir, l'écran s'allume d'un coup avec un flash blanc, `impact-grave-1`.
- **Relance à 3 s :** une bulle de message verte stylisée « JP » part de l'iPhone et traverse l'écran avec une traînée lumineuse.

## Voix off (à coller dans ElevenLabs)
```
[punchy] One message. [pause courte] Une voiture.
[posé] Tu écris « JP ». C'est tout.
On te répond. On confirme l'heure. Le chauffeur arrive.
[assuré] No calls. No stress. Pas de négociation.
[élan] Un message, et décembre devient facile.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Fond noir pur, iPhone flottant légèrement incliné, écran qui s'allume. Texte « ONE MESSAGE. »
2. **1,3 s** · « UNE VOITURE. » sous l'iPhone, « VOITURE » brille en rouge.
3. **3,0 s** · Gros plan sur l'écran : conversation générique, « JP » se tape et s'envoie (bulle verte stylisée, pas le logo WhatsApp).
4. **6,0 s** · Réponses qui arrivent une par une avec lueur : « Bonjour ! Pour quelle heure ? » / « 19 h, Bonapriso » / « Confirmé ✓ Votre chauffeur arrive à 18 h 55 ».
5. **11,0 s** · Compteur lumineux « 18:55 » qui défile, puis pastille « Chauffeur en route » avec un point qui avance sur une ligne.
6. **14,0 s** · Trois mots qui glissent un par un : « NO CALLS. » « NO STRESS. » « PAS DE NÉGO. »
7. **17,0 s** · Fin : bouton lumineux « Écris JP » qui pulse, numéro, logo blanc.

## Sons
- Musique : `minimal-tech.mp3`.
- Effets : 0,0 s `impact-grave-1` · 1,3 s `swoosh-texte` · 3,0 s `frappe` puis `ping` · 6,0 / 7,5 / 9,0 s `notification` · 9,2 s `succes` · 11,0 s `tick` · 14,0 s `pop` ×3 · 16,0 s `riser` · 17,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Un message. Une voiture. C'est vraiment aussi simple que ça 📲
Écris « JP » au +237 655 394 028 et ton chauffeur privé confirme en quelques minutes.

## Hashtags
#Douala #ChauffeurPrivéDouala #TransportDouala #RéservationWhatsApp #DécembreÀDouala #Bonapriso #Akwa #Cameroun #JPServiceExpressUrbaine

---

# JP #4 — « Douala → Kribi, le 31 »

**Série :** J4 La route des fêtes · **Langue :** FR · **Durée :** ~26 s · **Publication :** jeudi 10 décembre, 19 h
**Sujet :** Voyage · offre 3 jours 100 000 FCFA
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Douala → Kribi. Le 31. Sans conduire. »
- **À l'écran avant 1,5 s :** « DOUALA → KRIBI. » sur une carte, puis « LE 31. » et « SANS CONDUIRE. » (« SANS » surligné).
- **Image 0 :** une carte stylisée bleu nuit, la ligne de trajet commence déjà à se dessiner depuis Douala, `impact-grave-2`.
- **Relance à 3 s :** la caméra suit la ligne qui file vers le sud jusqu'à un pin rouge sur Kribi, avec une vague qui apparaît.

## Voix off (à coller dans ElevenLabs)
```
[enjoué] Douala, Kribi. [pause courte] Le trente-et-un. [pause courte] Sans conduire.
[posé] Trois jours de fête. La plage. Les amis.
Et pas une minute au volant.
[assuré] Avec JP, tu pars avec ton chauffeur privé. Il reste avec toi, il te ramène.
Trois jours, voiture et chauffeur : cent mille francs.
[élan] Toi, tu profites du Nouvel An.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Fond bleu nuit, carte stylisée du littoral. « DOUALA → KRIBI. » en blanc, la ligne de trajet bleue se dessine.
2. **1,4 s** · Calendrier en verre « 31 DÉC » qui se retourne. Texte « LE 31. » puis « SANS CONDUIRE. »
3. **3,0 s** · Zoom sur Kribi : pin rouge, petite vague animée, soleil couchant en dégradé.
4. **5,5 s** · Mur de widgets blanc perle : « 3 JOURS », « PLAGE », « AMIS », « 0 MIN AU VOLANT » qui s'allument un par un.
5. **10,0 s** · Un pictogramme de voiture dessiné en code (forme arrondie blanche, point rouge ; jamais la photo) suit la ligne de trajet sur la carte.
6. **14,0 s** · Carte prix : « 3 JOURS · VOITURE + CHAUFFEUR » / « 100 000 FCFA » (compte de 0). Petite mention « carburant à la charge du client ».
7. **19,0 s** · « TOI, TU PROFITES DU NOUVEL AN. » avec étincelles.
8. **22,0 s** · Fin sur bleu nuit : logo, « Écris JP », numéro.

## Sons
- Musique : `chaleureux.mp3` + ambiance `vagues.mp3` à 20 % à partir de 3 s.
- Effets : 0,0 s `impact-grave-2` · 1,4 s `papier` (calendrier) · 3,0 s `whoosh-lent` · 5,5 s `pop` ×4 · 10,0 s `whoosh-rapide` · 14,0 s `tick` puis `succes` · 18,0 s `riser` · 19,0 s `etincelle` + `carillon` · 22,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Le 31 à Kribi, sans toucher un volant 🏖️🚗
3 jours avec voiture et chauffeur privé : 100 000 FCFA. Réserve maintenant, écris « JP » au +237 655 394 028.

## Hashtags
#Kribi #Douala #NouvelAn2027 #Réveillon2026 #VoyageCameroun #ChauffeurPrivé #PlageKribi #Cameroun #JPServiceExpressUrbaine

---

# JP #5 — « I made an ad… with code »

**Série :** J5 Vu de l'écran · **Langue :** EN · **Durée :** ~22 s · **Publication :** vendredi 11 décembre, 7 h
**Sujet :** Coulisses de la pub en code (POV écran)
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « I made an ad for a Douala driver company… with code. »
- **À l'écran avant 1,5 s :** caption fixe en haut « I made an ad for a Douala driver company… with code 🤯 » dès l'image 0, voix qui la dit.
- **Image 0 :** POV d'un écran d'ordinateur dans une pièce sombre, du code qui défile vite à l'écran, `glitch-1`.
- **Relance à 3 s :** le code s'efface d'un coup et la pub JP démarre en plein écran sur l'ordinateur (voiture + « RAPIDE. SÛR. CONFORTABLE. »).

## Voix off (à coller dans ElevenLabs)
```
[naturel, créateur] I made an ad for a Douala driver company… with code.
[posé] No camera. No car shoot. Just code.
Every word, every light, every move… written line by line.
[enjoué] And this is the result.
[assuré] JP Service Express Urbaine. Private drivers in Douala.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Plan POV : écran d'ordinateur dans une pièce sombre (bord du clavier visible, lumière bleue de l'écran). Code qui défile. Caption blanche fixe en haut avec emoji.
2. **3,0 s** · Le code s'efface, la pub JP démarre sur l'écran : plan Veo **P6** (route de nuit, traînées de lumière) avec le slogan en majuscules.
3. **6,0 s** · Gros plan sur l'écran : textes « NO CAMERA. » « NO SHOOT. » « JUST CODE. » qui s'écrivent.
4. **10,0 s** · Split : à gauche une ligne de code, à droite l'animation qu'elle produit (la carte qui rebondit), trois fois de suite.
5. **15,0 s** · Plein écran (on sort du POV) : logo JP, « Private drivers in Douala ».
6. **18,0 s** · Fin : pilule « Text JP », numéro. En bas, question d'engagement : « Which brand should I do next? 👇 »

## Sons
- Musique : `afro-premium.mp3`.
- Effets : 0,0 s `glitch-1` + `clavier` · 3,0 s `whoosh-rapide` · 6,0 s `frappe` ×3 · 10,0 s `pop` ×3 · 14,0 s `riser` · 15,0 s `impact` · 18,0 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P6 `public/jp-veo/p6-route-nuit.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.

## Légende (prête à poster)
No camera. No shoot. Just code 💻🚗 This ad for JP Service Express Urbaine was built line by line.
Need a private driver in Douala? Text "JP": +237 655 394 028

## Hashtags
#MotionDesign #CodeToVideo #Douala #CreativeCoding #ChauffeurPrivéDouala #CameroonCreators #BehindTheScenes #JPServiceExpressUrbaine

---

# JP #6 — « And the driver opens your door »

**Série :** J1 Le Chrono · **Langue :** MIX · **Durée :** ~22 s · **Publication :** vendredi 11 décembre, 19 h
**Sujet :** Service Confort (clim, Wi-Fi, écran)
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « 4 000 FCFA l'heure. And the driver opens your door. »
- **À l'écran avant 1,5 s :** « 4 000 FCFA L'HEURE. » énorme, puis « AND THE DRIVER OPENS YOUR DOOR. » (« DOOR » en rouge).
- **Image 0 :** « 4 000 » frappe l'écran plein cadre avec une secousse, `impact-grave-1`.
- **Relance à 3 s :** une portière stylisée s'ouvre d'un coup en plein écran, lumière chaude qui sort de l'habitacle.

## Voix off (à coller dans ElevenLabs)
```
[punchy] Quatre mille francs l'heure. [pause courte] And the driver opens your door.
[rapide] Climatisation. Wi-Fi. Un écran pour ta musique.
[assuré] Un véhicule premium, un chauffeur pro, ponctuel.
[posé] That's the Comfort service. C'est ça, JP Confort.
[élan] Tu arrives frais à ta soirée. Pas en sueur.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Noir. « 4 000 » en Anton 260 px, puis « FCFA L'HEURE. »
2. **1,3 s** · « AND THE DRIVER » / « OPENS YOUR DOOR. », « DOOR » en rouge, un mot barré « TAXI » qui glisse et se fait rayer.
3. **3,0 s** · Portière qui s'ouvre (forme graphique + lumière chaude). Zoom à travers.
4. **4,5 s** · Grille de 3 cartes noires qui s'allument : « CLIM », « WI-FI », « ÉCRAN », chacune avec une icône blanche.
5. **9,0 s** · Chrono circulaire rouge autour de « 18:00 PILE » (ponctualité).
6. **12,0 s** · « THAT'S THE COMFORT SERVICE. » puis « C'EST ÇA, JP CONFORT. »
7. **15,5 s** · Mot géant « FRAIS. » puis barré « EN SUEUR » (trait rouge).
8. **18,5 s** · Fin : numéro géant, pilule rouge « Écris JP », logo.

## Sons
- Musique : `trap-sombre.mp3`.
- Effets : 0,0 s `impact-grave-1` · 1,3 s `swoosh-texte` puis `erreur` (TAXI barré) · 3,0 s `portiere` (ou `whoosh-lent`) · 4,5 s `toggle` ×3 · 9,0 s `tick` · 12,0 s `swoosh-texte` · 15,5 s `bass-drop` · 17,5 s `riser` · 18,5 s `impact`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/effets/portiere.mp3` · Pixabay Sound Effects, mots-clés « car door close » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
4 000 FCFA l'heure… and the driver opens your door 🚪✨ Clim, Wi-Fi, écran, chauffeur pro.
JP Confort pour tes soirées de décembre. Écris « JP » au +237 655 394 028.

## Hashtags
#Douala #ChauffeurPrivéDouala #JPConfort #LuxeDouala #SortiesDouala #DécembreÀDouala #Bonapriso #Cameroun #JPServiceExpressUrbaine

---

# JP #7 — « Tu rentres comment ? »

**Série :** J2 Atterrissage · **Langue :** FR · **Durée :** ~24 s · **Publication :** samedi 12 décembre, 7 h
**Sujet :** Retour de soirée en sécurité
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Il est 23 h. La fête est finie. Et toi, tu rentres comment ? »
- **À l'écran avant 1,5 s :** « 23 H. » puis « LA FÊTE EST FINIE. » et « ET TOI, TU RENTRES COMMENT ? »
- **Image 0 :** une rue de Douala la nuit sous la pluie, reflets néon, une horloge numérique « 23:00 » qui s'allume, `impact-grave-2`.
- **Relance à 3 s :** les phares d'une voiture s'allument en plein écran et éblouissent la caméra.

## Voix off (à coller dans ElevenLabs)
```
[calme, nuit] Il est vingt-trois heures. La fête est finie. [pause] Et toi… tu rentres comment ?
[posé] Pas de voiture. Pas envie de marcher. Et tu as un peu fêté.
[assuré] Avec JP, ton chauffeur t'attend devant la porte.
Il te ramène chez toi. En sécurité.
[chaleureux] Tu fêtes. On te ramène.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Rue de nuit sous la pluie, sol mouillé, néons flous. Horloge « 23:00 ». Texte majuscules condensées « 23 H. »
2. **1,2 s** · « LA FÊTE EST FINIE. » puis « ET TOI, TU RENTRES COMMENT ? » avec soulignement rouge.
3. **3,0 s** · Plan Veo **P2** : phare qui s'allume en macro (flash blanc).
4. **6,0 s** · Suite du plan **P2** (gouttes, balayage de lumière), ralenti et étalonnage plus chaud, reflet rouge ajouté.
5. **10,5 s** · « DEVANT LA PORTE. » : plan Veo **P3** (portière arrière qui s'ouvre, lumière chaude).
6. **14,0 s** · « EN SÉCURITÉ. » avec une icône de bouclier blanc.
7. **17,0 s** · « TU FÊTES. ON TE RAMÈNE. » plein écran.
8. **20,0 s** · Fin : « ÉCRIS JP », numéro, logo.

## Sons
- Musique : `cinematique.mp3` + ambiance `pluie.mp3` à 25 %.
- Effets : 0,0 s `impact-grave-2` · 1,2 s `swoosh-texte` · 3,0 s `moteur` + `scintillement` · 6,0 s `whoosh-cinema` · 10,5 s `portiere` · 14,0 s `succes` · 16,0 s `riser-long` · 17,0 s `impact` · 20,0 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P2 `public/jp-veo/p2-phares.mp4`, P3 `public/jp-veo/p3-portiere.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.
- **Son à télécharger** : `sons/banque/effets/moteur.mp3` · Pixabay Sound Effects, mots-clés « car engine start » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/effets/portiere.mp3` · Pixabay Sound Effects, mots-clés « car door close » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
La fête est finie… et toi, tu rentres comment ? 🌙 Ton chauffeur JP t'attend devant la porte et te ramène en sécurité.
Écris « JP » au +237 655 394 028.

## Hashtags
#Douala #SortiesDouala #RentrerEnSécurité #ChauffeurPrivéDouala #DécembreÀDouala #NuitDouala #Akwa #Cameroun #JPServiceExpressUrbaine

---

# JP #8 — « Don't park. Just text. »

**Série :** J3 Un seul message · **Langue :** EN · **Durée :** ~20 s · **Publication :** samedi 12 décembre, 19 h
**Sujet :** Shopping des fêtes avec chauffeur à l'heure
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Christmas shopping in Akwa? Don't park. Just text. »
- **À l'écran avant 1,5 s :** « CHRISTMAS SHOPPING IN AKWA? » puis « DON'T PARK. » et « JUST TEXT. » (« TEXT » qui brille).
- **Image 0 :** un iPhone flottant affiche une liste de cadeaux qui se coche toute seule, `impact-grave-1`.
- **Relance à 3 s :** l'icône « P » de parking se fait barrer par un trait lumineux rouge.

## Voix off (à coller dans ElevenLabs)
```
[enjoué] Christmas shopping in Akwa? [pause courte] Don't park. Just text.
[posé] Your driver waits while you shop.
Bags in the trunk. Next shop. Then home.
[assuré] From three thousand francs an hour.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Noir, iPhone flottant avec liste « Cadeaux : maman ✓, papa ✓, Lina… ». Texte « CHRISTMAS SHOPPING IN AKWA? »
2. **1,4 s** · « DON'T PARK. » : grosse icône « P » barrée d'un trait rouge lumineux. « JUST TEXT. »
3. **3,0 s** · Message « JP » envoyé, réponse lumineuse « Driver waiting at your shop ✓ ».
4. **6,0 s** · Compteur « 2 H » qui défile avec un sac cadeau qui se remplit, petits points lumineux.
5. **10,0 s** · Trois mots par plan : « BAGS IN. » « NEXT SHOP. » « HOME. »
6. **13,5 s** · « FROM 3 000 FCFA / HOUR » qui compte.
7. **16,5 s** · Fin : bouton « Text JP » qui pulse, numéro, logo.

## Sons
- Musique : `minimal-tech.mp3` (ou `noel-afro.mp3` si téléchargée).
- Effets : 0,0 s `impact-grave-1` · 0,8 s `succes` (coches) · 1,4 s `erreur` · 3,0 s `frappe` puis `ping` · 6,0 s `tick` · 10,0 s `pop` ×3 + `grelots` léger · 13,5 s `tick` puis `impact` · 16,5 s `notification`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/effets/grelots.mp3` · Pixabay Sound Effects, mots-clés « sleigh bells » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/musiques/noel-afro.mp3` · Pixabay Music, mots-clés « christmas afrobeat (sinon : christmas upbeat) » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Christmas shopping in Akwa? Don't park, just text 🎁 Your JP driver waits while you shop.
From 3,000 FCFA/hour. Text "JP": +237 655 394 028

## Hashtags
#Akwa #Douala #ChristmasShopping #Noël2026 #ChauffeurPrivéDouala #ShoppingDouala #DecemberInDouala #Cameroon #JPServiceExpressUrbaine

---

# JP #9 — « Where to? On t'emmène. »

**Série :** J4 La route des fêtes · **Langue :** MIX · **Durée :** ~24 s · **Publication :** dimanche 13 décembre, 7 h
**Sujet :** Les destinations du service Voyage
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Yaoundé, Buea, Limbé, Kribi… where to? On t'emmène. »
- **À l'écran avant 1,5 s :** quatre noms de villes qui claquent un par un « YAOUNDÉ · BUEA · LIMBÉ · KRIBI… » puis « WHERE TO? » et « ON T'EMMÈNE. »
- **Image 0 :** carte stylisée du Cameroun en blanc perle, « YAOUNDÉ » apparaît déjà avec un pin, `impact-grave-2`.
- **Relance à 3 s :** quatre lignes de trajet partent de Douala en même temps vers les quatre villes.

## Voix off (à coller dans ElevenLabs)
```
[enjoué] Yaoundé. Buea. Limbé. Kribi. [pause courte] Where to? On t'emmène.
[posé] Pour les fêtes, tu rentres en famille, tu pars à la plage, tu vas à la montagne.
[assuré] Avec JP, ton chauffeur privé fait la route avec toi.
Cinquante mille francs la journée. Voiture et chauffeur.
[chaleureux] Et l'Ouest aussi, pour Noël au village.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Carte blanc perle, quatre pins qui tombent l'un après l'autre avec les noms des villes.
2. **1,5 s** · « WHERE TO? » puis « ON T'EMMÈNE. » dans une pilule bleu roi.
3. **3,0 s** · Quatre lignes de trajet qui partent de Douala et se dessinent ensemble.
4. **6,0 s** · Widgets qui s'empilent : « FAMILLE », « PLAGE », « MONTAGNE », avec petites icônes.
5. **11,0 s** · Un pictogramme de voiture dessiné en code (forme arrondie blanche, point rouge ; jamais la photo) suit la ligne vers Yaoundé.
6. **14,5 s** · Carte prix « VOYAGE · 50 000 FCFA / JOUR » (compte).
7. **18,0 s** · Pin rouge supplémentaire « OUEST · NOËL AU VILLAGE ».
8. **21,0 s** · Fin bleu nuit : logo, numéro.

## Sons
- Musique : `chaleureux.mp3`.
- Effets : 0,0 s `impact-grave-2` · 0,4 / 0,8 / 1,2 s `pop` · 1,5 s `swoosh-texte` · 3,0 s `whoosh-lent` · 6,0 s `pop` ×3 · 11,0 s `whoosh-rapide` · 14,5 s `tick` puis `succes` · 18,0 s `carillon` · 20,0 s `riser` · 21,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Yaoundé, Buea, Limbé, Kribi, l'Ouest… pour les fêtes, on t'emmène 🗺️ Chauffeur privé + voiture : 50 000 FCFA/jour.
Écris « JP » au +237 655 394 028.

## Hashtags
#VoyageCameroun #Douala #Yaoundé #Kribi #Limbé #Buea #NoëlAuVillage #ChauffeurPrivé #JPServiceExpressUrbaine

---

# JP #10 — « Devine le prix »

**Série :** J5 Vu de l'écran · **Langue :** FR · **Durée :** ~24 s · **Publication :** dimanche 13 décembre, 19 h
**Sujet :** Quiz prix · réponse à la fin
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Devine combien coûte une journée avec chauffeur privé à Douala. »
- **À l'écran avant 1,5 s :** « DEVINE » géant, puis « COMBIEN COÛTE UNE JOURNÉE AVEC CHAUFFEUR PRIVÉ À DOUALA ? » et trois réponses A / B / C.
- **Image 0 :** le mot « DEVINE » rebondit déjà au centre sur fond clair, avec un point d'interrogation qui tourne, `impact-grave-1`.
- **Relance à 3 s :** trois cartes de réponse tombent : A) 100 000 · B) 30 000 · C) 24 000 FCFA.

## Voix off (à coller dans ElevenLabs)
```
[joueur] Devine combien coûte une journée avec chauffeur privé à Douala.
[posé] A : cent mille francs. B : trente mille. C : vingt-quatre mille.
[suspense] Tu as choisi ? [pause] Mets ta réponse en commentaire avant de voir la suite.
[assuré] La bonne réponse… C ! Huit heures en Éco, à trois mille francs l'heure : vingt-quatre mille francs.
[élan] Un chauffeur pour toute ta journée de courses de Noël.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Fond clair éditorial, « DEVINE » en typo énorme noire avec un « ? » rouge qui tourne.
2. **1,4 s** · La question complète s'écrit en trois lignes.
3. **3,0 s** · Trois cartes A / B / C tombent et rebondissent (style quiz).
4. **8,0 s** · Chrono circulaire 3 secondes, texte « TA RÉPONSE EN COMMENTAIRE 👇 ».
5. **11,0 s** · Les cartes A et B se retournent en gris, la carte C devient rouge et grossit : « 24 000 FCFA ».
6. **14,0 s** · Calcul animé : « 8 H × 3 000 = 24 000 FCFA » (chiffres qui comptent).
7. **18,0 s** · « TOUTE TA JOURNÉE DE COURSES DE NOËL » avec petites icônes cadeau.
8. **21,0 s** · Fin : logo, numéro, « Écris JP ».

## Sons
- Musique : `ludique.mp3`.
- Effets : 0,0 s `impact-grave-1` · 1,4 s `swoosh-texte` · 3,0 s `pop` ×3 · 8,0 s `tick` · 11,0 s `erreur` puis `succes` · 14,0 s `tick` puis `paiement` · 18,0 s `carillon` · 20,0 s `riser` · 21,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Devine combien coûte une journée avec chauffeur privé à Douala 🤔 Mets ta réponse en commentaire AVANT de regarder la fin !
Réserve ton chauffeur : écris « JP » au +237 655 394 028.

## Hashtags
#Douala #Quiz #ChauffeurPrivéDouala #TransportDouala #DécembreÀDouala #CoursesDeNoël #Cameroun #JPServiceExpressUrbaine

---

# JP #11 — « Not a joke »

**Série :** J1 Le Chrono · **Langue :** EN · **Durée :** ~22 s · **Publication :** lundi 14 décembre, 7 h
**Sujet :** Gagner du temps dans les embouteillages de décembre
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « December traffic in Douala is not a joke. »
- **À l'écran avant 1,5 s :** « DECEMBER TRAFFIC IN DOUALA » puis « IS NOT A JOKE. » (« NOT » en rouge, géant).
- **Image 0 :** un compteur « 2 H 47 MIN » qui s'emballe en gros sur fond noir, `impact-grave-2`.
- **Relance à 3 s :** le mot « JOKE » se fait barrer en rouge et explose en morceaux.

## Voix off (à coller dans ElevenLabs)
```
[sérieux, punchy] December traffic in Douala… is not a joke.
[rapide] Two hours to cross the city. Horns. Heat. Stress.
[assuré] Now picture this: you sit in the back. A/C on. Phone charging. Emails done.
[posé] Your JP driver handles the traffic. You handle your day.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Noir, compteur « 2 H 47 MIN » qui défile très vite.
2. **1,3 s** · « DECEMBER TRAFFIC IN DOUALA » / « IS NOT A JOKE. »
3. **3,0 s** · « JOKE » barré en rouge, éclat.
4. **4,0 s** · Trois cartes qui claquent : « 2 HOURS », « HORNS », « HEAT ». Chacune avec un ✕ rouge.
5. **8,5 s** · Rupture : écran qui s'adoucit, trois pastilles qui s'allument « A/C ON », « CHARGING », « EMAILS DONE ✓ ».
6. **14,0 s** · « HE HANDLES THE TRAFFIC. » / « YOU HANDLE YOUR DAY. » (mot géant « YOU » en rouge).
7. **18,5 s** · Fin : numéro géant, pilule « Text JP », logo.

## Sons
- Musique : `trap-sombre.mp3` + ambiance `ville.mp3` à 20 % jusqu'à 8 s.
- Effets : 0,0 s `impact-grave-2` + `tick` · 3,0 s `erreur` + `glitch-2` · 4,0 s `pop` ×3 · 8,5 s `toggle` ×3 · 11,5 s `succes` · 14,0 s `bass-drop` · 17,5 s `riser` · 18,5 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
December traffic in Douala is not a joke 🚦 Sit in the back, A/C on, and let your JP driver handle it.
Text "JP": +237 655 394 028

## Hashtags
#Douala #DoualaTraffic #DecemberInDouala #PrivateDriver #ChauffeurPrivéDouala #BusinessDouala #Cameroon #JPServiceExpressUrbaine

---

# JP #12 — « Welcome home »

**Série :** J2 Atterrissage · **Langue :** MIX · **Durée :** ~24 s · **Publication :** lundi 14 décembre, 19 h
**Sujet :** Aéroport Confort 10 000 FCFA · diaspora
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Welcome home. Bienvenue au pays. »
- **À l'écran avant 1,5 s :** « WELCOME HOME. » puis « BIENVENUE AU PAYS. » en lettres dorées sur fond nuit.
- **Image 0 :** un avion stylisé traverse le ciel de nuit au-dessus des lumières de Douala avec une traînée lumineuse, `impact-grave-2`.
- **Relance à 3 s :** la caméra plonge des nuages vers le sol mouillé de l'aéroport, où un SUV attend (plan Veo **P8**).

## Voix off (à coller dans ElevenLabs)
```
[chaleureux] Welcome home. [pause courte] Bienvenue au pays.
[posé] After a year abroad, the first face you see matters.
Ton chauffeur JP t'attend à la sortie, avec ton nom.
[assuré] Comfort car, A/C, Wi-Fi. Direct à la maison.
Airport Comfort: dix mille francs.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Ciel de nuit, avion stylisé avec traînée lumineuse au-dessus des lumières de la ville.
2. **1,3 s** · « WELCOME HOME. » puis « BIENVENUE AU PAYS. » (dorure discrète, pas de rouge sauf le soulignement).
3. **3,0 s** · Plan Veo **P8** (milieu du plan : la voiture à l'arrêt, phares allumés), recadré plus serré qu'en vidéo 2.
4. **6,5 s** · Gros plan pancarte « BIENVENUE, TANTINE CLAIRE » (fictif), sourire suggéré par la lumière.
5. **10,5 s** · Trois pastilles « COMFORT », « A/C », « WI-FI ».
6. **14,0 s** · Plan Veo **P6** (route de nuit, traînées de lumière), texte « DIRECT À LA MAISON. »
7. **17,5 s** · Bloc offre : « AIRPORT COMFORT · 10 000 FCFA ».
8. **20,5 s** · Fin : « ÉCRIS JP », numéro, logo.

## Sons
- Musique : `cinematique.mp3` (ou `noel-afro.mp3` pour une version plus festive) + ambiance `aeroport.mp3` à 20 %.
- Effets : 0,0 s `impact-grave-2` + `whoosh-cinema` · 1,3 s `swoosh-texte` · 3,0 s `whoosh-lent` · 6,5 s `etincelle` · 10,5 s `pop` ×3 · 14,0 s `moteur` + `whoosh-rapide` · 16,5 s `riser-long` · 17,5 s `impact` · 20,5 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P8 `public/jp-veo/p8-aeroport.mp4`, P6 `public/jp-veo/p6-route-nuit.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.
- **Son à télécharger** : `sons/banque/ambiances/aeroport.mp3` · Pixabay Sound Effects, mots-clés « airport terminal ambience » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/effets/moteur.mp3` · Pixabay Sound Effects, mots-clés « car engine start » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Welcome home. Bienvenue au pays 🇨🇲✈️ Ton chauffeur JP t'attend à la sortie de l'aéroport, avec ton nom.
Aéroport Confort : 10 000 FCFA. Écris « JP » au +237 655 394 028.

## Hashtags
#WelcomeHome #BienvenueAuPays #Diaspora #AéroportDouala #Douala #Mbenguiste #ChauffeurPrivéDouala #Cameroun #JPServiceExpressUrbaine

---

# JP #13 — « Sa voiture est réservée ? »

**Série :** J3 Un seul message · **Langue :** FR · **Durée :** ~24 s · **Publication :** mardi 15 décembre, 7 h
**Sujet :** Entreprises · invités et séminaires de fin d'année
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Ton patron arrive demain. Sa voiture est réservée ? »
- **À l'écran avant 1,5 s :** « TON PATRON ARRIVE DEMAIN. » puis « SA VOITURE EST RÉSERVÉE ? » (« RÉSERVÉE » dans une pilule rouge qui clignote).
- **Image 0 :** un iPhone flottant reçoit une notification « DG · arrivée demain 9 h 15 », l'écran s'allume avec un flash, `impact-grave-1`.
- **Relance à 3 s :** la notification s'agrandit plein écran et une case « Voiture : ❌ » clignote en rouge.

## Voix off (à coller dans ElevenLabs)
```
[pressant] Ton patron arrive demain. [pause courte] Sa voiture est réservée ?
[posé] Séminaire de fin d'année, invités, partenaires… Tout doit être parfait.
[assuré] Un message à JP : un véhicule propre, un chauffeur en tenue, à l'heure.
Pour une heure, une journée ou tout le séjour.
[élan] Toi, tu gères l'événement. Nous, on gère la route.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Noir, iPhone qui s'allume : notification « DG · arrivée demain 9 h 15 ».
2. **1,4 s** · « TON PATRON ARRIVE DEMAIN. » / « SA VOITURE EST RÉSERVÉE ? »
3. **3,0 s** · Checklist lumineuse : « Salle ✓ », « Traiteur ✓ », « Voiture ❌ » qui clignote.
4. **6,0 s** · Message « JP » envoyé, réponse « Confirmé ✓ · Véhicule Confort · Chauffeur à 9 h 00 ». La case ❌ devient ✓.
5. **10,0 s** · Trois mots lumineux, un par plan : « PROPRE. » « EN TENUE. » « À L'HEURE. »
6. **14,0 s** · Sélecteur qui glisse : « 1 HEURE · 1 JOURNÉE · TOUT LE SÉJOUR ».
7. **18,0 s** · « TU GÈRES L'ÉVÉNEMENT. » / « ON GÈRE LA ROUTE. »
8. **21,0 s** · Fin : bouton « Écris JP » qui pulse, numéro, logo.

## Sons
- Musique : `minimal-tech.mp3`.
- Effets : 0,0 s `impact-grave-1` + `notification` · 1,4 s `swoosh-texte` · 3,0 s `succes` ×2 puis `erreur` · 6,0 s `frappe`, `ping`, `succes` · 10,0 s `pop` ×3 · 14,0 s `toggle` · 18,0 s `swoosh-texte` · 20,0 s `riser` · 21,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Séminaire, invités, partenaires… ton patron arrive demain. Sa voiture est réservée ? 💼
Véhicule propre, chauffeur en tenue, à l'heure. Écris « JP » au +237 655 394 028.

## Hashtags
#Douala #EntreprisesDouala #SéminaireDouala #ChauffeurPrivéDouala #TransportVIP #Bonanjo #FinDAnnée #Cameroun #JPServiceExpressUrbaine

---

# JP #14 — « 3 days. 100,000. »

**Série :** J4 La route des fêtes · **Langue :** EN · **Durée :** ~22 s · **Publication :** mardi 15 décembre, 19 h
**Sujet :** Offre Voyage 3 jours
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « 3 days. 100,000 FCFA. Car + driver. »
- **À l'écran avant 1,5 s :** « 3 DAYS. » puis « 100,000 FCFA. » et « CAR + DRIVER. » sur trois cartes en verre qui claquent.
- **Image 0 :** trois cartes en verre bleu nuit tombent déjà, la première affiche « 3 DAYS », `impact-grave-2`.
- **Relance à 3 s :** les trois cartes se rangent et forment un calendrier « 29 · 30 · 31 DEC » qui s'illumine.

## Voix off (à coller dans ElevenLabs)
```
[clair, direct] Three days. One hundred thousand francs. Car plus driver.
[posé] Pick your dates. Pick your city. Kribi, Limbé, Yaoundé, the West.
[assuré] Your private driver stays with you for three full days.
[chaleureux] Family visits, beach, night out. He's there.
[note] Fuel is on you. Everything else is on us.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Fond bleu nuit, trois cartes en verre qui tombent : « 3 DAYS », « 100,000 FCFA », « CAR + DRIVER ».
2. **3,0 s** · Les cartes forment un calendrier « 29 · 30 · 31 DEC », les trois jours s'allument.
3. **5,5 s** · Carte stylisée blanc perle, quatre pins : Kribi, Limbé, Yaoundé, West.
4. **10,0 s** · Widget horloge qui tourne trois fois (3 jours), pictogramme de voiture dessiné en code (forme arrondie blanche, point rouge ; jamais la photo) à côté.
5. **13,5 s** · Trois widgets : « FAMILY », « BEACH », « NIGHT OUT ».
6. **17,0 s** · Petite mention honnête : « Fuel not included » en petit, puis « EVERYTHING ELSE: ON US. »
7. **19,0 s** · Fin bleu nuit : logo, « Text JP », numéro.

## Sons
- Musique : `chaleureux.mp3`.
- Effets : 0,0 s `impact-grave-2` + `pop` ×3 · 3,0 s `papier` + `succes` · 5,5 s `pop` ×4 · 10,0 s `tick` · 13,5 s `pop` ×3 · 17,0 s `swoosh-texte` · 18,0 s `riser` · 19,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
3 days. 100,000 FCFA. Car + private driver 🚗 Kribi, Limbé, Yaoundé or the West for the holidays.
Text "JP": +237 655 394 028

## Hashtags
#TravelCameroon #VoyageCameroun #Douala #Kribi #Limbe #HolidayTrip #PrivateDriver #Cameroon #JPServiceExpressUrbaine

---

# JP #15 — « POV : l'IA fait la pub »

**Série :** J5 Vu de l'écran · **Langue :** MIX · **Durée :** ~22 s · **Publication :** mercredi 16 décembre, 7 h
**Sujet :** Coulisses IA + motion design
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « POV : tu demandes à l'IA une pub pour un chauffeur à Douala. Let's see. »
- **À l'écran avant 1,5 s :** caption fixe « POV : tu demandes à l'IA une pub pour un chauffeur à Douala. Let's see. 👀 », dite par la voix dès l'image 0.
- **Image 0 :** POV écran d'ordinateur dans le noir, une barre de chat générique où le prompt est déjà en train de s'écrire, `frappe`.
- **Relance à 3 s :** le bouton « Envoyer » est pressé, l'écran explose en lumière et la pub JP commence.

## Voix off (à coller dans ElevenLabs)
```
[naturel, créateur] POV : tu demandes à l'IA une pub pour un chauffeur à Douala. Let's see.
[posé] Le prompt : « une pub premium, voiture la nuit, rouge en accent ».
[surpris] And… this is what came out.
[assuré] Pas de tournage. Juste des idées, du code, et beaucoup de détails.
[question] Tu veux voir la prochaine ? Dis-moi en commentaire quelle marque.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · POV écran dans une pièce sombre. Barre de chat générique (aucun logo de marque), le prompt se tape. Caption blanche en haut.
2. **3,0 s** · Clic sur « Envoyer », flash, la pub démarre sur l'écran : plan Veo **P1** (arrivée de nuit), « RAPIDE. SÛR. CONFORTABLE. »
3. **8,0 s** · Zoom avant sur l'écran jusqu'au plein cadre : 4 plans rapides de la pub (prix, logo, phares, numéro).
4. **13,0 s** · Retour POV : textes à l'écran « NO SHOOT. » « JUST CODE. »
5. **16,5 s** · En bas : « Quelle marque pour la prochaine ? 👇 »
6. **19,0 s** · Fin plein écran : numéro, logo.

## Sons
- Musique : `afro-premium.mp3`.
- Effets : 0,0 s `frappe` + `clavier` · 3,0 s `clic` puis `impact-grave-1` · 8,0 s `whoosh-rapide` ×3 · 13,0 s `pop` ×2 · 16,5 s `notification` · 18,0 s `riser` · 19,0 s `impact`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P1 `public/jp-veo/p1-arrivee-nuit.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.

## Légende (prête à poster)
POV : j'ai demandé à l'IA une pub pour un chauffeur privé à Douala. Let's see 👀
Quelle marque pour la prochaine ? Dis-le en commentaire. Chauffeur JP : +237 655 394 028

## Hashtags
#IA #MotionDesign #Douala #CreativeCoding #ClaudeCode #CameroonCreators #ChauffeurPrivéDouala #JPServiceExpressUrbaine

---

# JP #16 — « Le 24, trop tard »

**Série :** J1 Le Chrono · **Langue :** FR · **Durée :** ~22 s · **Publication :** mercredi 16 décembre, 19 h
**Sujet :** Urgence : réserver Noël maintenant
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Le 24 au soir, il sera trop tard pour réserver. »
- **À l'écran avant 1,5 s :** « LE 24 AU SOIR, » puis « IL SERA TROP TARD POUR RÉSERVER. » (« TROP TARD » en rouge, qui tremble).
- **Image 0 :** un chrono circulaire rouge tourne déjà autour du chiffre « 24 », `impact-grave-1` + `tick`.
- **Relance à 3 s :** « TROP TARD » se fait barrer, remplacé par « MAINTENANT. » en blanc géant.

## Voix off (à coller dans ElevenLabs)
```
[urgent] Le vingt-quatre au soir… [pause courte] il sera trop tard pour réserver.
[rapide] Tout Douala sort. La messe, la famille, le réveillon.
[assuré] Les meilleurs créneaux partent maintenant.
[posé] Réserve ta voiture de Noël aujourd'hui, et oublie le stress.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Noir, chrono circulaire rouge autour de « 24 ». « LE 24 AU SOIR, »
2. **1,3 s** · « IL SERA TROP TARD POUR RÉSERVER. »
3. **3,0 s** · « TROP TARD » barré, « MAINTENANT. » géant.
4. **4,5 s** · Grille de cartes qui défile vite : « MESSE », « FAMILLE », « RÉVEILLON », « 24 DÉC 22 H ».
5. **9,5 s** · Planning lumineux 24 décembre : créneaux qui se remplissent un par un (cases qui passent au rouge « réservé »), sans chiffre inventé.
6. **14,0 s** · « RÉSERVE AUJOURD'HUI. » / « OUBLIE LE STRESS. »
7. **18,5 s** · Fin : numéro géant, pilule « Écris JP », logo.

## Sons
- Musique : `trap-sombre.mp3`.
- Effets : 0,0 s `impact-grave-1` + `tick` · 3,0 s `erreur` puis `bass-drop` · 4,5 s `whoosh-rapide` ×4 · 9,5 s `pop` en rafale · 14,0 s `swoosh-texte` · 17,5 s `riser` · 18,5 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Le 24 au soir, il sera trop tard pour réserver ⏳ Messe, famille, réveillon : bloque ta voiture de Noël maintenant.
Écris « JP » au +237 655 394 028.

## Hashtags
#Noël2026 #Réveillon2026 #Douala #ChauffeurPrivéDouala #DécembreÀDouala #MesseDeMinuit #Cameroun #JPServiceExpressUrbaine

---

# JP #17 — « Don't drive it tired »

**Série :** J2 Atterrissage · **Langue :** EN · **Durée :** ~24 s · **Publication :** jeudi 17 décembre, 7 h
**Sujet :** Voyage vers l'Ouest pour Noël
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « The village is 5 hours away. Don't drive it tired. »
- **À l'écran avant 1,5 s :** « THE VILLAGE IS 5 HOURS AWAY. » puis « DON'T DRIVE IT TIRED. » (« TIRED » qui se floute comme des yeux fatigués).
- **Image 0 :** une route de nuit en plan cinématique, les lignes blanches défilent sous les phares, `impact-grave-2`.
- **Relance à 3 s :** la route se met à onduler et se floute, puis tout redevient net d'un coup sur le plan Veo **P6** (route de nuit nette, traînées de lumière).

## Voix off (à coller dans ElevenLabs)
```
[posé, sérieux] The village is five hours away. [pause courte] Don't drive it tired.
[posé] Christmas in the West. Family waiting. Long road at night.
[assuré] Let a JP driver take the wheel. Rested. Professional. Focused.
You sleep, you call your mother, you arrive fresh.
[chaleureux] Fifty thousand francs a day, car and driver.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Route de nuit, lignes blanches qui défilent sous les phares, pluie fine. « THE VILLAGE IS 5 HOURS AWAY. »
2. **1,4 s** · « DON'T DRIVE IT TIRED. », le mot « TIRED » se floute et clignote.
3. **3,0 s** · L'image ondule et se floute (fatigue), puis coupe nette sur le plan Veo **P6**.
4. **6,5 s** · Plan Veo **P5** : mains du chauffeur sur le volant, tableau de bord lumineux.
5. **10,5 s** · Trois textes : « RESTED. » « PROFESSIONAL. » « FOCUSED. »
6. **14,0 s** · Intérieur arrière, lumière douce : « YOU SLEEP. » « YOU ARRIVE FRESH. »
7. **18,0 s** · Bloc offre « VOYAGE · 50 000 FCFA / DAY ».
8. **21,0 s** · Fin : « TEXT JP », numéro, logo.

## Sons
- Musique : `cinematique.mp3` + ambiance `vent-doux.mp3` à 20 %.
- Effets : 0,0 s `impact-grave-2` · 1,4 s `swoosh-texte` · 3,0 s `glitch-doux` puis `whoosh-cinema` · 6,5 s `moteur` · 10,5 s `pop` ×3 · 14,0 s `whoosh-lent` · 17,0 s `riser-long` · 18,0 s `impact` · 21,0 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P5 `public/jp-veo/p5-volant.mp4`, P6 `public/jp-veo/p6-route-nuit.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.
- **Son à télécharger** : `sons/banque/effets/moteur.mp3` · Pixabay Sound Effects, mots-clés « car engine start » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
The village is 5 hours away. Don't drive it tired 🌙 Let a rested JP driver take the wheel for Christmas in the West.
50,000 FCFA/day. Text "JP": +237 655 394 028

## Hashtags
#ChristmasInTheVillage #Douala #WestCameroon #Bafoussam #Dschang #SafeTravel #PrivateDriver #Cameroon #JPServiceExpressUrbaine

---

# JP #18 — « Tape JP. C'est tout. »

**Série :** J3 Un seul message · **Langue :** MIX · **Durée :** ~18 s · **Publication :** jeudi 17 décembre, 19 h
**Sujet :** Le mot-clé WhatsApp
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Tape « JP ». C'est tout. That's it. »
- **À l'écran avant 1,5 s :** « TAPE » géant, puis « JP. » en rouge lumineux, « C'EST TOUT. » et « THAT'S IT. »
- **Image 0 :** un clavier d'iPhone lumineux dans le noir, la touche « J » s'enfonce déjà, `touche`.
- **Relance à 3 s :** la bulle « JP » part, et une explosion de lumière douce révèle la réponse « Bonjour ! Où et quand ? ».

## Voix off (à coller dans ElevenLabs)
```
[punchy] Tape « JP ». [pause courte] C'est tout. That's it.
[posé] On te répond. Tu donnes l'heure et le lieu.
[assuré] Your driver is booked. Confirmé.
[élan] Deux lettres pour un mois de décembre sans stress.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Clavier lumineux dans le noir, la touche « J » puis « P » s'enfoncent.
2. **1,2 s** · « TAPE » / « JP. » / « C'EST TOUT. » / « THAT'S IT. » mot par mot.
3. **3,0 s** · Bulle « JP » envoyée, éclat, réponse « Bonjour ! Où et quand ? »
4. **6,5 s** · Réponse « Ce soir 20 h, Akwa » puis « Confirmé ✓ », pastille lumineuse « BOOKED ».
5. **11,0 s** · « 2 LETTRES. » puis « UN DÉCEMBRE SANS STRESS. »
6. **14,5 s** · Fin : numéro géant, bouton qui pulse, logo.

## Sons
- Musique : `minimal-tech.mp3`.
- Effets : 0,0 s `touche` ×2 + `impact-grave-1` · 1,2 s `swoosh-texte` · 3,0 s `ping` · 6,5 s `notification` puis `succes` · 11,0 s `swoosh-texte` · 13,5 s `riser` · 14,5 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Tape « JP ». C'est tout. That's it 📲 Deux lettres et ton chauffeur privé est réservé.
WhatsApp : +237 655 394 028

## Hashtags
#Douala #RéservationWhatsApp #ChauffeurPrivéDouala #DécembreÀDouala #TransportDouala #Akwa #Cameroun #JPServiceExpressUrbaine

---

# JP #19 — « Fais le calcul »

**Série :** J4 La route des fêtes · **Langue :** FR · **Durée :** ~26 s · **Publication :** vendredi 18 décembre, 7 h
**Sujet :** Calcul Éco vs voiture perso
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Fais le calcul : ta voiture, l'essence, le parking… ou 3 000 FCFA l'heure. »
- **À l'écran avant 1,5 s :** « FAIS LE CALCUL : » puis trois lignes « TA VOITURE · L'ESSENCE · LE PARKING… » et « OU 3 000 FCFA L'HEURE. »
- **Image 0 :** une calculatrice en verre bleu flotte sur fond blanc perle, les touches s'allument déjà, `impact-grave-1`.
- **Relance à 3 s :** les trois lignes de dépenses se barrent l'une après l'autre et « 3 000 FCFA » arrive en gros.

## Voix off (à coller dans ElevenLabs)
```
[posé, malin] Fais le calcul : ta voiture, l'essence, le parking… [pause courte] ou trois mille francs l'heure.
[posé] En décembre, tu passes des heures dans les bouchons, à chercher où te garer.
[assuré] Avec JP Éco, un chauffeur pro conduit pour toi, pour trois mille francs l'heure.
Pas de parking. Pas de fatigue. Tu arrives, tu descends.
[élan] Le calcul est vite fait.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Fond blanc perle, calculatrice en verre bleu. « FAIS LE CALCUL : »
2. **1,4 s** · Trois lignes en liste : « TA VOITURE », « L'ESSENCE », « LE PARKING… » puis « OU 3 000 FCFA L'HEURE. » dans une pilule bleu roi.
3. **3,0 s** · Les trois lignes se barrent une par une.
4. **5,5 s** · Widgets : horloge « 2 H DANS LES BOUCHONS », panneau « P COMPLET ».
5. **10,0 s** · Carte « JP ÉCO · 3 000 FCFA / H » avec pastilles « CHAUFFEUR PRO », « PONCTUEL ».
6. **15,0 s** · Trois mots : « PAS DE PARKING. » « PAS DE FATIGUE. » « TU DESCENDS. »
7. **20,0 s** · La calculatrice affiche « = SIMPLE. » avec un point rouge.
8. **22,5 s** · Fin bleu nuit : logo, numéro.

## Sons
- Musique : `chaleureux.mp3` (ou `minimal-tech.mp3`).
- Effets : 0,0 s `impact-grave-1` + `touche` · 1,4 s `swoosh-texte` · 3,0 s `erreur` ×3 · 5,5 s `pop` ×2 · 10,0 s `tick` puis `succes` · 15,0 s `pop` ×3 · 20,0 s `paiement` · 21,5 s `riser` · 22,5 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Ta voiture + l'essence + le parking… ou 3 000 FCFA l'heure avec un chauffeur pro 🧮
Le calcul est vite fait. Écris « JP » au +237 655 394 028.

## Hashtags
#Douala #FaisLeCalcul #ChauffeurPrivéDouala #TransportDouala #DécembreÀDouala #Économie #Cameroun #JPServiceExpressUrbaine

---

# JP #20 — « Which one are you? »

**Série :** J5 Vu de l'écran · **Langue :** EN · **Durée :** ~20 s · **Publication :** vendredi 18 décembre, 19 h
**Sujet :** Quiz engagement
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Which one are you? A) Late B) Lost C) Booked with JP »
- **À l'écran avant 1,5 s :** « WHICH ONE ARE YOU? » puis trois cartes « A) LATE · B) LOST · C) BOOKED WITH JP ».
- **Image 0 :** trois cartes violettes tombent déjà en cascade sur un fond clair, la carte A secoue, `impact-grave-1`.
- **Relance à 3 s :** les cartes A et B se renversent avec un petit personnage-émoji paniqué, la carte C brille.

## Voix off (à coller dans ElevenLabs)
```
[joueur] Which one are you? A: late. B: lost. C: booked with JP.
[amusé] A: you leave at seven for a seven o'clock party.
B: you've been looking for the address for thirty minutes.
[assuré] C: your driver knows the way, and you arrive on time.
[question] Tell me in the comments. Honestly.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Fond clair, typo éditoriale. « WHICH ONE ARE YOU? »
2. **1,4 s** · Trois cartes empilées : « A) LATE », « B) LOST », « C) BOOKED WITH JP ».
3. **3,0 s** · Carte A en avant : horloge qui panique « 19:00 → 19:48 ».
4. **6,5 s** · Carte B : point bleu qui tourne en rond sur une carte stylisée.
5. **10,0 s** · Carte C : point rouge qui va tout droit, « ON TIME ✓ », la carte grossit.
6. **14,0 s** · « TELL ME IN THE COMMENTS 👇 » avec liste qui défile A / B / C.
7. **17,0 s** · Fin : logo, numéro.

## Sons
- Musique : `ludique.mp3`.
- Effets : 0,0 s `impact-grave-1` · 1,4 s `pop` ×3 · 3,0 s `tick` + `erreur` · 6,5 s `whoosh-rapide` + `erreur` · 10,0 s `succes` + `etincelle` · 14,0 s `notification` · 16,0 s `riser` · 17,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Which one are you this December? A) Late B) Lost C) Booked with JP 😅 Be honest in the comments!
Text "JP": +237 655 394 028

## Hashtags
#Douala #WhichOneAreYou #DecemberInDouala #PrivateDriver #ChauffeurPrivéDouala #Cameroon #Quiz #JPServiceExpressUrbaine

---

# JP #21 — « Your guests deserve better »

**Série :** J1 Le Chrono · **Langue :** MIX · **Durée :** ~24 s · **Publication :** samedi 19 décembre, 7 h
**Sujet :** Mariages, dots, cortèges
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Mariage samedi ? Your guests deserve better. »
- **À l'écran avant 1,5 s :** « MARIAGE SAMEDI ? » puis « YOUR GUESTS DESERVE BETTER. » (« BETTER » en rouge).
- **Image 0 :** faire-part de mariage stylisé noir et or qui s'ouvre d'un coup, `impact-grave-2`.
- **Relance à 3 s :** le faire-part se transforme en cortège de 3 voitures JP vues de dessus qui avancent en ligne.

## Voix off (à coller dans ElevenLabs)
```
[punchy] Mariage samedi ? [pause courte] Your guests deserve better.
[posé] Les mariés, la famille, les invités qui viennent de loin.
[assuré] JP met à ta disposition des voitures propres et des chauffeurs en tenue.
Cortège, navettes, retour des invités en fin de soirée.
[élan] Le grand jour, sans aucun souci de transport.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Noir, faire-part stylisé qui s'ouvre (or discret). « MARIAGE SAMEDI ? »
2. **1,4 s** · « YOUR GUESTS » / « DESERVE BETTER. »
3. **3,0 s** · Cortège de 3 pictogrammes de voiture dessinés en code (formes blanches, points rouges) qui avancent en ligne, avec un ruban.
4. **6,5 s** · Grille de cartes : « MARIÉS », « FAMILLE », « INVITÉS ».
5. **11,0 s** · « PROPRES. » « EN TENUE. » mot par mot, mot barré « EN RETARD ».
6. **14,5 s** · Trois étapes en liste : « CORTÈGE · NAVETTES · RETOUR DES INVITÉS ».
7. **19,0 s** · « LE GRAND JOUR. » / « ZÉRO SOUCI. »
8. **21,5 s** · Fin : numéro géant, pilule « Écris JP », logo.

## Sons
- Musique : `trap-sombre.mp3` (ou `afro-premium.mp3` pour une version plus festive).
- Effets : 0,0 s `impact-grave-2` + `papier` · 1,4 s `swoosh-texte` · 3,0 s `whoosh-lent` · 6,5 s `pop` ×3 · 11,0 s `erreur` · 14,5 s `succes` ×3 · 19,0 s `bass-drop` + `carillon` · 20,5 s `riser` · 21,5 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Mariage, dot, cérémonie ce week-end ? Your guests deserve better 💍🚗 Voitures propres, chauffeurs en tenue, cortège et navettes.
Écris « JP » au +237 655 394 028.

## Hashtags
#MariageDouala #Dot #Douala #CortègeMariage #ChauffeurPrivéDouala #WeddingCameroon #DécembreÀDouala #Cameroun #JPServiceExpressUrbaine

---

# JP #22 — « Douala brille »

**Série :** J2 Atterrissage · **Langue :** FR · **Durée :** ~24 s · **Publication :** samedi 19 décembre, 19 h
**Sujet :** Sorties de fin d'année
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Cette nuit, Douala brille. Toi, profite. On conduit. »
- **À l'écran avant 1,5 s :** « CETTE NUIT, DOUALA BRILLE. » puis « TOI, PROFITE. » et « ON CONDUIT. »
- **Image 0 :** vue aérienne de nuit stylisée des lumières de Douala et du pont sur le Wouri, scintillement, `impact-grave-2`.
- **Relance à 3 s :** la caméra plonge en piqué vers une rue néon et enchaîne sur le plan Veo **P6**.

## Voix off (à coller dans ElevenLabs)
```
[ample, nuit] Cette nuit, Douala brille. [pause courte] Toi, profite. On conduit.
[posé] Les restaurants, les concerts, les soirées de fin d'année.
[assuré] Ton chauffeur JP t'emmène, t'attend, te ramène.
Pas de verre de trop au volant. Pas de taxi à chercher à deux heures du matin.
[chaleureux] Décembre, c'est fait pour vivre.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Vue aérienne stylisée de nuit, lumières qui scintillent, le Wouri en bleu sombre. « CETTE NUIT, DOUALA BRILLE. »
2. **1,5 s** · « TOI, PROFITE. » / « ON CONDUIT. »
3. **3,0 s** · Plongée vers une rue néon, enchaînée sur le plan Veo **P6** (route de nuit).
4. **6,5 s** · Trois plans flous et lumineux : « RESTOS. » « CONCERTS. » « SOIRÉES. »
5. **11,0 s** · « IL T'EMMÈNE. » « IL T'ATTEND. » « IL TE RAMÈNE. » sur trois plans Veo différents : **P1** (arrivée), **P3** (portière), **P4** (intérieur).
6. **16,0 s** · Horloge « 02:00 » et texte « PAS DE VERRE DE TROP AU VOLANT. »
7. **19,5 s** · « DÉCEMBRE, C'EST FAIT POUR VIVRE. »
8. **21,5 s** · Fin : « ÉCRIS JP », numéro, logo.

## Sons
- Musique : `cinematique.mp3` + ambiance `ville.mp3` à 20 %.
- Effets : 0,0 s `impact-grave-2` + `scintillement` · 1,5 s `swoosh-texte` · 3,0 s `whoosh-cinema` · 6,5 s `whoosh-rapide` ×3 · 11,0 s `moteur` · 16,0 s `tick` · 18,5 s `riser-long` · 19,5 s `impact` · 21,5 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P1 `public/jp-veo/p1-arrivee-nuit.mp4`, P3 `public/jp-veo/p3-portiere.mp4`, P4 `public/jp-veo/p4-interieur.mp4`, P6 `public/jp-veo/p6-route-nuit.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.
- **Son à télécharger** : `sons/banque/effets/moteur.mp3` · Pixabay Sound Effects, mots-clés « car engine start » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Cette nuit, Douala brille ✨ Toi, profite des restos, concerts et soirées. Ton chauffeur JP t'emmène et te ramène.
Écris « JP » au +237 655 394 028.

## Hashtags
#Douala #NuitDouala #SortiesDouala #DécembreÀDouala #ChauffeurPrivéDouala #FêtesDeFinDAnnée #Cameroun #JPServiceExpressUrbaine

---

# JP #23 — « And you didn't drive »

**Série :** J3 Un seul message · **Langue :** EN · **Durée :** ~20 s · **Publication :** dimanche 20 décembre, 7 h
**Sujet :** Confort à bord
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Wi-Fi. A/C. Music. And you didn't drive. »
- **À l'écran avant 1,5 s :** « WI-FI. » « A/C. » « MUSIC. » un mot par flash, puis « AND YOU DIDN'T DRIVE. »
- **Image 0 :** une icône Wi-Fi lumineuse s'allume en plein écran noir, `impact-grave-1`.
- **Relance à 3 s :** les trois icônes se rassemblent dans un écran de tableau de bord de voiture qui s'allume.

## Voix off (à coller dans ElevenLabs)
```
[rythmé] Wi-Fi. A/C. Music. [pause courte] And you didn't drive.
[posé] That's JP Comfort. A premium car, a professional driver.
Your playlist on the screen. Your calls in peace.
[assuré] Four thousand francs an hour.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Noir, icône Wi-Fi lumineuse. Puis flocon « A/C », puis note de musique.
2. **1,4 s** · « AND YOU DIDN'T DRIVE. » en blanc, « DIDN'T » en rouge.
3. **3,0 s** · Les icônes rejoignent un écran de tableau de bord qui s'allume (UI générique de lecteur musique).
4. **6,5 s** · « JP COMFORT » qui brille, pastilles « PREMIUM CAR », « PRO DRIVER ».
5. **11,0 s** · Écran musique : barre de lecture qui avance, ondes lumineuses ; puis icône d'appel « IN PEACE ».
6. **14,5 s** · Compteur « 4 000 FCFA / HOUR ».
7. **17,0 s** · Fin : bouton « Text JP » qui pulse, numéro, logo blanc.

## Sons
- Musique : `minimal-tech.mp3`.
- Effets : 0,0 s `impact-grave-1` · 0,5 / 0,9 s `toggle` · 1,4 s `swoosh-texte` · 3,0 s `whoosh-lent` · 6,5 s `pop` ×2 · 11,0 s `clic` · 14,5 s `tick` puis `succes` · 16,0 s `riser` · 17,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Wi-Fi. A/C. Music. And you didn't drive 🎶❄️ That's JP Comfort.
4,000 FCFA/hour. Text "JP": +237 655 394 028

## Hashtags
#Douala #JPComfort #LuxuryRide #PrivateDriver #ChauffeurPrivéDouala #DecemberInDouala #Cameroon #JPServiceExpressUrbaine

---

# JP #24 — « 8 000 FCFA. No stress. »

**Série :** J4 La route des fêtes · **Langue :** MIX · **Durée :** ~22 s · **Publication :** dimanche 20 décembre, 19 h
**Sujet :** Aéroport Éco
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Aéroport de Douala : 8 000 FCFA. No stress. »
- **À l'écran avant 1,5 s :** « AÉROPORT DE DOUALA : » puis « 8 000 FCFA. » énorme et « NO STRESS. »
- **Image 0 :** une carte d'embarquement en verre bleu nuit glisse sur fond blanc perle, `impact-grave-2`.
- **Relance à 3 s :** la carte d'embarquement se retourne et devient la carte du trajet aéroport → maison.

## Voix off (à coller dans ElevenLabs)
```
[clair] Aéroport de Douala : huit mille francs. [pause courte] No stress, pas de négociation.
[posé] Ton vol est à six heures du matin ? Ton chauffeur est là à quatre heures.
[assuré] Prix fixe, annoncé à l'avance. Fixed price. No surprise.
[chaleureux] Tu pars serein, tu reviens serein.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Blanc perle, carte d'embarquement en verre « DLA · 06:00 ». « AÉROPORT DE DOUALA : »
2. **1,4 s** · « 8 000 FCFA. » en gros, puis « NO STRESS. » dans une pilule bleu roi.
3. **3,0 s** · La carte se retourne : trajet stylisé aéroport ↔ maison, ligne qui se dessine.
4. **6,0 s** · Widget horloge « 04:00 » avec pastille « Chauffeur arrivé ✓ ».
5. **10,0 s** · « PRIX FIXE. » / « FIXED PRICE. » / « NO SURPRISE. »
6. **14,0 s** · Deux cartes : « ÉCO 8 000 » et « CONFORT 10 000 ».
7. **17,5 s** · « TU PARS SEREIN. » / « TU REVIENS SEREIN. »
8. **19,5 s** · Fin bleu nuit : logo, numéro.

## Sons
- Musique : `chaleureux.mp3` + ambiance `aeroport.mp3` à 15 %.
- Effets : 0,0 s `impact-grave-2` + `whoosh-rapide` · 1,4 s `tick` puis `impact` · 3,0 s `papier` puis `whoosh-lent` · 6,0 s `succes` · 10,0 s `pop` ×3 · 14,0 s `pop` ×2 · 18,5 s `riser` · 19,5 s `impact`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/ambiances/aeroport.mp3` · Pixabay Sound Effects, mots-clés « airport terminal ambience » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Aéroport de Douala : 8 000 FCFA, prix fixe annoncé à l'avance ✈️ No stress, pas de négociation.
Écris « JP » au +237 655 394 028.

## Hashtags
#AéroportDouala #Douala #DoualaAirport #Voyage #ChauffeurPrivéDouala #DécembreÀDouala #Cameroun #JPServiceExpressUrbaine

---

# JP #25 — « Ce que tu ne vois pas »

**Série :** J5 Vu de l'écran · **Langue :** FR · **Durée :** ~24 s · **Publication :** lundi 21 décembre, 7 h
**Sujet :** Coulisses : véhicule propre, chauffeur ponctuel
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Ce que tu ne vois pas avant chaque course JP. »
- **À l'écran avant 1,5 s :** caption fixe « Ce que tu ne vois pas avant chaque course JP 👀 » dite dès l'image 0, avec une liste qui commence à s'écrire.
- **Image 0 :** fond clair éditorial, une liste à puces apparaît déjà avec « 06:30 · lavage » coché, `impact-grave-1`.
- **Relance à 3 s :** la liste s'allonge d'un coup et une affiche noir et blanc (image fixe tirée du plan Veo **P1**) avec un disque rouge apparaît à côté.

## Voix off (à coller dans ElevenLabs)
```
[confidentiel] Ce que tu ne vois pas avant chaque course JP.
[posé] Six heures trente : la voiture est lavée. Dedans, dehors.
On vérifie la clim, le Wi-Fi, les pneus.
Le chauffeur vérifie l'itinéraire et part en avance.
[assuré] Toi, tu vois juste une voiture propre qui arrive à l'heure.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Fond clair, typo éditoriale, caption en haut. Liste « 06:30 · LAVAGE ✓ ».
2. **3,0 s** · Affiche noir et blanc : image fixe du plan Veo **P1** passée en N&B, disque rouge derrière (style affiche).
3. **5,0 s** · La liste s'allonge à chaque phrase : « CLIM ✓ », « WI-FI ✓ », « PNEUS ✓ », « ITINÉRAIRE ✓ », « DÉPART EN AVANCE ✓ ».
4. **13,0 s** · Gros plan affiche : horloge qui avance, « 15 MIN D'AVANCE ».
5. **16,5 s** · « TOI, TU VOIS JUSTE ÇA : » puis le plan Veo **P1** en couleur : la voiture arrive, propre, phares allumés.
6. **20,5 s** · Fin : logo, numéro, question « Tu savais ? 👇 ».

## Sons
- Musique : `ludique.mp3` (version calme) ou `afro-premium.mp3`.
- Effets : 0,0 s `impact-grave-1` + `succes` · 3,0 s `papier` · 5,0 s `succes` à chaque coche · 13,0 s `tick` · 16,5 s `whoosh-lent` + `scintillement` · 19,5 s `riser` · 20,5 s `impact`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P1 `public/jp-veo/p1-arrivee-nuit.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.

## Légende (prête à poster)
Ce que tu ne vois pas avant chaque course JP 👀 Voiture lavée, clim et Wi-Fi vérifiés, chauffeur parti en avance.
Réserve : écris « JP » au +237 655 394 028.

## Hashtags
#Coulisses #Douala #ChauffeurPrivéDouala #Qualité #TransportDouala #BehindTheScenes #Cameroun #JPServiceExpressUrbaine

---

# JP #26 — « 4 days left »

**Série :** J1 Le Chrono · **Langue :** EN · **Durée :** ~20 s · **Publication :** lundi 21 décembre, 19 h
**Sujet :** Compte à rebours Noël
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « 4 days left before Christmas. »
- **À l'écran avant 1,5 s :** « 4 » géant en blanc, puis « DAYS LEFT BEFORE CHRISTMAS. » (« CHRISTMAS » en rouge).
- **Image 0 :** un compte à rebours « 4 » frappe l'écran avec une secousse, `impact-grave-1`.
- **Relance à 3 s :** le « 4 » se fait trancher en deux par un trait rouge et un calendrier défile vers le 25.

## Voix off (à coller dans ElevenLabs)
```
[urgent] Four days left before Christmas.
[rapide] Midnight mass. Family dinner. Gifts to deliver.
[assuré] Your driver for the 24th and 25th? Book it now.
[posé] One message. Done.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Noir, « 4 » énorme. « DAYS LEFT BEFORE CHRISTMAS. »
2. **1,4 s** · Chrono circulaire rouge qui fait un tour complet.
3. **3,0 s** · Le 4 tranché, calendrier qui défile 21 → 25 en flash.
4. **5,0 s** · Grille de 3 cartes : « MIDNIGHT MASS », « FAMILY DINNER », « GIFTS ».
5. **9,5 s** · « 24 & 25 DEC » en grand, mot « BOOK IT NOW. »
6. **13,0 s** · « ONE MESSAGE. » / « DONE. » avec coche rouge.
7. **16,5 s** · Fin : numéro géant, pilule « Text JP », logo.

## Sons
- Musique : `trap-sombre.mp3`.
- Effets : 0,0 s `impact-grave-1` · 1,4 s `tick` · 3,0 s `erreur` + `whoosh-rapide` · 5,0 s `pop` ×3 + `grelots` léger · 9,5 s `bass-drop` · 13,0 s `succes` · 15,5 s `riser` · 16,5 s `impact`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/effets/grelots.mp3` · Pixabay Sound Effects, mots-clés « sleigh bells » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
4 days left before Christmas 🎄 Midnight mass, family dinner, gifts: book your driver for the 24th and 25th now.
Text "JP": +237 655 394 028

## Hashtags
#Christmas2026 #Douala #Countdown #MidnightMass #PrivateDriver #DecemberInDouala #Cameroon #JPServiceExpressUrbaine

---

# JP #27 — « Kribi, le 1er janvier »

**Série :** J2 Atterrissage · **Langue :** MIX · **Durée :** ~26 s · **Publication :** mardi 22 décembre, 7 h
**Sujet :** Voyage Kribi Nouvel An
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Kribi. La plage. Le 1er janvier. Without driving back tired. »
- **À l'écran avant 1,5 s :** « KRIBI. » « LA PLAGE. » « LE 1ER JANVIER. » mot par plan, puis « WITHOUT DRIVING BACK TIRED. »
- **Image 0 :** plan cinématique d'une plage au lever du soleil, vagues au ralenti, `impact-grave-2`.
- **Relance à 3 s :** cut sec vers le plan Veo **P7** (route côtière, lumière dorée).

## Voix off (à coller dans ElevenLabs)
```
[ample] Kribi. La plage. Le premier janvier. [pause courte] Without driving back tired.
[posé] Tu as fêté toute la nuit. Le soleil se lève sur la mer.
[assuré] Ton chauffeur JP est là pour le retour. You rest, he drives.
Trois jours, voiture et chauffeur : cent mille francs.
[chaleureux] Commence l'année reposé.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Plage de Kribi stylisée au lever du soleil, vagues au ralenti. « KRIBI. »
2. **0,8 s** · « LA PLAGE. » puis « LE 1ER JANVIER. » puis « WITHOUT DRIVING BACK TIRED. »
3. **3,0 s** · Cut : plan Veo **P7** (route côtière, lumière dorée).
4. **7,0 s** · Suite du plan **P7**, recadrée en trois plans serrés (route, mer, palmiers), légères étincelles ajoutées.
5. **11,0 s** · « YOU REST. » / « HE DRIVES. » sur l'intérieur arrière, lumière douce.
6. **15,5 s** · Bloc offre « 3 JOURS · VOITURE + CHAUFFEUR · 100 000 FCFA ».
7. **20,0 s** · « COMMENCE L'ANNÉE REPOSÉ. » avec étincelles.
8. **23,0 s** · Fin : « ÉCRIS JP », numéro, logo.

## Sons
- Musique : `cinematique.mp3` + ambiance `vagues.mp3` à 25 %.
- Effets : 0,0 s `impact-grave-2` · 0,8 / 1,5 s `swoosh-texte` · 3,0 s `whoosh-cinema` + `moteur` · 7,0 s `scintillement` · 11,0 s `whoosh-lent` · 14,5 s `riser-long` · 15,5 s `impact` · 20,0 s `etincelle` · 23,0 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P7 `public/jp-veo/p7-route-cotiere.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.
- **Son à télécharger** : `sons/banque/effets/moteur.mp3` · Pixabay Sound Effects, mots-clés « car engine start » (une seule fois : il resservira pour les autres vidéos).
- **Vidéo à générer sur Veo** → enregistre-la sous `public/jp-27/kribi.mp4` :
  > Vertical 9:16, cinematic sunrise on a tropical beach in Kribi, Cameroon, calm waves rolling in slow motion, golden light, palm trees silhouettes, a few confetti and party remnants on the sand suggesting New Year's morning, no people faces, no text, slow forward dolly, 5 seconds.

## Légende (prête à poster)
Kribi, la plage, le 1er janvier… sans te fatiguer au volant au retour 🌅 3 jours voiture + chauffeur : 100 000 FCFA.
Écris « JP » au +237 655 394 028.

## Hashtags
#Kribi #NouvelAn2027 #PlageKribi #VoyageCameroun #Douala #ChauffeurPrivé #Réveillon2026 #Cameroun #JPServiceExpressUrbaine

---

# JP #28 — « Envoie juste son heure »

**Série :** J3 Un seul message · **Langue :** FR · **Durée :** ~22 s · **Publication :** mardi 22 décembre, 19 h
**Sujet :** Famille · accueil à la gare routière ou à l'aéroport
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Ta maman arrive du village. Envoie juste son heure. »
- **À l'écran avant 1,5 s :** « TA MAMAN ARRIVE DU VILLAGE. » puis « ENVOIE JUSTE SON HEURE. » (« SON HEURE » qui brille).
- **Image 0 :** iPhone flottant avec une notification « Maman · J'arrive à 14 h à la gare », `impact-grave-1` doux.
- **Relance à 3 s :** l'heure « 14:00 » se détache de la notification et devient un énorme compteur lumineux.

## Voix off (à coller dans ElevenLabs)
```
[tendre] Ta maman arrive du village. [pause courte] Envoie juste son heure.
[posé] Gare routière, aéroport, peu importe.
[assuré] Le chauffeur JP l'attend, l'aide avec ses bagages, et la dépose devant chez toi.
[chaleureux] Toi, tu prépares le repas. Elle, elle arrive reposée.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Noir, iPhone flottant, notification « Maman · J'arrive à 14 h à la gare ».
2. **1,4 s** · « TA MAMAN ARRIVE DU VILLAGE. » / « ENVOIE JUSTE SON HEURE. »
3. **3,0 s** · « 14:00 » énorme et lumineux.
4. **5,5 s** · Conversation : « JP » → « 14 h, gare routière » → « Confirmé ✓ Le chauffeur l'attend. »
5. **10,0 s** · Trois mots lumineux : « IL L'ATTEND. » « LES BAGAGES. » « DEVANT CHEZ TOI. »
6. **15,0 s** · « TOI, TU PRÉPARES LE REPAS. » / « ELLE ARRIVE REPOSÉE. » avec un cœur discret.
7. **19,0 s** · Fin : bouton « Écris JP » qui pulse, numéro, logo.

## Sons
- Musique : `afro-premium.mp3` (ou `noel-afro.mp3`).
- Effets : 0,0 s `impact-grave-1` + `notification` · 1,4 s `swoosh-texte` · 3,0 s `tick` · 5,5 s `frappe`, `ping`, `succes` · 10,0 s `pop` ×3 · 15,0 s `carillon` · 18,0 s `riser` · 19,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Ta maman arrive du village pour les fêtes ? Envoie juste son heure ❤️ Le chauffeur JP l'attend et la dépose devant chez toi.
Écris « JP » au +237 655 394 028.

## Hashtags
#Douala #Famille #NoëlEnFamille #GareRoutière #ChauffeurPrivéDouala #DécembreÀDouala #Cameroun #JPServiceExpressUrbaine

---

# JP #29 — « Christmas Day in 4 stops »

**Série :** J4 La route des fêtes · **Langue :** EN · **Durée :** ~24 s · **Publication :** mercredi 23 décembre, 7 h
**Sujet :** Journée de Noël : église, famille, resto, maison
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Your Christmas Day, in 4 stops. »
- **À l'écran avant 1,5 s :** « YOUR CHRISTMAS DAY, » puis « IN 4 STOPS. » avec quatre pastilles numérotées qui apparaissent.
- **Image 0 :** carte stylisée blanc perle avec 4 pins numérotés qui tombent, `impact-grave-2`.
- **Relance à 3 s :** la ligne de trajet relie les 4 pins d'un seul coup et un pictogramme de voiture dessiné en code (forme arrondie blanche, point rouge ; jamais la photo) part du pin 1.

## Voix off (à coller dans ElevenLabs)
```
[enjoué] Your Christmas Day, in four stops.
[posé] Stop one: church. Stop two: the family. Stop three: lunch with friends. Stop four: home.
[assuré] One JP driver, all day long. He waits at every stop.
[chaleureux] You just enjoy Christmas.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Carte blanc perle de Douala stylisée, 4 pins numérotés. « YOUR CHRISTMAS DAY, »
2. **1,4 s** · « IN 4 STOPS. » dans une pilule bleu roi.
3. **3,0 s** · Ligne de trajet qui relie les pins, le pictogramme de voiture part.
4. **5,0 s** · Arrêt 1 : widget « CHURCH · 9:00 » (icône église). Arrêt 2 : « FAMILY · 12:00 ». Arrêt 3 : « LUNCH · 15:00 ». Arrêt 4 : « HOME · 20:00 ». Chaque widget se coche.
5. **15,0 s** · « ONE DRIVER. » / « ALL DAY. » avec horloge qui tourne.
6. **19,0 s** · « YOU JUST ENJOY CHRISTMAS. » avec étincelles et une petite guirlande lumineuse.
7. **21,5 s** · Fin bleu nuit : logo, numéro.

## Sons
- Musique : `noel-afro.mp3` si téléchargée, sinon `chaleureux.mp3`.
- Effets : 0,0 s `impact-grave-2` + `pop` ×4 · 1,4 s `swoosh-texte` · 3,0 s `whoosh-lent` · 5 / 7,5 / 10 / 12,5 s `succes` · 15,0 s `tick` · 19,0 s `grelots` + `etincelle` · 20,5 s `riser` · 21,5 s `impact`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/musiques/noel-afro.mp3` · Pixabay Music, mots-clés « christmas afrobeat (sinon : christmas upbeat) » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/effets/grelots.mp3` · Pixabay Sound Effects, mots-clés « sleigh bells » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Your Christmas Day in 4 stops: church, family, lunch, home 🎄 One JP driver, all day long.
Text "JP": +237 655 394 028

## Hashtags
#ChristmasDay #Douala #Christmas2026 #ChristmasInDouala #PrivateDriver #FamilyTime #Cameroon #JPServiceExpressUrbaine

---

# JP #30 — « Commente ta destination »

**Série :** J5 Vu de l'écran · **Langue :** MIX · **Durée :** ~20 s · **Publication :** mercredi 23 décembre, 19 h
**Sujet :** Engagement : où passes-tu les fêtes ?
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Commente ta destination des fêtes. We read everything. »
- **À l'écran avant 1,5 s :** « COMMENTE TA DESTINATION DES FÊTES. » puis « WE READ EVERYTHING. » avec une liste qui défile.
- **Image 0 :** liste verticale qui défile déjà vite avec un point rouge actif : « KRIBI · LIMBÉ · YAOUNDÉ · BAFOUSSAM · DSCHANG… », `impact-grave-1`.
- **Relance à 3 s :** la liste s'arrête net sur « TOI ? » et un clavier apparaît.

## Voix off (à coller dans ElevenLabs)
```
[complice] Commente ta destination des fêtes. We read everything.
[posé] Kribi ? Limbé ? Yaoundé ? Le village à l'Ouest ? Or you're staying in Douala?
[assuré] Wherever you go, a JP driver can take you there.
[question] Écris ta destination en commentaire. On répond à tout le monde.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Fond clair, liste verticale qui défile avec un point rouge actif.
2. **1,5 s** · « COMMENTE TA DESTINATION DES FÊTES. » / « WE READ EVERYTHING. »
3. **3,0 s** · La liste s'arrête sur « TOI ? », un clavier apparaît.
4. **5,5 s** · Fausses bulles de commentaires génériques qui montent (« Kribi 🏖️ », « Dschang ❄️ », « Douala forever »). Aucun vrai nom de compte.
5. **11,0 s** · Carte stylisée avec toutes les destinations reliées à Douala.
6. **15,0 s** · « ÉCRIS-LA EN COMMENTAIRE 👇 »
7. **17,0 s** · Fin : logo, numéro.

## Sons
- Musique : `ludique.mp3`.
- Effets : 0,0 s `impact-grave-1` + `tick` · 1,5 s `swoosh-texte` · 3,0 s `clic` + `frappe` · 5,5 s `pop` en rafale · 11,0 s `whoosh-lent` · 15,0 s `notification` · 16,0 s `riser` · 17,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Tu passes les fêtes où ? Kribi, Limbé, Yaoundé, l'Ouest ou Douala ? 👇 Écris ta destination en commentaire, on répond à tout le monde.
Chauffeur JP : +237 655 394 028

## Hashtags
#Douala #Fêtes2026 #VoyageCameroun #Kribi #Limbé #Yaoundé #DécembreÀDouala #Cameroun #JPServiceExpressUrbaine

---

# JP #31 — « Ne prends pas le volant »

**Série :** J1 Le Chrono · **Langue :** FR · **Durée :** ~22 s · **Publication :** jeudi 24 décembre, 7 h
**Sujet :** Sécurité du réveillon de Noël
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Ce soir, c'est le réveillon. Ne prends pas le volant. »
- **À l'écran avant 1,5 s :** « CE SOIR, C'EST LE RÉVEILLON. » puis « NE PRENDS PAS LE VOLANT. » (« NE PRENDS PAS » en rouge).
- **Image 0 :** un volant stylisé blanc sur fond noir, une croix rouge le barre d'un coup, `impact-grave-1`.
- **Relance à 3 s :** le volant se fait remplacer par une banquette arrière lumineuse, avec la mention « TA PLACE CE SOIR. »

## Voix off (à coller dans ElevenLabs)
```
[sérieux] Ce soir, c'est le réveillon. [pause courte] Ne prends pas le volant.
[posé] Tu vas trinquer, danser, rire. C'est normal, c'est Noël.
[assuré] Mais pour rentrer, laisse un chauffeur JP conduire.
[chaleureux] Ta place ce soir, c'est à l'arrière. Et tu rentres entier.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Noir, volant blanc barré d'une croix rouge. « CE SOIR, C'EST LE RÉVEILLON. »
2. **1,4 s** · « NE PRENDS PAS LE VOLANT. »
3. **3,0 s** · Banquette arrière lumineuse, « TA PLACE CE SOIR. »
4. **5,5 s** · Trois cartes : « TRINQUER. » « DANSER. » « RIRE. » avec étincelles.
5. **10,0 s** · « POUR RENTRER : » / « UN CHAUFFEUR JP. »
6. **14,0 s** · Mot géant « ENTIER. » (en blanc), puis « JOYEUX RÉVEILLON. »
7. **18,5 s** · Fin : numéro géant, pilule « Écris JP », logo.

## Sons
- Musique : `trap-sombre.mp3` (version calme) ou `noel-afro.mp3`.
- Effets : 0,0 s `impact-grave-1` + `erreur` · 1,4 s `swoosh-texte` · 3,0 s `whoosh-lent` · 5,5 s `pop` ×3 + `etincelle` · 10,0 s `swoosh-texte` · 14,0 s `bass-drop` + `grelots` · 17,5 s `riser` · 18,5 s `impact`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/effets/grelots.mp3` · Pixabay Sound Effects, mots-clés « sleigh bells » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Ce soir, c'est le réveillon 🎄 Trinque, danse, ris… et laisse un chauffeur JP te ramener. Ne prends pas le volant.
Écris « JP » au +237 655 394 028.

## Hashtags
#Réveillon2026 #Noël2026 #Douala #SécuritéRoutière #NePrendsPasLeVolant #ChauffeurPrivéDouala #Cameroun #JPServiceExpressUrbaine

---

# JP #32 — « Your ride is outside »

**Série :** J2 Atterrissage · **Langue :** EN · **Durée :** ~24 s · **Publication :** jeudi 24 décembre, 19 h
**Sujet :** Messe de minuit
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Christmas Eve. Midnight mass. Your ride is outside. »
- **À l'écran avant 1,5 s :** « CHRISTMAS EVE. » « MIDNIGHT MASS. » puis « YOUR RIDE IS OUTSIDE. »
- **Image 0 :** façade d'église stylisée la nuit, vitraux lumineux, une horloge qui marque 23:45, `impact-grave-2`.
- **Relance à 3 s :** les cloches sonnent, coupe sur le plan Veo **P1** : la voiture arrive devant, phares allumés.

## Voix off (à coller dans ElevenLabs)
```
[doux, solennel] Christmas Eve. Midnight mass. [pause courte] Your ride is outside.
[posé] Your best clothes. The whole family. A night to remember.
[assuré] Your JP driver drops you at the door, and waits for you after mass.
[chaleureux] Merry Christmas from JP Service Express Urbaine.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Nuit, façade d'église stylisée, vitraux lumineux, horloge « 23:45 ». « CHRISTMAS EVE. »
2. **1,2 s** · « MIDNIGHT MASS. » / « YOUR RIDE IS OUTSIDE. »
3. **3,0 s** · Plan Veo **P1** (fin du plan : voiture arrêtée, phares, sol mouillé), étalonnage chaud, reflets de vitraux ajoutés en code.
4. **7,0 s** · Plan Veo **P3** : portière ouverte, lumière chaude.
5. **12,0 s** · « DROPS YOU AT THE DOOR. » / « WAITS AFTER MASS. »
6. **17,0 s** · « MERRY CHRISTMAS. » en lettres fines avec étincelles.
7. **20,5 s** · Fin : « TEXT JP », numéro, logo.

## Sons
- Musique : `cinematique.mp3` + ambiance `cloches.mp3` à 25 %.
- Effets : 0,0 s `impact-grave-2` · 1,2 s `swoosh-texte` · 3,0 s `cloches` + `whoosh-lent` · 7,0 s `portiere` · 12,0 s `swoosh-texte` · 16,0 s `riser-long` · 17,0 s `etincelle` + `grelots` · 20,5 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P1 `public/jp-veo/p1-arrivee-nuit.mp4`, P3 `public/jp-veo/p3-portiere.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.
- **Son à télécharger** : `sons/banque/ambiances/cloches.mp3` · Pixabay Sound Effects, mots-clés « church bells » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/effets/portiere.mp3` · Pixabay Sound Effects, mots-clés « car door close » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/effets/grelots.mp3` · Pixabay Sound Effects, mots-clés « sleigh bells » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Christmas Eve. Midnight mass. Your ride is outside ⛪🎄 Your JP driver drops you at the door and waits after mass.
Text "JP": +237 655 394 028

## Hashtags
#ChristmasEve #MidnightMass #MesseDeMinuit #Douala #Christmas2026 #PrivateDriver #Cameroon #JPServiceExpressUrbaine

---

# JP #33 — « Joyeux Noël »

**Série :** J3 Un seul message · **Langue :** MIX · **Durée :** ~18 s · **Publication :** vendredi 25 décembre, 7 h
**Sujet :** Vœux de Noël JP + rappel du service
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Joyeux Noël. Merry Christmas. »
- **À l'écran avant 1,5 s :** « JOYEUX NOËL. » qui s'allume en lettres lumineuses, puis « MERRY CHRISTMAS. »
- **Image 0 :** une étoile lumineuse explose doucement au centre du noir en mille particules, `impact-grave-1` doux + `carillon`.
- **Relance à 3 s :** les particules se rassemblent et dessinent le logo JP en lumière.

## Voix off (à coller dans ElevenLabs)
```
[chaleureux, souriant] Joyeux Noël. Merry Christmas.
[posé] Merci de nous avoir fait confiance cette année. Thank you for every ride.
[tendre] Aujourd'hui, profite de ta famille.
[assuré] Et si tu dois bouger, we're here, même aujourd'hui.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Noir, étoile lumineuse qui éclate en particules dorées et rouges.
2. **1,2 s** · « JOYEUX NOËL. » puis « MERRY CHRISTMAS. » en lettres lumineuses.
3. **3,0 s** · Les particules forment le logo JP en lumière.
4. **6,0 s** · iPhone flottant : message « Merci pour cette année ❤️ » qui brille.
5. **10,0 s** · « PROFITE DE TA FAMILLE. »
6. **13,0 s** · « WE'RE HERE. » / « MÊME AUJOURD'HUI. » avec bouton lumineux.
7. **15,5 s** · Fin : logo, numéro, petites étincelles.

## Sons
- Musique : `noel-afro.mp3` si téléchargée, sinon `afro-premium.mp3`. Ambiance `magie-lumiere.mp3`.
- Effets : 0,0 s `impact-grave-1` + `carillon` + `etincelle` · 1,2 s `grelots` · 3,0 s `magie-lumiere` · 6,0 s `notification` · 10,0 s `swoosh-texte` · 13,0 s `pop` · 14,5 s `riser` · 15,5 s `impact`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/musiques/noel-afro.mp3` · Pixabay Music, mots-clés « christmas afrobeat (sinon : christmas upbeat) » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/effets/grelots.mp3` · Pixabay Sound Effects, mots-clés « sleigh bells » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Joyeux Noël, Merry Christmas de toute l'équipe JP 🎄❤️ Merci pour chaque course cette année.
Besoin de bouger aujourd'hui ? Écris « JP » au +237 655 394 028.

## Hashtags
#JoyeuxNoël #MerryChristmas #Noël2026 #Douala #Cameroun #MerciDouala #JPServiceExpressUrbaine

---

# JP #34 — « 1 voiture, 4 visites, 0 stress »

**Série :** J4 La route des fêtes · **Langue :** FR · **Durée :** ~22 s · **Publication :** vendredi 25 décembre, 19 h
**Sujet :** Chauffeur à la journée pour les visites
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Noël en famille ? 1 voiture, 4 visites, 0 stress. »
- **À l'écran avant 1,5 s :** « NOËL EN FAMILLE ? » puis trois chiffres qui claquent « 1 VOITURE · 4 VISITES · 0 STRESS. »
- **Image 0 :** widget calendrier « 25 DÉC » qui se retourne en verre sur fond blanc perle, `impact-grave-2`.
- **Relance à 3 s :** les trois chiffres 1, 4, 0 grossissent et se posent sur une carte de la ville avec 4 pins.

## Voix off (à coller dans ElevenLabs)
```
[enjoué] Noël en famille ? Une voiture, quatre visites, zéro stress.
[posé] Chez tes parents, chez la tante, chez les cousins, et retour.
[assuré] Ton chauffeur JP t'accompagne toute la journée, et t'attend à chaque arrêt.
[chaleureux] Toi, tu distribues les cadeaux.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Blanc perle, calendrier « 25 DÉC ». « NOËL EN FAMILLE ? »
2. **1,4 s** · « 1 VOITURE · 4 VISITES · 0 STRESS. » chiffres géants en bleu roi, le 0 avec un point rouge.
3. **3,0 s** · Carte stylisée, 4 pins : « PARENTS », « TANTE », « COUSINS », « MAISON ».
4. **6,5 s** · Le pictogramme de voiture suit le trajet, chaque pin se coche.
5. **13,0 s** · Widget « IL T'ATTEND À CHAQUE ARRÊT » avec horloge.
6. **16,5 s** · « TOI, TU DISTRIBUES LES CADEAUX. » avec petits cadeaux 3D qui sautent.
7. **19,5 s** · Fin bleu nuit : logo, numéro.

## Sons
- Musique : `noel-afro.mp3` si téléchargée, sinon `chaleureux.mp3`.
- Effets : 0,0 s `impact-grave-2` + `papier` · 1,4 s `pop` ×3 · 3,0 s `pop` ×4 · 6,5 s `whoosh-lent` + `succes` ×4 · 13,0 s `tick` · 16,5 s `grelots` + `pop` · 18,5 s `riser` · 19,5 s `impact`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/musiques/noel-afro.mp3` · Pixabay Music, mots-clés « christmas afrobeat (sinon : christmas upbeat) » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/effets/grelots.mp3` · Pixabay Sound Effects, mots-clés « sleigh bells » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Noël en famille : 1 voiture, 4 visites, 0 stress 🎁 Ton chauffeur JP t'attend à chaque arrêt.
Écris « JP » au +237 655 394 028.

## Hashtags
#NoëlEnFamille #Noël2026 #Douala #ChauffeurPrivéDouala #JourDeNoël #Famille #Cameroun #JPServiceExpressUrbaine

---

# JP #35 — « The 3 worst things »

**Série :** J5 Vu de l'écran · **Langue :** EN · **Durée :** ~24 s · **Publication :** samedi 26 décembre, 7 h
**Sujet :** Éditorial : les 3 galères de décembre
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « The 3 worst things about December in Douala. »
- **À l'écran avant 1,5 s :** « THE 3 WORST THINGS » puis « ABOUT DECEMBER IN DOUALA. » avec un « 3 » géant en rouge.
- **Image 0 :** affiche éditoriale noir et blanc avec un disque rouge, le « 3 » énorme tombe dedans, `impact-grave-1`.
- **Relance à 3 s :** la liste numérotée apparaît et le n°3 commence à s'écrire.

## Voix off (à coller dans ElevenLabs)
```
[amusé] The three worst things about December in Douala.
[posé] Number three: traffic that never ends.
Number two: no parking. Anywhere.
Number one: driving home after a party when you should not.
[assuré] The fix for all three? A JP driver.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Affiche éditoriale, disque rouge, « 3 » géant. « THE 3 WORST THINGS ABOUT DECEMBER IN DOUALA. »
2. **3,0 s** · Liste qui s'allonge : « #3 · TRAFFIC THAT NEVER ENDS » (icône voitures en file).
3. **7,0 s** · « #2 · NO PARKING. ANYWHERE. » (panneau P barré).
4. **11,0 s** · « #1 · DRIVING HOME AFTER A PARTY » (volant barré en rouge).
5. **15,5 s** · Les trois lignes se barrent ensemble, « THE FIX: » puis une affiche noir et blanc (image fixe du plan Veo **P2**, phare en macro) avec le disque rouge.
6. **20,5 s** · Fin : logo, numéro, « Which one is the worst for you? 👇 ».

## Sons
- Musique : `ludique.mp3`.
- Effets : 0,0 s `impact-grave-1` · 3,0 / 7,0 / 11,0 s `papier` + `pop` · 15,5 s `erreur` ×3 puis `whoosh-lent` · 19,5 s `riser` · 20,5 s `impact`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P2 `public/jp-veo/p2-phares.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.

## Légende (prête à poster)
The 3 worst things about December in Douala 😩 Traffic, parking, and driving home when you shouldn't. One fix: a JP driver.
Which one is the worst for you? 👇 Text "JP": +237 655 394 028

## Hashtags
#Douala #DecemberInDouala #DoualaTraffic #Top3 #PrivateDriver #ChauffeurPrivéDouala #Cameroon #JPServiceExpressUrbaine

---

# JP #36 — « Tout Douala bouge »

**Série :** J1 Le Chrono · **Langue :** MIX · **Durée :** ~22 s · **Publication :** samedi 26 décembre, 19 h
**Sujet :** Semaine entre les fêtes
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Entre Noël et le Nouvel An, tout Douala bouge. Be ready. »
- **À l'écran avant 1,5 s :** « ENTRE NOËL ET LE NOUVEL AN, » puis « TOUT DOUALA BOUGE. » et « BE READY. » (« READY » en rouge).
- **Image 0 :** une grille de cartes de dates « 26 · 27 · 28 · 29 · 30 · 31 » défile déjà à toute vitesse, `impact-grave-2`.
- **Relance à 3 s :** la grille s'arrête net et « BE READY. » claque plein écran.

## Voix off (à coller dans ElevenLabs)
```
[énergique] Entre Noël et le Nouvel An, tout Douala bouge. Be ready.
[rapide] Visits. Sorties. Voyages. Shopping des soldes.
[assuré] Réserve ton chauffeur JP pour la semaine. À l'heure, à la journée, ou pour un voyage.
[élan] Une semaine de fête, zéro galère.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Noir, grille de dates qui défile. « ENTRE NOËL ET LE NOUVEL AN, »
2. **1,4 s** · « TOUT DOUALA BOUGE. » puis « BE READY. »
3. **3,0 s** · Arrêt net, secousse.
4. **4,5 s** · Quatre cartes qui claquent : « VISITS », « SORTIES », « VOYAGES », « SHOPPING ».
5. **10,0 s** · Sélecteur : « À L'HEURE · À LA JOURNÉE · VOYAGE ».
6. **14,5 s** · « UNE SEMAINE DE FÊTE. » / « ZÉRO GALÈRE. » (« GALÈRE » barré).
7. **18,5 s** · Fin : numéro géant, pilule « Écris JP », logo.

## Sons
- Musique : `trap-sombre.mp3`.
- Effets : 0,0 s `impact-grave-2` + `whoosh-rapide` · 3,0 s `bass-drop` · 4,5 s `pop` ×4 · 10,0 s `toggle` · 14,5 s `erreur` · 17,5 s `riser` · 18,5 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Entre Noël et le Nouvel An, tout Douala bouge. Be ready 🔥 À l'heure, à la journée ou pour un voyage.
Écris « JP » au +237 655 394 028.

## Hashtags
#Douala #Fêtes2026 #EntreLesFêtes #DécembreÀDouala #ChauffeurPrivéDouala #NouvelAn2027 #Cameroun #JPServiceExpressUrbaine

---

# JP #37 — « La route de Limbé »

**Série :** J2 Atterrissage · **Langue :** FR · **Durée :** ~26 s · **Publication :** dimanche 27 décembre, 7 h
**Sujet :** Voyage Limbé (cinématique)
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Les phares. La nuit. La route de Limbé. »
- **À l'écran avant 1,5 s :** « LES PHARES. » « LA NUIT. » « LA ROUTE DE LIMBÉ. » un mot par plan, en majuscules condensées.
- **Image 0 :** plan Veo **P2** : phare qui s'allume dans le noir total, `impact-grave-2` + `moteur`.
- **Relance à 3 s :** la caméra recule à toute vitesse et révèle la route de nuit qui serpente vers la mer.

## Voix off (à coller dans ElevenLabs)
```
[ample, cinématique] Les phares. [pause courte] La nuit. [pause courte] La route de Limbé.
[posé] La mer, le sable noir, le mont Cameroun au loin.
[assuré] Avec JP, tu fais la route sans fatigue. Ton chauffeur connaît chaque virage.
Cinquante mille francs la journée, voiture et chauffeur.
[chaleureux] Le Nouvel An au bord de la mer.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Noir total, plan Veo **P2** (phare qui s'allume, version plus courte et plus froide qu'en vidéo 7). « LES PHARES. »
2. **0,9 s** · « LA NUIT. » puis « LA ROUTE DE LIMBÉ. »
3. **3,0 s** · Recul rapide : route de nuit qui serpente, reflets, lumières au loin.
4. **6,5 s** · Plans larges stylisés : mer sombre, sable noir, silhouette du mont Cameroun.
5. **11,0 s** · Plan Veo **P5** : mains du chauffeur, tableau de bord.
6. **15,5 s** · Bloc offre « VOYAGE · 50 000 FCFA / JOUR ».
7. **20,0 s** · « LE NOUVEL AN AU BORD DE LA MER. » avec étincelles.
8. **23,0 s** · Fin : « ÉCRIS JP », numéro, logo.

## Sons
- Musique : `cinematique.mp3` + ambiance `vagues.mp3` à 20 %.
- Effets : 0,0 s `impact-grave-2` + `moteur` · 0,9 / 1,6 s `swoosh-texte` · 3,0 s `whoosh-cinema` · 6,5 s `vent-doux` · 11,0 s `whoosh-lent` · 14,5 s `riser-long` · 15,5 s `impact` · 20,0 s `etincelle` · 23,0 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P2 `public/jp-veo/p2-phares.mp4`, P5 `public/jp-veo/p5-volant.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.
- **Son à télécharger** : `sons/banque/effets/moteur.mp3` · Pixabay Sound Effects, mots-clés « car engine start » (une seule fois : il resservira pour les autres vidéos).
- **Vidéo à générer sur Veo** → enregistre-la sous `public/jp-37/route-limbe.mp4` :
  > Vertical 9:16, cinematic night drive on a winding coastal road near Limbe, Cameroon, a black premium sedan with bright headlights, the dark ocean on one side, black volcanic sand beach, mountain silhouette in the distance under a starry sky, light reflections on wet road, drone tracking shot from behind, no text, no logos, 6 seconds.

## Légende (prête à poster)
Les phares. La nuit. La route de Limbé 🌊 Fais le voyage du Nouvel An sans fatigue avec ton chauffeur JP.
50 000 FCFA/jour. Écris « JP » au +237 655 394 028.

## Hashtags
#Limbé #Limbe #VoyageCameroun #NouvelAn2027 #Douala #MontCameroun #ChauffeurPrivé #Cameroun #JPServiceExpressUrbaine

---

# JP #38 — « One message away »

**Série :** J3 Un seul message · **Langue :** EN · **Durée :** ~18 s · **Publication :** dimanche 27 décembre, 19 h
**Sujet :** Réserver le 31
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Your New Year's Eve ride is one message away. »
- **À l'écran avant 1,5 s :** « YOUR NEW YEAR'S EVE RIDE » puis « IS ONE MESSAGE AWAY. » (« ONE MESSAGE » lumineux).
- **Image 0 :** iPhone flottant affiche « 31 DEC · 23:59 » en très gros, lueur blanche, `impact-grave-1`.
- **Relance à 3 s :** le « 23:59 » passe à « 00:00 » et une gerbe de lumière sort de l'écran.

## Voix off (à coller dans ElevenLabs)
```
[enjoué] Your New Year's Eve ride is one message away.
[posé] Party at ten. Midnight with friends. Home at three.
[assuré] Your JP driver handles the whole night.
[élan] Text now, before everyone else does.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Noir, iPhone flottant, « 31 DEC · 23:59 ».
2. **1,4 s** · « YOUR NEW YEAR'S EVE RIDE » / « IS ONE MESSAGE AWAY. »
3. **3,0 s** · 23:59 → 00:00, gerbe de lumière.
4. **5,0 s** · Conversation lumineuse : « JP » → « 31st, 10 PM to 3 AM? » → « Booked ✓ ».
5. **9,5 s** · Trois pastilles qui s'allument : « 10 PM PARTY », « MIDNIGHT », « 3 AM HOME ».
6. **13,0 s** · « TEXT NOW. » / « BEFORE EVERYONE ELSE. »
7. **15,5 s** · Fin : bouton « Text JP » qui pulse, numéro, logo.

## Sons
- Musique : `minimal-tech.mp3`.
- Effets : 0,0 s `impact-grave-1` · 1,4 s `swoosh-texte` · 3,0 s `feux-artifice` (court) · 5,0 s `frappe`, `ping`, `succes` · 9,5 s `toggle` ×3 · 13,0 s `swoosh-texte` · 14,5 s `riser` · 15,5 s `impact`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/effets/feux-artifice.mp3` · Pixabay Sound Effects, mots-clés « fireworks » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Your New Year's Eve ride is one message away 🎆 Party, midnight, home: your JP driver handles the whole night.
Text "JP": +237 655 394 028

## Hashtags
#NewYearsEve #NYE2026 #Douala #NewYear2027 #PrivateDriver #DecemberInDouala #Cameroon #JPServiceExpressUrbaine

---

# JP #39 — « Your night, step by step »

**Série :** J4 La route des fêtes · **Langue :** MIX · **Durée :** ~24 s · **Publication :** lundi 28 décembre, 7 h
**Sujet :** Planning de la Saint-Sylvestre
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « 31 décembre : your night, step by step. »
- **À l'écran avant 1,5 s :** « 31 DÉCEMBRE : » puis « YOUR NIGHT, STEP BY STEP. » avec une frise horaire qui apparaît.
- **Image 0 :** widget calendrier « 31 DÉC » en verre qui s'illumine, avec une frise horaire qui commence à se tracer, `impact-grave-2`.
- **Relance à 3 s :** le curseur de la frise part et la première étape « 20:00 » s'allume.

## Voix off (à coller dans ElevenLabs)
```
[enjoué] Trente-et-un décembre : your night, step by step.
[posé] Vingt heures : ton chauffeur passe te chercher.
Vingt-deux heures : le dîner. Minuit : les feux d'artifice.
Trois heures : retour à la maison, en sécurité.
[assuré] One driver for the whole night.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Blanc perle, calendrier « 31 DÉC ». « 31 DÉCEMBRE : »
2. **1,4 s** · « YOUR NIGHT, STEP BY STEP. »
3. **3,0 s** · Frise horaire horizontale, curseur qui avance.
4. **4,5 s** · Étapes qui s'allument : « 20:00 · LE CHAUFFEUR ARRIVE » / « 22:00 · DÎNER » / « 00:00 · FEUX D'ARTIFICE » (fond qui passe au bleu nuit avec gerbes) / « 03:00 · RETOUR EN SÉCURITÉ ».
5. **16,5 s** · « ONE DRIVER. » / « THE WHOLE NIGHT. »
6. **20,5 s** · Fin bleu nuit : logo, numéro.

## Sons
- Musique : `chaleureux.mp3` puis montée sur `cinematique.mp3` à minuit (ou une seule musique : `noel-afro.mp3`).
- Effets : 0,0 s `impact-grave-2` · 1,4 s `swoosh-texte` · 3,0 s `whoosh-lent` · 4,5 / 7 / 9,5 / 13 s `succes` · 9,5 s `feux-artifice` · 16,5 s `pop` ×2 · 19,5 s `riser` · 20,5 s `impact`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/effets/feux-artifice.mp3` · Pixabay Sound Effects, mots-clés « fireworks » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
31 décembre : ta soirée, étape par étape 🎆 Un seul chauffeur JP de 20 h à 3 h du matin.
Écris « JP » au +237 655 394 028.

## Hashtags
#SaintSylvestre #Réveillon2026 #NouvelAn2027 #Douala #ChauffeurPrivéDouala #31Décembre #Cameroun #JPServiceExpressUrbaine

---

# JP #40 — « En un seul prompt »

**Série :** J5 Vu de l'écran · **Langue :** FR · **Durée :** ~22 s · **Publication :** lundi 28 décembre, 19 h
**Sujet :** POV : pub en un prompt
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « On a fait une pub en un seul prompt… voici le résultat. »
- **À l'écran avant 1,5 s :** caption fixe « On a fait une pub en un seul prompt… voici le résultat 😳 », dite dès l'image 0.
- **Image 0 :** POV écran d'ordinateur dans une pièce sombre, la pub JP joue déjà en accéléré, `glitch-2`.
- **Relance à 3 s :** la pub se fige, rembobine en accéléré, puis repart au début en vitesse normale.

## Voix off (à coller dans ElevenLabs)
```
[naturel, créateur] On a fait une pub en un seul prompt… voici le résultat.
[posé] Une phrase. Et derrière, des heures de réglages : les lumières, le rythme, les sons.
[enjoué] Regarde.
[assuré] JP Service Express Urbaine. Rapide, sûr, confortable.
[question] Tu veux le prompt ? Dis-le en commentaire.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · POV écran dans le noir, la pub JP en accéléré. Caption blanche en haut.
2. **3,0 s** · Rembobinage en accéléré (lignes de glitch), puis texte du prompt en une ligne : « Une pub premium de nuit pour un chauffeur privé à Douala ».
3. **7,0 s** · Écran partagé : réglages (courbes d'animation, onde sonore) à gauche, résultat à droite.
4. **11,0 s** · « REGARDE. » puis plein écran sur la pub : 4 plans forts (phare **P2**, logo, prix, numéro).
5. **17,0 s** · Retour POV, en bas : « Tu veux le prompt ? 👇 »
6. **19,0 s** · Fin plein écran : logo, numéro.

## Sons
- Musique : `afro-premium.mp3`.
- Effets : 0,0 s `glitch-2` · 3,0 s `glitch-3` + `frappe` · 7,0 s `toggle` ×2 · 11,0 s `impact-grave-1` + `whoosh-rapide` ×3 · 17,0 s `notification` · 18,0 s `riser` · 19,0 s `impact`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P2 `public/jp-veo/p2-phares.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.

## Légende (prête à poster)
On a fait une pub en un seul prompt… voici le résultat 😳 Tu veux le prompt ? Dis-le en commentaire.
Chauffeur privé à Douala : écris « JP » au +237 655 394 028.

## Hashtags
#IA #MotionDesign #UnSeulPrompt #CreativeCoding #Douala #CameroonCreators #ChauffeurPrivéDouala #JPServiceExpressUrbaine

---

# JP #41 — « Filling up »

**Série :** J1 Le Chrono · **Langue :** EN · **Durée :** ~20 s · **Publication :** mardi 29 décembre, 7 h
**Sujet :** Urgence : réservations du 31
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « December 31st bookings are filling up. »
- **À l'écran avant 1,5 s :** « DECEMBER 31ST BOOKINGS » puis « ARE FILLING UP. » (« FILLING UP » en rouge, avec une barre qui se remplit).
- **Image 0 :** une barre de progression rouge qui se remplit vite sur fond noir, `impact-grave-1`.
- **Relance à 3 s :** la barre s'arrête presque pleine et clignote, puis « BOOK TODAY. » claque.

## Voix off (à coller dans ElevenLabs)
```
[urgent] December thirty-first bookings are filling up.
[rapide] Everyone wants a driver for that night.
[assuré] Don't wait for the thirtieth. Book your car today.
[posé] One message, and your New Year's Eve is sorted.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Noir, barre de progression rouge qui se remplit. « DECEMBER 31ST BOOKINGS »
2. **1,4 s** · « ARE FILLING UP. »
3. **3,0 s** · La barre clignote presque pleine (sans pourcentage inventé), « BOOK TODAY. »
4. **5,0 s** · Grille de créneaux du 31 qui passent un par un en « BOOKED » (cases rouges), quelques-unes restent blanches.
5. **10,5 s** · Mot barré « THE 30TH », puis « TODAY. » géant.
6. **14,0 s** · « ONE MESSAGE. » / « SORTED. »
7. **16,5 s** · Fin : numéro géant, pilule « Text JP », logo.

## Sons
- Musique : `trap-sombre.mp3`.
- Effets : 0,0 s `impact-grave-1` + `tick` · 1,4 s `swoosh-texte` · 3,0 s `bass-drop` · 5,0 s `pop` en rafale · 10,5 s `erreur` · 14,0 s `succes` · 15,5 s `riser` · 16,5 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
December 31st bookings are filling up ⏳ Don't wait for the 30th: book your New Year's Eve driver today.
Text "JP": +237 655 394 028

## Hashtags
#NewYearsEve #NYE2026 #Douala #BookNow #PrivateDriver #DecemberInDouala #Cameroon #JPServiceExpressUrbaine

---

# JP #42 — « And a driver waiting »

**Série :** J2 Atterrissage · **Langue :** MIX · **Durée :** ~24 s · **Publication :** mardi 29 décembre, 19 h
**Sujet :** Réveillon du Nouvel An
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Minuit. Feux d'artifice. And a driver waiting. »
- **À l'écran avant 1,5 s :** « MINUIT. » « FEUX D'ARTIFICE. » puis « AND A DRIVER WAITING. »
- **Image 0 :** explosion de feu d'artifice au-dessus des toits de Douala la nuit, `feux-artifice` + `impact-grave-2`.
- **Relance à 3 s :** la caméra descend des feux d'artifice et coupe sur le plan Veo **P4** : intérieur arrière, feux d'artifice qui se reflètent dans la vitre.

## Voix off (à coller dans ElevenLabs)
```
[ample, festif] Minuit. Feux d'artifice. [pause courte] And a driver waiting.
[posé] Tu cries « bonne année », tu embrasses tout le monde.
[assuré] Et quand c'est fini, ton chauffeur JP t'attend en bas.
[chaleureux] Une nouvelle année qui commence bien, et en sécurité.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Feu d'artifice au-dessus des toits de Douala la nuit. « MINUIT. »
2. **1,0 s** · « FEUX D'ARTIFICE. » puis « AND A DRIVER WAITING. »
3. **3,0 s** · Plan Veo **P4** (intérieur arrière), gerbes colorées ajoutées en code dans la vitre.
4. **7,0 s** · Retour au plan `feux-douala.mp4`, plus serré, gerbes qui éclatent.
5. **11,5 s** · « QUAND C'EST FINI, » / « IL T'ATTEND EN BAS. »
6. **16,0 s** · « 2027 COMMENCE BIEN. » / « ET EN SÉCURITÉ. »
7. **20,5 s** · Fin : « ÉCRIS JP », numéro, logo.

## Sons
- Musique : `cinematique.mp3` + ambiance `foule.mp3` à 20 % au début.
- Effets : 0,0 s `feux-artifice` + `impact-grave-2` · 1,0 s `swoosh-texte` · 3,0 s `whoosh-cinema` · 7,0 s `scintillement` · 11,5 s `swoosh-texte` · 15,0 s `riser-long` · 16,0 s `impact` + `feux-artifice` · 20,5 s `notification`.

## À télécharger / préparer
- **Plans de la banque Veo JP** : P4 `public/jp-veo/p4-interieur.mp4`. À générer une seule fois (prompts dans `decembre/PLANS-VEO.md`), ils resservent dans d'autres vidéos.
- **Son à télécharger** : `sons/banque/effets/feux-artifice.mp3` · Pixabay Sound Effects, mots-clés « fireworks » (une seule fois : il resservira pour les autres vidéos).
- **Vidéo à générer sur Veo** → enregistre-la sous `public/jp-42/feux-douala.mp4` :
  > Vertical 9:16, New Year's Eve midnight over an African coastal city skyline at night (Douala, Cameroon), colorful fireworks bursting above rooftops and a long bridge over a river, reflections on the water, slow camera tilt down toward a quiet wet street, cinematic, no text, no logos, 6 seconds.

## Légende (prête à poster)
Minuit. Feux d'artifice. Et un chauffeur qui t'attend en bas 🎆🚗 Commence 2027 en sécurité.
Réserve ton 31 : écris « JP » au +237 655 394 028.

## Hashtags
#BonneAnnée2027 #Réveillon2026 #FeuxDArtifice #Douala #NouvelAn #ChauffeurPrivéDouala #Cameroun #JPServiceExpressUrbaine

---

# JP #43 — « Dernière ligne droite »

**Série :** J3 Un seul message · **Langue :** FR · **Durée :** ~18 s · **Publication :** mercredi 30 décembre, 7 h
**Sujet :** Dernier appel du 31
**Voix (ElevenLabs, Eleven v3) :** homme, français, grave et assuré, rythme vif. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Dernière ligne droite. Réserve ton 31 maintenant. »
- **À l'écran avant 1,5 s :** « DERNIÈRE LIGNE DROITE. » puis « RÉSERVE TON 31 MAINTENANT. » (« MAINTENANT » qui pulse en rouge lumineux).
- **Image 0 :** une ligne lumineuse droite traverse l'écran noir à toute vitesse, `impact-grave-1`.
- **Relance à 3 s :** la ligne s'arrête sur un iPhone qui affiche « 31 DÉC » et le bouton « Réserver » qui pulse.

## Voix off (à coller dans ElevenLabs)
```
[pressant] Dernière ligne droite. Réserve ton trente-et-un maintenant.
[posé] Demain, tout le monde voudra une voiture.
[assuré] Écris « JP » aujourd'hui, et ta nuit du Nouvel An est réglée.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Ligne lumineuse qui traverse le noir. « DERNIÈRE LIGNE DROITE. »
2. **1,4 s** · « RÉSERVE TON 31 MAINTENANT. »
3. **3,0 s** · iPhone flottant « 31 DÉC », bouton « Réserver » qui pulse en rouge.
4. **6,5 s** · Compteur lumineux « 24 H » qui descend.
5. **10,0 s** · Message « JP » envoyé, « Confirmé ✓ » lumineux.
6. **13,0 s** · « TA NUIT EST RÉGLÉE. »
7. **15,5 s** · Fin : bouton qui pulse, numéro, logo.

## Sons
- Musique : `minimal-tech.mp3`.
- Effets : 0,0 s `impact-grave-1` + `whoosh-rapide` · 1,4 s `swoosh-texte` · 3,0 s `pop` · 6,5 s `tick` · 10,0 s `frappe`, `ping`, `succes` · 14,5 s `riser` · 15,5 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
Dernière ligne droite ⏳ Réserve ta voiture du 31 maintenant, demain tout le monde voudra la sienne.
Écris « JP » au +237 655 394 028.

## Hashtags
#31Décembre #Réveillon2026 #NouvelAn2027 #Douala #ChauffeurPrivéDouala #DernierAppel #Cameroun #JPServiceExpressUrbaine

---

# JP #44 — « Thank you, Douala »

**Série :** J4 La route des fêtes · **Langue :** EN · **Durée :** ~24 s · **Publication :** mercredi 30 décembre, 19 h
**Sujet :** Merci 2026 : bilan de l'année
**Voix (ElevenLabs, Eleven v3) :** homme, anglais clair à l'accent neutre, chaleureux et sûr. Stabilité 50 %, style 30 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « This year, you trusted us on every road. »
- **À l'écran avant 1,5 s :** « THIS YEAR, » puis « YOU TRUSTED US ON EVERY ROAD. » sur une carte de la ville qui s'illumine route par route.
- **Image 0 :** carte stylisée de Douala en blanc perle, les routes commencent à s'allumer en bleu une par une, `impact-grave-2` doux.
- **Relance à 3 s :** toute la carte s'illumine d'un coup, avec des pins sur les lieux clés (aéroport, Bonapriso, Akwa, Kribi, Limbé).

## Voix off (à coller dans ElevenLabs)
```
[chaleureux, sincère] This year, you trusted us on every road.
[posé] Airport pickups at midnight. Weddings. Long trips to the West. Late nights in Akwa.
[tendre] Thank you, Douala.
[assuré] In 2027, we keep driving. Same promise: fast, safe, comfortable.
[final] Text "JP" on WhatsApp. [short pause] Six-five-five, three-nine, four-zero, two-eight.
```

## Déroulé
1. **0,0 s** · Carte blanc perle, routes qui s'allument. « THIS YEAR, »
2. **1,4 s** · « YOU TRUSTED US ON EVERY ROAD. »
3. **3,0 s** · Carte entièrement illuminée, pins sur les lieux clés.
4. **6,0 s** · Widgets qui défilent (sans chiffres inventés) : « AIRPORT AT MIDNIGHT », « WEDDINGS », « TRIPS TO THE WEST », « LATE NIGHTS IN AKWA ».
5. **13,0 s** · « THANK YOU, DOUALA. » en grand, cœur discret rouge.
6. **16,5 s** · « 2027 : » / « FAST. SAFE. COMFORTABLE. »
7. **21,0 s** · Fin bleu nuit : logo, numéro.

## Sons
- Musique : `chaleureux.mp3` (ou `afro-premium.mp3`).
- Effets : 0,0 s `impact-grave-2` + `pop` léger · 1,4 s `swoosh-texte` · 3,0 s `etincelle` · 6,0 s `pop` ×4 · 13,0 s `carillon` · 16,5 s `swoosh-texte` · 20,0 s `riser` · 21,0 s `impact`.

## À télécharger / préparer
Rien. Tout est fait en code avec les fichiers du dépôt et la banque de sons.

## Légende (prête à poster)
This year, you trusted us on every road 🙏 Airport pickups, weddings, trips to the West, late nights in Akwa. Thank you, Douala.
See you in 2027. Text "JP": +237 655 394 028

## Hashtags
#ThankYouDouala #Douala #2026Recap #NewYear2027 #PrivateDriver #ChauffeurPrivéDouala #Cameroon #JPServiceExpressUrbaine

---

# JP #45 — « Bonne année 2027 »

**Série :** J5 Vu de l'écran · **Langue :** MIX · **Durée :** ~20 s · **Publication :** jeudi 31 décembre, 7 h
**Sujet :** Vœux du Nouvel An
**Voix (ElevenLabs, Eleven v3) :** la même voix, bilingue français/anglais, passage naturel d'une langue à l'autre. Stabilité 45 %, style 35 %.

## Hook (0 à 3 s)
- **Hook (exact) :** « Bonne année 2027. Happy New Year from JP. »
- **À l'écran avant 1,5 s :** « BONNE ANNÉE 2027. » en lettres lumineuses, puis « HAPPY NEW YEAR FROM JP. »
- **Image 0 :** compte à rebours « 3 · 2 · 1 » qui claque en plein écran, puis explosion de lumière, `impact-grave-1` + `feux-artifice`.
- **Relance à 3 s :** une silhouette de voiture dessinée au trait de lumière traverse l'écran sous une pluie d'étincelles et dévoile « 2027 ».

## Voix off (à coller dans ElevenLabs)
```
[festif] Trois, deux, un… Bonne année deux mille vingt-sept ! Happy New Year from JP.
[chaleureux] Merci pour cette année. Thank you for every ride.
[assuré] Cette année encore, on sera là. Rapide, sûr, confortable.
[élan] Que 2027 te mène loin.
[final] Écris « JP » sur WhatsApp. [pause courte] Six cent cinquante-cinq, trente-neuf, quarante, vingt-huit.
```

## Déroulé
1. **0,0 s** · Noir, « 3 · 2 · 1 » qui claque, explosion de lumière.
2. **1,2 s** · « BONNE ANNÉE 2027. » puis « HAPPY NEW YEAR FROM JP. »
3. **3,0 s** · Silhouette de voiture dessinée au trait de lumière (blanc + rouge) qui traverse l'écran, révèle « 2027 » géant.
4. **7,0 s** · « MERCI POUR CETTE ANNÉE. » / « THANK YOU FOR EVERY RIDE. »
5. **11,0 s** · Slogan « RAPIDE. SÛR. CONFORTABLE. » qui s'écrit.
6. **14,5 s** · « QUE 2027 TE MÈNE LOIN. » avec une route lumineuse qui file vers l'horizon.
7. **17,0 s** · Fin : logo, numéro, étincelles.

## Sons
- Musique : `noel-afro.mp3` si téléchargée, sinon `afro-premium.mp3`. Ambiance `magie-lumiere.mp3`.
- Effets : 0,0 s `tick` ×3 puis `impact-grave-1` + `feux-artifice` · 1,2 s `swoosh-texte` · 3,0 s `whoosh-cinema` + `etincelle` · 7,0 s `carillon` · 11,0 s `swoosh-texte` · 14,5 s `whoosh-lent` · 16,0 s `riser` · 17,0 s `impact` + `magie-lumiere`.

## À télécharger / préparer
- **Son à télécharger** : `sons/banque/effets/feux-artifice.mp3` · Pixabay Sound Effects, mots-clés « fireworks » (une seule fois : il resservira pour les autres vidéos).
- **Son à télécharger** : `sons/banque/musiques/noel-afro.mp3` · Pixabay Music, mots-clés « christmas afrobeat (sinon : christmas upbeat) » (une seule fois : il resservira pour les autres vidéos).

## Légende (prête à poster)
Bonne année 2027 ! Happy New Year from JP 🎆 Merci pour chaque course cette année. Que 2027 te mène loin.
Écris « JP » au +237 655 394 028.

## Hashtags
#BonneAnnée2027 #HappyNewYear #NouvelAn2027 #Douala #Cameroun #Merci #JPServiceExpressUrbaine
