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
