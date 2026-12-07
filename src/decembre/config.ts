// Programme de décembre 2026 : valeurs communes (marque, contact, prix) et données de chaque vidéo JPDec<n>.
// Règles : decembre/PROMPT-GLOBAL.md. Aucune scène ne contient de texte, prix ou couleur en dur.

export const DEC = {
  fps: 30,
  largeur: 1080,
  hauteur: 1920,
  marge: {haut: 150, bas: 150, cote: 60},
  rouge: '#E10600',
  rougeNeon: '#FF2D1F',
  noir: '#0A0A0A',
  blanc: '#FFFFFF',
  vert: '#2BE37A',
  logo: 'logo-transparent.png',
  voiture: 'motion/voiture.png',
  contact: {
    indicatif: '+237',
    numero: '655 394 028',
    /** Groupes du numéro, dans l'ordre où la voix les dit. */
    groupes: ['655', '39', '40', '28'],
    complet: '+237 655 394 028',
  },
} as const;

export const POLICES_DEC = {
  condensee: 'Anton',
  etroite: 'Oswald',
  mono: 'DecMono',
  createur: 'DecCreateur',
} as const;

/** Prix (FCFA). Les promos de décembre sont confirmées par Giresse avant d'être changées ici. */
export const PRIX_DEC = {
  ecoHeure: 3000,
  confortHeure: 4000,
  aeroportEco: 8000,
  aeroportConfort: 10000,
  voyageJour: 50000,
  voyage3Jours: 100000,
} as const;

/** « 8 000 » : espace fine insécable entre les milliers. */
export const fcfa = (n: number) => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

// ── JP #2 « Who's waiting for them? » (série J2 Atterrissage, EN) ──
// Repères en secondes de la voix (decembre/videos/jp-2/voix.mp3, timing whisper + pauses ffmpeg).
// Les mêmes secondes sont dans decembre/videos/jp-2/sons.json : changer un repère des deux côtés.
export const JP2 = {
  id: 'JPDec2',
  duree: 29.0,
  /** Tout se fige à partir d'ici (dernière image fixe 0,5 s). */
  figeA: 28.5,
  voix: 'decembre/jp-2/bande.wav',
  /** Vidéo Veo optionnelle (fiche « À préparer ») : si elle est là, elle remplace le plan voiture en code. */
  veo: 'jp-2/arrivee.mp4',
  coupes: [1.6, 3.8, 5.45, 9.35, 12.3, 14.55, 18.3, 22.3],
  tableau: {
    ligneCle: ['PARIS', '23:40', 'AF 0946', 'LANDED'],
    lignes: [
      ['BRUXELLES', '22:55', 'SN 0371', 'LANDED'],
      ['ISTANBUL', '23:05', 'TK 0627', 'LANDED'],
      ['ADDIS ABEBA', '23:20', 'ET 0905', 'ON TIME'],
      ['CASABLANCA', '23:30', 'AT 0233', 'ON TIME'],
      ['LAGOS', '23:55', 'QC 0101', 'DELAYED'],
      ['YAOUNDÉ', '00:10', 'QC 0112', 'ON TIME'],
      ['NAIROBI', '00:25', 'KQ 0532', 'ON TIME'],
      ['LIBREVILLE', '00:40', 'KP 0055', 'ON TIME'],
    ],
    titre: 'ARRIVALS',
    vertA: 3.3,
  },
  textes: {
    heure: {t: 0, txt: '11:40 PM.'},
    famille: {t: 1.6, lignes: ['YOUR FAMILY', 'LANDS.']},
    attente: {t: 3.85, lignes: ['WHO’S', 'WAITING', 'FOR THEM?'], souligne: 1},
    porte: [
      {t: 5.45, txt: 'LONG FLIGHT.'},
      {t: 6.42, txt: 'HEAVY BAGS.'},
      {t: 7.42, txt: 'JUST GET HOME.'},
    ],
    decembre: {t: 9.42, txt: 'THIS DECEMBER'},
    deja: {t: 11.2, lignes: ['ALREADY', 'THERE.']},
    pancarte: {lignes: ['WELCOME HOME', 'FAMILLE NDJOCK']},
    ponctuel: [
      {t: 12.46, txt: 'ON TIME.'},
      {t: 13.34, txt: 'SIGN IN HAND.'},
    ],
    serres: [
      {t: 14.55, txt: 'A/C.'},
      {t: 15.75, txt: 'BAGS IN.'},
      {t: 16.62, txt: 'STRAIGHT HOME.'},
    ],
    offre: {
      t: 18.3,
      titre: 'AIRPORT PICKUP',
      depuis: 'FROM',
      eco: {compte: [19.45, 20.05]},
      confort: {t: 20.6, label: 'COMFORT', compte: [20.6, 21.1]},
    },
    fin: {t: 22.3, pilule: 'TEXT “JP”', sur: 'ON WHATSAPP', groupesA: [24.42, 25.65, 26.6, 27.59], logoA: 27.6},
  },
} as const;

// ── JP #5 « I made an ad… with code » (série J5 Vu de l'écran, POV, EN) ──
// Repères en secondes de la voix (decembre/videos/jp-5/voix.mp3) ; mêmes secondes dans decembre/videos/jp-5/sons.json.
export const JP5 = {
  id: 'JPDec5',
  duree: 24.8,
  figeA: 24.3,
  voix: 'decembre/jp-5/bande.wav',
  /** Fin des plans : code → pub sur l'écran → split → POV « résultat » → plein écran JP → fin. */
  coupes: {pub: 3.54, split: 7.42, resultat: 11.94, plein: 13.67, fin: 17.92},
  caption: {txt: 'I made an ad for a Douala driver company… with code', emoji: '🤯', jusqua: 13.67},
  /** Lignes du faux fichier de code qui défile (générique, sans marque tierce). */
  code: [
    "import {voiture, lumiere, ressort} from './jp';",
    '',
    'export const Pub = ({t}) => {',
    '  const x = ressort(t, 2.2) * 1080;',
    "  const phares = t > 0.4 ? 'on' : 'off';",
    '  return (',
    '    <Scene fond="#0A0A0A">',
    '      <Voiture x={x} phares={phares} />',
    "      <Mot texte=\"RAPIDE.\" a={0.6} />",
    "      <Mot texte=\"SÛR.\" a={1.0} accent=\"#E10600\" />",
    "      <Mot texte=\"CONFORTABLE.\" a={1.4} />",
    '      <Lumiere balaye="voiture" de={1.8} />',
    '      <Carte titre="CONFORT" prix={4000} />',
    "      <Fin numero=\"+237 655 394 028\" />",
    '    </Scene>',
    '  );',
    '};',
    '',
    '// chaque image = une fonction du temps',
    'const y = (t) => Math.sin(t * 6) * Math.exp(-t * 3);',
  ],
  slogan: [
    {t: 3.8, txt: 'RAPIDE.'},
    {t: 4.15, txt: 'SÛR.', accent: true},
    {t: 4.5, txt: 'CONFORTABLE.'},
  ],
  tapes: [
    {t: 4.04, txt: 'NO CAMERA.'},
    {t: 5.13, txt: 'NO SHOOT.'},
    {t: 6.36, txt: 'JUST CODE.'},
  ],
  split: [
    {t: 7.46, code: '<Mot texte="RAPIDE." />', mot: 'EVERY WORD'},
    {t: 8.28, code: 'lumiere.balaye(voiture)', mot: 'EVERY LIGHT'},
    {t: 9.11, code: 'y = ressort(t, 2.2)', mot: 'EVERY MOVE'},
  ],
  ligneParLigne: {t: 10.15, txt: 'LINE BY LINE.', lignes: 1248},
  resultat: {clic: 12.4, plonge: 12.95},
  plein: {nom: 13.67, slogan: 16.11, lignes: ['PRIVATE DRIVERS', 'IN DOUALA.']},
  fin: {t: 17.92, pilule: 'TEXT “JP”', sur: 'ON WHATSAPP', groupesA: [19.84, 21.2, 22.2, 23.19], logoA: 23.75, questionA: 18.6,
    question: 'Which brand should I do next?', emojiQuestion: '👇'},
} as const;
