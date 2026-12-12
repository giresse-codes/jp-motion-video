// JP #7 « Bien arrivée » : deux écrans de téléphone côte à côte, style suisse minimal (gris doux, bleu nuit).
// À gauche Lina dans la voiture, à droite sa sœur au lit. Fonction pure du temps t (s),
// calée sur decembre/videos/jp-7/voix.mp3. Valeurs : JP7 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {POLICES_MOTION} from '../motion/config';
import {clamp, ease, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP7} from './config';

const C = JP7.couleurs;
const T = JP7.t;
const X = JP7.textes;
const E = JP7.ecrans;

// géométrie des deux téléphones (repère 1080 × 1920)
const TEL = {largeur: 460, hauteur: 960, haut: 660, gauche: 60, droite: 560};

/** Lignes qui montent une à une (texte suisse, aligné à gauche). */
const Lignes: React.FC<{t: number; des: readonly number[]; a: number; lignes: readonly string[]; taille: number; y: number; couleur?: string; poids?: number; police?: string; accent?: number}> = ({
  t,
  des,
  a,
  lignes,
  taille,
  y,
  couleur = C.nuit,
  poids = 800,
  police = POLICES.titre,
  accent,
}) => {
  if (t < des[0] || t > a) return null;
  const sortie = 1 - prog(t, a - 0.2, a);
  return (
    <div style={{position: 'absolute', left: 64, right: 64, top: y, opacity: sortie}}>
      {lignes.map((l, i) => {
        const p = ease.outQuint(prog(t, des[i] ?? des[0], (des[i] ?? des[0]) + 0.45));
        return (
          <div key={i} style={{overflow: 'hidden', lineHeight: 1.08}}>
            <div
              style={{
                fontFamily: police,
                fontWeight: poids,
                fontSize: taille,
                letterSpacing: -1,
                color: i === accent ? C.bulleMoi : couleur,
                transform: `translateY(${(1 - p) * 105}%)`,
                whiteSpace: 'nowrap',
              }}
            >
              {l}
            </div>
          </div>
        );
      })}
    </div>
  );
};

/** Bulle de discussion. */
const Bulle: React.FC<{moi: boolean; heure?: string; p?: number; children: ReactNode; vu?: boolean}> = ({moi, heure, p = 1, children, vu}) => (
  <div
    style={{
      alignSelf: moi ? 'flex-end' : 'flex-start',
      maxWidth: '82%',
      marginBottom: 14,
      padding: '14px 18px 10px',
      borderRadius: 22,
      borderBottomRightRadius: moi ? 6 : 22,
      borderBottomLeftRadius: moi ? 22 : 6,
      background: moi ? C.bulleMoi : C.bulleAutre,
      color: '#fff',
      fontFamily: POLICES.texte,
      fontSize: 25,
      lineHeight: 1.3,
      opacity: clamp(p * 3),
      transform: `scale(${mix(0.6, 1, clamp(p))}) translateY(${(1 - clamp(p)) * 20}px)`,
      transformOrigin: moi ? '100% 100%' : '0% 100%',
    }}
  >
    {children}
    {heure && (
      <div style={{textAlign: 'right', fontSize: 17, opacity: 0.6, marginTop: 4}}>
        {heure}
        {vu !== undefined && <span style={{marginLeft: 6, color: vu ? C.ciel : '#fff'}}>✓✓</span>}
      </div>
    )}
  </div>
);

/** Carte de réservation (reçue par Lina, puis transférée). `lumiere` : 0 → 2, met en avant le chauffeur puis la voiture. */
const Carte: React.FC<{lumiere?: number; transferee?: boolean}> = ({lumiere = 0, transferee}) => {
  const ligne = (icone: ReactNode, texte: string, on: number) => (
    <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '10px 12px', borderRadius: 14, background: `rgba(127,178,255,${0.28 * on})`, marginTop: 6}}>
      {icone}
      <span style={{fontWeight: 600, fontSize: 24}}>{texte}</span>
    </div>
  );
  const on = (i: number) => (i === 0 ? clamp(lumiere) * (lumiere > 1 ? 0.5 : 1) : clamp(lumiere - 1));
  return (
    <div style={{fontFamily: POLICES.texte, color: '#fff'}}>
      {transferee && (
        <div style={{fontSize: 18, fontStyle: 'italic', opacity: 0.65, marginBottom: 6}}>
          ↗ {E.transfere}
        </div>
      )}
      <div style={{display: 'flex', alignItems: 'center', gap: 10, fontWeight: 700, fontSize: 24}}>
        <span style={{width: 30, height: 30, borderRadius: 15, background: '#2FCB6A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontSize: 18}}>✓</span>
        {E.carte.titre}
      </div>
      {ligne(
        <svg width="34" height="34" viewBox="0 0 24 24">
          <circle cx="12" cy="8" r="4" fill={C.ciel} />
          <path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7" fill={C.ciel} />
        </svg>,
        E.carte.chauffeur,
        on(0),
      )}
      {ligne(
        <svg width="34" height="34" viewBox="0 0 24 24">
          <path d="M3 15l2-6h14l2 6v4h-3v-2H6v2H3z" fill={C.ciel} />
          <circle cx="7" cy="15" r="1.4" fill={C.nuit} />
          <circle cx="17" cy="15" r="1.4" fill={C.nuit} />
        </svg>,
        E.carte.voiture,
        on(1),
      )}
      {ligne(
        <svg width="34" height="34" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="9" fill="none" stroke={C.ciel} strokeWidth="2.4" />
          <path d="M12 7v5l3 2" fill="none" stroke={C.ciel} strokeWidth="2.4" strokeLinecap="round" />
        </svg>,
        E.carte.arrivee,
        0,
      )}
    </div>
  );
};

/** Téléphone générique : barre d'état, en-tête de discussion, messages, champ de saisie. */
const Telephone: React.FC<{x: number; heure: string; contact: string; children: ReactNode; saisie?: ReactNode; eteint?: number; dessus?: ReactNode}> = ({
  x,
  heure,
  contact,
  children,
  saisie,
  eteint = 0,
  dessus,
}) => (
  <div style={{position: 'absolute', left: x, top: TEL.haut, width: TEL.largeur, height: TEL.hauteur, borderRadius: 64, background: '#05070D', padding: 14, boxShadow: '0 40px 80px rgba(22,33,58,0.35)'}}>
    <div style={{position: 'relative', width: '100%', height: '100%', borderRadius: 52, overflow: 'hidden', background: C.nuitEcran, display: 'flex', flexDirection: 'column'}}>
      {/* barre d'état */}
      <div style={{display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '20px 34px 8px', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 24, color: '#fff'}}>
        <span>{heure}</span>
        <span style={{width: 110, height: 30, borderRadius: 15, background: '#000'}} />
        <span style={{fontSize: 18, opacity: 0.8}}>▮▮▮ ▭</span>
      </div>
      {/* en-tête */}
      <div style={{display: 'flex', alignItems: 'center', gap: 14, padding: '12px 22px 16px', borderBottom: '1px solid rgba(255,255,255,0.08)'}}>
        <span style={{width: 52, height: 52, borderRadius: 26, background: C.bulleAutre, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', fontFamily: POLICES.titre, fontWeight: 800, fontSize: 24, color: C.ciel}}>{contact.slice(0, 1)}</span>
        <span style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 24, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis'}}>{contact}</span>
      </div>
      {/* messages, collés en bas */}
      <div style={{flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'flex-end', padding: '16px 18px'}}>{children}</div>
      {/* champ de saisie */}
      <div style={{display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px 26px'}}>
        <div style={{flex: 1, minHeight: 56, borderRadius: 28, background: 'rgba(255,255,255,0.08)', padding: '12px 20px', fontFamily: POLICES.texte, fontSize: 25, color: '#fff', whiteSpace: 'nowrap', overflow: 'hidden'}}>{saisie}</div>
        <span style={{width: 56, height: 56, borderRadius: 28, background: C.bulleMoi, display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
          <svg width="26" height="26" viewBox="0 0 24 24">
            <path d="M3 20l18-8L3 4v6l12 2-12 2z" fill="#fff" />
          </svg>
        </span>
      </div>
      {dessus}
      {/* écran qui s'éteint */}
      {eteint > 0 && <div style={{position: 'absolute', inset: 0, background: '#000', opacity: eteint}} />}
    </div>
  </div>
);

/** Œil qui s'ouvre (le message a été vu). */
const Oeil: React.FC<{p: number}> = ({p}) => (
  <div style={{position: 'absolute', left: 0, right: 0, top: 125, display: 'flex', flexDirection: 'column', alignItems: 'center', opacity: clamp(p * 3)}}>
    <div style={{width: 150, height: 150, borderRadius: 75, background: 'rgba(14,21,38,0.85)', border: `3px solid ${C.ciel}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${mix(0.7, 1, clamp(p))})`}}>
      <svg width="96" height="96" viewBox="0 0 24 24" style={{transform: `scaleY(${mix(0.08, 1, ease.out(clamp(p)))})`}}>
        <path d="M1.5 12S5.5 5 12 5s10.5 7 10.5 7-4 7-10.5 7S1.5 12 1.5 12z" fill="none" stroke={C.ciel} strokeWidth="1.8" />
        <circle cx="12" cy="12" r="3.6" fill={C.ciel} />
      </svg>
    </div>
    <div style={{marginTop: 10, fontFamily: POLICES.titre, fontWeight: 800, fontSize: 34, color: C.ciel, letterSpacing: 4}}>{E.vu.toUpperCase()}</div>
  </div>
);

/** Les deux écrans côte à côte (toute la partie « messages »). */
const Ecrans: React.FC<{t: number}> = ({t}) => {
  const fin = t >= T.ecrans;
  const heure = fin ? E.heureFin : E.heure;
  const pCarte = ressort(t, T.carte, 2.6, 12);
  const lumiere = t < T.chauffeur[0] ? 0 : t < T.chauffeur[1] ? prog(t, T.chauffeur[0], T.chauffeur[0] + 0.3) : 1 + prog(t, T.chauffeur[1], T.chauffeur[1] + 0.3);
  const vers = t >= T.transfert; // Lina est passée dans la discussion avec sa sœur
  // carte « volante » de gauche à droite pendant le transfert
  const pVol = ease.inOut(prog(t, T.transfert + 0.2, T.recu));
  const pRecu = ressort(t, T.recu, 2.6, 12);
  const pVu = prog(t, T.vu, T.vu + 0.5) * (1 - prog(t, T.vu + 1.0, T.vu + 1.3));
  // saisie « Bien arrivée 🏠 »
  const lettres = Array.from(E.bienArrivee);
  const nbL = Math.round(lettres.length * prog(t, T.frappe[0], T.frappe[1]));
  const envoye = t >= T.envoi;
  const curseur = Math.floor(t * 2.5) % 2 === 0;
  const pEnvoi = ressort(t, T.envoi, 2.6, 12);
  const pRecuFin = ressort(t, T.recuFin, 2.6, 12);
  const pBandeau = ease.outQuint(prog(t, T.recuFin, T.recuFin + 0.35));
  const eteint = ease.inOut(prog(t, T.eteint, T.eteint + 0.4));

  // zoom sur le téléphone de Lina
  const z = ease.inOut(prog(t, T.zoom - 0.1, T.zoom + 0.5)) * (1 - ease.inOut(prog(t, T.transfert - 0.05, T.retour)));
  const echelle = mix(1, 1.45, z);
  const cx = TEL.gauche + TEL.largeur / 2;
  const cy = TEL.haut + TEL.hauteur / 2;

  return (
    <AbsoluteFill style={{background: C.gris}}>
      {/* trame suisse : filets fins */}
      <div style={{position: 'absolute', left: 64, right: 64, top: 640, height: 2, background: 'rgba(22,33,58,0.12)'}} />
      <div style={{position: 'absolute', left: 540, top: 640, width: 2, height: 1010, background: 'rgba(22,33,58,0.12)'}} />
      <div style={{position: 'absolute', left: 0, top: 0, width: 1080, height: 1920, transform: `translate(${(540 - cx) * z}px, ${(1110 - cy) * z}px) scale(${echelle})`, transformOrigin: `${cx}px ${cy}px`}}>
        {/* Lina, dans la voiture : reflets de lampadaires qui passent */}
        <div style={{position: 'absolute', left: TEL.gauche - 40, top: TEL.haut - 40, width: TEL.largeur + 80, height: TEL.hauteur + 80, borderRadius: 90, overflow: 'hidden', opacity: fin || t < T.p4 ? 0.9 : 0}}>
          <div style={{position: 'absolute', inset: 0, background: `linear-gradient(115deg, transparent ${((t * 22) % 100) - 30}%, rgba(127,178,255,0.35) ${((t * 22) % 100) - 15}%, transparent ${(t * 22) % 100}%)`}} />
        </div>
        <Telephone
          x={TEL.gauche}
          heure={heure}
          contact={vers ? E.soeur : E.contactLina}
          saisie={
            fin && !envoye && t >= T.frappe[0] ? (
              <>
                {lettres.slice(0, nbL).join('')}
                <span style={{opacity: curseur ? 1 : 0, color: C.ciel}}>|</span>
              </>
            ) : null
          }
        >
          {!vers ? (
            <>
              {E.linaAvant.map((m, i) => (
                <Bulle key={i} moi={m.moi} heure={m.heure}>
                  {m.texte}
                </Bulle>
              ))}
              {t >= T.carte && (
                <Bulle moi={false} heure="01:11" p={pCarte}>
                  <Carte lumiere={lumiere} />
                </Bulle>
              )}
            </>
          ) : (
            <>
              <Bulle moi={false} heure="00:52">
                {E.soeurMessage}
              </Bulle>
              <Bulle moi heure="01:12" vu={t >= T.vu}>
                <Carte transferee />
              </Bulle>
              {envoye && (
                <Bulle moi heure={E.heureFin} p={pEnvoi} vu={t >= T.recuFin + 0.2}>
                  {E.bienArrivee}
                </Bulle>
              )}
            </>
          )}
        </Telephone>

        {/* la sœur, au lit : lueur chaude de veilleuse */}
        <div style={{position: 'absolute', left: TEL.droite - 30, top: TEL.haut + 200, width: TEL.largeur + 60, height: 600, borderRadius: 300, background: 'radial-gradient(circle, rgba(255,196,120,0.28), transparent 70%)', filter: 'blur(20px)', opacity: 1 - eteint}} />
        <Telephone
          x={TEL.droite}
          heure={heure}
          contact={E.contactSoeur}
          eteint={eteint}
          dessus={
            <>
              {pVu > 0 && <Oeil p={pVu} />}
              {fin && t >= T.recuFin && (
                <div style={{position: 'absolute', left: 16, right: 16, top: 16, padding: '16px 20px', borderRadius: 26, background: 'rgba(236,238,242,0.96)', transform: `translateY(${(1 - pBandeau) * -160}px)`, display: 'flex', gap: 14, alignItems: 'center'}}>
                  <span style={{width: 48, height: 48, borderRadius: 14, background: '#2FCB6A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                    <svg width="28" height="28" viewBox="0 0 24 24">
                      <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                    </svg>
                  </span>
                  <div style={{fontFamily: POLICES.texte, color: C.nuit}}>
                    <div style={{fontWeight: 700, fontSize: 22}}>{E.lina}</div>
                    <div style={{fontSize: 24}}>{E.bienArrivee}</div>
                  </div>
                </div>
              )}
            </>
          }
        >
          <Bulle moi heure="00:52" vu={false}>
            {E.soeurMessage}
          </Bulle>
          {t >= T.recu && (
            <Bulle moi={false} heure="01:12" p={pRecu}>
              <Carte transferee />
            </Bulle>
          )}
          {fin && t >= T.recuFin && (
            <Bulle moi={false} heure={E.heureFin} p={pRecuFin}>
              {E.bienArrivee}
            </Bulle>
          )}
        </Telephone>

        {/* carte en vol pendant le transfert */}
        {t >= T.transfert + 0.2 && t < T.recu && (
          <div
            style={{
              position: 'absolute',
              left: mix(TEL.gauche + 120, TEL.droite + 120, pVol),
              top: mix(TEL.haut + 520, TEL.haut + 500, pVol) - Math.sin(pVol * Math.PI) * 160,
              width: 300,
              padding: 16,
              borderRadius: 20,
              background: C.bulleMoi,
              transform: `scale(${mix(0.8, 0.6, pVol)}) rotate(${Math.sin(pVol * Math.PI) * 6}deg)`,
              boxShadow: '0 20px 40px rgba(22,33,58,0.4)',
              opacity: 0.95,
            }}
          >
            <Carte />
          </div>
        )}
      </div>

      {/* légendes sous les téléphones, façon fiche technique */}
      {z < 0.05 && (
        <>
          <div style={{position: 'absolute', left: TEL.gauche + 10, top: TEL.haut + TEL.hauteur + 24, fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: C.nuit, opacity: 0.6}}>
            01 — {E.lina.toUpperCase()}
          </div>
          <div style={{position: 'absolute', left: TEL.droite + 10, top: TEL.haut + TEL.hauteur + 24, fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 24, letterSpacing: 3, color: C.nuit, opacity: 0.6}}>
            02 — {E.soeur.toUpperCase()}
          </div>
        </>
      )}
    </AbsoluteFill>
  );
};

/** Plan intérieur (P4), étalonné bleu froid. */
const Interieur: React.FC = () => {
  const src = fichierOuNull(JP7.plan.src);
  const t = useT();
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {src && (
        <Sequence from={Math.round((T.p4 - 0.2) * DEC.fps)} layout="none">
          <OffthreadVideo
            src={src}
            muted
            trimBefore={Math.round(JP7.plan.debutSource * DEC.fps)}
            playbackRate={JP7.plan.vitesse}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: `${JP7.plan.cadrage * 100}% 50%`,
              transform: `scale(${mix(1.04, 1.12, prog(t, T.p4, T.ecrans))})`,
              filter: 'saturate(0.55) brightness(0.72) contrast(1.05) hue-rotate(12deg)',
            }}
          />
        </Sequence>
      )}
      <AbsoluteFill style={{background: 'rgba(22,33,58,0.35)', mixBlendMode: 'multiply'}} />
    </AbsoluteFill>
  );
};

/** Mot discret sur le plan intérieur. */
const Mot: React.FC<{t: number; de: number; a: number; texte: string}> = ({t, de, a, texte}) => {
  if (t < de || t > a) return null;
  const p = ease.out(prog(t, de, de + 0.5));
  const sortie = 1 - prog(t, a - 0.25, a);
  return (
    <div style={{position: 'absolute', left: 64, top: 1240, fontFamily: POLICES.texte, fontWeight: 300, fontSize: 84, color: '#fff', opacity: p * sortie, transform: `translateY(${(1 - p) * 20}px)`, textShadow: '0 4px 30px rgba(0,0,0,0.6)'}}>
      <div style={{width: mix(0, 120, p), height: 3, background: C.ciel, marginBottom: 22}} />
      {texte}
    </div>
  );
};

export const JPDec7: React.FC = () => {
  const t = useT();
  const bande = fichierOuNull(JP7.bande);
  const logoT = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

  const oP4 = prog(t, T.p4 - 0.15, T.p4 + 0.15) * (1 - prog(t, T.ecrans - 0.15, T.ecrans + 0.15));
  const oFin = prog(t, T.fin, T.fin + 0.4);

  // fin : logo, phrase en serif, numéro
  const pL = ressort(t, T.fin, 1.4, 6);
  const pR = ease.out(prog(t, T.ecrivez, T.ecrivez + 0.35));
  const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
  const visibles = [3, 5, 7, 9];
  let nb = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nb = visibles[i];
  });

  return (
    <AbsoluteFill style={{background: C.gris}}>
      {oFin < 1 && <Ecrans t={t} />}
      {oP4 > 0 && (
        <AbsoluteFill style={{opacity: oP4}}>
          <Interieur />
          <Mot t={t} de={T.clim} a={T.musique} texte={X.clim} />
          <Mot t={t} de={T.musique} a={T.conduite} texte={X.musique} />
          <Mot t={t} de={T.conduite} a={T.ecrans} texte={X.conduite} />
        </AbsoluteFill>
      )}

      {/* textes du haut (sur le gris) */}
      <Lignes t={t} des={T.hook} a={T.heure[0]} lignes={X.hook} taille={88} y={250} accent={3} />
      {t >= T.heure[0] && t < T.zoom && (
        <div style={{position: 'absolute', left: 64, top: 260, opacity: 1 - prog(t, T.zoom - 0.2, T.zoom)}}>
          <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 170, lineHeight: 1, color: C.nuit, letterSpacing: -4, opacity: ease.out(prog(t, T.heure[0], T.heure[0] + 0.3))}}>{X.heure[0]}</div>
          <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 58, color: C.nuit, marginTop: 16, opacity: ease.out(prog(t, T.heure[1], T.heure[1] + 0.4))}}>{X.heure[1]}</div>
        </div>
      )}
      <Lignes t={t} des={T.chauffeur} a={T.transfert} lignes={X.chauffeur} taille={70} y={225} />
      <Lignes t={t} des={T.envoye} a={T.p4} lignes={X.envoye} taille={80} y={250} accent={1} />
      {t >= T.ecrans + 0.1 && t < T.fin && (
        <div style={{position: 'absolute', left: 64, top: 260, opacity: 1 - prog(t, T.fin - 0.2, T.fin)}}>
          <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 170, lineHeight: 1, color: C.nuit, letterSpacing: -4, opacity: ease.out(prog(t, T.ecrans + 0.1, T.ecrans + 0.4))}}>{X.deuxMots[0]}</div>
          <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 58, color: C.nuit, marginTop: 16, opacity: ease.out(prog(t, 20.14, 20.5))}}>{X.deuxMots[1]}</div>
        </div>
      )}

      {/* fin */}
      {oFin > 0 && (
        <AbsoluteFill style={{opacity: oFin, background: `radial-gradient(circle at 50% 30%, #22325A, ${C.nuit} 70%)`}}>
          <div style={{position: 'absolute', left: 0, right: 0, top: 300, display: 'flex', justifyContent: 'center', transform: `scale(${mix(1.2, 1, clamp(pL))})`, opacity: clamp(pL * 2)}}>
            <Img src={logoT} style={{width: 560}} />
          </div>
          {t >= T.rentrer && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 640, textAlign: 'center', fontFamily: POLICES_MOTION.serif, fontWeight: 700, color: '#fff'}}>
              <div style={{fontSize: 92, opacity: ease.out(prog(t, T.rentrer, T.rentrer + 0.6)), transform: `translateY(${(1 - ease.out(prog(t, T.rentrer, T.rentrer + 0.6))) * 20}px)`}}>{X.rentrer}</div>
              {X.autres.map((l, i) => {
                const p = ease.out(prog(t, T.autres + i * 0.5, T.autres + i * 0.5 + 0.6));
                return (
                  <div key={i} style={{fontSize: 72, fontStyle: 'italic', color: C.ciel, lineHeight: 1.1, marginTop: i === 0 ? 18 : 0, opacity: p, transform: `translateY(${(1 - p) * 20}px)`}}>
                    {l}
                  </div>
                );
              })}
            </div>
          )}
          {t >= T.ecrivez && (
            <div style={{position: 'absolute', left: 0, right: 0, top: 1060, textAlign: 'center', opacity: pR, transform: `translateY(${(1 - pR) * 30}px)`}}>
              <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 36px', borderRadius: 60, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.3)', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 46, color: '#fff'}}>
                <span style={{width: 58, height: 58, borderRadius: 29, background: '#2FCB6A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                  <svg width="32" height="32" viewBox="0 0 24 24">
                    <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                  </svg>
                </span>
                {X.ecrivez}
              </span>
              <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 64, color: C.ciel, marginTop: 30}}>+237</div>
              <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 145, lineHeight: 1.05, color: '#fff', letterSpacing: -3, whiteSpace: 'nowrap'}}>
                {chiffres.split('').map((ch, i) => {
                  const ordre = visibles.findIndex((v) => i < v);
                  const q = ease.back(prog(t, T.numero[ordre], T.numero[ordre] + 0.25), 2);
                  return (
                    <span key={i} style={{display: 'inline-block', marginLeft: i === 3 || i === 6 ? 36 : 0, opacity: i < nb ? 1 : 0.12, transform: `translateY(${(1 - q) * 26}px)`}}>
                      {ch}
                    </span>
                  );
                })}
              </div>
            </div>
          )}
        </AbsoluteFill>
      )}

      {/* petit logo JP, coin haut droit, sur une pastille bleu nuit, jusqu'à la fin */}
      {t < T.fin && (
        <div style={{position: 'absolute', top: 150, right: 56, padding: '10px 14px', borderRadius: 18, background: C.nuit, opacity: DEC.logoPetit.opacite}}>
          <Img src={logoT} style={{width: DEC.logoPetit.largeur - 28, display: 'block'}} />
        </div>
      )}
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
