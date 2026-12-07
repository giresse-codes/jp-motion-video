// JP #1 « Décembre au volant ? » — série J1 Le Chrono (fond noir, majuscules ultra grasses, rouge sur un seul mot).
// Fonction pure du temps t (secondes), calée sur decembre/videos/jp-1/voix.mp3. Repères et textes : JP1 (config.ts).
import {AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import type {CSSProperties, ReactNode} from 'react';
import {POLICES} from '../config';
import {fichierOuNull} from '../lib/assets';
import {clamp, ease, hasard, prog, ressort, useT} from '../motion/commun';
import {DECEMBRE as D, J1, JP1} from './config';
import {BulleMessage, Grain, SousTitres} from './commun';

const T = JP1.t;
const X = JP1.textes;
const W = D.largeur;

const titre = (taille: number, extra?: CSSProperties): CSSProperties => ({
  fontFamily: POLICES.titre,
  fontWeight: 900,
  fontSize: taille,
  lineHeight: 0.95,
  letterSpacing: -taille * 0.03,
  color: J1.blanc,
  textAlign: 'center',
  textTransform: 'uppercase',
  whiteSpace: 'nowrap',
  ...extra,
});

/** Calque centré horizontalement à la hauteur `y` (centre vertical du bloc). */
const Bloc: React.FC<{y: number; style?: CSSProperties; children: ReactNode}> = ({y, style, children}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: y, transform: 'translateY(-50%)', display: 'flex', flexDirection: 'column', alignItems: 'center', ...style}}>
    {children}
  </div>
);

/** Entrée « claque » : grossit de 1,25 à 1 en 0,12 s, sans fondu (visible dès la première image). */
const claque = (t: number, t0: number, k = 0.25) => {
  const p = ease.out(prog(t, t0, t0 + 0.12));
  return {transform: `scale(${1 + k * (1 - p)})`, opacity: t >= t0 ? 1 : 0} as CSSProperties;
};

/** Secousse d'une image après t0. */
const secousse = (t: number, t0: number, amp = 14) => {
  const d = t - t0;
  if (d < 0 || d > 2 / D.fps) return 'translate(0,0)';
  return `translate(${(hasard(t0 * 7) - 0.5) * 2 * amp}px, ${(hasard(t0 * 13) - 0.5) * 2 * amp}px)`;
};

// ── Plans ──

const Hook: React.FC<{t: number}> = ({t}) => {
  const pulse = 0.6 + 0.4 * Math.abs(Math.sin(t * Math.PI * 2.4));
  return (
    <AbsoluteFill style={{transform: secousse(t, T.decembre, 18)}}>
      <Bloc y={820}>
        <div style={{...titre(172), ...claque(t, T.decembre, 0.12)}}>{X.decembre}</div>
        <div style={{display: 'flex', alignItems: 'center', gap: 26, marginTop: 34, ...claque(t, T.aDouala, 0.2)}}>
          <div style={titre(112)}>{X.aDouala}</div>
          <div style={{width: 34, height: 34, borderRadius: 17, background: J1.rougeVif, opacity: pulse, boxShadow: `0 0 ${30 * pulse}px ${J1.rouge}`, transform: `scale(${0.8 + 0.3 * pulse})`}} />
        </div>
      </Bloc>
    </AbsoluteFill>
  );
};

const Question: React.FC<{t: number}> = ({t}) => {
  const zoom = 1 + 0.08 * ease.out(prog(t, T.barre, T.barre + 0.25));
  const trait = ease.inOut(prog(t, T.barre, T.barre + 0.18));
  return (
    <AbsoluteFill style={{transform: `scale(${zoom}) ${secousse(t, T.barre, 10)}`}}>
      <Bloc y={800}>
        {X.question.map((l, i) => (
          <div key={l} style={{...titre(150), ...claque(t, T.question + i * 0.12, 0.2)}}>
            {l}
          </div>
        ))}
        <div style={{position: 'relative', marginTop: 40, ...claque(t, T.auVolant, 0.3)}}>
          <div style={titre(150)}>
            {X.auVolant[0]}
            <span style={{color: J1.rougeVif}}>{X.auVolant[1]}</span>
            {X.auVolant[2]}
          </div>
          {/* Trait rouge qui raye « AU VOLANT » de gauche à droite */}
          <div
            style={{
              position: 'absolute',
              left: -20,
              top: '50%',
              height: 22,
              width: `calc((100% - 70px) * ${trait})`,
              background: J1.rouge,
              transform: 'translateY(-50%) rotate(-3deg)',
              transformOrigin: 'left center',
              boxShadow: `0 0 24px ${J1.rouge}`,
            }}
          />
        </div>
      </Bloc>
    </AbsoluteFill>
  );
};

const Carte: React.FC<{t: number; t0: number; texte: string; y: number; i: number}> = ({t, t0, texte, y, i}) => {
  if (t < t0) return null;
  const chute = ressort(t, t0, 1.6, 6.5);
  const croix = ressort(t, t0 + T.croix, 2.2, 7);
  return (
    <div
      style={{
        position: 'absolute',
        left: D.marge.cotes + 20,
        right: D.marge.cotes + 20,
        top: y,
        height: 190,
        transform: `translateY(${(1 - chute) * -900}px) rotate(${(i - 1) * 1.5 * (1 - chute)}deg)`,
        background: J1.carte,
        border: `4px solid ${J1.bordure}`,
        borderRadius: 26,
        display: 'flex',
        alignItems: 'center',
        padding: '0 46px',
        boxShadow: '0 30px 60px rgba(0,0,0,0.6)',
      }}
    >
      <div style={{...titre(texte.length > 14 ? 60 : 76, {textAlign: 'left', flex: 1})}}>{texte}</div>
      <div style={{...titre(104, {color: J1.rougeVif, lineHeight: 1}), transform: `scale(${croix}) rotate(${(1 - croix) * -90}deg)`, opacity: t >= t0 + T.croix ? 1 : 0}}>✕</div>
    </div>
  );
};

const Cartes: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    {X.cartes.map((c, i) => (
      <Carte key={c} t={t} t0={T.cartes[i]} texte={c} y={500 + i * 240} i={i} />
    ))}
  </AbsoluteFill>
);

const Chrono: React.FC<{t: number}> = ({t}) => {
  const p = ease.inOut(prog(t, T.chrono, T.chronoStop));
  const arret = t >= T.chronoStop;
  const r = 330;
  const c = 2 * Math.PI * r;
  const angle = p * 360 * 1.75;
  return (
    <AbsoluteFill style={{transform: `${secousse(t, T.chronoStop, 12)} scale(${1 + 0.06 * (1 - ease.out(prog(t, T.chrono, T.chrono + 0.3)))})`}}>
      <svg width={W} height={1920} style={{position: 'absolute'}}>
        <g transform="translate(540 860)">
          <circle r={r} fill="none" stroke="#222" strokeWidth={26} />
          {Array.from({length: 60}, (_, k) => (
            <line key={k} x1={0} y1={-r + 40} x2={0} y2={-r + (k % 5 ? 52 : 70)} stroke={k % 5 ? '#444' : '#888'} strokeWidth={k % 5 ? 3 : 6} transform={`rotate(${k * 6})`} />
          ))}
          <circle r={r} fill="none" stroke={J1.rouge} strokeWidth={26} strokeLinecap="round" strokeDasharray={`${c * Math.min(1, p * 1.2)} ${c}`} transform="rotate(-90)" style={{filter: `drop-shadow(0 0 18px ${J1.rouge})`}} />
          <g transform={`rotate(${angle})`}>
            <line x1={0} y1={30} x2={0} y2={-r + 90} stroke={J1.rougeVif} strokeWidth={8} strokeLinecap="round" />
          </g>
          <circle r={16} fill={J1.rougeVif} />
        </g>
      </svg>
      <Bloc y={860}>
        <div style={{...titre(200), ...claque(t, T.chrono + 0.1, 0.2), textShadow: '0 0 30px #000, 0 0 60px #000'}}>{X.chrono[0]}</div>
        <div style={{...titre(86), marginTop: 6, ...claque(t, T.chrono + 0.25, 0.2), textShadow: '0 0 30px #000'}}>{X.chrono[1]}</div>
      </Bloc>
      <Bloc y={1300}>
        <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 44, color: arret ? J1.blanc : J1.gris}}>{X.chronoNote}</div>
      </Bloc>
    </AbsoluteFill>
  );
};

const Derriere: React.FC<{t: number}> = ({t}) => {
  // Voiture : glisse de la droite vers le centre, flou de mouvement qui retombe, reflet qui balaie la carrosserie
  const p = ease.outQuint(prog(t, T.cetteAnnee + 0.15, T.cetteAnnee + 1.6));
  const x = 1250 * (1 - p) + -10 * p - 18 * prog(t, T.cetteAnnee + 1.6, T.logo);
  const vitesse = (1 - p) * 1.0;
  const largeur = 900;
  const src = staticFile(D.voiture);
  const reflet = prog(t, T.derriere + 0.2, T.derriere + 1.1);
  return (
    <AbsoluteFill>
      <Bloc y={520}>
        <div style={{...titre(104), ...claque(t, T.cetteAnnee, 0.2)}}>{X.cetteAnnee}</div>
      </Bloc>
      {t >= T.derriere && (
        <Bloc y={760}>
          <div style={{...titre(128), ...claque(t, T.derriere, 0.25)}}>{X.derriere[0]}</div>
          <div style={{...titre(150, {color: J1.rougeVif}), marginTop: 10, ...claque(t, T.derriere + 0.25, 0.3)}}>{X.derriere[1]}</div>
        </Bloc>
      )}
      <div style={{position: 'absolute', left: (W - largeur) / 2 + x, top: 1010, width: largeur}}>
        {/* Traînées du flou de mouvement */}
        {vitesse > 0.05 &&
          [1, 2, 3].map((k) => <Img key={k} src={src} style={{position: 'absolute', left: k * 70 * vitesse, width: largeur, opacity: 0.22 / k, filter: `blur(${6 * k * vitesse}px)`}} />)}
        <Img src={src} style={{position: 'relative', width: largeur, display: 'block', filter: `blur(${4 * vitesse}px) drop-shadow(0 30px 30px rgba(0,0,0,0.7))`}} />
        {/* Reflet : bande claire masquée par la silhouette de la voiture */}
        <div
          style={{
            position: 'absolute',
            inset: 0,
            WebkitMaskImage: `url(${src})`,
            WebkitMaskSize: '100% 100%',
            maskImage: `url(${src})`,
            maskSize: '100% 100%',
            background: `linear-gradient(105deg, transparent ${reflet * 160 - 40}%, rgba(255,255,255,0.75) ${reflet * 160 - 25}%, transparent ${reflet * 160 - 10}%)`,
            mixBlendMode: 'screen',
          }}
        />
        {/* Ombre au sol */}
        <div style={{position: 'absolute', left: '8%', right: '8%', bottom: -20, height: 40, borderRadius: '50%', background: 'radial-gradient(rgba(0,0,0,0.8), transparent 70%)'}} />
      </div>
    </AbsoluteFill>
  );
};

const Marque: React.FC<{t: number}> = ({t}) => {
  const z = 1 + 0.06 * prog(t, T.logo, T.prix);
  const logo = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');
  const lueur = Math.exp(-3 * Math.max(0, t - T.logo));
  return (
    <AbsoluteFill>
      <Bloc y={640} style={{transform: `translateY(-50%) scale(${z})`}}>
        <Img src={logo} style={{width: 820, ...claque(t, T.logo, 0.15), filter: `drop-shadow(0 0 ${20 + 60 * lueur}px rgba(225,6,0,${0.35 + 0.5 * lueur}))`}} />
        <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 40, letterSpacing: 9, color: J1.gris, marginTop: 30, opacity: clamp(prog(t, T.logo + 0.4, T.logo + 0.8))}}>{D.slogan}</div>
      </Bloc>
      {t >= T.chauffeur && (
        <Bloc y={1080}>
          <div style={{...titre(80), ...claque(t, T.chauffeur, 0.2)}}>
            {X.chauffeur[0]}
            <span style={{color: J1.rougeVif}}>{X.chauffeur[1]}</span>
            {X.chauffeur[2]}
          </div>
          <div style={{...titre(80), marginTop: 18, ...claque(t, T.chauffeur + 0.9, 0.2)}}>{X.pourToi}</div>
        </Bloc>
      )}
    </AbsoluteFill>
  );
};

const nombre = (n: number) => Math.round(n).toLocaleString('fr-FR').replace(/\s/g, ' ');

const CartePrix: React.FC<{t: number; t0: number; nom: string; prix: number; compte: number[]; accent?: boolean; children?: ReactNode}> = ({t, t0, nom, prix, compte, accent, children}) => {
  if (t < t0) return null;
  const e = ressort(t, t0, 1.8, 7);
  const v = prix * ease.out(prog(t, compte[0], compte[1]));
  const fini = t >= compte[1];
  return (
    <div style={{width: 450, transform: `translateY(${(1 - e) * 500}px)`, opacity: clamp((t - t0) * 8), display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 22}}>
      <div
        style={{
          width: '100%',
          height: 420,
          background: J1.carte,
          border: `4px solid ${accent ? J1.rouge : J1.bordure}`,
          boxShadow: accent ? `0 0 40px rgba(225,6,0,0.35)` : '0 30px 60px rgba(0,0,0,0.6)',
          borderRadius: 30,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 18,
        }}
      >
        <div style={{...titre(64), letterSpacing: 4}}>{nom}</div>
        <div style={{...titre(112), transform: `scale(${fini ? 1 + 0.12 * Math.exp(-10 * (t - compte[1])) : 1})`}}>{nombre(v)}</div>
        <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 40, color: J1.gris, letterSpacing: 3}}>{D.prix.unite}</div>
      </div>
      {children}
    </div>
  );
};

const Prix: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <div style={{position: 'absolute', top: 470, left: 0, right: 0, display: 'flex', justifyContent: 'center', gap: 40}}>
      <CartePrix t={t} t0={T.prix} nom={X.eco} prix={D.prix.eco} compte={T.ecoCompte} />
      <CartePrix t={t} t0={T.confort} nom={X.confort} prix={D.prix.confort} compte={T.confortCompte} accent>
        <div style={{display: 'flex', gap: 12}}>
          {X.pastilles.map((p, i) => {
            const s = ressort(t, T.pastilles[i], 2.4, 8);
            return (
              <div key={p} style={{transform: `scale(${s})`, opacity: t >= T.pastilles[i] ? 1 : 0, padding: '12px 20px', borderRadius: 40, border: `3px solid ${J1.bordure}`, background: '#1C1C1C', fontFamily: POLICES.titre, fontWeight: 800, fontSize: 34, color: J1.blanc}}>
                {p}
              </div>
            );
          })}
        </div>
      </CartePrix>
    </div>
  </AbsoluteFill>
);

const Profites: React.FC<{t: number}> = ({t}) => {
  const second = t >= T.conduit;
  const [a, b] = second ? X.conduit : X.profites;
  const t0 = second ? T.conduit : T.profites;
  return (
    <AbsoluteFill style={{transform: secousse(t, t0, 16)}}>
      <Bloc y={800}>
        <div style={{...titre(150), ...claque(t, t0, 0.35)}}>{a}</div>
        <div style={{...titre(second ? 168 : 158, {color: second ? J1.rougeVif : J1.blanc}), marginTop: 10, ...claque(t, t0 + 0.12, 0.35)}}>{b}</div>
      </Bloc>
    </AbsoluteFill>
  );
};

const Fin: React.FC<{t: number}> = ({t}) => {
  const logo = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');
  const a = (k: number) => ressort(t, T.fin + k * 0.18, 1.8, 7);
  const pulse = 1 + 0.035 * Math.sin((t - T.fin) * Math.PI * 2 * 1.2) * clamp(prog(t, T.fin + 0.8, T.fin + 1.2)) * (t < D_FIN_FIXE ? 1 : 0);
  return (
    <AbsoluteFill>
      <Bloc y={330}>
        <div style={{transform: `scale(${a(0)})`}}>
          <BulleMessage taille={170} couleur={J1.vert} />
        </div>
      </Bloc>
      <Bloc y={620}>
        <div
          style={{
            transform: `scale(${a(1) * pulse})`,
            background: J1.rouge,
            borderRadius: 999,
            padding: '26px 70px',
            boxShadow: `0 0 50px rgba(225,6,0,0.55)`,
            ...titre(92, {letterSpacing: 0, textTransform: 'none'}),
          }}
        >
          {D.ecrisJP}
        </div>
        <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 46, color: J1.gris, marginTop: 34, letterSpacing: 6, opacity: clamp(a(1))}}>SUR WHATSAPP</div>
      </Bloc>
      <Bloc y={960}>
        <div style={{...titre(80, {color: J1.gris}), transform: `translateY(${(1 - a(2)) * 80}px)`, opacity: clamp(a(2))}}>{D.whatsapp.indicatif}</div>
        <div style={{...titre(150, {letterSpacing: -2}), marginTop: 6, transform: `translateY(${(1 - a(3)) * 80}px)`, opacity: clamp(a(3))}}>{D.whatsapp.numero}</div>
      </Bloc>
      <Bloc y={1390}>
        <Img src={logo} style={{width: 440, opacity: clamp(prog(t, T.fin + 0.9, T.fin + 1.3))}} />
      </Bloc>
    </AbsoluteFill>
  );
};

/** À partir de cette seconde, l'image finale ne bouge plus (≥ 0,5 s d'image fixe). */
const D_FIN_FIXE = JP1.duree - 1.2;

export const Jp1: React.FC = () => {
  const t0 = useT();
  const t = Math.min(t0, D_FIN_FIXE);
  const plan =
    t < T.question ? <Hook t={t} />
    : t < T.cartes[0] ? <Question t={t} />
    : t < T.chrono ? <Cartes t={t} />
    : t < T.cetteAnnee ? <Chrono t={t} />
    : t < T.logo ? <Derriere t={t} />
    : t < T.prix ? <Marque t={t} />
    : t < T.profites ? <Prix t={t} />
    : t < T.fin ? <Profites t={t} />
    : <Fin t={t} />;
  const bande = fichierOuNull(JP1.bande);
  return (
    <AbsoluteFill style={{background: J1.fond, overflow: 'hidden'}}>
      <AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 42%, #1A1A1A 0%, #0A0A0A 62%, #000 100%)'}} />
      {plan}
      {t < T.fin && <SousTitres t={t} lignes={JP1.sousTitres} y={1480} rouge={J1.rougeVif} />}
      <Grain t={t} />
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
