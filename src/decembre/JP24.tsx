// JP 24 « Il est temps. » : le téléphone qui déborde, puis la nuit de fête. Durée et repères : config.ts.
import type {CSSProperties} from 'react';
import {AbsoluteFill, OffthreadVideo, Sequence, staticFile, useCurrentFrame} from 'remotion';
import {WhatsAppIcon} from '../components/WhatsAppIcon';
import {fichierOuNull} from '../lib/assets';
import {clamp, ease, hasard, LogoJP, mix, prog, ressort} from '../motion/commun';
import {DECEMBRE, JP24} from './config';
import {FondGuirlandes, GuirlandeHaut, MaisonFete, ouverture, Portiere, RouteNuit} from './decors24';

const {t: T, couleurs: C, textes: X} = JP24;
const BRUT = 'Archivo Black JP';
const FETE = 'DM Serif Display';
const UI = 'Inter';
const OMBRE_BAS = 'linear-gradient(180deg, rgba(3,8,24,0) 62%, rgba(3,8,24,0.9) 74%)';

// ── Avant : écran blanc cru ──
type Notif = {t0: number; x: number; y: number; r: number; l: number; n: number};
// Les chutes s'accélèrent. Les premières sont déjà là à l'image 0.
const DEBUT_CHUTE = -1.5;
const pile: Notif[] = Array.from({length: 27}, (_, i) => {
  const u = i / 26;
  return {
    t0: mix(DEBUT_CHUTE, 5.35, 1 - (1 - u) ** 1.55),
    x: 60 + (hasard(i * 3) - 0.5) * (60 + i * 9),
    y: 1770 - i * 66,
    r: (hasard(i * 7) - 0.5) * (3 + i * 0.75),
    l: 960,
    n: i,
  };
});
// Celles qui débordent du téléphone, par-dessus tout le cadre.
const debord: Notif[] = Array.from({length: 30}, (_, i) => ({
  // une petite averse dès l'image 0, puis le débordement
  t0: i < 2 ? -0.17 + i * 0.09 : mix(3.05, 5.75, (i / 29) ** 0.75),
  x: -330 + hasard(i * 11 + 4) * 780,
  y: 1800 - (i % 15) * 128 + hasard(i) * 40,
  r: (hasard(i * 5 + 2) - 0.5) * 34,
  l: 900,
  n: i + 40,
}));

const CarteNotif: React.FC<{d: Notif; t: number}> = ({d, t}) => {
  const p = (t - d.t0) / 0.3;
  if (p <= 0) return null;
  const y = p < 1 ? mix(d.y - 1500, d.y, p * p) : d.y - Math.abs(Math.sin((t - d.t0 - 0.3) * 13)) * 26 * Math.exp(-(t - d.t0 - 0.3) * 9);
  const tour = (t * 300 + d.n * 70) % 360;
  return (
    <div
      style={{
        position: 'absolute', left: d.x, top: y, width: d.l, height: 158, boxSizing: 'border-box', transform: `rotate(${p < 1 ? d.r * 2 * (1 - p) + d.r : d.r}deg)`,
        background: '#F3F5F7', border: '3px solid #C3CAD2', borderRadius: 40, padding: '0 34px', display: 'flex', alignItems: 'center', gap: 28,
        boxShadow: '0 16px 34px rgba(20,28,40,0.24)', fontFamily: UI, color: C.noir,
      }}
    >
      <svg width={84} height={84} viewBox="0 0 84 84">
        <circle cx={42} cy={42} r={33} stroke="#C9D0D8" strokeWidth={10} fill="none" />
        <circle cx={42} cy={42} r={33} stroke={C.noir} strokeWidth={10} fill="none" strokeLinecap="round" strokeDasharray="70 300" transform={`rotate(${tour} 42 42)`} />
      </svg>
      <div style={{flex: 1, whiteSpace: 'nowrap'}}>
        <div style={{fontSize: 49, fontWeight: 700, letterSpacing: -1}}>{X.recherche}</div>
        <div style={{fontSize: 33, color: '#5B6570', marginTop: 2}}>{X.sousRecherche[d.n % X.sousRecherche.length]}</div>
      </div>
      <div style={{fontSize: 31, color: '#5B6570', alignSelf: 'flex-start', marginTop: 28}}>{X.horloge}</div>
    </div>
  );
};

/** Mot qui claque : grand → taille normale en 4 images. */
const claque = (t: number, t0: number, k = 1.5): CSSProperties => {
  const p = ease.out(prog(t, t0, t0 + 0.13));
  return {opacity: t >= t0 ? 1 : 0, transform: `scale(${mix(k, 1, p)})`};
};

const Avant: React.FC<{t: number}> = ({t}) => {
  const recul = ease.inOut(prog(t, T.toutLeMonde - 0.16, T.toutLeMonde + 0.2));
  const avance = ease.inOut(prog(t, T.toiAussi - 0.14, T.toiAussi + 0.12));
  const echelle = mix(mix(1.0, 0.8, recul), 1.0, avance) + t * 0.004;
  const choc = Math.exp(-t * 7) + 0.8 * Math.exp(-Math.max(0, t - T.toutLeMonde) * 8) * (t > T.toutLeMonde ? 1 : 0) + prog(t, 4.9, 5.9) * 0.55;
  const f = Math.floor(t * 30);
  const sx = (hasard(f) - 0.5) * 34 * choc;
  const sy = (hasard(f + 500) - 0.5) * 34 * choc;
  const allume = t % 0.5 < 0.32;
  const mot: CSSProperties = {fontFamily: BRUT, color: C.blanc, background: C.noir, lineHeight: 1, whiteSpace: 'nowrap', padding: '16px 30px 22px', letterSpacing: -4};
  return (
    <AbsoluteFill style={{background: C.gris, overflow: 'hidden'}}>
      <AbsoluteFill style={{transform: `translate(${sx}px, ${sy}px) scale(${echelle}) rotate(${recul * (1 - avance) * -2.5}deg)`}}>
        {/* le téléphone géant */}
        <div style={{position: 'absolute', inset: '-20px 15px', background: C.noir, borderRadius: 130, boxShadow: '0 60px 120px rgba(20,30,45,0.45)'}} />
        <div style={{position: 'absolute', inset: '8px 43px', background: C.blanc, borderRadius: 104, overflow: 'hidden'}}>
          <div style={{position: 'absolute', left: 372, top: 34, width: 250, height: 66, borderRadius: 33, background: C.noir}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 316, textAlign: 'center', fontFamily: UI, fontWeight: 700, fontSize: 330, lineHeight: 1, letterSpacing: -18, color: C.noir, opacity: allume ? 1 : 0.1, transform: `scale(${1 + 0.22 * Math.exp(-t * 9)})`}}>
            {X.horloge}
          </div>
          <div style={{position: 'absolute', left: -43, top: 0, width: 1080, height: '100%'}}>
            {pile.map((d) => <CarteNotif key={d.n} d={d} t={t} />)}
          </div>
        </div>
        {debord.map((d) => <CarteNotif key={d.n} d={d} t={t} />)}
      </AbsoluteFill>
      {t < T.toutLeMonde && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', transform: `translate(${sx}px,${sy}px)`}}>
          <div style={claque(t, T.hook, 1.6)}>
            <div style={{display: 'inline-block', ...mot, fontSize: 134}}>{X.hook[0]}</div>
          </div>
          <div style={claque(t, T.hook + 0.1, 1.9)}>
            <div style={{display: 'inline-block', ...mot, fontSize: 250, padding: '6px 40px 26px', letterSpacing: -10}}>{X.hook[1]}</div>
          </div>
        </div>
      )}
      {t >= T.toutLeMonde && t < T.toiAussi - 0.03 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 560, textAlign: 'center'}}>
          {X.toutLeMonde.map((m, i) => (
            <div key={m} style={claque(t, [T.toutLeMonde, T.cherche, T.unTaxi][i])}>
              <div style={{display: 'inline-block', ...mot, fontSize: [122, 190, 214][i]}}>{m}</div>
            </div>
          ))}
        </div>
      )}
      {t >= T.toiAussi && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 620, textAlign: 'center', transform: `scale(${1 + (t - T.toiAussi) * 0.05})`}}>
          {X.toiAussi.map((m, i) => (
            <div key={m} style={claque(t, T.toiAussi + i * 0.14, 1.8)}>
              <div style={{display: 'inline-block', ...mot, fontSize: 268, padding: '4px 44px 30px', letterSpacing: -12}}>{m}</div>
            </div>
          ))}
        </div>
      )}
    </AbsoluteFill>
  );
};

const OuPas: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{background: C.blanc, alignItems: 'center', justifyContent: 'center'}}>
    {t >= T.ouPas + 0.06 && (
      <div style={{fontFamily: BRUT, fontSize: 380, lineHeight: 0.92, letterSpacing: -16, color: C.noir, textAlign: 'center', marginTop: -140}}>
        {X.ouPas.map((m) => <div key={m}>{m}</div>)}
      </div>
    )}
  </AbsoluteFill>
);

// ── Après : nuit bleue et guirlandes dorées ──
const Fete: React.FC<{t: number; lignes: readonly string[]; a: readonly number[]; taille: number; top: number; couleurs?: string[]; sortie?: number}> = ({t, lignes, a, taille, top, couleurs, sortie = 99}) => (
  <div style={{position: 'absolute', left: 60, right: 60, top, textAlign: 'center', opacity: 1 - prog(t, sortie - 0.12, sortie)}}>
    {lignes.map((m, i) => {
      const p = ease.outQuint(prog(t, a[i], a[i] + 0.38));
      return (
        <div key={m} style={{opacity: clamp(p * 1.6), transform: `translateY(${(1 - p) * 70}px)`, filter: p < 1 ? `blur(${(1 - p) * 14}px)` : undefined}}>
          <span style={{fontFamily: FETE, fontSize: taille, lineHeight: 1.02, letterSpacing: -2, whiteSpace: 'nowrap', color: couleurs?.[i] ?? C.creme, textShadow: '0 4px 26px rgba(2,6,22,0.95), 0 0 60px rgba(2,6,22,0.8)'}}>{m}</span>
        </div>
      );
    })}
  </div>
);

/** Plan Veo s'il existe dans public/, sinon la scène dessinée. */
const Plan: React.FC<{nom: string; children: React.ReactNode}> = ({nom, children}) => {
  const src = fichierOuNull(nom);
  return src ? <OffthreadVideo src={src} muted style={{width: '100%', height: '100%', objectFit: 'cover', filter: 'saturate(0.9) contrast(1.08)'}} /> : <>{children}</>;
};

const Bulle: React.FC<{t: number; a: number; moi?: boolean; children: React.ReactNode; heure: string}> = ({t, a, moi, children, heure}) => {
  const p = ressort(t, a, 1.7, 9);
  if (t < a) return null;
  return (
    <div style={{alignSelf: moi ? 'flex-end' : 'flex-start', maxWidth: 830, transform: `scale(${mix(0.6, 1, p)})`, transformOrigin: moi ? '100% 100%' : '0 100%', background: moi ? 'linear-gradient(160deg,#FFD582,#F0A93B)' : 'rgba(236,242,255,0.97)', color: '#0A1434', borderRadius: 56, borderBottomRightRadius: moi ? 14 : 56, borderBottomLeftRadius: moi ? 56 : 14, padding: '26px 42px 20px', fontFamily: UI, fontWeight: 600, fontSize: 60, lineHeight: 1.14, letterSpacing: -1.5, boxShadow: '0 24px 60px rgba(2,6,22,0.55)'}}>
      {children}
      <div style={{fontSize: 32, fontWeight: 600, opacity: 0.65, textAlign: 'right', letterSpacing: 0, marginTop: 6}}>{heure}{moi ? ' ✓✓' : ''}</div>
    </div>
  );
};

/** Un extrait de la vidéo du client, étalonné en nuit bleue. */
const Extrait: React.FC<{t: number; a: number; b: number; e: {de: number; x: string}}> = ({t, a, b, e}) => (
  <Sequence from={Math.round(a * 30)} durationInFrames={Math.round(b * 30) - Math.round(a * 30)}>
    <OffthreadVideo
      src={staticFile(JP24.plans.message)}
      muted
      trimBefore={Math.round(e.de * 30)}
      style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: `${e.x} 50%`, transform: `scale(${1.08 + (t - a) * 0.025})`, transformOrigin: '50% 100%', filter: 'brightness(1.4) contrast(1.06) saturate(0.8)'}}
    />
  </Sequence>
);

const Client: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Extrait t={t} a={T.ecrit} b={T.arrive} e={JP24.extraits.ecrit} />
    <Extrait t={t} a={T.arrive} b={T.portiere} e={JP24.extraits.leve} />
    <AbsoluteFill style={{background: '#1C44C8', opacity: 0.3, mixBlendMode: 'soft-light'}} />
    <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(3,8,24,0.55) 0%, rgba(3,8,24,0) 22%, rgba(3,8,24,0) 54%, rgba(3,8,24,0.62) 80%)'}} />
    <GuirlandeHaut t={t} />
  </AbsoluteFill>
);

const Conversation: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <div style={{position: 'absolute', left: 60, right: 60, top: 1010, display: 'flex', flexDirection: 'column', gap: 24, transform: `scale(${1 + (t - T.chat) * 0.018})`}}>
      <Bulle t={t} a={T.chat - 1} moi heure="19:04">{X.demande}</Bulle>
      <Bulle t={t} a={T.chat + 0.13} heure="19:58">{X.devant}</Bulle>
      <Bulle t={t} a={T.arrive} moi heure="19:58">{X.arrive}</Bulle>
    </div>
  </AbsoluteFill>
);

const ScenePortiere: React.FC<{t: number}> = ({t}) => {
  const o = ouverture(t, T.aLheure - 0.25, T.aLheure + 0.75);
  const zoom = t < T.prixAvant - 0.04 ? 1.1 + (t - T.portiere) * 0.02 : 1.32 + (t - T.prixAvant) * 0.05;
  const mots = [[X.habille, T.habille, T.aLheure], [X.aLheure, T.aLheure, T.prixAvant]] as const;
  return (
    <AbsoluteFill>
      <Plan nom={JP24.plans.p3}><Portiere t={t} o={o} zoom={zoom} /></Plan>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(3,8,24,0.85) 8%, rgba(3,8,24,0) 42%)'}} />
      {mots.map(([l, a, b]) => t >= a && t < b && <Fete key={a} t={t} lignes={l} a={[a]} taille={218} top={310} />)}
      {t >= T.prixAvant && <Fete t={t} lignes={X.prixAvant} a={[T.prixAvant, T.prixAvant + 0.32]} taille={196} top={290} couleurs={[C.creme, C.or]} />}
    </AbsoluteFill>
  );
};

const CartePrix: React.FC<{t: number; a: number; p: {nom: string; montant: string; unite: string}; cote: number}> = ({t, a, p, cote}) => {
  const e = ease.outQuint(prog(t, a, a + 0.45));
  return (
    <div style={{width: 460, transform: `translateX(${(1 - e) * 500 * cote}px) rotate(${(1 - e) * 10 * cote}deg)`, opacity: clamp(e * 2), background: 'linear-gradient(170deg,#132A70,#081440)', border: `3px solid ${C.or}`, borderRadius: 44, padding: '40px 20px 44px', boxSizing: 'border-box', textAlign: 'center', boxShadow: '0 30px 70px rgba(2,6,22,0.7), 0 0 60px rgba(255,198,92,0.22)'}}>
      <div style={{fontFamily: FETE, fontSize: 82, color: C.creme, lineHeight: 1}}>{p.nom}</div>
      <div style={{fontFamily: UI, fontWeight: 700, fontSize: 142, letterSpacing: -7, color: C.or, lineHeight: 1.2, whiteSpace: 'nowrap'}}>{p.montant}</div>
      <div style={{fontFamily: UI, fontWeight: 600, fontSize: 44, color: C.creme}}>{p.unite}</div>
    </div>
  );
};

const Tarifs: React.FC<{t: number}> = ({t}) => {
  const a = [T.rapide, T.sur, T.confortable];
  const i = t >= a[2] ? 2 : t >= a[1] ? 1 : 0;
  return (
    <AbsoluteFill>
      <FondGuirlandes t={t} />
      {t >= a[i] && <Fete t={t} lignes={[X.slogan[i]]} a={[a[i]]} taille={[250, 290, 164][i]} top={[470, 445, 505][i]} />}
      <div style={{position: 'absolute', left: 60, right: 60, top: 850, display: 'flex', justifyContent: 'space-between', transform: `scale(${1 + (t - T.tarifs) * 0.008})`}}>
        <CartePrix t={t} a={T.tarifs + 0.02} p={DECEMBRE.prix.eco} cote={-1} />
        <CartePrix t={t} a={T.tarifs + 0.14} p={DECEMBRE.prix.confort} cote={1} />
      </div>
    </AbsoluteFill>
  );
};

const Fin: React.FC<{t: number}> = ({t}) => {
  const p = ressort(t, T.logo - 0.08, 1.4, 8);
  const monteLogo = ease.inOut(prog(t, T.ecrivez - 0.3, T.ecrivez + 0.15));
  const num = ease.outQuint(prog(t, T.ecrivez + 0.55, T.ecrivez + 1));
  // Le numéro s'allume au rythme de la voix : 655 · 39 · 40 · 28
  const c = T.chiffres;
  const allume = (seuil: number): CSSProperties => {
    const e = prog(t, seuil, seuil + 0.15);
    return {color: e > 0 ? C.or : C.blanc, textShadow: e > 0 ? '0 0 46px rgba(255,190,80,0.6)' : 'none'};
  };
  const chiffre: CSSProperties = {fontFamily: UI, fontWeight: 700, fontSize: 250, letterSpacing: -12, lineHeight: 0.98, whiteSpace: 'nowrap'};
  return (
    <AbsoluteFill style={{background: C.nuitProfonde}}>
      <AbsoluteFill style={{opacity: 0.8}}><FondGuirlandes t={t} densite={0.6} /></AbsoluteFill>
      <AbsoluteFill style={{background: 'radial-gradient(75% 55% at 50% 48%, rgba(3,8,24,0.96) 40%, rgba(3,8,24,0) 100%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: mix(760, 370, monteLogo), display: 'flex', justifyContent: 'center', transform: `scale(${mix(0.6, 1, p) * mix(1.08, 0.9, monteLogo)})`, opacity: clamp(p * 2)}}>
        <LogoJP largeur={860} />
      </div>
      {t >= T.ecrivez && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 700, display: 'flex', justifyContent: 'center', alignItems: 'center', gap: 34}}>
          <div style={{transform: `scale(${ressort(t, T.ecrivez, 1.8, 8)})`}}><WhatsAppIcon taille={150} /></div>
          <div>
            {X.ecrivez.map((m, i) => {
              const e = ease.outQuint(prog(t, T.ecrivez + i * 0.25, T.ecrivez + i * 0.25 + 0.35));
              return <div key={m} style={{fontFamily: FETE, fontSize: 104, lineHeight: 1.04, color: C.creme, opacity: e, transform: `translateX(${(1 - e) * 60}px)`, whiteSpace: 'nowrap'}}>{m}</div>;
            })}
          </div>
        </div>
      )}
      <div style={{position: 'absolute', left: 0, right: 0, top: 985, textAlign: 'center', opacity: num, transform: `translateY(${(1 - num) * 80}px)`}}>
        <div style={{fontFamily: UI, fontWeight: 700, fontSize: 112, color: C.blanc, letterSpacing: -2, lineHeight: 1.1}}>{DECEMBRE.indicatif}</div>
        <div style={{...chiffre, ...allume(c[0])}}>{DECEMBRE.numero.slice(0, 3)}</div>
        <div style={chiffre}>
          <span style={allume(c[1])}>{DECEMBRE.numero.slice(4, 6)}</span>
          <span style={allume(c[2])}>{DECEMBRE.numero.slice(6, 7)}</span>
          <span style={{...allume(c[2]), marginLeft: 48}}>{DECEMBRE.numero.slice(8, 9)}</span>
          <span style={allume(c[3])}>{DECEMBRE.numero.slice(9)}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const JPDec24: React.FC = () => {
  // La dernière image reste fixe.
  const t = Math.min(useCurrentFrame() / 30, JP24.duree - JP24.figeFin);
  const flash = t >= T.nuit ? 1 - ease.out(prog(t, T.nuit, T.nuit + 0.4)) : 0;
  const coupe = [T.ecrit, T.portiere, T.fete, T.route, T.tarifs, T.fin].reduce((m, a) => (t >= a ? Math.max(m, 0.5 * (1 - prog(t, a, a + 0.22))) : m), 0);
  const nuit = t >= T.nuit;
  return (
    <AbsoluteFill style={{background: C.nuitProfonde}}>
      {t < T.ouPas ? <Avant t={t} />
        : t < T.nuit ? <OuPas t={t} />
        : t < T.ecrit ? (
          <AbsoluteFill>
            <AbsoluteFill style={{transform: `scale(${mix(1.25, 1, ease.outQuint(prog(t, T.nuit, T.nuit + 0.7)))})`}}>
              <Plan nom={JP24.plans.p6}><RouteNuit t={t} /></Plan>
            </AbsoluteFill>
            <AbsoluteFill style={{background: OMBRE_BAS}} />
            <Fete t={t} lignes={X.unMessage} a={[T.unMessage, T.aJP]} taille={170} top={1310} couleurs={[C.creme, C.or]} />
          </AbsoluteFill>
        )
        : t < T.portiere ? (
          <AbsoluteFill>
            <Client t={t} />
            {t < T.chat ? <Fete t={t} lignes={X.unMessage} a={[T.unMessage, T.aJP]} taille={170} top={1310} couleurs={[C.creme, C.or]} /> : <Conversation t={t} />}
          </AbsoluteFill>
        )
        : t < T.fete ? <ScenePortiere t={t} />
        : t < T.route ? (
          <AbsoluteFill>
            <MaisonFete t={t - T.fete} />
            <Fete t={t} lignes={X.vaFeter} a={[T.vaFeter, T.vaFeter + 0.38]} taille={240} top={360} couleurs={[C.creme, C.or]} />
          </AbsoluteFill>
        )
        : t < T.tarifs ? (
          <AbsoluteFill>
            <RouteNuit t={t} vue={2} />
            <AbsoluteFill style={{background: OMBRE_BAS}} />
            <Fete t={t} lignes={X.onSoccupe} a={[T.onSoccupe, T.onSoccupe + 0.4]} taille={176} top={1330} couleurs={[C.creme, C.or]} />
          </AbsoluteFill>
        )
        : t < T.fin ? <Tarifs t={t} />
        : <Fin t={t} />}
      <AbsoluteFill style={{background: '#FFE3A6', opacity: coupe * 0.7}} />
      <AbsoluteFill style={{background: C.blanc, opacity: flash}} />
      {/* petit logo dès l'image 0 (absent du flash, remplacé par le grand à la fin) */}
      {(t < T.ouPas || nuit) && t < T.fin && (
        <LogoJP largeur={290} pastille={!nuit} style={{position: 'absolute', top: 150, right: 60, opacity: nuit ? 0.8 : 0.85}} />
      )}
    </AbsoluteFill>
  );
};
