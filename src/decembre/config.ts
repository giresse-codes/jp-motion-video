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
