// =============================================================================
// LYNSTYL — « LE PASSAGE » v2  ·  tous les textes et réglages de la pub sont ici.
// Les horodatages viennent de la voix réelle (src/timing.json, généré par
// scripts/timing_v2.py : transcription Whisper mot à mot + silences ffmpeg).
// Le flou des visages se règle à part, photo par photo : flou-config.json.
// =============================================================================

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  tail: 0.6, // tenue après le dernier mot (le numéro reste à l'écran jusqu'à la fin)
  transition: 0.45, // durée des transitions (0,4 à 0,5 s)
};

export const PALETTE = {
  night: '#0E1A3A',
  gold: '#C9A04E',
  goldLight: '#F3DC9C',
  ivory: '#F4EEE4',
  black: '#07070A',
};

// ---------------------------------------------------------------- slogan et numéro
export const BRAND = {
  name: 'LYNSTYL',
  // « LYNSTYL — La haute couture aux allures d'antan et de modernité », découpé en lignes d'affichage
  sloganLines: ['LYNSTYL —', 'La haute couture', "aux allures d'antan", 'et de modernité'],
  sloganEn: "Haute couture, yesterday's allure, today's edge", // ligne 19, sous le slogan français
  whatsapp: '671 445 049', // [NUMÉRO] : celui que dit la voix
  whatsappAlt: '690 546 111', // second numéro (« Again… » dans la voix)
  numberLabel: 'WHATSAPP',
  ctaFr: 'ÉCRIS-NOUS SUR WHATSAPP', // sur « Écris-nous sur WhatsApp »
  ctaEn: 'Tell us the outfit you dream of.', // sur « Tell us… »
};

// ---------------------------------------------------------------- mise en page
export const LAYOUT = {
  logo: {x: 40, y: 40, width: 330}, // logo permanent, 100 %, ≥ 320 px, dans la bande du haut
  bandBottom: 392, // la photo ne monte jamais au-dessus : bande du haut propre (logo, étiquettes, mot géant)
  panel: {x: 404, width: 636}, // zone de texte à droite du logo
  maxZoom: 1.28, // jamais plus de 1,3 x
  introLogo: 1.2, // logo géant au centre au tout début
};

// ---------------------------------------------------------------- son
// La banque sons/banque/ n'existe toujours pas dans le dépôt : à renseigner quand elle sera là.
export const SOUND = {
  voice: 'voix-norm.mp3', // voix.mp3 normalisée (-16,6 LUFS, crête -1,6 dBFS), calage identique (décalage 0 ms)
  music: null as string | null,
  musicVolumeUnderVoice: 0.18,
  musicVolumeAlone: 0.35,
};

// Pauses ajoutées dans la voix, au milieu du silence qui précède la ligne indiquée (secondes).
// La voix telle quelle ne laisse pas 6 s à chaque look : ces pauses allongent les plus courts
// sans dépasser 1 min 50. Mettre la liste à [] pour garder la voix d'origine.
export const PAUSES: {beforeLine: number; seconds: number}[] = [
  {beforeLine: 6, seconds: 0.4}, // photo-02 : 5,7 s -> 6,1 s
  {beforeLine: 7, seconds: 1.4}, // photo-03 : 4,6 s -> 6,0 s
  {beforeLine: 10, seconds: 0.7}, // photo-07 (ligne 9 trop courte pour deux looks)
  {beforeLine: 14, seconds: 1.0}, // inspi-02 : 3,0 s -> 4,0 s
  {beforeLine: 15, seconds: 0.3}, // inspi-03 : 3,7 s -> 4,0 s
];

// ---------------------------------------------------------------- hook (ligne 1)
export const HOOK = {
  names: [
    {text: 'WAX', cue: 'start'},
    {text: 'AGBADA', cue: 'agbada_hook'},
    {text: 'TOGHU', cue: 'toghu_hook'},
  ],
  title: ['TU CONNAIS', 'LEURS NOMS ?'], // sur « tu connais leurs noms »
  titleEn: 'DO YOU ?', // sur « Do you ? »
};

// ---------------------------------------------------------------- transitions (toutes différentes)
export type Transition =
  | 'goldSweep' | 'slats' | 'shutter' | 'whipPan' | 'zoomThrough' | 'circle' | 'magazine' | 'filmStrip'
  | 'goldCurtain' | 'doors' | 'pushUp' | 'blinds' | 'irisRect' | 'diagonalSplit' | 'spinZoom' | 'crossBlur' | 'fadeToLogo';

// ---------------------------------------------------------------- scènes, dans l'ordre de la vidéo
export type Scene = {
  id: string;
  kind: 'look' | 'curtain' | 'inspi' | 'end';
  photo?: string; // assets/v2/<photo>.jpg
  line: number; // ligne de voix où la scène commence (1..20)
  startCue?: string; // ou un mot précis à l'intérieur de la ligne
  delay?: number; // secondes après le début de la ligne (fin : la photo-10 s'efface pendant la ligne 19)
  transitionIn?: Transition;
  label?: string;
  sublabel?: string;
  bigWord?: string; // mot géant, dans la bande du haut uniquement (jamais sur la tenue)
  treatment?: 'toghu' | 'finale';
  lang?: 'fr' | 'en'; // inspirations : langue de la voix -> sous-ligne de la pastille
  watermarks?: [number, number, number, number][]; // inspirations : filigranes (x0,y0,x1,y1 en fraction), toujours dans le cadre
};

export const SCENES: Scene[] = [
  {id: 'photo-05', kind: 'look', photo: 'photo-05', line: 1, label: 'WAX · ANKARA', bigWord: 'WAX'},
  {id: 'photo-08', kind: 'look', photo: 'photo-08', line: 4, transitionIn: 'goldSweep', label: 'TUNIQUE BRODÉE · WAX', bigWord: 'BRODÉ'},
  {id: 'photo-02', kind: 'look', photo: 'photo-02', line: 5, transitionIn: 'slats', label: 'AGBADA · YORUBA', bigWord: 'AGBADA'},
  {id: 'photo-03', kind: 'look', photo: 'photo-03', line: 6, transitionIn: 'shutter', label: 'AGBADA · BLANC & OR', bigWord: 'BLANC'},
  {id: 'photo-04', kind: 'look', photo: 'photo-04', line: 7, transitionIn: 'whipPan', label: 'AGBADA · ÉMERAUDE', bigWord: 'ÉMERAUDE'},
  {id: 'photo-06', kind: 'look', photo: 'photo-06', line: 8, transitionIn: 'zoomThrough', label: 'SENATOR', bigWord: 'SENATOR'},
  {id: 'photo-01', kind: 'look', photo: 'photo-01', line: 9, transitionIn: 'circle', label: 'CHEMISE COUTURE · LIN', bigWord: 'LIN'},
  {id: 'photo-07', kind: 'look', photo: 'photo-07', line: 9, startCue: 'bordeaux_samedi', transitionIn: 'magazine', label: 'CHEMISE COUTURE · BORDEAUX', bigWord: 'BORDEAUX'},
  {id: 'photo-09', kind: 'look', photo: 'photo-09', line: 10, transitionIn: 'filmStrip', label: 'TOGHU · BAMENDA (NORD-OUEST)', sublabel: 'black velvet, hand-embroidered', bigWord: 'TOGHU', treatment: 'toghu'},
  {id: 'rideau', kind: 'curtain', photo: 'photo-09', line: 11, transitionIn: 'goldCurtain'},
  {id: 'inspi-01', kind: 'inspi', photo: 'inspi-01', line: 12, transitionIn: 'doors', label: 'ASO-OKE · YORUBA', lang: 'en', watermarks: [[0.37, 0.545, 0.99, 0.995]]},
  {id: 'inspi-02', kind: 'inspi', photo: 'inspi-02', line: 13, transitionIn: 'pushUp', label: 'CORTÈGE · MARIAGE TRADITIONNEL', lang: 'fr', watermarks: [[0.86, 0.94, 1.0, 0.995]]},
  {id: 'inspi-03', kind: 'inspi', photo: 'inspi-03', line: 14, transitionIn: 'blinds', label: 'NDOP REVISITÉ · CAMEROUN', lang: 'fr', watermarks: [[0.59, 0.485, 0.765, 0.515]]},
  {id: 'inspi-04', kind: 'inspi', photo: 'inspi-04', line: 15, transitionIn: 'irisRect', label: 'MARIAGE IGBO', lang: 'en', watermarks: [[0.05, 0.915, 0.23, 0.96]]},
  {id: 'inspi-05', kind: 'inspi', photo: 'inspi-05', line: 16, transitionIn: 'diagonalSplit', label: 'DELTA DU NIGER', lang: 'fr', watermarks: [[0.85, 0.88, 0.975, 0.975]]},
  {id: 'inspi-06', kind: 'inspi', photo: 'inspi-06', line: 17, transitionIn: 'spinZoom', label: 'IGBO · DENTELLE & WAX', lang: 'en', watermarks: [[0.39, 0.64, 0.76, 0.68]]},
  {id: 'photo-10', kind: 'look', photo: 'photo-10', line: 18, transitionIn: 'crossBlur', label: 'BORDEAUX & OR · SUR MESURE', bigWord: 'COUTURE', treatment: 'finale'},
  {id: 'fin', kind: 'end', line: 19, delay: 0.8, transitionIn: 'fadeToLogo'},
];

// ---------------------------------------------------------------- textes fixes
export const CURTAIN_TEXT = "ET CE N'EST PAS TOUT…"; // sur « Et ce n'est pas tout » (ligne 11)
export const INSPI = {
  pill: 'INSPIRATIONS', // pastille fixe pendant tout le segment
  subFr: 'On peut aussi les coudre pour toi',
  subEn: 'We can sew these for you',
};
