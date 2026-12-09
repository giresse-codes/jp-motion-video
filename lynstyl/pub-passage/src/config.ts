// =============================================================================
// LYNSTYL — « LE PASSAGE »  ·  tous les textes et réglages de la pub sont ici.
// Les horodatages viennent de la voix réelle (src/timing.json, généré par
// scripts/timing.py à partir de la transcription Whisper + détection de silences).
// =============================================================================

export const VIDEO = {
  width: 1080,
  height: 1920,
  fps: 30,
  // secondes ajoutées après le dernier mot de la voix (tenue + raccord de boucle)
  tail: 1.0,
  // durée du fondu final qui rejoint la toute première image (boucle)
  loopBlend: 0.45,
};

export const SAFE = {top: 220, bottom: 380};

export const PALETTE = {
  night: '#0E1A3A',
  gold: '#C9A04E',
  goldLight: '#F3DC9C',
  ivory: '#F4EEE4',
  black: '#07070A',
};

export const BRAND = {
  name: 'LYNSTYL',
  slogan: ["La haute couture", "aux allures d'antan", 'et de modernité'],
  // [NUMÉRO] n'était pas fourni : numéros du flyer LYNSTYL. Remplacer ici.
  whatsapp: '671 445 049',
  whatsappAlt: '690 546 111',
  city: 'Douala',
};

// Son : la banque sons/banque/ n'existe pas encore dans le dépôt.
// Dès qu'elle est là, renseigner les chemins (relatifs au dossier assets/,
// ex. 'sons/minimal-tech.mp3') : la musique et les effets seront mixés automatiquement.
export const SOUND = {
  voice: 'voix-norm.mp3', // voix.mp3 normalisée (loudnorm, -15,6 LUFS, crête -1,7 dBFS), calage identique
  music: null as string | null, // ex. 'sons/minimal-tech.mp3'
  musicVolumeUnderVoice: 0.18,
  musicVolumeAlone: 0.35,
  // un effet par entrée de look (même ordre que LOOKS) ; null = pas d'effet
  lookSfx: [null, null, null, null, null, null, null, null, null, null] as (string | null)[],
  sfxVolume: 0.5,
};

// ---------------------------------------------------------------- hook (ligne 1)
export const HOOK = {
  flashPhotos: ['02', '04', '09'],
  flashEveryFrames: 9,
  // noms prononcés au tout début (« Agbada, Toghu, Senator »)
  names: [
    {text: 'AGBADA', cue: 'start'},
    {text: 'TOGHU', cue: 'toghu_hook'},
    {text: 'SENATOR', cue: 'senator_hook'},
  ],
  title: 'TU CONNAIS LEURS NOMS ?', // sur « Tu connais leurs noms »
  titleEn: 'DO YOU ?', // sur « Do you ? »
};

// ---------------------------------------------------------------- looks
export type Transition =
  | 'curtain'
  | 'goldSweep'
  | 'slats'
  | 'shutter'
  | 'whipPan'
  | 'zoomThrough'
  | 'circle'
  | 'magazine'
  | 'filmStrip'
  | 'goldDust'
  | 'diagonalSplit';

export type Caption = {text: string; from: string; gold?: boolean};

export type Look = {
  photo: string; // numéro de photo (assets/cut/cut-XX.png)
  line: number; // ligne de voix (1..11)
  startCue?: string; // si le look commence au milieu d'une ligne (cue de timing.json)
  label: string;
  sublabel?: string;
  bigWord: string;
  mode: 'full' | 'half'; // full = en pied sur le podium ; half = cadré à la taille
  focus?: [number, number]; // point de zoom (fraction de l'image source)
  treatment?: 'toghu' | 'finale';
  transitionIn: Transition;
  captions: Caption[]; // mots de la voix, dans la langue parlée à cet instant
};

export const LOOKS: Look[] = [
  {
    photo: '01', line: 2, label: 'CHEMISE COUTURE · LIN', bigWord: 'LIN', mode: 'full',
    transitionIn: 'curtain',
    captions: [
      {text: 'On commence en douceur', from: 'en'},
      {text: "lin · bleu nuit · touche d'or", from: 'lin', gold: true},
    ],
  },
  {
    photo: '07', line: 3, label: 'CHEMISE COUTURE · BORDEAUX', bigWord: 'BORDEAUX', mode: 'full',
    transitionIn: 'goldSweep',
    captions: [
      {text: 'Même coupe ? Version bordeaux.', from: 'même'},
      {text: 'Le bureau le lundi, le mariage le samedi.', from: 'le', gold: true},
    ],
  },
  {
    photo: '06', line: 4, label: 'SENATOR', bigWord: 'SENATOR', mode: 'full',
    transitionIn: 'slats',
    captions: [
      {text: 'White, golden embroidery.', from: 'white'},
      {text: 'Sharp. Simple. Always on time.', from: 'sharp', gold: true},
    ],
  },
  {
    photo: '02', line: 5, label: 'AGBADA · YORUBA', bigWord: 'AGBADA', mode: 'full',
    transitionIn: 'shutter',
    captions: [
      {text: 'Né chez les Yoruba', from: 'naît'},
      {text: "bleu nuit · brodé d'or", from: 'bleu', gold: true},
    ],
  },
  {
    photo: '03', line: 6, label: 'AGBADA · BLANC & OR', bigWord: 'BLANC', mode: 'full',
    transitionIn: 'whipPan',
    captions: [{text: 'It feels like a ceremony.', from: 'it', gold: true}],
  },
  {
    photo: '04', line: 7, label: 'AGBADA · ÉMERAUDE', bigWord: 'ÉMERAUDE', mode: 'full',
    transitionIn: 'zoomThrough',
    captions: [{text: 'Il entre dans la pièce avant toi.', from: 'il', gold: true}],
  },
  {
    photo: '05', line: 8, label: 'WAX · ANKARA', bigWord: 'WAX', mode: 'half',
    transitionIn: 'circle',
    captions: [{text: 'And for two ?', from: 'and'}],
  },
  {
    photo: '08', line: 8, startCue: 'wax', label: 'TUNIQUE BRODÉE · WAX', bigWord: 'BRODÉ', mode: 'half',
    transitionIn: 'magazine',
    captions: [
      {text: 'Wax & embroidery', from: 'wax'},
      {text: 'Matching. Never copy-paste.', from: 'matching', gold: true},
    ],
  },
  {
    photo: '09', line: 9, label: 'TOGHU · BAMENDA (NORD-OUEST)', sublabel: 'black velvet, hand-embroidered',
    bigWord: 'TOGHU', mode: 'half', focus: [0.42, 0.52], treatment: 'toghu',
    transitionIn: 'filmStrip',
    captions: [
      {text: 'Now this one ?', from: 'now'},
      {text: 'Once worn by chiefs and notables.', from: 'once', gold: true},
    ],
  },
  {
    photo: '10', line: 10, label: 'BORDEAUX & OR · SUR MESURE', bigWord: 'COUTURE', mode: 'half', treatment: 'finale',
    transitionIn: 'goldDust',
    captions: [
      {text: 'Tout est cousu sur mesure', from: 'tout'},
      {text: 'every thread made for you.', from: 'every', gold: true},
    ],
  },
];

// ---------------------------------------------------------------- fin (ligne 11)
export const END = {
  transitionIn: 'diagonalSplit' as Transition,
  ctaFr: 'ÉCRIS-NOUS SUR WHATSAPP', // sur « Écris-nous sur WhatsApp »
  ctaFrCue: 'écris',
  ctaEn: 'Tell us the outfit you dream of.', // sur « tell us the outfit… »
  ctaEnCue: 'tell',
  sloganCue: 'la',
  numberLabel: 'WHATSAPP',
  tagline: 'HAUTE COUTURE · CRÉATION · ÉLÉGANCE',
};

// Le petit logo en haut à droite reste visible jusqu'au début de cette ligne.
export const SMALL_LOGO_UNTIL_LINE = 9;
