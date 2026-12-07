// Programme de décembre 2026 : valeurs des vidéos JPDecN (textes, couleurs, repères calés sur la voix, médias).
// Repères en secondes absolues de la voix `decembre/videos/jp-<n>/voix.mp3` (transcription : transcript.json).
// Les mêmes secondes sont reprises dans `decembre/videos/jp-<n>/mix.json` (bande-son) : changer des deux côtés.

export const DEC = {
  fps: 30,
  largeur: 1080,
  hauteur: 1920,
  numero: '+237 655 394 028',
  numeroGroupes: ['655', '39', '40', '28'],
  logoPetit: {largeur: 150, opacite: 0.7},
} as const;

// ── JP #1 « 14 appels manqués » ──
export const JP1 = {
  dureeS: 33,
  bande: 'decembre/jp-1/bande.wav',
  couleurs: {
    nuit: '#1A1033',
    nuitProfonde: '#0B0618',
    lavande: '#B9A7FF',
    blanc: '#FFFFFF',
    batterieFaible: '#FF6B7A', // corail, pas le rouge JP (réservé au logo)
    bulleMoi: '#7B5CFF',
  },
  plans: {
    p1: {src: 'jp-veo/p1-arrivee-nuit.mp4', debutSource: 3.0, vitesse: 1.2, centreX: [0.5, 0.52]},
    p3: {src: 'jp-veo/p3-portiere.mp4', debutSource: 2.6, vitesse: 1, centreX: [0.64, 0.43]},
  },
  ecran: {
    date: 'samedi 19 décembre',
    heure: '23:52',
    batterie: '1 %',
    notifsCascade: [
      'Appel manqué',
      'Appel manqué',
      'Appel manqué',
      'Appel manqué',
      'Appel manqué',
      'Appel manqué',
    ],
    maman: {nom: 'Maman', texte: 'appels manqués', total: 14},
    ami: {nom: 'Ryan', texte: 'jsuis déjà parti dsl 😭', quand: 'il y a 1 h'},
    contact: 'JP Service Express Urbaine',
    contactSous: 'Chauffeur privé · WhatsApp',
    message: 'Bonsoir, une voiture svp, Bonapriso, maintenant',
    envoye: 'Envoyé',
    retour: {nom: 'Maman', texte: 'Ok, dors bien ❤️', quand: 'maintenant', heure: '00:21'},
  },
  // Textes à l'écran (une phrase = un plan)
  textes: {
    hook: ['Si tu', 'lis ça…'],
    coince: ['encore coincé', 'à la soirée ?'],
    minuit: 'Minuit moins huit.',
    batterie: 'Plus de batterie.',
    appels: 'appels.',
    parti: ['Parti', 'il y a 1 h.'],
    unSeul: ['Un seul', 'message.'],
    huitMin: '8 min.',
    porte: 'Devant la porte.',
    clim: 'Climatisée.',
    costume: ['Chauffeur', 'en costume.'],
    dormi: ['Maman a dormi', 'tranquille.'],
    enregistre: ['Enregistre ce numéro', 'avant d’en avoir besoin.'],
    reserve: 'Réserve sur WhatsApp',
  },
  // Repères (s) calés sur la voix
  t: {
    hook: 0.12,
    coince: 1.55,
    relance: 3.55, // zoom sur l'heure
    batterie: 4.75,
    maman: 5.75,
    compteFin: 7.0,
    ami: 7.35,
    parti: 9.3,
    deverrouille: 10.35,
    frappeDebut: 11.1,
    frappeFin: 12.9,
    envoi: 13.25,
    unSeul: 13.3,
    extinction: 14.05,
    noir: 14.45,
    p1: 14.85,
    porte: 16.6,
    p3: 17.9,
    clim: 18.0,
    costume: 19.0,
    retour: 20.3,
    fin: 21.95,
    enregistre: 24.15,
    reserve: 27.35,
    numero: [28.7, 29.3, 29.95, 30.5],
    boucle: 32.0, // retour vers l'image 0
  },
} as const;
