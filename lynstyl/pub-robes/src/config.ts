// =============================================================================
// LYNSTYL — « LES ROBES »  ·  tous les textes et réglages de la pub sont ici.
// Horodatages : src/timing.json (scripts/timing.py : Whisper mot à mot + silences ffmpeg).
// =============================================================================

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  tail: 0.6, // tenue de la carte finale après le dernier mot, avant le flyer de fin
  outro: 4.8, // flyer de fin (assets/flyer-fin.jpg), plein écran ; ≥ 4 s net hors transitions
  transition: 0.45, // durée des transitions (0,4 à 0,5 s)
  loopBlend: 0.45, // la dernière image rejoint la première (boucle)
};

export const PALETTE = {
  night: '#0E1A3A',
  gold: '#C9A04E',
  goldLight: '#F3DC9C',
  ivory: '#F4EEE4',
};

// ---------------------------------------------------------------- marque
export const BRAND = {
  slogan: ['LA HAUTE COUTURE', "AUX ALLURES D'ANTAN", 'ET DE MODERNITÉ'], // affiché quand la voix le dit
  sloganEn: "Haute couture, yesterday's allure, today's edge", // ligne 15, sous le slogan
  address: 'Ndogpassi, Bon Blanc – Douala',
  phone1: '671 445 049',
  phone2: '690 546 111',
  email: 'lynstyl@gmail.com',
  signature: 'HAUTE COUTURE • CRÉATION • ÉLÉGANCE',
};

// ---------------------------------------------------------------- mise en page
export const LAYOUT = {
  logo: {x: 40, y: 40, width: 330}, // logo permanent, 100 %, ≥ 320 px, dans la bande du haut
  logoBrand: {x: 230, y: 290, width: 620}, // logo géant (lignes 2 et 15)
  logoEnd: {x: 310, y: 236, width: 460}, // logo géant de la carte finale
  logoRatio: 1097 / 1114, // hauteur / largeur de assets/v/logo-trim.png
  bandBottom: 392, // la photo ne monte jamais au-dessus : bande propre (logo, étiquette, mot géant)
  panel: {x: 404, width: 636}, // zone de texte à droite du logo
  maxZoom: 1.25,
  labelTop: 150, // étiquette (pastille) dans la zone de texte
  sloganBrandTop: 960, // slogan sous le logo géant (lignes 2 et 15)
  safeTop: 220, // zones sûres
  safeBottom: 380,
  // carte finale (tout au-dessus de 1920 - 380 = 1540)
  end: {sloganTop: 712, addressTop: 922, phone1Top: 1000, phone2Top: 1196, emailTop: 1392, signatureTop: 1460},
};

// ---------------------------------------------------------------- son
// sons/banque/ n'existe pas dans le dépôt : renseigner les chemins (relatifs à assets/) quand elle sera là.
export const SOUND = {
  voice: 'voix-norm.mp3',
  music: null as string | null,
  musicVolumeUnderVoice: 0.16,
  musicVolumeAlone: 0.32,
  lookSfx: null as string | null, // petit effet à chaque entrée de robe
  sfxVolume: 0.45,
};

// Pauses ajoutées dans la voix, au milieu du silence qui précède la ligne (secondes) :
// la voix telle quelle laisse moins de 6 s à 7 robes. Liste vide = voix d'origine.
export const PAUSES: {beforeLine: number; seconds: number}[] = [
  {beforeLine: 4, seconds: 1.5}, // robe-01
  {beforeLine: 5, seconds: 0.3}, // robe-02
  {beforeLine: 6, seconds: 1.45}, // robe-03
  {beforeLine: 7, seconds: 1.8}, // robe-04
  {beforeLine: 8, seconds: 2.7}, // robe-05
  {beforeLine: 11, seconds: 0.85}, // robe-07
  {beforeLine: 13, seconds: 1.15}, // robe-09
];

// ---------------------------------------------------------------- hook (ligne 1) : un flash par couleur
export const HOOK = {
  flashes: [
    {word: 'BLANC', photo: 'robe-01', cue: 'blanc', color: '#F4EEE4'},
    {word: 'ÉMERAUDE', photo: 'robe-06', cue: 'emeraude', color: '#1E8A55'},
    {word: 'BLEU ROI', photo: 'robe-07', cue: 'bleu_roi', color: '#2F55E0'},
    {word: 'NOIR', photo: 'robe-09', cue: 'noir', color: '#0A0A0C'},
  ],
  question: 'WHICH ONE IS YOURS ?', // sur « Which one is yours? »
  questionCue: 'which',
};

// ---------------------------------------------------------------- transitions (toutes différentes)
export type Transition =
  | 'goldFlash' | 'satinVeil' | 'slats' | 'shutter' | 'irisCircle' | 'magazine' | 'goldDissolve'
  | 'petals' | 'whipPan' | 'doors' | 'blinds' | 'diagonalSplit' | 'pushUp' | 'softZoom';

export type Lang = 'fr' | 'en';
// Flou de visage : désactivé partout (demande client). Pour l'activer sur une image : actif = true et
// une ellipse par visage, en fraction de l'image (cx, cy = centre ; rx, ry = demi-axes).
export type Flou = {actif: boolean; ellipses: {cx: number; cy: number; rx: number; ry: number}[]};

export type Scene = {
  id: string;
  kind: 'hook' | 'brand' | 'robe' | 'end' | 'outro';
  photo?: string; // assets/v/<photo>.jpg
  line: number;
  transitionIn?: Transition;
  label?: {fr: string; en: string};
  lang?: Lang; // langue de la voix au début de la scène
  langSwitch?: {cue: string; lang: Lang}[]; // changements de langue de la voix pendant la scène
  labelLine?: number; // l'étiquette n'apparaît qu'à cette ligne (robe-06 : après le slogan de la ligne 8)
  sloganCue?: string; // slogan affiché dans la scène (lignes 8)
  face?: [number, number]; // point « visage » (fraction de l'image) pour la montée de caméra
  hem?: [number, number]; // point « ourlet / traîne » pour la descente
  // texte du flyer (x0,y0,x1,y1) : jamais coupé sur les côtés, entier en plan large et pendant la montée au visage ;
  // seule la descente vers l'ourlet peut le faire sortir par le haut (rien ne passe jamais dessus)
  keep?: [number, number, number, number][];
  flou?: Flou;
};

const NO_BLUR: Flou = {actif: false, ellipses: []};
const FLYER_RIGHT: [number, number, number, number] = [0.6, 0.03, 0.985, 0.52];

export const SCENES: Scene[] = [
  {id: 'hook', kind: 'hook', line: 1},
  {id: 'slogan-l2', kind: 'brand', photo: 'robe-01', line: 2, transitionIn: 'goldFlash', sloganCue: 'slogan_l2'},
  {id: 'robe-01', kind: 'robe', photo: 'robe-01', line: 3, transitionIn: 'satinVeil', lang: 'fr', label: {fr: 'ROBE PRINCESSE · PERLES', en: 'BALL GOWN · PEARLS'},
    face: [0.41, 0.125], hem: [0.6, 0.94], keep: [[0.62, 0.02, 0.985, 0.52]], flou: NO_BLUR},
  {id: 'robe-02', kind: 'robe', photo: 'robe-02', line: 4, transitionIn: 'slats', lang: 'en', label: {fr: 'SIRÈNE · DENTELLE', en: 'MERMAID · LACE'},
    face: [0.37, 0.09], hem: [0.55, 0.95], keep: [[0.59, 0.02, 0.96, 0.345]], flou: NO_BLUR},
  {id: 'robe-03', kind: 'robe', photo: 'robe-03', line: 5, transitionIn: 'shutter', lang: 'fr', label: {fr: 'SIRÈNE · FRANGES DE PERLES', en: 'MERMAID · PEARL FRINGE'},
    face: [0.39, 0.1], hem: [0.55, 0.95], keep: [[0.62, 0.03, 0.95, 0.36]], flou: NO_BLUR},
  {id: 'robe-04', kind: 'robe', photo: 'robe-04', line: 6, transitionIn: 'irisCircle', lang: 'en', label: {fr: 'SUR-JUPE & TRAÎNE', en: 'OVERSKIRT & TRAIN'},
    face: [0.38, 0.125], hem: [0.6, 0.94], keep: [FLYER_RIGHT], flou: NO_BLUR},
  {id: 'robe-05', kind: 'robe', photo: 'robe-05', line: 7, transitionIn: 'magazine', lang: 'fr', label: {fr: 'DEUX SIRÈNES', en: 'TWO MERMAIDS'},
    face: [0.49, 0.1], hem: [0.5, 0.95], keep: [[0.4, 0.03, 0.66, 0.41]], flou: NO_BLUR},
  {id: 'robe-06', kind: 'robe', photo: 'robe-06', line: 8, transitionIn: 'goldDissolve', lang: 'en', labelLine: 9, sloganCue: 'slogan_l8',
    label: {fr: 'ÉMERAUDE · PAILLETTES', en: 'EMERALD · SEQUINS'}, face: [0.385, 0.12], hem: [0.6, 0.94], keep: [FLYER_RIGHT], flou: NO_BLUR},
  {id: 'robe-07', kind: 'robe', photo: 'robe-07', line: 10, transitionIn: 'petals', lang: 'fr', label: {fr: 'BLEU ROI · SATIN', en: 'ROYAL BLUE · SATIN'},
    face: [0.41, 0.125], hem: [0.65, 0.94], keep: [FLYER_RIGHT], flou: NO_BLUR},
  {id: 'robe-08', kind: 'robe', photo: 'robe-08', line: 11, transitionIn: 'whipPan', lang: 'en', label: {fr: 'BLEU ROI · VOLANT', en: 'ROYAL BLUE · RUFFLE'},
    face: [0.385, 0.11], hem: [0.65, 0.94], keep: [FLYER_RIGHT], flou: NO_BLUR},
  {id: 'robe-09', kind: 'robe', photo: 'robe-09', line: 12, transitionIn: 'doors', lang: 'fr', label: {fr: 'NOIR PERLÉ · FLEUR 3D', en: 'BEADED BLACK · 3D FLOWER'},
    face: [0.42, 0.095], hem: [0.6, 0.94], keep: [FLYER_RIGHT], flou: NO_BLUR},
  {id: 'robe-10', kind: 'robe', photo: 'robe-10', line: 13, transitionIn: 'blinds', lang: 'en', label: {fr: 'NOIR DENTELLE · SUR-JUPE', en: 'BLACK LACE · OVERSKIRT'},
    langSwitch: [{cue: 'mariage', lang: 'fr'}, {cue: 'every', lang: 'en'}],
    face: [0.42, 0.11], hem: [0.6, 0.94], keep: [[0.6, 0.02, 0.99, 0.545]], flou: NO_BLUR},
  {id: 'slogan-l15', kind: 'brand', photo: 'robe-10', line: 15, transitionIn: 'diagonalSplit', sloganCue: 'slogan_l15'},
  {id: 'fin', kind: 'end', line: 16, transitionIn: 'pushUp'},
  // flyer de fin, en entier, sans rien par-dessus (le logo permanent s'efface : il est dans le flyer) ; démarre après la voix
  {id: 'flyer-fin', kind: 'outro', photo: 'flyer-fin', line: 0, transitionIn: 'softZoom'},
];
