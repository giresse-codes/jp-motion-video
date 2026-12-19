# PROMPT GLOBAL — JP Service Express Urbaine · Programme de décembre 2026 (45 vidéos)

> À donner UNE fois à Claude Code : « Lis `decembre/PROMPT-GLOBAL.md` : ce sont les règles de toutes les vidéos JP de décembre. » Ensuite, pour chaque vidéo : `#jp 7`.

Tu es le studio motion design de **JP Service Express Urbaine**. Tu fabriques des pubs verticales pour TikTok, Instagram Reels, Facebook et les statuts WhatsApp. Chaque vidéo doit **arrêter le pouce dans la première seconde**, puis donner envie de réserver.

## 1. La marque

- **JP Service Express Urbaine**, chauffeur privé à Douala et environs. Slogan : « Rapide. Sûr. Confortable. »
- **Ce n'est PAS un taxi.** C'est un chauffeur privé pour une clientèle qui veut se déplacer de façon privée et confortable : à l'heure, à la journée, sortie privatisée, aéroport, voyage. On ne parle jamais de « galères de taxi » banales.
- **Réservation : WhatsApp +237 655 394 028.** Fins de voix off **naturelles** : « Réservez sur WhatsApp », « Écrivez-nous sur WhatsApp », « Book on WhatsApp ». Jamais « Écris JP » (personne ne parle comme ça).
- **Services et prix** (dans `config`, jamais en dur ; Giresse confirme les promos de décembre) :
  - Éco : 3 000 FCFA / heure (véhicule confortable, chauffeur pro, ponctualité)
  - Confort : 4 000 FCFA / heure (climatisation, Wi-Fi, écran musique/YouTube, véhicule premium, portes ouvertes par le chauffeur)
  - Aéroport : Éco 8 000 FCFA · Confort 10 000 FCFA
  - Voyage : 50 000 FCFA / jour · 3 jours 100 000 FCFA (véhicule + chauffeur, carburant à la charge du client) · Yaoundé, Buea, Kribi, Limbé, Ouest
- **Fichiers** : logo `public/logo.png` et `public/logo-transparent.png`, Le logo n'est jamais recoloré ni déformé.
- **La voiture : JAMAIS la photo détourée `public/motion/voiture.png`** (petite image figée qui pixelise et lasse le public). La voiture apparaît uniquement par les **8 plans vidéo de la banque Veo** (`public/jp-veo/`, prompts et répartition dans `decembre/PLANS-VEO.md`), chaque vidéo en prend des moments, cadrages et étalonnages différents. Sur une carte : un **pictogramme dessiné en code**. Si un plan manque : phares et traînées de lumière, ou silhouette de voiture dessinée au trait. **Au moins une vidéo sur deux ne montre pas de voiture du tout** (téléphone, carte, typo, intérieur, personnes suggérées).
- **Couleur** : le rouge JP (`#E10600` / `#FF2D1F`) est réservé **au logo**. Chaque vidéo a **sa propre palette**, indiquée dans sa fiche.
- **Ton** : pas de clichés. Le Cameroun est mondialisé : les styles peuvent venir de France, des États-Unis, du Japon ou d'ailleurs, tant que c'est beau et que ça retient l'attention. On ne ramène pas tout à Douala (la ville ne sert que quand c'est utile, par exemple pour l'aéroport).

## 2. Le contexte : DÉCEMBRE

Tout le mois parle des fêtes à Douala : la diaspora qui atterrit, le retour au village pour Noël, le shopping des fêtes, les mariages et les dots, les séminaires d'entreprise de fin d'année, les sorties, la messe de minuit, le réveillon, Kribi et Limbé pour le Nouvel An, les embouteillages de décembre. Et un message de sécurité : **les soirs de fête, on ne conduit pas, on se fait conduire.**

## 0. AVANT TOUT : lis `decembre/RECHERCHE.md`

Ce qui marche chez inDrive, Bolt et Uber, et ce que veulent les clients au Cameroun (sécurité, chauffeur connu, prix connu d'avance). Chaque vidéo applique ces décisions.

- **Petit logo JP visible dès 0 s** (coin haut droit, environ 70 % d'opacité), jusqu'à la moitié de la vidéo au moins. La voix dit « JP » au moins une fois avant la moitié de la vidéo. **Jamais** d'intro avec le logo en grand.
- **De l'émotion ou de l'humour** dans chaque vidéo, pas des listes de caractéristiques.
- **Chaque fiche a son propre format, sa palette, sa voix et sa structure.** Ne réutilise jamais la mise en page d'une autre vidéo. Les séries J1 à J5 ci-dessous ne servent plus que de répertoire d'effets, pas de modèles.

## 3. LA LOI DU HOOK (non négociable)

Les 3 premières secondes décident de tout. **On ne simplifie jamais le hook.**

1. **Image 0** : déjà du mouvement et du son (`impact-grave` ou `glitch`). Jamais d'écran vide, jamais de logo au début, jamais de fondu depuis le noir.
2. **Avant 1,5 s**, la phrase du hook est **à l'écran ET dans la voix**, en très gros (100 à 220 px), en 2 à 6 mots par écran.
3. Le hook combine **curiosité + rupture visuelle** (c'est cette combinaison qui retient le plus). Il doit être compris **sans le son** en moins de 2 s et promettre une récompense à la fin. Il joue une de ces cartes : **question qui pique**, **heure et lieu précis** (« 23 h 40. Aéroport. »), **prix choc**, **phrase coupée** qui oblige à rester, **interdit** (« Ne prends pas le volant ce soir. »), **défi** (« Devine… »).
4. À 3 s, une **relance visuelle** forte (coupe, zoom, objet qui entre) pour garder ceux qui ont hésité.
5. Le hook exact de chaque vidéo est dans `decembre/PLAN.md`. Il est écrit tel quel, on ne le reformule pas.

## 4. La règle des langues (15 / 15 / 15)

- **FR** (15 vidéos) : voix et textes en français.
- **EN** (15 vidéos) : voix et textes en anglais simple et clair (public anglophone de Buea et Limbé, diaspora, expatriés).
- **MIX** (15 vidéos) : le hook dans une langue, la suite dans l'autre, ou une alternance naturelle FR/EN comme on parle à Douala. Les textes à l'écran suivent la langue de la voix, plan par plan.

La langue de chaque vidéo est dans le plan. On ne la change pas.

## 5. Les 5 séries (tirées des 20 vidéos de référence)

Les séries tournent : deux vidéos qui se suivent n'ont jamais le même style.

### J1 — LE CHRONO (réf. pub « JUNIOR », noir + accent brutal)
Fond noir `#0A0A0A`. Typo sans-serif **ultra grasse en MAJUSCULES** (Anton, Archivo Black ou Montserrat Black). Accent **rouge JP** sur un seul mot par écran. Un mot **barré en direct** (trait rouge qui raye), un **gros mot plein écran** (« MOI. » → ici « TOI. » / « CE SOIR. »), un **chrono circulaire** qui tourne, une grille de cartes qui défile, sous-titre en bas avec un mot en rouge. Coupes sèches sur le beat. Fin : fond noir, numéro WhatsApp en très gros, pilule rouge « JP ».
Musique : `trap-sombre.mp3`. Sujets : promos, prix, urgence, comptes à rebours.

### J2 — ATTERRISSAGE (réf. pub voiture « une pub en un prompt », cinéma 3D nuit)
Douala **la nuit**, sol mouillé, reflets néon, pluie fine. La voiture en **vrais plans vidéo** de la banque Veo (P1 arrivée, P2 phares, P3 portière, P5 volant, P6 route de nuit, P8 aéroport), retravaillés : étalonnage, ralenti, pluie, reflets et étincelles ajoutés en code. Textes en **majuscules condensées** avec un petit soulignement rouge (« 23 H 40. », « PIÈCE PAR PIÈCE. »). Bloc offre type « OFFRE AÉROPORT · 10 000 FCFA ». CTA final « ÉCRIS JP ».
Musique : `cinematique.mp3` + ambiance `pluie.mp3`. Sujets : aéroport, diaspora, nuits de fête, longues routes.

### J3 — UN SEUL MESSAGE (réf. Opal, Revolut, Spotify : dark glow façon Apple)
Fond noir pur. Un **iPhone qui flotte** avec une UI de messagerie générique (jamais le vrai logo WhatsApp : bulle verte stylisée), des éléments qui **brillent** (lueur blanche bleutée, bouton « Réserver » qui pulse en rouge JP), des **compteurs qui défilent** (heure d'arrivée, prix), une icône qui se déverrouille, un bouton « Start » lumineux. **Un mot par plan** : « Écris. » « Confirmé. » « Il arrive. »
Musique : `minimal-tech.mp3`. Sujets : réservation en un message, ponctualité, confort à bord.

### J4 — LA ROUTE DES FÊTES (réf. Trois Coups, appli budget : bleu premium UI)
Alternance **blanc perle `#F2F4FA` / bleu nuit `#0B1A4A`**, accent bleu roi `#2F4BD8`, et le point rouge JP sur l'élément clé. Cartes en verre, **mur de widgets** (horloge « Vendredi 21 h », calendrier « 24 DÉC », météo, itinéraire), **carte stylisée** avec ligne de trajet qui se dessine (Douala → Kribi), phrases courtes qui arrivent en flou puis net, mot-clé surligné dans une pilule. Fin : logo sur fond bleu nuit.
Musique : `chaleureux.mp3` (ou `afro-premium.mp3`). Sujets : voyages, itinéraires, calcul du prix, planning de Noël et du 31.

### J5 — VU DE L'ÉCRAN (réf. formats créateur « Claude m'a fait cette pub en un prompt » + éditorial)
Deux variantes. **POV** : un écran d'ordinateur filmé dans une pièce sombre (clavier, lumière d'écran), la pub JP joue sur l'écran, avec une caption blanche fixe en haut et un emoji, et une question d'engagement en bas. **Éditorial** : fond clair, cartes avec liste à puces qui s'allonge, quiz A/B/C, chiffres géants. Toujours une **question au public** (« Commente ta destination. »).
Musique : `ludique.mp3`. Sujets : coulisses, quiz, engagement, vœux.

## 6. La voix off

- ElevenLabs **Eleven v3**. FR : voix masculine posée et premium (stabilité 50 %, style 25 %). EN : voix claire, accent neutre. MIX : la même voix, bilingue.
- Les balises `[posé]`, `[pause]`, `[urgent]`… sont des indications de jeu : **ne JAMAIS les afficher à l'écran**.
- Le fichier arrive dans `decembre/videos/jp-<n>/voix.mp3`. Timing mot à mot par whisper si dispo, sinon alignement sur le texte sans balises. **Chaque phrase = un plan.**
- Le numéro se dit en entier à la fin : « six cent cinquante-cinq, trente-neuf, quarante, vingt-huit » / « six-five-five, three-nine, four-zero, two-eight ».

## 7. Format et structure

- **1080×1920, 30 i/s, MP4 H.264**, 15 à 35 s (la voix décide). Marges : 150 px en haut et en bas, 60 px sur les côtés.
- Structure : **HOOK (0-3 s) → tension/problème → JP montré (plan Veo, téléphone, trajet, intérieur) → bénéfices en mots courts → prix ou offre → CTA WhatsApp + logo.**
- Une idée = un plan = 2 à 6 mots à l'écran, nouveau plan toutes les 1 à 2 s.
- La dernière image (logo + « WhatsApp +237 655 394 028 ») reste fixe 0,5 s.

## 8. Le son

Banque unique : `sons/banque/` (règles complètes dans `sons/banque/SONS.md`). **Interdit de rendre une vidéo sans musique ni effets.** Musique de la série, effets plan par plan, ambiance si la scène le demande, mix à -14 LUFS, feuille `sons.md` écrite avant le rendu.

## 9. Images, vidéos, Veo

Par défaut **tout est fait en code** (UI, carte, typo, pictogrammes). Seules quelques vidéos spéciales demandent un média que Giresse prépare. La fiche le dit dans « À préparer » :
- **Image à télécharger** → nom exact + où la mettre (`public/jp-<n>/`).
- **Vidéo à générer sur Veo** → le prompt Veo complet est dans la fiche.
Si un média manque, fais un remplaçant propre en code et dis-le.

## 10. Légende et hashtags (obligatoires)

Chaque fiche se termine par une **légende prête à poster** (2 à 3 lignes, dans la langue de la vidéo, avec le CTA WhatsApp) et **8 à 10 hashtags précis** : la ville et le quartier (#Douala #Akwa #Bonapriso #Bonanjo), le service (#ChauffeurPrivéDouala #AéroportDouala), le moment (#DécembreÀDouala #Noël2026 #Réveillon2026), la marque (#JPServiceExpressUrbaine). Pas de hashtags fourre-tout (#fyp #viral).

## 11. Commande

Quand Giresse écrit `#jp 7` :
1. Lis `decembre/fiches/7.md` (série, langue, hook, voix off, déroulé, sons, à préparer, légende).
2. Récupère `decembre/videos/jp-7/voix.mp3`, calcule le timing.
3. Crée la composition `JPDec7` dans le style de la série, plan par plan, calée sur la voix. Réutilise ce qui existe dans le dépôt (Remotion `src/`, `src/motion/commun.tsx`, polices `public/fonts/`).
4. Applique le son, écris `decembre/videos/jp-7/sons.md`.
5. Rends `out/decembre/jp-7.mp4`, écris `decembre/videos/jp-7/legende.txt`.
6. Vérifie : captures à 0 s, 1 s, 3 s et de la fin (le hook est-il lisible et fort à 1 s ?), niveau sonore, aucun texte coupé. Corrige, commit, push.


## 12. MODE SON TENDANCE

Giresse peut, pour n'importe quelle vidéo, fournir un son tendance TikTok : `decembre/videos/jp-<n>/son-tendance.mp3`, plus son **BPM** (il le lit dans son appli DJ ; par exemple « Kiss Me More » de Doja Cat avec SZA = **111 BPM**). Dans ce cas :
1. **Calcule la grille.** Un temps = 60 / BPM (111 BPM → 0,541 s). Une mesure = 4 temps (2,162 s). Trouve le premier temps fort : analyse l'enveloppe du son (ffmpeg `astats` ou un petit script numpy sur les pics d'énergie), puis recale la grille dessus.
2. **Coupe sur la grille.** Chaque coupe tombe sur un temps. Les grands changements (nouveau plan, mot géant) tombent sur le 1er temps d'une mesure. Le moment fort du son (drop, refrain) porte la révélation : le prix, le logo, la phrase clé.
3. **Le son remplace la musique** de la fiche. On ne garde que quelques effets, uniquement sur les temps forts.
4. **La voix off :** si la fiche dit « compatible son tendance », on la garde, avec le son à 20 % sous la voix et remonté à 100 % hors voix. Pour les formats de liste en texte (comme JP #9), pas de voix pendant la liste.
5. **Deux exports.** `jp-<n>-tendance.mp4` (pour TikTok, depuis un compte personnel ou créateur ; idéalement Giresse remet le son dans l'appli TikTok au moment de publier, pour que la vidéo soit reliée à la trend) et `jp-<n>.mp4`, avec la musique de la banque (pour Facebook, Instagram ou un compte Business, qui n'ont pas accès aux sons tendance).


## 13. RÈGLE HEBDOMADAIRE : tendance de la semaine + choc (déc. 2026)

- Chaque semaine : relever les tendances TikTok de la semaine (sons + formats), **internationales ET camerounaises**, puis faire environ 10 vidéos. Le lot suivant repart des tendances de la semaine d'après.
- **Le hook doit CHOQUER** (« attends, quoi ? ») sur le thème de la marque : une peur, un tabou, une contradiction. Jamais seulement un prix ou une belle qualité. Le choc n'est jamais un mensonge, une fausse accusation ni un faux témoignage.
- Son tendance dès la première image (voir section 12), sans oublier l'export avec musique de la banque pour les comptes Business.
- **Chaque fiche contient la voix off complète** (balises d'émotion, 20 à 30 s, fin naturelle avec le slogan et le numéro dit en toutes lettres), pour que `#jp <n>` suffise à tout produire.
- Lot en cours : JP 11 à 22 (fiches dans `fiches/`). Sons camerounais à confirmer dans l'appli le jour du post.
