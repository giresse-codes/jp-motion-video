// JP #3 « One message » — série J3 Un seul message (noir pur, iPhone qui flotte, lueurs, un mot par plan).
// Fonction pure du temps t (secondes), calée sur decembre/videos/jp-3/voix.mp3. Repères et textes : JP3 (config.ts).
import {AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import type {CSSProperties} from 'react';
import {POLICES} from '../config';
import {fichierOuNull} from '../lib/assets';
import {clamp, ease, mix, prog, ressort, useT} from '../motion/commun';
import {DECEMBRE as D, J3, JP3} from './config';
import {Bloc, BulleMessage, claque, Grain} from './commun';

const T = JP3.t;
const X = JP3.textes;
const D_FIN_FIXE = JP3.duree - 0.9;
const SORTIE_TEL = T.mots[0] - 0.1;
const logoSrc = () => fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

const lueur = (force = 1) => `0 0 ${24 * force}px ${J3.lueur}, 0 0 ${60 * force}px rgba(120,170,255,${0.25 * force})`;
const lueurRouge = (force = 1) => `0 0 ${20 * force}px rgba(255,45,31,0.85), 0 0 ${60 * force}px rgba(225,6,0,0.55)`;

const mot = (taille: number, extra?: CSSProperties): CSSProperties => ({
  fontFamily: POLICES.texte,
  fontWeight: 700,
  fontSize: taille,
  lineHeight: 1,
  letterSpacing: -taille * 0.035,
  color: J3.blanc,
  textAlign: 'center',
  whiteSpace: 'nowrap',
  textShadow: lueur(0.8),
  ...extra,
});

/** Entrée « flou → net » des phrases (style Apple). */
const net = (t: number, t0: number, dx = 0): CSSProperties => {
  const p = ease.out(prog(t, t0, t0 + 0.3));
  return {opacity: t >= t0 ? clamp(p * 1.6) : 0, filter: `blur(${(1 - p) * 14}px)`, transform: `translate(${(1 - p) * dx}px, ${(1 - p) * 18}px)`};
};

// ── iPhone et conversation (dimensions logiques 400 × 860) ──
const TL = 400;
const TH = 860;
const MSG_T = [T.envoi, T.reponse, T.client, T.confirme];
const ECRIT: [number, number][] = [
  [T.ecrit1, T.reponse],
  [T.ecrit2, T.confirme],
];

const Bulle: React.FC<{t: number; i: number}> = ({t, i}) => {
  const m = X.messages[i];
  const t0 = MSG_T[i];
  if (t < t0) return null;
  const moi = m.de === 'moi';
  const s = ressort(t, t0, 2.4, 9);
  const eclat = Math.exp(-4 * (t - t0));
  // Le premier message (« JP ») part du champ de saisie et monte avec une traînée lumineuse
  const vol = i === 0 ? 1 - ease.out(prog(t, t0, t0 + 0.38)) : 0;
  const dy = vol * 600;
  return (
    <div style={{alignSelf: moi ? 'flex-end' : 'flex-start', maxWidth: '78%', position: 'relative', transform: `translateY(${dy}px) scale(${i === 0 ? 1 : 0.7 + 0.3 * s})`, transformOrigin: moi ? 'right bottom' : 'left bottom'}}>
      {i === 0 && vol > 0.01 && (
        <div style={{position: 'absolute', right: 6, width: 54, top: '60%', height: dy * 0.9 + 20, borderRadius: 30, background: 'linear-gradient(rgba(60,230,140,0.9), rgba(60,230,140,0))', filter: 'blur(8px)', opacity: vol}} />
      )}
      <div
        style={{
          position: 'relative',
          background: moi ? J3.bulleEnvoyee : J3.bulleRecue,
          color: '#fff',
          fontFamily: POLICES.texte,
          fontWeight: 600,
          fontSize: i === 0 ? 30 : 21,
          lineHeight: 1.3,
          padding: i === 0 ? '12px 26px' : '12px 16px',
          borderRadius: 20,
          borderBottomRightRadius: moi ? 6 : 20,
          borderBottomLeftRadius: moi ? 20 : 6,
          boxShadow: `0 0 ${10 + 40 * eclat}px ${moi ? `rgba(40,220,130,${0.25 + 0.6 * eclat})` : `rgba(170,205,255,${0.15 + 0.6 * eclat})`}`,
        }}
      >
        {m.texte}
        <span style={{fontSize: 13, opacity: 0.6, marginLeft: 10}}>{moi ? '✓✓' : ''}</span>
      </div>
    </div>
  );
};

const Ecrit: React.FC<{t: number}> = ({t}) => {
  const e = ECRIT.find(([a, b]) => t >= a && t < b);
  if (!e) return null;
  return (
    <div style={{alignSelf: 'flex-start', background: J3.bulleRecue, borderRadius: 20, borderBottomLeftRadius: 6, padding: '16px 18px', display: 'flex', gap: 7}}>
      {[0, 1, 2].map((k) => (
        <div key={k} style={{width: 10, height: 10, borderRadius: 5, background: '#B9BECB', transform: `translateY(${-5 * Math.max(0, Math.sin((t - e[0]) * 9 - k * 0.9))}px)`}} />
      ))}
    </div>
  );
};

const Telephone: React.FC<{t: number}> = ({t}) => {
  const flash = Math.exp(-7 * t);
  const tape = X.saisie.slice(0, T.lettres.filter((l) => t >= l).length);
  const saisie = t < T.envoi ? tape : '';
  const curseur = t >= T.gros - 0.2 && t < T.envoi && Math.floor(t * 4) % 2 === 0;
  const envoiPulse = t >= T.lettres[1] && t < T.envoi ? 1 + 0.12 * Math.sin(t * 20) : 1;
  return (
    <div style={{width: TL, height: TH, borderRadius: 64, background: 'linear-gradient(140deg, #3A3D45, #121318 40%, #2A2C33)', padding: 12, boxShadow: '0 40px 120px rgba(0,0,0,0.9), 0 0 80px rgba(120,170,255,0.18)'}}>
      <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 52, background: J3.ecran, overflow: 'hidden', display: 'flex', flexDirection: 'column'}}>
        {/* Barre d'état + île */}
        <div style={{height: 46, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px', fontFamily: POLICES.texte, fontWeight: 600, fontSize: 16, color: '#fff'}}>
          <span>18:42</span>
          <div style={{width: 110, height: 30, borderRadius: 16, background: '#000'}} />
          <span>5G</span>
        </div>
        {/* En-tête de conversation */}
        <div style={{height: 70, display: 'flex', alignItems: 'center', gap: 12, padding: '0 18px', borderBottom: '1px solid rgba(255,255,255,0.07)', background: 'rgba(255,255,255,0.03)'}}>
          <div style={{width: 46, height: 46, borderRadius: 23, background: '#0A0A0A', border: '1px solid #333', display: 'flex', alignItems: 'center', justifyContent: 'center', overflow: 'hidden'}}>
            <Img src={logoSrc()} style={{width: 44, objectFit: 'cover', objectPosition: 'left'}} />
          </div>
          <div style={{fontFamily: POLICES.texte, color: '#fff'}}>
            <div style={{fontWeight: 700, fontSize: 19}}>{X.contact}</div>
            <div style={{fontWeight: 400, fontSize: 14, color: '#5BD68F'}}>{X.enLigne}</div>
          </div>
        </div>
        {/* Messages */}
        <div style={{flex: 1, display: 'flex', flexDirection: 'column', gap: 14, padding: '22px 16px'}}>
          {X.messages.map((_, i) => (
            <Bulle key={i} t={t} i={i} />
          ))}
          <Ecrit t={t} />
        </div>
        {/* Champ de saisie */}
        <div style={{height: 84, display: 'flex', alignItems: 'center', gap: 10, padding: '0 14px 14px'}}>
          <div style={{flex: 1, height: 50, borderRadius: 25, background: '#1A1C22', display: 'flex', alignItems: 'center', padding: '0 20px', fontFamily: POLICES.texte, fontSize: 22, fontWeight: 600, color: saisie ? '#fff' : '#666B78'}}>
            {saisie || X.champ}
            {curseur && <span style={{width: 2, height: 26, background: '#5BD68F', marginLeft: 3}} />}
          </div>
          <div style={{width: 50, height: 50, borderRadius: 25, background: J3.bulleEnvoyee, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${envoiPulse})`, boxShadow: saisie ? '0 0 24px rgba(40,220,130,0.8)' : 'none'}}>
            <svg width={22} height={22} viewBox="0 0 24 24"><path d="M3 20l18-8L3 4v6l12 2-12 2z" fill="#fff" /></svg>
          </div>
        </div>
        {/* Écran qui s'allume d'un coup */}
        <div style={{position: 'absolute', inset: 0, background: '#fff', opacity: flash}} />
        {/* Reflet sur la vitre */}
        <div style={{position: 'absolute', inset: 0, background: 'linear-gradient(120deg, rgba(255,255,255,0.10) 0%, transparent 35%)', pointerEvents: 'none'}} />
      </div>
    </div>
  );
};

const Eta: React.FC<{t: number}> = ({t}) => {
  const [a, b] = T.eta;
  if (t < a) return null;
  const s = ressort(t, a, 1.8, 7);
  const minutes = Math.round(mix(X.eta.de, X.eta.a, ease.out(prog(t, a, b))));
  const hh = String(Math.floor(minutes / 60)).padStart(2, '0');
  const mm = String(minutes % 60).padStart(2, '0');
  const point = prog(t, a + 0.2, SORTIE_TEL + 0.4);
  return (
    <div style={{position: 'absolute', left: 140, right: 140, top: 1300, transform: `translateY(${(1 - s) * 200}px) scale(${0.9 + 0.1 * s})`, opacity: clamp((t - a) * 6), background: 'rgba(20,22,30,0.72)', border: `1.5px solid ${J3.bordureVerre}`, borderRadius: 36, padding: '30px 40px', backdropFilter: 'blur(18px)', boxShadow: '0 0 60px rgba(120,170,255,0.25)'}}>
      <div style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between'}}>
        <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 104, color: J3.blanc, textShadow: lueur(1), letterSpacing: 2}}>
          {hh}:{mm}
        </div>
        <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 22px', borderRadius: 40, background: 'rgba(255,255,255,0.08)', fontFamily: POLICES.texte, fontWeight: 600, fontSize: 28, color: J3.blanc}}>
          <div style={{width: 14, height: 14, borderRadius: 7, background: '#5BD68F', boxShadow: '0 0 12px #5BD68F', opacity: 0.5 + 0.5 * Math.abs(Math.sin(t * 6))}} />
          {X.enRoute}
        </div>
      </div>
      <div style={{position: 'relative', height: 8, borderRadius: 4, background: 'rgba(255,255,255,0.12)', marginTop: 24}}>
        <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${point * 100}%`, borderRadius: 4, background: 'linear-gradient(90deg, rgba(170,205,255,0.2), #CFE2FF)'}} />
        <div style={{position: 'absolute', left: `calc(${point * 100}% - 12px)`, top: -8, width: 24, height: 24, borderRadius: 12, background: '#fff', boxShadow: lueur(1)}} />
        <div style={{position: 'absolute', right: -6, top: -10, width: 28, height: 28, borderRadius: 14, background: J3.rouge, boxShadow: lueurRouge(0.6)}} />
      </div>
    </div>
  );
};

const PlanTelephone: React.FC<{t: number}> = ({t}) => {
  const z = ease.inOut(prog(t, T.gros, T.gros + 0.45));
  const k = mix(1.2, 1.78, z);
  const sortie = ease.in(prog(t, SORTIE_TEL, SORTIE_TEL + 0.35));
  const flotte = Math.sin(t * 1.4) * 12 * (1 - z * 0.7);
  const cy = mix(1135, 1090, z) + flotte + sortie * 500;
  const ry = mix(-16, 0, z) + Math.sin(t * 0.9) * 3 * (1 - z);
  const rx = mix(8, 0, z);
  const legende = [...X.legendes].reverse().find(([a]) => t >= a);
  return (
    <AbsoluteFill style={{opacity: 1 - sortie, filter: `blur(${sortie * 16}px)`}}>
      <AbsoluteFill style={{background: `radial-gradient(circle at 50% ${cy / 19.2}%, rgba(90,130,255,0.16), transparent 55%)`}} />
      <div style={{position: 'absolute', left: 540 - TL / 2, top: cy - TH / 2, width: TL, height: TH, perspective: 1600}}>
        <div style={{transform: `scale(${k}) rotateY(${ry}deg) rotateX(${rx}deg)`, transformStyle: 'preserve-3d'}}>
          <Telephone t={t} />
        </div>
      </div>
      {/* Hook : deux écrans de 2 mots */}
      {t < T.gros + 0.2 && (
        <div style={{opacity: 1 - prog(t, T.gros, T.gros + 0.2)}}>
          <Bloc y={300}>
            <div style={{...mot(116), ...claque(t, T.oneMessage, 0.08)}}>{X.oneMessage}</div>
          </Bloc>
          <Bloc y={455}>
            <div style={{...mot(112), ...claque(t, T.uneVoiture, 0.15)}}>
              {X.uneVoiture[0]}
              <span style={{color: J3.rougeVif, textShadow: lueurRouge(1 + Math.exp(-4 * (t - T.uneVoiture)))}}>{X.uneVoiture[1]}</span>
              {X.uneVoiture[2]}
            </div>
          </Bloc>
        </div>
      )}
      {/* Une légende par plan, au-dessus de l'écran */}
      {legende && t >= T.gros + 0.15 && (
        <Bloc y={218}>
          <div key={legende[1]} style={{...mot(84), ...net(t, Math.max(legende[0], T.gros + 0.15))}}>
            {legende[1]}
          </div>
        </Bloc>
      )}
      <Eta t={t} />
    </AbsoluteFill>
  );
};

const PlanMots: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 48%, rgba(90,130,255,0.12), transparent 60%)'}} />
    {X.mots.map((m, i) => {
      const t0 = T.mots[i];
      const actif = i === T.mots.filter((x) => t >= x).length - 1;
      return (
        <Bloc key={m} y={690 + i * 220}>
          <div style={{...mot(126, {textShadow: actif ? lueur(1.3) : lueur(0.4), opacity: actif ? 1 : 0.55}), ...net(t, t0, 260)}}>{m}</div>
        </Bloc>
      );
    })}
  </AbsoluteFill>
);

const PlanFacile: React.FC<{t: number}> = ({t}) => {
  const s = ressort(t, T.unMessage, 1.6, 6);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 50%, rgba(90,130,255,0.12), transparent 60%)'}} />
      <Bloc y={500}>
        <div style={{transform: `scale(${s}) translateY(${Math.sin(t * 2) * 10}px)`}}>
          <BulleMessage taille={170} couleur="#25D366" />
        </div>
      </Bloc>
      <Bloc y={790}>
        <div style={{...mot(120), ...net(t, T.unMessage)}}>{X.unMessage}</div>
      </Bloc>
      <Bloc y={970}>
        <div style={{...mot(104), ...net(t, T.facile)}}>{X.facile[0]}</div>
      </Bloc>
      <Bloc y={1110}>
        <div style={{...mot(104), ...net(t, T.facile + 0.35)}}>
          {X.facile[1]}
          <span style={{color: J3.rougeVif, textShadow: lueurRouge(1 + Math.exp(-4 * Math.max(0, t - T.facile - 0.6)))}}>{X.facile[2]}</span>
          {X.facile[3]}
        </div>
      </Bloc>
    </AbsoluteFill>
  );
};

const Fin: React.FC<{t: number}> = ({t}) => {
  const a = (k: number) => ressort(t, T.fin + k * 0.16, 1.8, 7);
  const pulse = 0.5 + 0.5 * Math.sin((t - T.fin) * Math.PI * 2 * 1.1);
  return (
    <AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 42%, rgba(90,130,255,0.14), transparent 60%)'}} />
      <Bloc y={400}>
        <Img src={logoSrc()} style={{width: 560, transform: `scale(${0.9 + 0.1 * a(0)})`, opacity: clamp(a(0) * 1.5)}} />
      </Bloc>
      <Bloc y={730}>
        <div style={{transform: `scale(${a(1) * (1 + 0.04 * pulse)})`, background: `linear-gradient(180deg, ${J3.rougeVif}, ${J3.rouge})`, borderRadius: 999, padding: '28px 78px', boxShadow: `0 0 ${40 + 50 * pulse}px rgba(255,45,31,${0.45 + 0.35 * pulse}), inset 0 2px 0 rgba(255,255,255,0.35)`, ...mot(88, {textShadow: 'none', letterSpacing: -1})}}>
          {D.ecrisJP}
        </div>
        <div style={{...mot(48, {fontWeight: 600, color: J3.gris, textShadow: 'none', letterSpacing: 0}), marginTop: 30, opacity: clamp(a(1))}}>{X.surWhatsapp}</div>
      </Bloc>
      <Bloc y={1080}>
        <div style={{...mot(64, {color: J3.gris, textShadow: 'none'}), opacity: clamp(a(2)), transform: `translateY(${(1 - a(2)) * 60}px)`}}>{D.whatsapp.indicatif}</div>
        <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 138, color: J3.blanc, textShadow: lueur(1), marginTop: 8, whiteSpace: 'nowrap', opacity: clamp(a(3)), transform: `translateY(${(1 - a(3)) * 60}px)`}}>{D.whatsapp.numero}</div>
      </Bloc>
    </AbsoluteFill>
  );
};

export const Jp3: React.FC = () => {
  const t = Math.min(useT(), D_FIN_FIXE);
  const plan =
    t < T.mots[0] + 0.25 ? <PlanTelephone t={t} />
    : t < T.unMessage ? <PlanMots t={t} />
    : t < T.fin ? <PlanFacile t={t} />
    : <Fin t={t} />;
  const bande = fichierOuNull(JP3.bande);
  return (
    <AbsoluteFill style={{background: J3.fond, overflow: 'hidden'}}>
      {t >= T.mots[0] && t < T.mots[0] + 0.25 && <PlanMots t={t} />}
      {plan}
      <Grain t={t} opacite={0.05} />
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
