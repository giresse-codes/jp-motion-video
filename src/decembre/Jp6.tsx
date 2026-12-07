// JP #6 « And the driver opens your door » — série J1 Le Chrono (MIX). Service Confort : clim, Wi-Fi, écran.
// Fonction pure du temps t (secondes), calée sur decembre/videos/jp-6/voix.mp3. Repères et textes : JP6 (config.ts).
import {AbsoluteFill, Audio} from 'remotion';
import {POLICES} from '../config';
import {fichierOuNull} from '../lib/assets';
import {clamp, ease, prog, ressort, useT} from '../motion/commun';
import {DECEMBRE as D, J1, JP6} from './config';
import {Bloc, claque, Grain, secousse, SousTitres} from './commun';
import {Barre, ChronoJ1, FinJ1, FondJ1, titreJ1 as titre} from './j1';

const T = JP6.t;
const X = JP6.textes;
const D_FIN_FIXE = JP6.duree - 1.0;

const Hook: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{transform: secousse(t, T.prix, 20)}}>
    <Bloc y={840}>
      <div style={{...titre(260), ...claque(t, T.prix, 0.12)}}>{X.prix}</div>
      <div style={{...titre(104), marginTop: 26, ...claque(t, T.heure, 0.2)}}>{X.heure}</div>
    </Bloc>
  </AbsoluteFill>
);

const Door: React.FC<{t: number}> = ({t}) => {
  const taxi = ease.outQuint(prog(t, T.taxi, T.taxi + 0.4));
  return (
    <AbsoluteFill>
      <Bloc y={720}>
        <div style={{...titre(104), ...claque(t, T.driver, 0.2)}}>{X.driver}</div>
        <div style={{...titre(100), marginTop: 24, ...claque(t, T.door, 0.25)}}>
          {X.door[0]}
          <span style={{color: J1.rougeVif}}>{X.door[1]}</span>
          {X.door[2]}
        </div>
      </Bloc>
      {/* « TAXI » glisse puis se fait rayer : ce n'est pas un taxi */}
      <Bloc y={1130} style={{transform: `translate(${(1 - taxi) * -700}px, -50%)`, opacity: t >= T.taxi ? 1 : 0}}>
        <Barre t={t} t0={T.taxiBarre} epaisseur={16}>
          <div style={{...titre(84, {color: J1.gris}), border: `4px solid ${J1.bordure}`, borderRadius: 20, padding: '14px 40px'}}>{X.taxi}</div>
        </Barre>
      </Bloc>
    </AbsoluteFill>
  );
};

/** Portière stylisée qui s'ouvre d'un coup, lumière chaude de l'habitacle, puis zoom à travers. */
const Portiere: React.FC<{t: number}> = ({t}) => {
  const o = ease.inOut(prog(t, T.portiere + 0.12, T.portiere + 0.55));
  const z = ease.in(prog(t, T.portiere + 0.4, T.cartes[0]));
  const flash = prog(t, T.cartes[0] - 0.25, T.cartes[0]);
  return (
    <AbsoluteFill style={{transform: `scale(${1 + 1.8 * z})`}}>
      {/* Habitacle : lumière chaude + rayons */}
      <AbsoluteFill style={{background: `radial-gradient(ellipse at 45% 50%, ${JP6.chaud} 0%, rgba(255,140,60,0.55) 30%, rgba(80,30,0,0.4) 60%, #000 85%)`, opacity: 0.25 + 0.75 * o}} />
      <svg width={1080} height={1920} style={{position: 'absolute', opacity: o * 0.6}}>
        {Array.from({length: 9}, (_, k) => (
          <polygon key={k} points={`500,960 ${-400 + k * 240},-200 ${-330 + k * 240},-200`} fill="rgba(255,220,160,0.18)" />
        ))}
      </svg>
      {/* Porte */}
      <div style={{position: 'absolute', left: 90, top: 300, width: 900, height: 1320, perspective: 1500}}>
        <div style={{width: '100%', height: '100%', transformOrigin: 'left center', transform: `rotateY(${-82 * o}deg)`}}>
          <svg width={900} height={1320} viewBox="0 0 900 1320">
            <defs>
              <linearGradient id="tole" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#2A2A2E" />
                <stop offset="55%" stopColor="#141416" />
                <stop offset="100%" stopColor="#1E1E22" />
              </linearGradient>
              <linearGradient id="vitre" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#3A4250" />
                <stop offset="100%" stopColor="#0E1014" />
              </linearGradient>
            </defs>
            <path d="M40 520 L180 90 Q200 40 260 40 L820 40 Q860 40 860 80 L860 1240 Q860 1290 810 1290 L80 1290 Q40 1290 40 1240 Z" fill="url(#tole)" stroke="#3A3A40" strokeWidth={6} />
            <path d="M110 500 L220 130 Q232 100 270 100 L790 100 L790 500 Z" fill="url(#vitre)" />
            <path d="M330 100 L170 500" stroke="rgba(255,255,255,0.12)" strokeWidth={40} />
            <path d="M40 560 L860 560" stroke="#55555C" strokeWidth={6} />
            <rect x={600} y={640} width={190} height={46} rx={23} fill="#3C3C42" stroke="#77777F" strokeWidth={4} />
            <path d="M40 1000 L860 1000" stroke="#232327" strokeWidth={4} />
          </svg>
        </div>
      </div>
      <AbsoluteFill style={{background: '#FFE7C4', opacity: flash}} />
    </AbsoluteFill>
  );
};

const Icone: React.FC<{i: number; couleur: string}> = ({i, couleur}) => {
  const st = {fill: 'none', stroke: couleur, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={130} height={130} viewBox="0 0 100 100">
      {i === 0 && <path d="M50 10V90M15 30L85 70M15 70L85 30M42 14L50 22L58 14M42 86L50 78L58 86" {...st} />}
      {i === 1 && (
        <>
          <path d="M12 40C34 18 66 18 88 40M24 54C40 38 60 38 76 54M36 68C44 60 56 60 64 68" {...st} />
          <circle cx={50} cy={80} r={5} fill={couleur} />
        </>
      )}
      {i === 2 && (
        <>
          <rect x={10} y={18} width={80} height={52} rx={8} {...st} />
          <path d="M36 86H64M50 70V86M46 34V56M46 34L60 30V50" {...st} />
          <circle cx={41} cy={56} r={5} fill={couleur} />
          <circle cx={55} cy={50} r={5} fill={couleur} />
        </>
      )}
    </svg>
  );
};

const Cartes: React.FC<{t: number}> = ({t}) => {
  const entree = 1 - prog(t, T.cartes[0], T.cartes[0] + 0.3);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: '#FFE7C4', opacity: entree}} />
      {X.cartes.map(([nom, sous], i) => {
        const on = t >= T.cartes[i];
        const s = on ? ressort(t, T.cartes[i], 2.2, 8) : 0;
        const eclat = on ? Math.exp(-4 * (t - T.cartes[i])) : 0;
        return (
          <div
            key={nom}
            style={{
              position: 'absolute',
              left: D.marge.cotes + 20,
              right: D.marge.cotes + 20,
              top: 420 + i * 300,
              height: 250,
              borderRadius: 30,
              background: J1.carte,
              border: `4px solid ${on ? '#EDEDED' : J1.bordure}`,
              boxShadow: on ? `0 0 ${20 + 60 * eclat}px rgba(255,255,255,${0.15 + 0.4 * eclat})` : 'none',
              transform: `scale(${0.94 + 0.06 * s})`,
              display: 'flex',
              alignItems: 'center',
              gap: 44,
              padding: '0 56px',
            }}
          >
            <div style={{opacity: on ? 1 : 0.18}}>
              <Icone i={i} couleur={J1.blanc} />
            </div>
            <div style={{opacity: on ? 1 : 0.18}}>
              <div style={titre(96, {textAlign: 'left'})}>{nom}</div>
              <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 40, color: J1.gris, marginTop: 10}}>{sous}</div>
            </div>
            {/* Interrupteur sur ON */}
            <div style={{marginLeft: 'auto', width: 110, height: 60, borderRadius: 30, background: on ? J1.rouge : '#2A2A2A', position: 'relative', boxShadow: on ? `0 0 20px rgba(225,6,0,0.5)` : 'none'}}>
              <div style={{position: 'absolute', top: 6, left: 6 + 50 * clamp(s), width: 48, height: 48, borderRadius: 24, background: J1.blanc}} />
            </div>
          </div>
        );
      })}
    </AbsoluteFill>
  );
};

const Pro: React.FC<{t: number}> = ({t}) => {
  const second = t >= T.pro;
  const [a, b] = second ? X.pro : X.premium;
  const t0 = second ? T.pro : T.premium;
  return (
    <AbsoluteFill style={{transform: secousse(t, t0, 12)}}>
      <Bloc y={820}>
        <div style={{...titre(130), ...claque(t, t0, 0.3)}}>{a}</div>
        <div style={{...titre(second ? 240 : 170, {color: second ? J1.rougeVif : J1.blanc}), marginTop: 16, ...claque(t, t0 + 0.12, 0.3)}}>{b}</div>
      </Bloc>
    </AbsoluteFill>
  );
};

const Comfort: React.FC<{t: number}> = ({t}) => {
  const fr = t >= T.jpConfort;
  return (
    <AbsoluteFill>
      {!fr ? (
        <Bloc y={820}>
          <div style={{...titre(100), ...claque(t, T.comfort, 0.2)}}>{X.comfort[0]}</div>
          <div style={{...titre(90), marginTop: 20, ...claque(t, T.comfort + 0.35, 0.25)}}>{X.comfort[1]}</div>
        </Bloc>
      ) : (
        <Bloc y={820}>
          <div style={{...titre(110), ...claque(t, T.jpConfort, 0.2)}}>{X.jpConfort[0]}</div>
          <div style={{...titre(128), marginTop: 20, ...claque(t, T.jpConfort + 0.4, 0.3)}}>
            <span style={{color: J1.rougeVif}}>{X.jpConfort[1]}</span>
            {X.jpConfort[2]}
          </div>
        </Bloc>
      )}
    </AbsoluteFill>
  );
};

const Frais: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{transform: secousse(t, T.frais, 18)}}>
    <Bloc y={760}>
      <div style={{...titre(90, {color: J1.gris}), ...claque(t, T.frais, 0.2)}}>{X.arrives}</div>
      <div style={{...titre(270), marginTop: 18, ...claque(t, T.frais + 0.12, 0.35)}}>{X.frais}</div>
    </Bloc>
    {t >= T.sueur && (
      <Bloc y={1180}>
        <div style={claque(t, T.sueur, 0.2)}>
          <Barre t={t} t0={T.sueurBarre}>
            <div style={titre(120, {color: J1.gris})}>{X.sueur}</div>
          </Barre>
        </div>
      </Bloc>
    )}
  </AbsoluteFill>
);

export const Jp6: React.FC = () => {
  const t = Math.min(useT(), D_FIN_FIXE);
  const plan =
    t < T.driver ? <Hook t={t} />
    : t < T.portiere ? <Door t={t} />
    : t < T.cartes[0] ? <Portiere t={t} />
    : t < T.premium ? <Cartes t={t} />
    : t < T.chrono ? <Pro t={t} />
    : t < T.comfort ? <ChronoJ1 t={t} t0={T.chrono} arret={T.chronoStop} haut={X.chrono[0]} bas={X.chrono[1]} note={X.chronoNote} tailleHaut={170} />
    : t < T.frais ? <Comfort t={t} />
    : t < T.fin ? <Frais t={t} />
    : <FinJ1 t={t} t0={T.fin} fige={D_FIN_FIXE} />;
  const bande = fichierOuNull(JP6.bande);
  const sousTitres = t < T.fin && (t < T.portiere || t >= T.cartes[0]);
  return (
    <AbsoluteFill style={{background: J1.fond, overflow: 'hidden'}}>
      <FondJ1 />
      {plan}
      {sousTitres && <SousTitres t={t} lignes={JP6.sousTitres} y={1480} rouge={J1.rougeVif} />}
      <Grain t={t} />
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
