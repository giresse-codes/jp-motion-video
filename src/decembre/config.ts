// Programme de décembre 2026 (decembre/PROMPT-GLOBAL.md) : valeurs communes et données de chaque vidéo.
// Les repères sont en secondes de la voix (decembre/videos/jp-<n>/voix.mp3) ; les mêmes secondes sont
// reprises dans decembre/videos/jp-<n>/sons.json pour la bande-son (scripts/decembre-sons.py).

export const DECEMBRE = {
  fps: 30,
  largeur: 1080,
  hauteur: 1920,
  /** Marges de la série : 150 px en haut et en bas, 60 px sur les côtés. */
  marge: {haut: 150, bas: 150, cotes: 60},
  whatsapp: {indicatif: '+237', numero: '655 394 028'},
  ecrisJP: 'Écris « JP »',
  slogan: 'RAPIDE. SÛR. CONFORTABLE.',
  prix: {eco: 3000, confort: 4000, unite: 'FCFA/H'},
  voiture: 'motion/voiture.png',
};

/** Série J1 « Le Chrono » : noir + accent brutal. */
export const J1 = {
  fond: '#0A0A0A',
  blanc: '#F5F5F5',
  gris: '#8A8A8A',
  carte: '#141414',
  bordure: '#333333',
  rouge: '#E10600',
  rougeVif: '#FF2D1F',
  vert: '#25D366',
};

/** Une phrase de sous-titre : [début, fin, texte, mot en rouge]. */
export type SousTitre = [number, number, string, string?];

// ── JP #1 « Décembre au volant ? » (FR, J1) ──
export const JP1 = {
  id: 'JPDec1',
  duree: 30.5,
  bande: 'decembre/jp-1/bande.wav',
  t: {
    decembre: 0,
    aDouala: 0.35,
    question: 1.5,
    auVolant: 2.25,
    barre: 3.0,
    cartes: [3.77, 5.2, 6.75],
    croix: 0.55, // après l'arrivée de chaque carte
    chrono: 8.0,
    chronoStop: 9.0,
    cetteAnnee: 9.2,
    derriere: 10.1,
    logo: 11.75,
    chauffeur: 13.85,
    prix: 16.4,
    ecoCompte: [17.15, 17.95],
    confort: 18.65,
    confortCompte: [19.4, 19.95],
    pastilles: [20.25, 20.5, 20.75],
    profites: 21.85,
    conduit: 23.05,
    fin: 24.4,
  },
  textes: {
    decembre: 'DÉCEMBRE',
    aDouala: 'À DOUALA…',
    question: ['TU VAS', 'LE PASSER'],
    auVolant: ['AU ', 'VOLANT', ' ?'],
    cartes: ['EMBOUTEILLAGES', 'PARKING INTROUVABLE', 'ZÉRO VERRE'],
    chrono: ['2 H', 'PERDUES'],
    chronoNote: 'dans les bouchons',
    cetteAnnee: 'CETTE ANNÉE…',
    derriere: ['TU MONTES', 'DERRIÈRE.'],
    chauffeur: ['TON CHAUFFEUR ', 'PRIVÉ', ','],
    pourToi: 'RIEN QUE POUR TOI.',
    eco: 'ÉCO',
    confort: 'CONFORT',
    pastilles: ['CLIM', 'WI-FI', 'ÉCRAN'],
    profites: ['TU', 'PROFITES.'],
    conduit: ['ON', 'CONDUIT.'],
  },
  sousTitres: [
    [0.0, 1.5, 'Décembre à Douala…', 'Douala'],
    [1.6, 3.5, 'tu vas vraiment le passer au volant ?', 'volant'],
    [3.7, 5.1, 'Les embouteillages.'],
    [5.1, 6.6, 'Le parking introuvable.', 'introuvable'],
    [6.65, 8.8, 'Les soirées où tu ne bois même pas un verre.', 'verre'],
    [9.15, 11.4, 'Cette année… tu montes derrière.', 'derrière'],
    [11.7, 13.8, 'JP Service Express Urbaine.', 'JP'],
    [13.8, 16.2, 'Ton chauffeur privé, rien que pour toi.', 'privé'],
    [16.45, 18.5, 'Éco : trois mille francs l’heure.', 'trois mille'],
    [18.6, 21.6, 'Confort : quatre mille, avec clim et Wi-Fi.', 'quatre mille'],
    [21.8, 24.2, 'Toi, tu profites. Nous, on conduit.', 'conduit'],
  ] as SousTitre[],
};

/** Série J3 « Un seul message » : noir pur, lueur blanche bleutée, bouton rouge JP qui pulse. */
export const J3 = {
  fond: '#000000',
  blanc: '#F7F9FF',
  lueur: 'rgba(170,205,255,0.55)',
  gris: '#8E93A0',
  ecran: '#0D0E12',
  bulleRecue: '#1E2027',
  bulleEnvoyee: '#1E9E5A',
  verre: 'rgba(255,255,255,0.07)',
  bordureVerre: 'rgba(255,255,255,0.16)',
  rouge: '#E10600',
  rougeVif: '#FF2D1F',
};

// ── JP #3 « One message » (MIX, J3) ──
export const JP3 = {
  id: 'JPDec3',
  duree: 20.0,
  bande: 'decembre/jp-3/bande.wav',
  t: {
    oneMessage: 0,
    uneVoiture: 0.95,
    gros: 2.0, // zoom sur l'écran
    lettres: [2.15, 2.35],
    envoi: 2.75,
    cestTout: 3.3,
    ecrit1: 3.7, // « … » avant la réponse
    reponse: 4.25,
    client: 5.19,
    ecrit2: 5.75,
    confirme: 6.4,
    eta: [6.6, 7.3],
    mots: [7.68, 8.62, 9.59],
    unMessage: 10.81,
    facile: 11.7,
    fin: 13.45,
  },
  textes: {
    oneMessage: 'ONE MESSAGE.',
    uneVoiture: ['UNE ', 'VOITURE', '.'],
    contact: 'JP Service Express',
    enLigne: 'en ligne',
    saisie: 'JP',
    champ: 'Message',
    messages: [
      {de: 'moi', texte: 'JP'},
      {de: 'jp', texte: 'Bonjour ! Pour quelle heure ?'},
      {de: 'moi', texte: '19 h, Bonapriso'},
      {de: 'jp', texte: 'Confirmé ✓ Votre chauffeur arrive à 18 h 55'},
    ],
    legendes: [
      [2.0, 'TU ÉCRIS « JP ».'],
      [3.3, 'C’EST TOUT.'],
      [4.25, 'ON RÉPOND.'],
      [5.19, 'ON CONFIRME.'],
      [6.4, 'IL ARRIVE.'],
    ] as [number, string][],
    eta: {de: 18 * 60 + 40, a: 18 * 60 + 55},
    enRoute: 'Chauffeur en route',
    mots: ['NO CALLS.', 'NO STRESS.', 'PAS DE NÉGO.'],
    unMessage: 'UN MESSAGE,',
    facile: ['ET DÉCEMBRE', 'DEVIENT ', 'FACILE', '.'],
    surWhatsapp: 'sur WhatsApp',
  },
};

/** Série J4 « La route des fêtes » : blanc perle / bleu nuit, accent bleu roi, point rouge JP sur l'élément clé. */
export const J4 = {
  perle: '#F2F4FA',
  nuit: '#0B1A4A',
  nuitProfond: '#071233',
  ocean: '#050E2C',
  terre: '#1A3483',
  roi: '#2F4BD8',
  roiClair: '#6F86FF',
  blanc: '#FFFFFF',
  gris: '#7C86A6',
  rouge: '#E10600',
  rougeVif: '#FF2D1F',
  or: '#FFD98A',
};

// ── JP #4 « Douala → Kribi, le 31 » (FR, J4) ──
export const JP4 = {
  id: 'JPDec4',
  duree: 27.0,
  bande: 'decembre/jp-4/bande.wav',
  t: {
    douala: 0,
    kribi: 0.85,
    le31: 1.55,
    sansConduire: 2.62,
    camera: [3.4, 4.6] as [number, number],
    pin: 4.45,
    troisJours: 3.79,
    widgets: [5.4, 5.75, 6.35, 7.27],
    murDebut: 5.35,
    route: 8.95,
    resteAvecToi: 11.96,
    ramene: 13.15,
    prix: 14.1,
    voitureChauffeur: 15.0,
    compte: [16.26, 17.0] as [number, number],
    profites: 17.75,
    nouvelAn: 18.55,
    fin: 19.95,
  },
  carte: {
    douala: [640, 560] as [number, number],
    kribi: [470, 1350] as [number, number],
    edea: [730, 830] as [number, number],
    /** Trajet Douala → Edéa → Kribi (coordonnées de la carte 1080 × 1920). */
    trajet: [[640, 560], [690, 700], [730, 830], [705, 965], [625, 1110], [545, 1240], [470, 1350]] as [number, number][],
    /** Côte (l'océan est à l'ouest). */
    cote: 'M0 -800 L540 -800 C580 -400 540 -200 560 0 C600 300 520 470 560 600 C600 760 520 900 500 1050 C480 1200 430 1300 420 1450 C410 1600 380 1800 360 1920 L0 1920 Z',
  },
  textes: {
    douala: 'DOUALA → ',
    kribi: 'KRIBI.',
    le31: 'LE 31.',
    sans: 'SANS',
    conduire: ' CONDUIRE.',
    calendrier: ['DÉC', '31'],
    villes: ['DOUALA', 'KRIBI', 'Edéa'],
    troisJours: 'TROIS JOURS DE FÊTE.',
    widgets: ['3 JOURS', 'PLAGE', 'AMIS', '0 MIN'],
    widgetsSous: ['de fête', 'à Kribi', 'au complet', 'au volant'],
    plageAmis: 'LA PLAGE. LES AMIS.',
    pasUneMinute: ['PAS UNE MINUTE', 'AU VOLANT', '.'],
    chauffeur: ['TU PARS AVEC TON', 'CHAUFFEUR PRIVÉ', '.'],
    resteAvecToi: 'IL RESTE AVEC TOI.',
    ramene: ['IL TE ', 'RAMÈNE', '.'],
    aller: 'Douala',
    retour: 'Kribi',
    prixJours: '3 JOURS',
    voitureChauffeur: 'VOITURE + CHAUFFEUR',
    prix: 100000,
    devise: 'FCFA',
    carburant: 'Carburant à la charge du client',
    profites: 'TOI, TU PROFITES',
    nouvelAn: ['DU ', 'NOUVEL AN', '.'],
    surWhatsapp: 'sur WhatsApp',
  },
};
