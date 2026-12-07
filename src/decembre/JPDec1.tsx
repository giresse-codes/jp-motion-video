// JP #1 « 14 appels manqués » : histoire racontée sur un écran de téléphone (violet nuit, lavande).
// Fonction pure du temps t (s), calée sur decembre/videos/jp-1/voix.mp3. Valeurs : JP1 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {CSSProperties, ReactNode} from 'react';
import {POLICES} from '../config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP1} from './config';

const C = JP1.couleurs;
const T = JP1.t;
const E = JP1.ecran;
const X = JP1.textes;

// Écran du téléphone dans le cadre 1080 × 1920
const ECRAN = {x: 40, y: 40, l: 1000, h: 1840, r: 96};

// ── Petites briques ──
const Legende: React.FC<{
  t: number;
  de: number;
  a: number;
  lignes: readonly string[];
  taille: number;
  y: number;
  couleurs?: string[];
  tailles?: number[];
}> = ({t, de, a, lignes, taille, y, couleurs, tailles}) => {
  if (t < de || t > a) return null;
  const sortie = 1 - prog(t, a - 0.12, a);
  return (
    <div style={{position: 'absolute', left: 60, right: 60, top: y, textAlign: 'center', opacity: sortie}}>
      {lignes.map((l, i) => {
        const p = ease.out(prog(t, de + i * 0.14, de + i * 0.14 + 0.28));
        return (
          <div
            key={i}
            style={{
              fontFamily: POLICES.titre,
              fontWeight: 900,
              fontSize: tailles?.[i] ?? taille,
              lineHeight: 1.02,
              letterSpacing: -3,
              color: couleurs?.[i] ?? C.blanc,
              opacity: clamp(p * 1.5),
              filter: `blur(${(1 - p) * 14}px)`,
              transform: `translateY(${(1 - p) * 50}px) scale(${mix(1.1, 1, p)})`,
              textShadow: '0 0 40px rgba(185,167,255,0.55), 0 8px 34px rgba(0,0,0,0.75)',
            }}
          >
            {l}
          </div>
        );
      })}
    </div>
  );
};

const IconeTel: React.FC<{taille: number}> = ({taille}) => (
  <svg width={taille * 0.55} height={taille * 0.55} viewBox="0 0 24 24">
    <path
      fill="#fff"
      d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1A17 17 0 0 1 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1L6.6 10.8z"
    />
  </svg>
);
const IconeBulle: React.FC<{taille: number}> = ({taille}) => (
  <svg width={taille * 0.56} height={taille * 0.56} viewBox="0 0 24 24">
    <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
  </svg>
);

const Pastille: React.FC<{taille: number; type: 'tel' | 'msg'}> = ({taille, type}) => (
  <div
    style={{
      width: taille,
      height: taille,
      borderRadius: taille * 0.24,
      background: type === 'tel' ? 'linear-gradient(160deg,#9B86FF,#5B3FD9)' : 'linear-gradient(160deg,#C9BBFF,#7B5CFF)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      flexShrink: 0,
    }}
  >
    {type === 'tel' ? <IconeTel taille={taille} /> : <IconeBulle taille={taille} />}
  </div>
);

const Notif: React.FC<{
  app: string;
  quand: string;
  titre: string;
  corps: string;
  type: 'tel' | 'msg';
  style?: CSSProperties;
  echelle?: number;
}> = ({app, quand, titre, corps, type, style, echelle = 1}) => (
  <div
    style={{
      position: 'absolute',
      left: 40,
      width: 920,
      padding: '26px 30px',
      borderRadius: 44,
      background: 'rgba(205,190,255,0.16)',
      border: '1.5px solid rgba(255,255,255,0.16)',
      backdropFilter: 'blur(26px)',
      boxShadow: '0 20px 60px rgba(0,0,0,0.35)',
      display: 'flex',
      gap: 26,
      alignItems: 'center',
      transformOrigin: '50% 0%',
      transform: `scale(${echelle})`,
      ...style,
    }}
  >
    <Pastille taille={92} type={type} />
    <div style={{flex: 1, minWidth: 0}}>
      <div style={{display: 'flex', justifyContent: 'space-between', fontFamily: POLICES.texte, fontWeight: 600, fontSize: 28, color: 'rgba(255,255,255,0.62)', letterSpacing: 1}}>
        <span>{app.toUpperCase()}</span>
        <span>{quand}</span>
      </div>
      <div style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 42, color: '#fff', marginTop: 4}}>{titre}</div>
      <div style={{fontFamily: POLICES.texte, fontWeight: 400, fontSize: 38, color: 'rgba(255,255,255,0.88)', marginTop: 2, whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{corps}</div>
    </div>
  </div>
);

const Batterie: React.FC<{echelle: number; niveau: number; clignote: number; texte: string}> = ({echelle, niveau, clignote, texte}) => (
  <div style={{display: 'flex', alignItems: 'center', gap: 12 * echelle, opacity: clignote}}>
    <span style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 34 * echelle, color: C.batterieFaible}}>{texte}</span>
    <div style={{width: 74 * echelle, height: 36 * echelle, borderRadius: 10 * echelle, border: `${3 * echelle}px solid rgba(255,255,255,0.75)`, padding: 4 * echelle, position: 'relative'}}>
      <div style={{width: `${Math.max(niveau, 0.06) * 100}%`, height: '100%', borderRadius: 4 * echelle, background: C.batterieFaible, opacity: niveau > 0 ? 1 : 0}} />
      <div style={{position: 'absolute', right: -10 * echelle, top: 9 * echelle, width: 6 * echelle, height: 12 * echelle, borderRadius: 3 * echelle, background: 'rgba(255,255,255,0.75)'}} />
    </div>
  </div>
);

const BarreEtat: React.FC<{t: number; heure: string; batterie: string; niveau: number}> = ({t, heure, batterie, niveau}) => (
  <div style={{position: 'absolute', left: 70, right: 70, top: 44, height: 50, display: 'flex', justifyContent: 'space-between', alignItems: 'center'}}>
    <span style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 36, color: '#fff'}}>{heure}</span>
    <div style={{display: 'flex', alignItems: 'center', gap: 22}}>
      <div style={{display: 'flex', alignItems: 'flex-end', gap: 5, height: 30}}>
        {[0.35, 0.55, 0.75, 1].map((h, i) => (
          <div key={i} style={{width: 8, height: 30 * h, borderRadius: 2, background: i < 2 ? '#fff' : 'rgba(255,255,255,0.3)'}} />
        ))}
      </div>
      <Batterie echelle={1} niveau={niveau} texte={batterie} clignote={0.55 + 0.45 * (Math.sin(t * Math.PI * 4) > 0 ? 1 : 0)} />
    </div>
  </div>
);

// Fond d'écran du téléphone : violet nuit, deux lueurs qui respirent.
const FondEcran: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at ${30 + 8 * Math.sin(t * 0.5)}% 22%, rgba(123,92,255,0.55), transparent 55%),
        radial-gradient(circle at ${75 + 6 * Math.cos(t * 0.4)}% 78%, rgba(185,167,255,0.35), transparent 50%),
        linear-gradient(180deg, #2A1857 0%, ${C.nuit} 55%, #120A26 100%)`,
    }}
  />
);

// ── Écran verrouillé (début, et image de boucle). tl = temps local (s). ──
const EcranVerrouille: React.FC<{t: number}> = ({t}) => {
  // relance à 3,55 s : l'heure grossit et descend, les notifications s'effacent
  const z = ease.inOut(prog(t, T.relance, T.relance + 0.45));
  const zRetour = ease.inOut(prog(t, T.maman - 0.1, T.maman + 0.35));
  const zoom = z * (1 - zRetour);
  const cascadeVisible = 1 - ease.out(prog(t, T.relance, T.relance + 0.3));
  const bat = ease.out(prog(t, T.batterie, T.batterie + 0.35)) * (1 - prog(t, T.maman - 0.1, T.maman + 0.15));
  const clign = Math.sin(t * Math.PI * 4) > 0 ? 1 : 0.35;

  // cartes de Maman et Ryan (après 5,75 s)
  const pM = ressort(t, T.maman, 1.6, 8);
  const pA = ressort(t, T.ami, 1.6, 8);
  const compte = Math.round(mix(1, E.maman.total, ease.out(prog(t, T.maman + 0.1, T.compteFin))));
  const parti = ease.inOut(prog(t, T.parti - 0.15, T.parti + 0.3));
  const sortie = ease.inOut(prog(t, T.deverrouille, T.deverrouille + 0.55));

  return (
    <AbsoluteFill style={{transform: `translateY(${-sortie * 520}px)`, opacity: 1 - sortie}}>
      <FondEcran t={t} />
      <BarreEtat t={t} heure="" batterie={E.batterie} niveau={0.01} />
      {/* cadenas + date + heure */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          top: 150,
          textAlign: 'center',
          transform: `translateY(${zoom * 330}px) scale(${1 + zoom * 0.42})`,
          transformOrigin: '50% 0%',
        }}
      >
        <svg width="44" height="54" viewBox="0 0 24 30" style={{opacity: 0.85}}>
          <rect x="2" y="12" width="20" height="16" rx="4" fill="#fff" />
          <path d="M6 12V8a6 6 0 0 1 12 0v4" stroke="#fff" strokeWidth="3" fill="none" />
        </svg>
        <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 44, color: 'rgba(255,255,255,0.86)', marginTop: 14}}>{E.date}</div>
        <div style={{fontFamily: POLICES.titre, fontWeight: 600, fontSize: 290, lineHeight: 1, color: '#fff', letterSpacing: -6, textShadow: '0 0 60px rgba(185,167,255,0.45)'}}>
          {E.heure}
        </div>
      </div>
      {/* cascade de notifications « Maman · appel manqué » */}
      {E.notifsCascade.map((n, i) => {
        const debut = -0.1 + i * 0.13;
        const p = ease.outQuint(prog(t, debut, debut + 0.42));
        const rang = E.notifsCascade.length - 1 - i; // la dernière tombée est devant
        const yFinal = 1040 + rang * 26;
        return (
          <Notif
            key={i}
            app="Téléphone"
            quand={`23:${String(38 + i * 2)}`}
            titre="Maman"
            corps={n}
            type="tel"
            echelle={1 - rang * 0.035}
            style={{top: mix(1950, yFinal, p), opacity: clamp(p * 3) * cascadeVisible * (rang > 3 ? 0.5 : 1), zIndex: 10 + i}}
          />
        );
      })}
      {/* grosse batterie 1 % */}
      {bat > 0.001 && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1010, display: 'flex', justifyContent: 'center', opacity: bat, transform: `scale(${mix(0.6, 1, bat)})`}}>
          <Batterie echelle={4} niveau={0.03} texte={E.batterie} clignote={clign} />
        </div>
      )}
      {/* Maman : 14 appels manqués */}
      {t >= T.maman && (
        <div
          style={{
            position: 'absolute',
            left: 40,
            width: 920,
            top: mix(760, 610, parti),
            padding: '40px 40px 46px',
            borderRadius: 56,
            background: 'rgba(205,190,255,0.17)',
            border: '1.5px solid rgba(255,255,255,0.18)',
            backdropFilter: 'blur(26px)',
            transformOrigin: '50% 0%',
            transform: `scale(${mix(0.7, 1, pM) * mix(1, 0.72, parti)})`,
            opacity: clamp(pM * 2) * (1 - parti * 0.35),
          }}
        >
          <div style={{display: 'flex', alignItems: 'center', gap: 26}}>
            <Pastille taille={100} type="tel" />
            <div>
              <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 30, color: 'rgba(255,255,255,0.62)', letterSpacing: 1}}>TÉLÉPHONE</div>
              <div style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 56, color: '#fff'}}>{E.maman.nom}</div>
            </div>
          </div>
          <div style={{display: 'flex', alignItems: 'baseline', gap: 24, marginTop: 10}}>
            <span style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 250, lineHeight: 0.95, color: C.lavande, letterSpacing: -8, textShadow: '0 0 50px rgba(185,167,255,0.6)'}}>
              {compte}
            </span>
            <span style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 66, lineHeight: 1.05, color: '#fff'}}>
              appels
              <br />
              manqués
            </span>
          </div>
        </div>
      )}
      {/* Ryan : déjà parti */}
      {t >= T.ami && (
        <Notif
          app="Messages"
          quand={E.ami.quand}
          titre={E.ami.nom}
          corps={E.ami.texte}
          type="msg"
          echelle={mix(0.8, 1, pA)}
          style={{top: mix(1260, 1000, parti), opacity: clamp(pA * 2), zIndex: 40}}
        />
      )}
    </AbsoluteFill>
  );
};

// ── Conversation : on tape un seul message ──
const RANGEES = ['azertyuiop', 'qsdfghjklm', 'wxcvbn'];
const Conversation: React.FC<{t: number}> = ({t}) => {
  const entree = ease.out(prog(t, T.deverrouille + 0.1, T.deverrouille + 0.6));
  const nb = Math.floor(E.message.length * prog(t, T.frappeDebut, T.frappeFin));
  const tape = E.message.slice(0, nb);
  const envoye = t >= T.envoi;
  const pB = ressort(t, T.envoi, 1.8, 9);
  const touche = nb > 0 && !envoye ? E.message[nb - 1].toLowerCase() : '';
  const curseur = Math.sin(t * Math.PI * 3) > 0;
  return (
    <AbsoluteFill style={{opacity: entree, transform: `translateY(${(1 - entree) * 300}px)`}}>
      <AbsoluteFill style={{background: `linear-gradient(180deg,#1E1240,${C.nuit} 60%,#140B2C)`}} />
      <BarreEtat t={t} heure={E.heure} batterie={t >= T.extinction ? '0 %' : E.batterie} niveau={t >= T.extinction ? 0 : 0.01} />
      {/* en-tête */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 110, height: 150, display: 'flex', alignItems: 'center', gap: 26, padding: '0 50px', borderBottom: '1.5px solid rgba(255,255,255,0.08)'}}>
        <svg width="30" height="50" viewBox="0 0 12 20">
          <path d="M10 2 2 10l8 8" stroke={C.lavande} strokeWidth="3" fill="none" strokeLinecap="round" />
        </svg>
        <div style={{width: 96, height: 96, borderRadius: 48, background: 'linear-gradient(160deg,#C9BBFF,#6A4CF0)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POLICES.titre, fontWeight: 900, fontSize: 40, color: '#fff'}}>
          JP
        </div>
        <div>
          <div style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 38, color: '#fff'}}>{E.contact}</div>
          <div style={{fontFamily: POLICES.texte, fontWeight: 400, fontSize: 28, color: C.lavande}}>{E.contactSous}</div>
        </div>
      </div>
      {/* bulle envoyée */}
      {envoye && (
        <div
          style={{
            position: 'absolute',
            right: 44,
            top: mix(1180, 930, ease.out(prog(t, T.envoi, T.envoi + 0.3))),
            maxWidth: 700,
            padding: '26px 34px 18px',
            borderRadius: '44px 44px 12px 44px',
            background: `linear-gradient(160deg,#9479FF,${C.bulleMoi})`,
            boxShadow: '0 0 60px rgba(123,92,255,0.6)',
            transformOrigin: '100% 100%',
            transform: `scale(${mix(0.4, 1, pB)})`,
          }}
        >
          <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 42, lineHeight: 1.3, color: '#fff'}}>{E.message}</div>
          <div style={{textAlign: 'right', fontFamily: POLICES.texte, fontWeight: 600, fontSize: 26, color: 'rgba(255,255,255,0.8)', marginTop: 6}}>
            {E.heure} · {E.envoye} ✓✓
          </div>
        </div>
      )}
      {/* champ de saisie */}
      <div style={{position: 'absolute', left: 30, right: 30, top: 1190, minHeight: 110, borderRadius: 55, background: 'rgba(255,255,255,0.1)', border: '1.5px solid rgba(255,255,255,0.14)', display: 'flex', alignItems: 'center', padding: '14px 120px 14px 40px'}}>
        <span style={{fontFamily: POLICES.texte, fontWeight: 400, fontSize: 38, color: envoye || !tape ? 'rgba(255,255,255,0.4)' : '#fff', lineHeight: 1.25}}>
          {envoye || !tape ? 'Message' : tape}
          {!envoye && tape && curseur ? <span style={{color: C.lavande}}>|</span> : null}
        </span>
        <div style={{position: 'absolute', right: 14, top: '50%', marginTop: -41, width: 82, height: 82, borderRadius: 41, background: C.bulleMoi, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: t > T.frappeFin && !envoye ? '0 0 40px rgba(185,167,255,0.9)' : 'none'}}>
          <svg width="38" height="38" viewBox="0 0 24 24">
            <path d="M3 20 21 12 3 4v6l12 2-12 2z" fill="#fff" />
          </svg>
        </div>
      </div>
      {/* clavier */}
      <div style={{position: 'absolute', left: 0, right: 0, bottom: 0, height: 520, background: 'rgba(10,6,24,0.75)', padding: '34px 14px 0'}}>
        {RANGEES.map((r, i) => (
          <div key={r} style={{display: 'flex', justifyContent: 'center', gap: 14, marginBottom: 22}}>
            {r.split('').map((k) => {
              const actif = k === touche;
              return (
                <div key={k} style={{width: 84, height: 112, borderRadius: 16, background: actif ? C.lavande : 'rgba(255,255,255,0.16)', transform: actif ? 'translateY(-14px) scale(1.15)' : 'none', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: POLICES.texte, fontWeight: 400, fontSize: 44, color: actif ? C.nuit : '#fff'}}>
                  {k}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// Écran au retour : notification douce de Maman
const EcranRetour: React.FC<{t: number}> = ({t}) => {
  const allume = ease.out(prog(t, T.retour, T.retour + 0.45));
  const pN = ressort(t, T.retour + 0.35, 1.5, 8);
  return (
    <AbsoluteFill style={{opacity: allume}}>
      <FondEcran t={t} />
      <BarreEtat t={t} heure="" batterie="18 %" niveau={0.18} />
      <div style={{position: 'absolute', left: 0, right: 0, top: 150, textAlign: 'center'}}>
        <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 44, color: 'rgba(255,255,255,0.86)', marginTop: 68}}>dimanche 20 décembre</div>
        <div style={{fontFamily: POLICES.titre, fontWeight: 600, fontSize: 290, lineHeight: 1, color: '#fff', letterSpacing: -6}}>{E.retour.heure}</div>
      </div>
      <Notif
        app="Messages"
        quand={E.retour.quand}
        titre={E.retour.nom}
        corps={E.retour.texte}
        type="msg"
        echelle={mix(0.8, 1, pN)}
        style={{top: mix(1250, 1060, clamp(pN)), opacity: clamp(pN * 2)}}
      />
    </AbsoluteFill>
  );
};

// Téléphone en plein cadre, légèrement incliné, reflets de soirée qui glissent
const Telephone: React.FC<{t: number; children: ReactNode; extinction?: number}> = ({t, children, extinction = 0}) => {
  const rx = 3 + Math.sin(t * 0.7) * 1.2;
  const ry = -5 + Math.sin(t * 0.45) * 2;
  const rz = -1.2 + Math.sin(t * 0.3) * 0.6;
  const reflet = ((t * 0.35) % 1.6) - 0.3;
  const ecrase = extinction; // 0 → 1 : l'écran s'écrase en une ligne
  return (
    <AbsoluteFill style={{perspective: 2600}}>
      <div
        style={{
          position: 'absolute',
          left: ECRAN.x,
          top: ECRAN.y,
          width: ECRAN.l,
          height: ECRAN.h,
          borderRadius: ECRAN.r,
          overflow: 'hidden',
          transform: `rotateX(${rx}deg) rotateY(${ry}deg) rotateZ(${rz}deg) scale(0.985) scaleY(${mix(1, 0.004, ease.in(ecrase))})`,
          boxShadow: '0 0 0 14px #08050F, 0 0 0 16px rgba(185,167,255,0.25), 0 60px 120px rgba(0,0,0,0.6)',
          filter: ecrase > 0 ? `brightness(${1 + ecrase * 3})` : undefined,
        }}
      >
        {children}
        {/* reflets de lumière de soirée */}
        <div
          style={{
            position: 'absolute',
            inset: -400,
            background: `linear-gradient(115deg, transparent ${(reflet * 100).toFixed(1)}%, rgba(255,140,220,0.13) ${(reflet * 100 + 6).toFixed(1)}%, rgba(185,167,255,0.18) ${(reflet * 100 + 10).toFixed(1)}%, transparent ${(reflet * 100 + 18).toFixed(1)}%)`,
            pointerEvents: 'none',
            mixBlendMode: 'screen',
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// Lumières de soirée floues derrière le téléphone
const Soiree: React.FC<{t: number; intensite?: number}> = ({t, intensite = 1}) => (
  <AbsoluteFill style={{background: C.nuitProfonde, overflow: 'hidden'}}>
    {Array.from({length: 9}, (_, i) => {
      const x = hasard(i) * 1080;
      const y = hasard(i + 20) * 1920;
      const couleur = ['#7B5CFF', '#FF6FD8', '#B9A7FF', '#4DA3FF'][i % 4];
      const puls = 0.5 + 0.5 * Math.sin(t * (2 + hasard(i + 5) * 3) + i);
      return (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: x + Math.sin(t * 0.6 + i) * 60 - 200,
            top: y + Math.cos(t * 0.5 + i) * 80 - 200,
            width: 400,
            height: 400,
            borderRadius: 200,
            background: couleur,
            filter: 'blur(90px)',
            opacity: (0.25 + 0.35 * puls) * intensite,
          }}
        />
      );
    })}
  </AbsoluteFill>
);

// Plan Veo 16:9 recadré en vertical, étalonné violet froid
const PlanVeo: React.FC<{t: number; plan: typeof JP1.plans.p1 | typeof JP1.plans.p3; de: number; a: number; violet: number}> = ({t, plan, de, a, violet}) => {
  const src = fichierOuNull(plan.src);
  const p = prog(t, de, a);
  const largeur = (DEC.hauteur * 16) / 9;
  const cx = mix(plan.centreX[0], plan.centreX[1], ease.inOut(p));
  const gauche = clamp(DEC.largeur / 2 - cx * largeur, DEC.largeur - largeur, 0);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {src ? (
        <Sequence from={Math.round(de * DEC.fps)} layout="none">
          <OffthreadVideo
            src={src}
            muted
            trimBefore={Math.round(plan.debutSource * DEC.fps)}
            playbackRate={plan.vitesse}
            style={{
              position: 'absolute',
              top: 0,
              left: gauche,
              height: DEC.hauteur,
              width: largeur,
              transform: `scale(${mix(1.02, 1.09, p)})`,
              filter: 'saturate(0.8) contrast(1.12) brightness(0.92)',
            }}
          />
        </Sequence>
      ) : (
        // repli : phares et traînées de lumière
        <AbsoluteFill style={{background: 'radial-gradient(circle at 50% 60%, rgba(255,255,255,0.7), transparent 18%), #05030A'}} />
      )}
      <AbsoluteFill style={{background: '#4B2BB0', mixBlendMode: 'color', opacity: violet}} />
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(26,16,51,0.55), transparent 35%, transparent 65%, rgba(26,16,51,0.7))'}} />
    </AbsoluteFill>
  );
};

// Fin : logo, « Enregistre ce numéro », numéro en très gros
const Fin: React.FC<{t: number}> = ({t}) => {
  const pL = ressort(t, T.fin, 1.4, 6);
  const flash = 1 - prog(t, T.fin, T.fin + 0.35);
  const pR = ease.out(prog(t, T.reserve, T.reserve + 0.35));
  const chiffres = '655394028';
  const visibles = [3, 5, 7, 9];
  let nbVisibles = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nbVisibles = visibles[i];
  });
  const logo = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');
  return (
    <AbsoluteFill style={{background: `radial-gradient(circle at 50% 38%, #3A2378 0%, ${C.nuit} 45%, ${C.nuitProfonde} 100%)`}}>
      {Array.from({length: 26}, (_, i) => (
        <div
          key={i}
          style={{
            position: 'absolute',
            left: hasard(i + 3) * 1080,
            top: ((hasard(i + 40) * 1920 - (t - T.fin) * (20 + hasard(i) * 40)) % 1920 + 1920) % 1920,
            width: 6,
            height: 6,
            borderRadius: 3,
            background: C.lavande,
            opacity: 0.25 + 0.3 * Math.sin(t * 2 + i),
          }}
        />
      ))}
      <div style={{position: 'absolute', left: 0, right: 0, top: 500, display: 'flex', justifyContent: 'center', transform: `scale(${mix(1.25, 1, clamp(pL))})`, opacity: clamp(pL * 2)}}>
        <Img src={logo} style={{width: 640}} />
      </div>
      <Legende t={t} de={T.enregistre} a={99} lignes={X.enregistre} taille={66} y={800} couleurs={[C.blanc, C.lavande]} />
      {t >= T.reserve && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1070, display: 'flex', justifyContent: 'center', opacity: pR, transform: `translateY(${(1 - pR) * 30}px)`}}>
          <div style={{display: 'flex', alignItems: 'center', gap: 20, padding: '20px 42px', borderRadius: 60, background: 'rgba(185,167,255,0.14)', border: '2px solid rgba(185,167,255,0.5)'}}>
            <div style={{width: 64, height: 64, borderRadius: 32, background: '#2FCB6A', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
              <IconeBulle taille={64} />
            </div>
            <span style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 48, color: '#fff'}}>{X.reserve}</span>
          </div>
        </div>
      )}
      {t >= T.reserve && (
        <div style={{position: 'absolute', left: 0, right: 0, top: 1230, textAlign: 'center', opacity: pR}}>
          <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 76, color: C.lavande, letterSpacing: 2}}>+237</div>
          <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 150, lineHeight: 1.05, letterSpacing: -4, color: '#fff', textShadow: '0 0 50px rgba(185,167,255,0.6)', whiteSpace: 'nowrap'}}>
            {chiffres.split('').map((c, i) => {
              const ordre = visibles.findIndex((v) => i < v);
              const p = ease.back(prog(t, T.numero[ordre], T.numero[ordre] + 0.25), 2);
              return (
                <span key={i} style={{display: 'inline-block', marginLeft: i === 3 || i === 6 ? 40 : 0, opacity: i < nbVisibles ? 1 : 0.12, transform: `translateY(${(1 - p) * 30}px)`}}>
                  {c}
                </span>
              );
            })}
          </div>
        </div>
      )}
      <AbsoluteFill style={{background: '#fff', opacity: flash * 0.5 * (t >= T.fin ? 1 : 0)}} />
    </AbsoluteFill>
  );
};

const Grain: React.FC<{t: number}> = ({t}) => (
  <AbsoluteFill style={{pointerEvents: 'none', mixBlendMode: 'overlay', opacity: 0.12}}>
    <svg width="1080" height="1920">
      <filter id="grain-jp1">
        <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed={Math.floor(t * 24) % 97} />
      </filter>
      <rect width="1080" height="1920" filter="url(#grain-jp1)" />
    </svg>
  </AbsoluteFill>
);

export const JPDec1: React.FC = () => {
  const t = useT();
  const bande = fichierOuNull(JP1.bande);
  const logoPetit = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

  let scene: ReactNode;
  if (t < T.noir) {
    const ext = prog(t, T.noir - 0.16, T.noir);
    const scintille = t > T.extinction && t < T.noir - 0.16 ? (hasard(Math.floor(t * 30)) > 0.5 ? 1 : 0.55) : 1;
    scene = (
      <>
        <Soiree t={t} />
        <div style={{position: 'absolute', inset: 0, opacity: scintille}}>
          <Telephone t={t} extinction={ext}>
            {t < T.deverrouille + 0.6 && <EcranVerrouille t={t} />}
            {t >= T.deverrouille && <Conversation t={t} />}
          </Telephone>
        </div>
      </>
    );
  } else if (t < T.p1) {
    scene = <AbsoluteFill style={{background: '#000'}} />;
  } else if (t < T.p3) {
    scene = <PlanVeo t={t} plan={JP1.plans.p1} de={T.p1} a={T.p3} violet={0.4} />;
  } else if (t < T.retour) {
    scene = <PlanVeo t={t} plan={JP1.plans.p3} de={T.p3} a={T.retour} violet={0.16} />;
  } else if (t < T.fin) {
    scene = (
      <>
        <Soiree t={t} intensite={0.6} />
        <Telephone t={t}>
          <EcranRetour t={t} />
        </Telephone>
      </>
    );
  } else {
    scene = <Fin t={t} />;
  }

  // Boucle : l'écran verrouillé de l'image 0 revient sur la dernière seconde
  const pB = ease.inOut(prog(t, T.boucle, JP1.dureeS - 0.05));

  return (
    <AbsoluteFill style={{background: '#000'}}>
      {scene}
      {pB > 0 && (
        <AbsoluteFill style={{opacity: pB, transform: `scale(${mix(1.15, 1, pB)})`, filter: `blur(${(1 - pB) * 18}px)`}}>
          <Soiree t={0} />
          <Telephone t={0}>
            <EcranVerrouille t={0} />
          </Telephone>
        </AbsoluteFill>
      )}

      {/* Textes, une phrase par plan */}
      <Legende t={t} de={T.hook} a={T.coince - 0.02} lignes={X.hook} taille={200} y={600} />
      <Legende t={t} de={T.coince} a={T.relance} lignes={X.coince} taille={128} y={650} tailles={[128, 104]} couleurs={[C.blanc, C.lavande]} />
      <Legende t={t} de={T.relance + 0.3} a={T.batterie} lignes={[X.minuit]} taille={104} y={1180} couleurs={[C.lavande]} />
      <Legende t={t} de={T.batterie + 0.05} a={T.maman - 0.1} lignes={[X.batterie]} taille={104} y={1250} />
      <Legende t={t} de={T.parti} a={T.deverrouille} lignes={X.parti} taille={190} y={1180} tailles={[200, 110]} couleurs={[C.blanc, C.lavande]} />
      <Legende t={t} de={T.unSeul} a={T.noir - 0.15} lignes={X.unSeul} taille={170} y={330} couleurs={[C.blanc, C.lavande]} />
      <Legende t={t} de={T.p1 + 0.1} a={T.porte} lignes={[X.huitMin]} taille={260} y={330} couleurs={[C.lavande]} />
      <Legende t={t} de={T.porte} a={T.p3} lignes={[X.porte]} taille={120} y={360} />
      <Legende t={t} de={T.clim} a={T.costume} lignes={[X.clim]} taille={140} y={360} couleurs={[C.lavande]} />
      <Legende t={t} de={T.costume} a={T.retour} lignes={X.costume} taille={130} y={330} couleurs={[C.blanc, C.lavande]} />
      <Legende t={t} de={T.retour + 0.4} a={T.fin} lignes={X.dormi} taille={118} y={640} couleurs={[C.blanc, C.lavande]} />

      {/* petit logo JP, coin haut droit, jusqu'au retour du téléphone */}
      {t < T.fin && !(t >= T.noir && t < T.p1) && (
        <Img src={logoPetit} style={{position: 'absolute', top: 160, right: 64, width: DEC.logoPetit.largeur, opacity: DEC.logoPetit.opacite}} />
      )}

      <AbsoluteFill style={{pointerEvents: 'none', background: 'radial-gradient(circle at 50% 50%, transparent 55%, rgba(0,0,0,0.45) 100%)'}} />
      <Grain t={t} />
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
