// JP #5 « I made an ad… with code » — série J5 Vu de l'écran (POV : écran d'ordinateur dans une pièce sombre), en anglais.
// Fiche : decembre/fiches/5.md. Repères et textes : JP5 dans ./config. Bande-son : decembre/scripts/sons.py 5.
import {AbsoluteFill, Audio, staticFile, useCurrentFrame} from 'remotion';
import type {CSSProperties, ReactNode} from 'react';
import {fichierOuNull} from '../lib/assets';
import {ressort} from '../motion/commun';
import {DEC, fcfa, JP5, POLICES_DEC as P, PRIX_DEC} from './config';
import {
  BalayageVoiture,
  clamp,
  ease,
  Finition,
  flashCoupe,
  hasard,
  LogoDec,
  mix,
  NumeroVoix,
  PiluleJP,
  plein,
  prog,
  SurTitre,
  TitreJ2,
  VoitureJP,
  zoomEntree,
} from './commun';

const C = JP5.coupes;
const H = DEC.hauteur;
// Écran du moniteur dans la pièce (pixels de la vidéo) ; son contenu est dessiné en 1920 × 1080 puis réduit.
const ECRAN = {x: 90, y: 520, l: 900, h: 506};
const ECHELLE = ECRAN.l / 1920;
const CENTRE_ECRAN = {x: ECRAN.x + ECRAN.l / 2, y: ECRAN.y + ECRAN.h / 2};

// ── Coloration du code (thème sombre générique) ──
const COULEURS_CODE = {mot: '#ff7b72', chaine: '#a5d6ff', balise: '#7ee787', nombre: '#79c0ff', commentaire: '#8b949e', texte: '#e6edf3'};
const MOTS = /^(import|from|export|const|return|=>)$/;
const LigneCode: React.FC<{txt: string; taille: number}> = ({txt, taille}) => {
  if (txt.trim().startsWith('//')) return <span style={{color: COULEURS_CODE.commentaire, fontStyle: 'italic'}}>{txt}</span>;
  const morceaux = txt.split(/("[^"]*"|'[^']*'|<\/?[A-Za-z]+|\/>|\b\d+(?:\.\d+)?\b|=>|\b[a-z]+\b)/g);
  return (
    <span style={{fontSize: taille}}>
      {morceaux.map((m, i) => {
        let c: string = COULEURS_CODE.texte;
        if (/^["']/.test(m)) c = COULEURS_CODE.chaine;
        else if (/^<|^\/>/.test(m)) c = COULEURS_CODE.balise;
        else if (/^\d/.test(m)) c = COULEURS_CODE.nombre;
        else if (MOTS.test(m)) c = COULEURS_CODE.mot;
        return (
          <span key={i} style={{color: c}}>
            {m}
          </span>
        );
      })}
    </span>
  );
};

/** Éditeur de code qui défile ; `efface` 0 → 1 : les lignes se replient une à une puis l'écran blanchit. */
const EcranCode: React.FC<{t: number; vitesse: number; efface?: number}> = ({t, vitesse, efface = 0}) => {
  const lh = 58;
  const decal = t * vitesse;
  const premier = Math.floor(decal / lh);
  const lignes = JP5.code;
  return (
    <div style={{...plein, background: '#0d1117', fontFamily: P.mono, overflow: 'hidden'}}>
      <div style={{position: 'absolute', left: 0, right: 0, top: 0, height: 64, background: '#161b22', display: 'flex', alignItems: 'center', gap: 14, paddingLeft: 24}}>
        {['#ff5f56', '#ffbd2e', '#27c93f'].map((c) => (
          <div key={c} style={{width: 18, height: 18, borderRadius: 9, background: c}} />
        ))}
        <div style={{marginLeft: 30, padding: '10px 26px', background: '#0d1117', color: '#e6edf3', fontSize: 26, borderRadius: '8px 8px 0 0', marginTop: 14}}>Pub.tsx</div>
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 64, bottom: 0, overflow: 'hidden'}}>
        {Array.from({length: 20}, (_, k) => {
          const n = premier + k;
          const y = n * lh - decal + 20;
          const repli = clamp((efface * 1.6 - k / 20) * 4);
          return (
            <div key={n} style={{position: 'absolute', left: 0, top: y, height: lh, display: 'flex', alignItems: 'center', whiteSpace: 'pre', transform: `scaleY(${1 - repli})`, opacity: 1 - repli}}>
              <div style={{width: 110, textAlign: 'right', color: '#484f58', fontSize: 30, paddingRight: 30}}>{n + 1}</div>
              <LigneCode txt={lignes[n % lignes.length]} taille={34} />
            </div>
          );
        })}
      </div>
      <div style={{...plein, background: '#e9f0ff', opacity: clamp((efface - 0.6) / 0.25) * (1 - clamp((efface - 0.85) / 0.15))}} />
    </div>
  );
};

/** La pub JP qui joue sur l'écran : voiture qui glisse, slogan en majuscules. */
const EcranPub: React.FC<{t: number; terne?: number}> = ({t, terne = 0}) => {
  const dt = t - C.pub;
  const x = mix(1950, 760, ease.outQuint(prog(dt, 0.05, 1.0)));
  return (
    <div style={{...plein, background: '#0A0A0A', overflow: 'hidden', filter: `brightness(${1 - terne * 0.55})`}}>
      <div style={{...plein, background: 'radial-gradient(ellipse 60% 70% at 70% 60%, rgba(225,6,0,0.22), transparent 70%)'}} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 820, height: 4, background: 'linear-gradient(90deg, transparent, rgba(255,45,31,0.7), transparent)'}} />
      <VoitureJP largeur={1100} reflet={0.25} style={{left: x, top: 330}}>
        <BalayageVoiture largeur={1100} p={prog(dt, 1.0, 1.8)} />
      </VoitureJP>
      <div style={{position: 'absolute', left: 110, top: 150, display: 'flex', flexDirection: 'column'}}>
        {JP5.slogan.map((m) => {
          const p = ease.outQuint(prog(t, m.t, m.t + 0.3));
          return (
            <div key={m.txt} style={{fontFamily: P.condensee, fontSize: 170, lineHeight: 1.04, color: 'accent' in m ? DEC.rougeNeon : DEC.blanc, opacity: clamp(p * 1.5), transform: `translateX(${(1 - p) * -80}px)`, filter: `blur(${(1 - p) * 10}px)`}}>
              {m.txt}
            </div>
          );
        })}
      </div>
    </div>
  );
};

/** Lecteur vidéo : vignette de la pub, gros bouton ▶, curseur qui vient cliquer. */
const EcranLecteur: React.FC<{t: number}> = ({t}) => {
  const {clic} = JP5.resultat;
  const pc = ease.inOut(prog(t, C.resultat, clic));
  const lance = prog(t, clic, clic + 0.25);
  const cx = mix(1650, 960, pc);
  const cy = mix(980, 560, pc);
  const ripple = prog(t, clic, clic + 0.45);
  return (
    <div style={{...plein, background: '#0A0A0A'}}>
      <div style={{...plein, background: 'radial-gradient(ellipse 60% 60% at 50% 50%, rgba(225,6,0,0.25), transparent 70%)'}} />
      <div style={{position: 'absolute', left: 560, top: 380, opacity: mix(0.35, 1, lance)}}>
        <LogoDec largeur={800} />
      </div>
      <div style={{position: 'absolute', left: 960 - 110, top: 540 - 110, width: 220, height: 220, borderRadius: 110, background: 'rgba(255,255,255,0.14)', border: '4px solid rgba(255,255,255,0.8)', display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: 1 - lance, transform: `scale(${1 - 0.15 * lance})`}}>
        <svg width="90" height="90" viewBox="0 0 24 24">
          <path d="M7 4l13 8-13 8z" fill="#fff" />
        </svg>
      </div>
      <div style={{position: 'absolute', left: 960 - 160 * ripple, top: 540 - 160 * ripple, width: 320 * ripple, height: 320 * ripple, borderRadius: '50%', border: '6px solid #fff', opacity: ripple > 0 ? 1 - ripple : 0}} />
      <div style={{position: 'absolute', left: 80, right: 80, bottom: 60, height: 10, borderRadius: 5, background: 'rgba(255,255,255,0.2)'}}>
        <div style={{width: `${lance * 6}%`, height: '100%', borderRadius: 5, background: DEC.rouge}} />
      </div>
      <svg width="70" height="90" viewBox="0 0 14 18" style={{position: 'absolute', left: cx, top: cy, transform: `scale(${t >= clic && t < clic + 0.12 ? 0.85 : 1})`}}>
        <path d="M1 1v14l4-4 3 6 2-1-3-6h6z" fill="#fff" stroke="#000" strokeWidth="1" />
      </svg>
    </div>
  );
};

// ── La pièce sombre vue en POV, avec le moniteur ──
const Piece: React.FC<{t: number; s: number; dy: number; ecran: ReactNode; frappe?: boolean}> = ({t, s, dy, ecran, frappe}) => {
  const tremble = {x: Math.sin(t * 1.3) * 3 + Math.sin(t * 2.9) * 1.5, y: Math.cos(t * 1.1) * 2.5};
  return (
    <div style={{...plein, background: '#030409', transform: `translate(${tremble.x}px, ${dy + tremble.y}px) scale(${s})`, transformOrigin: `${CENTRE_ECRAN.x}px ${CENTRE_ECRAN.y}px`}}>
      <div style={{...plein, background: 'radial-gradient(ellipse 75% 40% at 50% 40%, rgba(60,110,255,0.22), transparent 70%)'}} />
      {/* Étagère et plante en ombre chinoise */}
      <div style={{position: 'absolute', left: -40, top: 300, width: 260, height: 14, background: '#0b0e16'}} />
      <div style={{position: 'absolute', left: 40, top: 220, width: 70, height: 80, borderRadius: '10px 10px 4px 4px', background: '#0b0e16'}} />
      <div style={{position: 'absolute', left: 30, top: 150, width: 90, height: 90, borderRadius: '50% 50% 10% 50%', background: '#0a0d14', transform: 'rotate(-20deg)'}} />
      {/* Moniteur */}
      <div style={{position: 'absolute', left: ECRAN.x - 20, top: ECRAN.y - 20, width: ECRAN.l + 40, height: ECRAN.h + 40, borderRadius: 18, background: '#0b0d12', border: '2px solid #1b1f2a', boxShadow: '0 0 140px rgba(80,140,255,0.35)'}} />
      <div style={{position: 'absolute', left: ECRAN.x, top: ECRAN.y, width: ECRAN.l, height: ECRAN.h, overflow: 'hidden', borderRadius: 4, background: '#000'}}>
        <div style={{position: 'absolute', left: 0, top: 0, width: 1920, height: 1080, transform: `scale(${ECHELLE})`, transformOrigin: '0 0'}}>{ecran}</div>
        <div style={{...plein, background: 'linear-gradient(125deg, rgba(255,255,255,0.07), transparent 35%)'}} />
      </div>
      <div style={{position: 'absolute', left: 500, top: ECRAN.y + ECRAN.h + 20, width: 80, height: 170, background: 'linear-gradient(#11141c, #07090e)'}} />
      <div style={{position: 'absolute', left: 380, top: ECRAN.y + ECRAN.h + 180, width: 320, height: 26, borderRadius: '50%', background: '#0d1018'}} />
      {/* Bureau, reflet bleu de l'écran */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1220, bottom: 0, background: 'linear-gradient(#0a0d15, #040509)'}} />
      <div style={{position: 'absolute', left: 140, top: 1240, width: 800, height: 160, borderRadius: '50%', background: 'rgba(80,130,255,0.22)', filter: 'blur(40px)'}} />
      {/* Clavier en perspective, bord visible en bas */}
      <div style={{position: 'absolute', left: 40, top: 1440, width: 1000, height: 560, transform: 'perspective(900px) rotateX(52deg)', transformOrigin: '50% 0', background: '#0d1018', borderRadius: 24, padding: 24, display: 'grid', gridTemplateColumns: 'repeat(14, 1fr)', gap: 10}}>
        {Array.from({length: 70}, (_, i) => {
          const appuie = frappe && hasard(i * 3.1 + Math.floor(t * 14)) > 0.93;
          return <div key={i} style={{borderRadius: 8, background: appuie ? '#3a4a78' : '#171b26', boxShadow: `inset 0 3px 0 rgba(120,160,255,${appuie ? 0.5 : 0.12})`}} />;
        })}
      </div>
    </div>
  );
};

/** Caption blanche fixe en haut (format créateur), avec emoji. */
const Caption: React.FC = () => (
  <div style={{position: 'absolute', left: 70, right: 70, top: 175, textAlign: 'center', fontFamily: P.createur, fontWeight: 800, fontSize: 60, lineHeight: 1.2, color: '#fff', textShadow: '0 0 4px #000, 0 3px 10px rgba(0,0,0,0.9), 2px 2px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000'}}>
    {JP5.caption.txt} <span style={{fontFamily: 'Noto Color Emoji', textShadow: 'none'}}>{JP5.caption.emoji}</span>
  </div>
);

/** Mots tapés en police mono avec curseur rouge. */
const Tape: React.FC<{txt: string; dt: number; taille?: number}> = ({txt, dt, taille = 128}) => {
  const n = Math.min(txt.length, Math.floor(dt * 22) + 1);
  const curseur = Math.floor(dt * 3) % 2 === 0 || n < txt.length;
  return (
    <div style={{fontFamily: P.mono, fontWeight: 700, fontSize: taille, color: '#fff', whiteSpace: 'pre', textShadow: '0 6px 30px rgba(0,0,0,0.8)'}}>
      {txt.slice(0, n)}
      <span style={{display: 'inline-block', width: taille * 0.55, height: taille * 0.9, verticalAlign: 'middle', marginLeft: 8, background: DEC.rouge, opacity: curseur ? 1 : 0}} />
    </div>
  );
};

// ── Plans ──
const PlanCode: React.FC<{t: number}> = ({t}) => {
  const efface = prog(t, C.pub - 0.35, C.pub);
  return <Piece t={t} s={mix(1, 1.06, ease.inOut(prog(t, 0, C.pub)))} dy={0} frappe ecran={<EcranCode t={t} vitesse={900 - 500 * prog(t, 0, C.pub)} efface={efface} />} />;
};

const PlanPub: React.FC<{t: number}> = ({t}) => {
  const k = ease.inOut(prog(t, 4.3, C.split));
  const mots = JP5.tapes;
  const i = mots.reduce((acc, m, j) => (t >= m.t ? j : acc), -1);
  return (
    <AbsoluteFill>
      <Piece t={t} s={mix(1.06, 1.24, k) * zoomEntree(t - C.pub, 0.04)} dy={mix(0, 70, k)} ecran={<EcranPub t={t} />} />
      <div style={{...plein, background: 'linear-gradient(transparent 58%, rgba(0,0,0,0.75) 66%, rgba(0,0,0,0.75) 82%, transparent 92%)'}} />
      {i >= 0 ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1300, display: 'flex', justifyContent: 'center'}}>
          <Tape key={i} txt={mots[i].txt} dt={t - mots[i].t} />
        </div>
      ) : null}
    </AbsoluteFill>
  );
};

/** Aperçu de ce que produit chaque ligne de code. */
const Apercu: React.FC<{i: number; dt: number}> = ({i, dt}) => {
  if (i === 0) {
    const p = ease.back(prog(dt, 0.25, 0.55), 2.2);
    return (
      <div style={{...plein, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <div style={{fontFamily: P.condensee, fontSize: 240, color: '#fff', transform: `scale(${p})`, opacity: clamp(p * 2)}}>{JP5.slogan[0].txt}</div>
      </div>
    );
  }
  if (i === 1)
    return (
      <div style={{...plein, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
        <VoitureJP largeur={760} reflet={0.2} style={{left: 100, top: 90}}>
          <BalayageVoiture largeur={760} p={prog(dt, 0.25, 0.75)} />
        </VoitureJP>
      </div>
    );
  const y = (1 - ressort(dt, 0.25, 2.2, 5)) * -110;
  return (
    <div style={{...plein, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
      <div style={{transform: `translateY(${y}px)`, padding: '34px 56px', borderRadius: 30, background: 'linear-gradient(160deg, rgba(255,255,255,0.16), rgba(255,255,255,0.05))', border: '2px solid rgba(255,255,255,0.25)', textAlign: 'center'}}>
        <div style={{fontFamily: P.etroite, fontWeight: 700, fontSize: 46, letterSpacing: 10, color: 'rgba(255,255,255,0.8)'}}>CONFORT</div>
        <div style={{fontFamily: P.condensee, fontSize: 120, color: '#fff', lineHeight: 1.05}}>
          {fcfa(PRIX_DEC.confortHeure)} <span style={{color: DEC.rougeNeon, fontSize: 60}}>FCFA/H</span>
        </div>
      </div>
    </div>
  );
};

const Etiquette: React.FC<{txt: string; style?: CSSProperties}> = ({txt, style}) => (
  <div style={{position: 'absolute', fontFamily: P.etroite, fontWeight: 700, fontSize: 30, letterSpacing: 8, color: 'rgba(255,255,255,0.65)', ...style}}>{txt}</div>
);

const PlanSplit: React.FC<{t: number}> = ({t}) => {
  const L = JP5.ligneParLigne;
  const etapes = JP5.split;
  const i = etapes.reduce((acc, e, j) => (t >= e.t - 0.05 ? j : acc), 0);
  const deplie = ease.inOut(prog(t, L.t - 0.1, L.t + 0.35));
  const hautCode = mix(480, 1100, deplie);
  return (
    <AbsoluteFill style={{background: '#06080d', transform: `scale(${zoomEntree(t - C.split)})`}}>
      {/* Panneau code */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 410, height: hautCode, borderRadius: 28, background: '#0d1117', border: '2px solid #1f2633', overflow: 'hidden', fontFamily: P.mono}}>
        <Etiquette txt="CODE" style={{left: 34, top: 24}} />
        {deplie < 1
          ? etapes.map((e, j) => {
              if (t < e.t - 0.05) return null;
              const n = Math.min(e.code.length, Math.floor((t - e.t + 0.05) * 40));
              return (
                <div key={j} style={{position: 'absolute', left: 34, top: 100 + j * 120, display: 'flex', alignItems: 'center', whiteSpace: 'pre', opacity: (j === i ? 1 : 0.4) * (1 - deplie)}}>
                  <span style={{color: '#484f58', fontSize: 34, width: 60}}>{j + 1}</span>
                  <LigneCode txt={e.code.slice(0, n)} taille={46} />
                  {j === i ? <span style={{display: 'inline-block', width: 24, height: 50, marginLeft: 6, background: DEC.rouge, opacity: Math.floor(t * 3) % 2 ? 0.2 : 1}} /> : null}
                </div>
              );
            })
          : null}
        {deplie > 0 ? (
          <div style={{position: 'absolute', inset: 0, opacity: deplie}}>
            <EcranCode t={t * 2.2} vitesse={1300} />
            <div style={{position: 'absolute', right: 30, top: 90, fontFamily: P.mono, fontWeight: 700, fontSize: 40, color: DEC.rougeNeon, background: 'rgba(0,0,0,0.6)', padding: '8px 18px', borderRadius: 10}}>
              {`line ${Math.round(mix(1, L.lignes, ease.out(prog(t, L.t, C.resultat))))}`}
            </div>
          </div>
        ) : null}
      </div>
      {/* Panneau résultat */}
      <div style={{position: 'absolute', left: 60, right: 60, top: 980, height: 540, borderRadius: 28, background: '#0A0A0A', border: '2px solid #1f2633', overflow: 'hidden', opacity: 1 - deplie, transform: `translateY(${deplie * 200}px)`}}>
        <div style={{...plein, background: 'radial-gradient(ellipse at 50% 60%, rgba(225,6,0,0.18), transparent 70%)'}} />
        <Etiquette txt={`RESULT · ${etapes[i].mot}`} style={{left: 34, top: 24}} />
        <Apercu key={i} i={i} dt={t - etapes[i].t} />
      </div>
      {/* Flèche code → résultat */}
      <svg width="80" height="80" viewBox="0 0 24 24" style={{position: 'absolute', left: 500, top: 893, opacity: 1 - deplie}}>
        <path d="M12 3v16M5 12l7 7 7-7" stroke={DEC.rougeNeon} strokeWidth="3" fill="none" strokeLinecap="round" />
      </svg>
      {t >= L.t ? (
        <>
          <div style={{...plein, background: 'linear-gradient(transparent 55%, rgba(0,0,0,0.8) 65%, rgba(0,0,0,0.8) 80%, transparent 90%)'}} />
          <div style={{position: 'absolute', left: 0, right: 0, top: 1330, display: 'flex', justifyContent: 'center'}}>
            <TitreJ2 lignes={[L.txt]} dt={t - L.t} taille={170} souligne={0} />
          </div>
        </>
      ) : null}
    </AbsoluteFill>
  );
};

const PlanResultat: React.FC<{t: number}> = ({t}) => {
  const {plonge} = JP5.resultat;
  const k = ease.in(prog(t, plonge, C.plein));
  const s = mix(1, 1.05, prog(t, C.resultat, plonge)) * mix(1, 3.9, k);
  const dy = mix(0, H / 2 - CENTRE_ECRAN.y, k);
  return <Piece t={t} s={s} dy={dy} ecran={<EcranLecteur t={t} />} />;
};

const PlanPlein: React.FC<{t: number}> = ({t}) => {
  const pl = JP5.plein;
  const dt = t - C.plein;
  const pLogo = ease.outQuint(prog(dt, 0, 0.5));
  const sweep = prog(dt, 0.3, 1.2);
  const xVoiture = mix(1150, 170, ease.outQuint(prog(dt, 0.6, 1.8)));
  return (
    <AbsoluteFill style={{background: DEC.noir}}>
      <div style={{...plein, background: 'radial-gradient(ellipse 70% 40% at 50% 34%, rgba(225,6,0,0.22), transparent 70%)'}} />
      <div style={{position: 'absolute', left: 90, top: 420, width: 900, transform: `scale(${mix(1.25, 1, pLogo)})`, opacity: pLogo}}>
        <LogoDec largeur={900} />
        <div
          style={{
            position: 'absolute',
            inset: 0,
            WebkitMaskImage: `url(${staticFile(DEC.logo)})`,
            WebkitMaskSize: '100% 100%',
            background: `linear-gradient(105deg, transparent ${mix(-20, 120, sweep) - 8}%, rgba(255,255,255,0.8) ${mix(-20, 120, sweep)}%, transparent ${mix(-20, 120, sweep) + 6}%)`,
          }}
        />
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 720, display: 'flex', justifyContent: 'center', opacity: ease.out(prog(dt, 0.5, 0.9))}}>
        <div style={{fontFamily: P.etroite, fontWeight: 500, fontSize: 46, letterSpacing: 12, color: 'rgba(255,255,255,0.8)'}}>{JP5.slogan.map((m) => m.txt).join(' ')}</div>
      </div>
      {t >= pl.slogan ? (
        <div style={{position: 'absolute', left: 0, right: 0, top: 880, display: 'flex', justifyContent: 'center'}}>
          <TitreJ2 lignes={pl.lignes} dt={t - pl.slogan} taille={150} souligne={-1} />
        </div>
      ) : null}
      <VoitureJP largeur={740} reflet={0.25} style={{left: xVoiture, top: 1250}} />
    </AbsoluteFill>
  );
};

const PlanFin: React.FC<{t: number}> = ({t}) => {
  const f = JP5.fin;
  const dt = t - f.t;
  const pNum = ease.outQuint(prog(t, f.groupesA[0] - 0.3, f.groupesA[0] + 0.15));
  const pQ = ease.back(prog(t, f.questionA, f.questionA + 0.35), 1.6);
  const pLogo = ease.outQuint(prog(t, f.logoA, f.logoA + 0.4));
  return (
    <AbsoluteFill style={{background: DEC.noir}}>
      <div style={{...plein, background: 'radial-gradient(ellipse 70% 40% at 50% 40%, rgba(225,6,0,0.16), transparent 70%)'}} />
      <div style={{position: 'absolute', left: DEC.marge.cote, right: DEC.marge.cote, top: 330, display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
        <PiluleJP txt={f.pilule} p={prog(dt, 0, 0.35)} />
        <div style={{marginTop: 34, opacity: ease.out(prog(dt, 0.25, 0.6))}}>
          <SurTitre txt={f.sur} dt={dt - 0.25} taille={56} />
        </div>
        <div style={{marginTop: 90, opacity: pNum, transform: `translateY(${(1 - pNum) * 60}px)`}}>
          <NumeroVoix t={t} groupesA={f.groupesA} />
        </div>
        <div style={{marginTop: 60, height: 150, opacity: pLogo, transform: `scale(${mix(0.85, 1, pLogo)})`}}>
          <LogoDec largeur={560} />
        </div>
      </div>
      {/* Question d'engagement (format créateur), au-dessus des boutons de TikTok / Reels */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 1420, display: 'flex', justifyContent: 'center', opacity: clamp(pQ * 2)}}>
        <div style={{transform: `scale(${pQ})`, background: '#fff', borderRadius: 22, padding: '20px 36px', fontFamily: P.createur, fontWeight: 800, fontSize: 52, color: '#111'}}>
          {f.question} <span style={{fontFamily: 'Noto Color Emoji'}}>{f.emojiQuestion}</span>
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const JPDec5: React.FC = () => {
  const t = Math.min(useCurrentFrame() / DEC.fps, JP5.figeA);
  let plan: ReactNode;
  if (t < C.pub) plan = <PlanCode t={t} />;
  else if (t < C.split) plan = <PlanPub t={t} />;
  else if (t < C.resultat) plan = <PlanSplit t={t} />;
  else if (t < C.plein) plan = <PlanResultat t={t} />;
  else if (t < C.fin) plan = <PlanPlein t={t} />;
  else plan = <PlanFin t={t} />;
  const flash = flashCoupe(t, [C.split, C.resultat, C.plein, C.fin]);
  const voix = fichierOuNull(JP5.voix);
  return (
    <AbsoluteFill style={{background: DEC.noir, overflow: 'hidden'}}>
      {plan}
      {t < JP5.caption.jusqua ? <Caption /> : null}
      <div style={{...plein, background: '#e6eeff', opacity: flash * 0.35, mixBlendMode: 'screen'}} />
      <Finition t={t} vignette={0.6} />
      {voix ? <Audio src={voix} /> : null}
    </AbsoluteFill>
  );
};
