// JP #4 « Douala → Kribi, le 31 » — série J4 La route des fêtes (bleu nuit / blanc perle, carte, widgets).
// Fonction pure du temps t (secondes), calée sur decembre/videos/jp-4/voix.mp3. Repères et textes : JP4 (config.ts).
import {AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import type {CSSProperties, ReactNode} from 'react';
import {POLICES} from '../config';
import {fichierOuNull} from '../lib/assets';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {DECEMBRE as D, J4, JP4} from './config';
import {Bloc, claque, flouNet, Grain} from './commun';

const T = JP4.t;
const X = JP4.textes;
const C = JP4.carte;
const D_FIN_FIXE = JP4.duree - 0.9;
const logoSrc = () => fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

const titre = (taille: number, couleur: string = J4.blanc, extra?: CSSProperties): CSSProperties => ({
  fontFamily: POLICES.titre,
  fontWeight: 900,
  fontSize: taille,
  lineHeight: 1.02,
  letterSpacing: -taille * 0.025,
  color: couleur,
  textAlign: 'center',
  whiteSpace: 'nowrap',
  ...extra,
});

/** Mot-clé surligné dans une pilule bleu roi. */
const Pilule: React.FC<{t: number; t0: number; children: ReactNode; fond?: string}> = ({t, t0, children, fond = J4.roi}) => {
  const p = ease.outQuint(prog(t, t0, t0 + 0.35));
  return (
    <span style={{position: 'relative', display: 'inline-block', padding: '0 0.18em'}}>
      <span style={{position: 'absolute', left: 0, right: 0, top: '8%', bottom: '2%', borderRadius: '0.3em', background: fond, transform: `scaleX(${p})`, transformOrigin: 'left center'}} />
      <span style={{position: 'relative', color: J4.blanc}}>{children}</span>
    </span>
  );
};

const Fond: React.FC<{clair?: boolean}> = ({clair}) => (
  <AbsoluteFill
    style={{
      background: clair
        ? `radial-gradient(ellipse at 50% 30%, #FFFFFF 0%, ${J4.perle} 55%, #E3E7F3 100%)`
        : `radial-gradient(ellipse at 50% 35%, #142A70 0%, ${J4.nuit} 50%, ${J4.nuitProfond} 100%)`,
    }}
  />
);

// ── Carte : trajet Douala → Kribi ──
const longueurs = C.trajet.slice(1).map((p, i) => Math.hypot(p[0] - C.trajet[i][0], p[1] - C.trajet[i][1]));
const total = longueurs.reduce((a, b) => a + b, 0);
/** Point du trajet à l'avancement p ∈ [0, 1]. */
const surTrajet = (p: number): [number, number] => {
  let reste = clamp(p) * total;
  for (let i = 0; i < longueurs.length; i++) {
    if (reste <= longueurs[i] || i === longueurs.length - 1) {
      const k = clamp(reste / longueurs[i]);
      return [mix(C.trajet[i][0], C.trajet[i + 1][0], k), mix(C.trajet[i][1], C.trajet[i + 1][1], k)];
    }
    reste -= longueurs[i];
  }
  return C.kribi;
};
const avancement = (t: number) => mix(0.04, 0.38, ease.out(prog(t, 0, T.camera[0]))) + 0.62 * ease.inOut(prog(t, T.camera[0], T.camera[1] - 0.1));

const Vague: React.FC<{t: number; x: number; y: number; l: number; o: number}> = ({t, x, y, l, o}) => {
  const pts = Array.from({length: 25}, (_, i) => {
    const u = i / 24;
    return `${x + u * l},${y + Math.sin(u * Math.PI * 4 + t * 3) * 6}`;
  }).join(' ');
  return <polyline points={pts} fill="none" stroke="#9FB4FF" strokeWidth={4} strokeLinecap="round" opacity={o} />;
};

/** Décalage vertical de la carte en plan large (laisse la place au hook en haut). */
const DY = 190;

const PlanCarte: React.FC<{t: number}> = ({t}) => {
  const p = avancement(t);
  const tete = surTrajet(p);
  const z = ease.inOut(prog(t, T.camera[0], T.camera[1]));
  const s = mix(1.02 + 0.03 * prog(t, 0, T.camera[0]), 2.1, z);
  const cx = mix(540, tete[0] - 40, z);
  const cy = mix(960 - DY, tete[1] - 60, z);
  const pts = C.trajet.map((q) => q.join(',')).join(' ');
  const pin = ressort(t, T.pin, 2, 7);
  const coucher = prog(t, T.pin - 0.3, T.pin + 0.8);
  const sortieHook = prog(t, T.camera[0] - 0.1, T.camera[0] + 0.25);
  const ville = (q: [number, number], nom: string, petit = false, o = 1) => (
    <g opacity={o}>
      <circle cx={q[0]} cy={q[1]} r={petit ? 7 : 13} fill={petit ? J4.gris : J4.blanc} />
      <text x={q[0] + (petit ? 18 : 26)} y={q[1] + (petit ? 8 : 12)} fill={petit ? J4.gris : J4.blanc} fontFamily={POLICES.titre} fontWeight={800} fontSize={petit ? 26 : 38} letterSpacing={2}>
        {nom}
      </text>
    </g>
  );
  return (
    <AbsoluteFill>
      <svg width={1080} height={1920} style={{position: 'absolute'}}>
        <defs>
          <radialGradient id="coucher" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#FFB36B" stopOpacity={0.75} />
            <stop offset="45%" stopColor="#FF6F7D" stopOpacity={0.3} />
            <stop offset="100%" stopColor="#FF6F7D" stopOpacity={0} />
          </radialGradient>
          <pattern id="grille" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M60 0H0V60" fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth={2} />
          </pattern>
        </defs>
        <g transform={`translate(${540 - cx * s} ${960 - cy * s}) scale(${s})`}>
          <rect x={-600} y={-800} width={2280} height={3520} fill={J4.terre} />
          <rect x={-600} y={-800} width={2280} height={3520} fill="url(#grille)" />
          <path d={C.cote} fill={J4.ocean} stroke="rgba(159,180,255,0.35)" strokeWidth={4} />
          {[0, 1, 2].map((k) => (
            <Vague key={k} t={t + k} x={250 - k * 60} y={1300 + k * 50} l={130} o={0.25 + 0.6 * coucher} />
          ))}
          <circle cx={C.kribi[0] - 120} cy={C.kribi[1] + 40} r={260} fill="url(#coucher)" opacity={coucher} />
          {/* Trajet : trace complète discrète, puis la ligne qui se dessine */}
          <polyline points={pts} fill="none" stroke="rgba(255,255,255,0.12)" strokeWidth={10} strokeLinejoin="round" strokeLinecap="round" strokeDasharray="2 22" />
          <polyline points={pts} fill="none" stroke={J4.roiClair} strokeWidth={12} strokeLinejoin="round" strokeLinecap="round" pathLength={1} strokeDasharray={`${p} 2`} style={{filter: `drop-shadow(0 0 10px ${J4.roiClair})`}} />
          <circle cx={tete[0]} cy={tete[1]} r={16} fill={J4.blanc} style={{filter: `drop-shadow(0 0 14px ${J4.roiClair})`}} />
          {ville(C.douala, X.villes[0])}
          {ville(C.edea, X.villes[2], true, 1 - z * 0.6)}
          {ville(C.kribi, X.villes[1])}
          {/* Pin rouge sur Kribi */}
          <g transform={`translate(${C.kribi[0]} ${C.kribi[1]}) scale(${pin * 0.8})`} opacity={t >= T.pin ? 1 : 0}>
            <path d="M0 0 C-30 -40 -42 -60 -42 -82 A42 42 0 1 1 42 -82 C42 -60 30 -40 0 0Z" fill={J4.rouge} style={{filter: 'drop-shadow(0 6px 10px rgba(0,0,0,0.5))'}} />
            <circle cx={0} cy={-84} r={16} fill={J4.blanc} />
          </g>
        </g>
      </svg>
      {/* Hook */}
      <div style={{opacity: 1 - sortieHook, filter: `blur(${sortieHook * 12}px)`}}>
        <Bloc y={300}>
          <div style={titre(108)}>
            <span style={claque(t, T.douala, 0.12)}>{X.douala}</span>
            <span style={{display: 'inline-block', ...claque(t, T.kribi, 0.25)}}>{X.kribi}</span>
          </div>
        </Bloc>
        <Bloc y={445}>
          <div style={{...titre(112), ...claque(t, T.le31, 0.2)}}>{X.le31}</div>
        </Bloc>
        <Bloc y={590}>
          <div style={{...titre(104), ...claque(t, T.sansConduire, 0.2)}}>
            <Pilule t={t} t0={T.sansConduire + 0.05}>{X.sans}</Pilule>
            {X.conduire}
          </div>
        </Bloc>
        <Calendrier t={t} />
      </div>
      {t >= T.troisJours && (
        <Bloc y={300}>
          <div style={{...titre(80), ...flouNet(t, T.troisJours)}}>{X.troisJours}</div>
        </Bloc>
      )}
    </AbsoluteFill>
  );
};

/** Calendrier en verre « DÉC 31 » qui se retourne. */
const Calendrier: React.FC<{t: number}> = ({t}) => {
  if (t < T.le31) return null;
  const r = ease.outQuint(prog(t, T.le31, T.le31 + 0.55));
  return (
    <div style={{position: 'absolute', left: 90, top: 1240, width: 300, perspective: 1200}}>
      <div style={{transform: `rotateX(${(1 - r) * -110}deg)`, transformOrigin: 'top center', opacity: clamp(r * 3), borderRadius: 40, overflow: 'hidden', background: 'rgba(255,255,255,0.12)', border: '2px solid rgba(255,255,255,0.28)', backdropFilter: 'blur(16px)', boxShadow: '0 30px 60px rgba(0,0,0,0.45)'}}>
        <div style={{height: 82, background: J4.rouge, display: 'flex', alignItems: 'center', justifyContent: 'center', ...titre(48, J4.blanc, {letterSpacing: 6})}}>{X.calendrier[0]}</div>
        <div style={{height: 230, display: 'flex', alignItems: 'center', justifyContent: 'center', ...titre(170, J4.blanc)}}>{X.calendrier[1]}</div>
      </div>
    </div>
  );
};

// ── Mur de widgets (blanc perle) ──
const Icone: React.FC<{i: number; couleur: string}> = ({i, couleur}) => {
  const st = {fill: 'none', stroke: couleur, strokeWidth: 7, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const};
  return (
    <svg width={110} height={110} viewBox="0 0 100 100">
      {i === 0 && (
        <>
          <rect x={14} y={20} width={72} height={66} rx={12} {...st} />
          <path d="M14 40H86M34 12V28M66 12V28" {...st} />
        </>
      )}
      {i === 1 && (
        <>
          <circle cx={70} cy={30} r={13} {...st} />
          <path d="M8 62c10-10 20-10 30 0s20 10 30 0 16-8 24-2M8 80c10-10 20-10 30 0s20 10 30 0 16-8 24-2" {...st} />
        </>
      )}
      {i === 2 && (
        <>
          <circle cx={36} cy={34} r={13} {...st} />
          <circle cx={68} cy={38} r={11} {...st} />
          <path d="M12 84c2-18 12-28 24-28s22 10 24 28M56 84c2-14 8-22 14-22s14 8 16 22" {...st} />
        </>
      )}
      {i === 3 && (
        <>
          <circle cx={50} cy={50} r={36} {...st} />
          <circle cx={50} cy={50} r={9} {...st} />
          <path d="M16 46c14-4 54-4 68 0M50 59v27" {...st} />
        </>
      )}
    </svg>
  );
};

const PlanWidgets: React.FC<{t: number}> = ({t}) => {
  const entree = ease.out(prog(t, T.murDebut, T.murDebut + 0.4));
  const deuxieme = t >= T.widgets[3];
  return (
    <AbsoluteFill style={{opacity: entree}}>
      <Fond clair />
      <Bloc y={330}>
        {!deuxieme ? (
          <div key="a" style={{...titre(88, J4.nuit), ...flouNet(t, T.widgets[1] - 0.1)}}>{X.plageAmis}</div>
        ) : (
          <div key="b" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 10}}>
            <div style={{...titre(84, J4.nuit), ...flouNet(t, T.widgets[3])}}>{X.pasUneMinute[0]}</div>
            <div style={{...titre(92, J4.nuit), ...flouNet(t, T.widgets[3] + 0.15)}}>
              <Pilule t={t} t0={T.widgets[3] + 0.4}>{X.pasUneMinute[1]}</Pilule>
              {X.pasUneMinute[2]}
            </div>
          </div>
        )}
      </Bloc>
      <div style={{position: 'absolute', left: 80, right: 80, top: 560, display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 40, transform: `translateY(${(1 - entree) * 80}px)`}}>
        {X.widgets.map((w, i) => {
          const on = t >= T.widgets[i];
          const s = on ? ressort(t, T.widgets[i], 2.2, 8) : 0;
          const cle = i === 3;
          return (
            <div
              key={w}
              style={{
                height: 420,
                borderRadius: 48,
                background: on ? (cle ? J4.nuit : J4.blanc) : 'rgba(255,255,255,0.55)',
                border: `2px solid ${on ? 'transparent' : 'rgba(11,26,74,0.08)'}`,
                boxShadow: on ? `0 24px 60px rgba(11,26,74,${cle ? 0.35 : 0.14})` : 'none',
                transform: `scale(${0.92 + 0.08 * s})`,
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'space-between',
                padding: 40,
                position: 'relative',
              }}
            >
              <div style={{opacity: on ? 1 : 0.25}}>
                <Icone i={i} couleur={cle ? J4.blanc : J4.roi} />
              </div>
              <div style={{opacity: on ? 1 : 0.25}}>
                <div style={{...titre(72, cle ? J4.blanc : J4.nuit, {textAlign: 'left'})}}>{w}</div>
                <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 36, color: cle ? '#AFC0FF' : J4.gris, marginTop: 6}}>{X.widgetsSous[i]}</div>
              </div>
              {cle && on && <div style={{position: 'absolute', right: 36, top: 36, width: 30, height: 30, borderRadius: 15, background: J4.rougeVif, boxShadow: `0 0 20px ${J4.rouge}`, transform: `scale(${s})`}} />}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// ── La route : la voiture JP part, reste, revient ──
const PlanRoute: React.FC<{t: number}> = ({t}) => {
  const retour = t >= T.ramene;
  const entree = retour ? ease.outQuint(prog(t, T.ramene, T.ramene + 0.6)) : ease.outQuint(prog(t, T.route, T.route + 0.9));
  // Aller : la voiture (tournée vers la gauche) entre par la droite ; retour : retournée, elle entre par la gauche
  const x = retour ? mix(-1100, 0, entree) : mix(1100, 0, entree);
  const sens = retour ? -1 : 1;
  const defile = (t - T.route) * 900 * sens;
  const rebond = Math.sin(t * 18) * 2.5;
  const flou = (1 - entree) * 8;
  const trajetP = retour ? 1 - ease.inOut(prog(t, T.ramene, T.prix)) : ease.inOut(prog(t, T.route + 0.3, T.resteAvecToi));
  const texte =
    t < T.resteAvecToi ? (
      <div key="a" style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
        <div style={{...titre(76), ...flouNet(t, T.route + 0.05)}}>{X.chauffeur[0]}</div>
        <div style={{...titre(92), ...flouNet(t, T.route + 0.4)}}>
          <Pilule t={t} t0={T.route + 0.8}>{X.chauffeur[1]}</Pilule>
          {X.chauffeur[2]}
        </div>
      </div>
    ) : !retour ? (
      <div key="b" style={{...titre(96), ...flouNet(t, T.resteAvecToi)}}>{X.resteAvecToi}</div>
    ) : (
      <div key="c" style={{...titre(104), ...flouNet(t, T.ramene)}}>
        {X.ramene[0]}
        <Pilule t={t} t0={T.ramene + 0.3}>{X.ramene[1]}</Pilule>
        {X.ramene[2]}
      </div>
    );
  return (
    <AbsoluteFill>
      <Fond />
      <Bloc y={430}>{texte}</Bloc>
      {/* Lumières lointaines qui défilent (parallaxe) */}
      {Array.from({length: 14}, (_, k) => {
        const px = (((hasard(k) * 1400 + defile * 0.25) % 1400) + 1400) % 1400 - 160;
        return <div key={k} style={{position: 'absolute', left: px, top: 860 + hasard(k + 9) * 90, width: 10, height: 10, borderRadius: 5, background: k % 4 ? '#9FB4FF' : J4.or, opacity: 0.35 + 0.4 * hasard(k + 3), boxShadow: '0 0 12px #9FB4FF'}} />;
      })}
      {/* Route */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1110, height: 230, background: 'linear-gradient(#1A2F72, #10215A)', borderTop: '4px solid rgba(159,180,255,0.35)', borderBottom: '4px solid rgba(159,180,255,0.2)'}}>
        {Array.from({length: 9}, (_, k) => {
          const px = (((k * 160 + defile) % 1440) + 1440) % 1440 - 180;
          return <div key={k} style={{position: 'absolute', left: px, top: 107, width: 90, height: 14, borderRadius: 7, background: 'rgba(255,255,255,0.55)'}} />;
        })}
      </div>
      {/* Voiture */}
      <div style={{position: 'absolute', left: 540 - 400 + x, top: 830 + rebond, width: 800, transform: `scaleX(${sens})`}}>
        <Img src={staticFile(D.voiture)} style={{width: 800, display: 'block', filter: `blur(${flou}px) drop-shadow(0 26px 22px rgba(0,0,0,0.6))`}} />
      </div>
      {/* Barre de trajet Douala ↔ Kribi */}
      <div style={{position: 'absolute', left: 140, right: 140, top: 1450}}>
        <div style={{position: 'relative', height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.15)'}}>
          <div style={{position: 'absolute', left: 0, top: 0, bottom: 0, width: `${trajetP * 100}%`, borderRadius: 5, background: J4.roiClair}} />
          <div style={{position: 'absolute', left: `calc(${trajetP * 100}% - 17px)`, top: -12, width: 34, height: 34, borderRadius: 17, background: J4.blanc, boxShadow: `0 0 18px ${J4.roiClair}`}} />
          <div style={{position: 'absolute', right: -14, top: -10, width: 30, height: 30, borderRadius: 15, background: J4.rouge}} />
        </div>
        <div style={{display: 'flex', justifyContent: 'space-between', marginTop: 26, fontFamily: POLICES.titre, fontWeight: 800, fontSize: 36, color: '#C9D3FF', letterSpacing: 2}}>
          <span>{X.aller.toUpperCase()}</span>
          <span>{X.retour.toUpperCase()}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ── Prix ──
const PlanPrix: React.FC<{t: number}> = ({t}) => {
  const e = ressort(t, T.prix, 1.6, 7);
  const v = X.prix * ease.out(prog(t, T.compte[0], T.compte[1]));
  const fini = t >= T.compte[1];
  const boum = fini ? Math.exp(-8 * (t - T.compte[1])) : 0;
  return (
    <AbsoluteFill>
      <Fond clair />
      <div style={{position: 'absolute', left: 90, right: 90, top: 520, transform: `translateY(${(1 - e) * 400}px)`, opacity: clamp((t - T.prix) * 6), background: J4.blanc, borderRadius: 56, padding: '64px 50px 56px', boxShadow: '0 40px 90px rgba(11,26,74,0.18)', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
        <div style={{position: 'absolute', right: 44, top: 44, width: 30, height: 30, borderRadius: 15, background: J4.rougeVif, boxShadow: `0 0 18px ${J4.rouge}`}} />
        <div style={{...titre(66, J4.blanc), background: J4.roi, borderRadius: 999, padding: '14px 46px', ...flouNet(t, T.prix + 0.1)}}>{X.prixJours}</div>
        <div style={{...titre(62, J4.nuit), ...flouNet(t, T.voitureChauffeur)}}>{X.voitureChauffeur}</div>
        <div style={{...titre(176, J4.nuit, {letterSpacing: -4}), marginTop: 20, transform: `scale(${1 + 0.1 * boum})`, opacity: t >= T.compte[0] - 0.3 ? 1 : 0.15}}>
          {Math.round(v).toLocaleString('fr-FR').replace(/\s/g, ' ')}
        </div>
        <div style={{...titre(64, J4.roi, {letterSpacing: 6})}}>{X.devise}</div>
        <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 34, color: J4.gris, marginTop: 18, opacity: clamp(prog(t, T.compte[1], T.compte[1] + 0.3))}}>{X.carburant}</div>
      </div>
    </AbsoluteFill>
  );
};

// ── Nouvel An : étincelles ──
const Etincelles: React.FC<{t: number; t0: number}> = ({t, t0}) => (
  <>
    {Array.from({length: 46}, (_, k) => {
      const d = t - t0 - hasard(k + 40) * 0.5;
      if (d < 0) return null;
      const a = hasard(k) * Math.PI * 2;
      const v = 380 + hasard(k + 7) * 520;
      const r = v * (1 - Math.exp(-2.4 * d));
      const x = 540 + Math.cos(a) * r;
      const y = 900 + Math.sin(a) * r * 0.85 + 60 * d * d;
      const o = clamp(1.6 - d * 0.9) * (0.55 + 0.45 * Math.abs(Math.sin(t * 9 + k)));
      const s = 6 + hasard(k + 3) * 10;
      return <div key={k} style={{position: 'absolute', left: x - s / 2, top: y - s / 2, width: s, height: s, borderRadius: s, background: k % 3 ? J4.or : J4.blanc, opacity: o, boxShadow: `0 0 ${s * 2}px ${J4.or}`}} />;
    })}
  </>
);

const PlanProfites: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill>
    <Fond />
    <Etincelles t={t} t0={T.profites} />
    <Etincelles t={t} t0={T.nouvelAn + 0.3} />
    <Bloc y={820}>
      <div style={{...titre(104), ...flouNet(t, T.profites)}}>{X.profites}</div>
      <div style={{...titre(116), marginTop: 22, ...flouNet(t, T.nouvelAn)}}>
        {X.nouvelAn[0]}
        <Pilule t={t} t0={T.nouvelAn + 0.25}>{X.nouvelAn[1]}</Pilule>
        {X.nouvelAn[2]}
      </div>
    </Bloc>
  </AbsoluteFill>
);

const Fin: React.FC<{t: number}> = ({t}) => {
  const a = (k: number) => ressort(t, T.fin + k * 0.16, 1.8, 7);
  const pulse = 0.5 + 0.5 * Math.sin((t - T.fin) * Math.PI * 2 * 1.1);
  return (
    <AbsoluteFill>
      <Fond />
      <Bloc y={420}>
        <Img src={logoSrc()} style={{width: 580, transform: `scale(${0.9 + 0.1 * a(0)})`, opacity: clamp(a(0) * 1.5)}} />
      </Bloc>
      <Bloc y={760}>
        <div style={{transform: `scale(${a(1) * (1 + 0.035 * pulse)})`, background: J4.rouge, borderRadius: 999, padding: '28px 78px', boxShadow: `0 0 ${30 + 40 * pulse}px rgba(225,6,0,${0.35 + 0.3 * pulse})`, ...titre(86, J4.blanc, {letterSpacing: 0})}}>{D.ecrisJP}</div>
        <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 48, color: '#C9D3FF', marginTop: 30, opacity: clamp(a(1))}}>{X.surWhatsapp}</div>
      </Bloc>
      <Bloc y={1100}>
        <div style={{...titre(64, '#C9D3FF'), opacity: clamp(a(2)), transform: `translateY(${(1 - a(2)) * 60}px)`}}>{D.whatsapp.indicatif}</div>
        <div style={{...titre(140, J4.blanc, {letterSpacing: -2}), marginTop: 8, opacity: clamp(a(3)), transform: `translateY(${(1 - a(3)) * 60}px)`}}>{D.whatsapp.numero}</div>
      </Bloc>
    </AbsoluteFill>
  );
};

export const Jp4: React.FC = () => {
  const t = Math.min(useT(), D_FIN_FIXE);
  const plan =
    t < T.murDebut + 0.4 ? <PlanCarte t={t} />
    : t < T.route ? <PlanWidgets t={t} />
    : t < T.prix ? <PlanRoute t={t} />
    : t < T.profites ? <PlanPrix t={t} />
    : t < T.fin ? <PlanProfites t={t} />
    : <Fin t={t} />;
  const bande = fichierOuNull(JP4.bande);
  return (
    <AbsoluteFill style={{background: J4.nuit, overflow: 'hidden'}}>
      {plan}
      {t >= T.murDebut && t < T.murDebut + 0.4 && <PlanWidgets t={t} />}
      <Grain t={t} opacite={0.04} />
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
