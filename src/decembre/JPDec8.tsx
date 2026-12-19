// JP #8 « Was it worth it? » : review façon créateur tech américain (notes, verdict), en anglais.
// Blanc studio, noir, un seul accent jaune fluo pour les notes. Rouge : seulement le logo.
// Fonction pure du temps t (s), calée sur decembre/videos/jp-8/voix.mp3. Valeurs : JP8 dans ./config.
import {AbsoluteFill, Audio, Img, OffthreadVideo, Sequence, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {POLICES_MOTION} from '../motion/config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP8} from './config';

const C = JP8.couleurs;
const T = JP8.t;
const X = JP8.textes;
const G = POLICES_MOTION.grotesk;
type Plan = {src: string; debutSource: number; vitesse: number; cadrage: number};

/** Plan vidéo plein cadre (recadré en vertical par object-fit). */
const Clip: React.FC<{plan: Plan; de: number; zoom?: number}> = ({plan, de, zoom = 1}) => {
  const src = fichierOuNull(plan.src);
  return (
    <AbsoluteFill style={{background: '#000', overflow: 'hidden'}}>
      {src && (
        <Sequence from={Math.round(de * DEC.fps)} layout="none">
          <OffthreadVideo
            src={src}
            muted
            trimBefore={Math.round(plan.debutSource * DEC.fps)}
            playbackRate={plan.vitesse}
            style={{
              position: 'absolute',
              inset: 0,
              width: '100%',
              height: '100%',
              objectFit: 'cover',
              objectPosition: `${plan.cadrage * 100}% 50%`,
              transform: `scale(${zoom})`,
              filter: 'saturate(0.85) contrast(1.05)',
            }}
          />
        </Sequence>
      )}
    </AbsoluteFill>
  );
};

/** Mot surligné en jaune (le surlignage se déroule de gauche à droite). */
const Surligne: React.FC<{p: number; children: ReactNode}> = ({p, children}) => (
  <span style={{position: 'relative', display: 'inline-block'}}>
    <span style={{position: 'absolute', left: -10, right: -10, top: '12%', bottom: '4%', background: C.jaune, transformOrigin: '0 50%', transform: `scaleX(${clamp(p)})`}} />
    <span style={{position: 'relative'}}>{children}</span>
  </span>
);

/** Lignes qui montent une à une. */
const Lignes: React.FC<{t: number; des: readonly number[]; lignes: readonly ReactNode[]; taille: number; y: number; couleur?: string}> = ({t, des, lignes, taille, y, couleur = C.noir}) => (
  <div style={{position: 'absolute', left: 64, right: 64, top: y}}>
    {lignes.map((l, i) => {
      const p = ease.outQuint(prog(t, des[i], des[i] + 0.4));
      return (
        <div key={i} style={{overflow: 'hidden', lineHeight: 1.12, paddingBottom: 4}}>
          <div style={{fontFamily: G, fontWeight: 700, fontSize: taille, letterSpacing: -2, color: couleur, transform: `translateY(${(1 - p) * 110}%)`, whiteSpace: 'nowrap'}}>{l}</div>
        </div>
      );
    })}
  </div>
);

/** Étiquette de prix tamponnée + « ? » jaune qui tourne (image 0). */
const Etiquette: React.FC<{t: number}> = ({t}) => {
  const p = ease.out(prog(t, 0, 0.18));
  const choc = Math.exp(-12 * t) * 14;
  return (
    <div style={{position: 'absolute', left: 110, top: 760, width: 840, transform: `rotate(-6deg) scale(${mix(1.07, 1, p)}) translate(${(hasard(Math.floor(t * 50)) - 0.5) * choc}px, 0)`}}>
      <div style={{position: 'relative', height: 470, borderRadius: 40, border: `12px solid ${C.noir}`, background: '#fff', display: 'flex', flexDirection: 'column', justifyContent: 'center', paddingLeft: 150, boxShadow: '0 30px 0 rgba(0,0,0,0.12)'}}>
        {/* trou de l'étiquette + ficelle */}
        <div style={{position: 'absolute', left: 50, top: 205, width: 60, height: 60, borderRadius: 30, border: `10px solid ${C.noir}`}} />
        <div style={{fontFamily: G, fontWeight: 700, fontSize: 210, lineHeight: 0.95, letterSpacing: -8, color: C.noir}}>{X.prix}</div>
        <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 800, fontSize: 80, letterSpacing: 8, color: C.noir}}>{X.devise}</div>
      </div>
      {/* « ? » jaune qui tourne */}
      <div style={{position: 'absolute', right: -40, top: -110, width: 220, height: 220, borderRadius: 110, background: C.jaune, border: `10px solid ${C.noir}`, display: 'flex', alignItems: 'center', justifyContent: 'center', transform: `rotate(6deg) rotateY(${t * 200}deg)`}}>
        <span style={{fontFamily: G, fontWeight: 700, fontSize: 170, color: C.noir, lineHeight: 1}}>?</span>
      </div>
    </div>
  );
};

/** Barre de 10 segments qui se remplit en jaune, et la note. */
const Note: React.FC<{t: number; de: number; note: number}> = ({t, de, note}) => {
  const pN = ressort(t, de + 0.1 * note, 2.4, 10);
  return (
    <div style={{display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginTop: 26}}>
      <div style={{display: 'flex', gap: 10}}>
        {Array.from({length: 10}, (_, i) => {
          const on = i < note && t >= de + i * 0.07;
          return <div key={i} style={{width: 46, height: 64, borderRadius: 10, background: on ? C.jaune : '#E4E4E0', border: `4px solid ${on ? C.noir : '#E4E4E0'}`, transform: `scaleY(${on ? mix(1.25, 1, clamp(ease.out(prog(t, de + i * 0.07, de + i * 0.07 + 0.2)))) : 1})`}} />;
        })}
      </div>
      <div style={{fontFamily: G, fontWeight: 700, fontSize: 130, lineHeight: 0.8, letterSpacing: -5, color: C.noir, opacity: t >= de ? clamp(pN * 2) : 0.15, transform: `scale(${t >= de ? mix(1.6, 1, clamp(pN)) : 1})`, transformOrigin: '100% 100%', whiteSpace: 'nowrap'}}>
        {t >= de ? note : '–'}
        <span style={{fontSize: 56, letterSpacing: 0, color: C.gris}}>/10</span>
      </div>
    </div>
  );
};

/** Fiche de notation sur un plan vidéo. */
const Notation: React.FC<{t: number; i: number}> = ({t, i}) => {
  const n = X.notes[i];
  const r = T.notes[i];
  const pC = ease.outQuint(prog(t, r.de + 0.1, r.de + 0.5));
  return (
    <>
      <AbsoluteFill style={{background: 'linear-gradient(180deg, rgba(0,0,0,0.45) 0%, transparent 25%, transparent 50%, rgba(0,0,0,0.55) 100%)'}} />
      {/* rappel des notes déjà données */}
      <div style={{position: 'absolute', left: 64, top: 250, display: 'flex', flexDirection: 'column', gap: 12}}>
        <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: '#fff'}}>
          {X.review} · {i + 1}/3
        </div>
        {X.notes.slice(0, i).map((m) => (
          <div key={m.nom} style={{alignSelf: 'flex-start', padding: '8px 18px', borderRadius: 12, background: 'rgba(11,11,12,0.75)', fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 30, color: '#fff'}}>
            {m.nom} <span style={{color: C.jaune}}>{m.note}/10</span>
          </div>
        ))}
      </div>
      {/* carte blanche */}
      <div style={{position: 'absolute', left: 48, right: 48, top: 1110, padding: '40px 44px 44px', borderRadius: 40, background: C.blanc, transform: `translateY(${(1 - pC) * 500}px)`, boxShadow: '0 30px 60px rgba(0,0,0,0.35)'}}>
        <div style={{fontFamily: G, fontWeight: 700, fontSize: 92, lineHeight: 1, letterSpacing: -3, color: C.noir}}>{n.nom}</div>
        <div style={{display: 'flex', flexWrap: 'wrap', gap: 12, marginTop: 22, minHeight: 64}}>
          {n.puces.map((pu, k) => {
            const d = r.puces[k];
            if (t < d) return null;
            const p = ressort(t, d, 2.6, 12);
            return (
              <span key={pu} style={{padding: '10px 22px', borderRadius: 32, background: C.noir, color: '#fff', fontFamily: POLICES.texte, fontWeight: 600, fontSize: 36, transform: `scale(${mix(0.5, 1, clamp(p))})`, opacity: clamp(p * 3)}}>
                {pu}
              </span>
            );
          })}
        </div>
        <Note t={t} de={r.note} note={n.note} />
      </div>
    </>
  );
};

export const JPDec8: React.FC = () => {
  const t = useT();
  const bande = fichierOuNull(JP8.bande);
  const logoT = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');
  const P = JP8.plans;

  let scene: ReactNode;
  if (t < T.calcul) {
    const pQ = ressort(t, T.question, 2.6, 10);
    scene = (
      <AbsoluteFill style={{background: C.blanc}}>
        <Etiquette t={t} />
        <Lignes
          t={t}
          des={T.hook}
          taille={86}
          y={260}
          lignes={[
            <>
              I paid <Surligne p={prog(t, 0.5, 0.9)}>24,000 FCFA</Surligne>
            </>,
            X.hook[1],
            X.hook[2],
          ]}
        />
        {t >= T.question && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 1420, textAlign: 'center', transform: `scale(${mix(0.6, 1, clamp(pQ))})`, opacity: clamp(pQ * 3)}}>
            <span style={{display: 'inline-block', padding: '18px 40px', background: C.noir, color: C.jaune, fontFamily: G, fontWeight: 700, fontSize: 96, letterSpacing: -2, borderRadius: 20}}>{X.question}</span>
          </div>
        )}
      </AbsoluteFill>
    );
  } else if (t < T.notes[0].de) {
    // calcul : 8 h × 3 000 = 24 000 FCFA
    const L = X.calcul;
    const ap = (d: number) => ease.outQuint(prog(t, d, d + 0.35));
    const ligne = (d: number, contenu: ReactNode, taille: number) => (
      <div style={{overflow: 'hidden'}}>
        <div style={{fontFamily: G, fontWeight: 700, fontSize: taille, lineHeight: 1.05, letterSpacing: -6, color: C.noir, transform: `translateY(${(1 - ap(d)) * 110}%)`, whiteSpace: 'nowrap'}}>{contenu}</div>
      </div>
    );
    scene = (
      <AbsoluteFill style={{background: C.blanc}}>
        <div style={{position: 'absolute', left: 64, top: 300, opacity: ap(T.service)}}>
          <span style={{display: 'inline-block', padding: '12px 24px', borderRadius: 14, background: C.noir, color: '#fff', fontFamily: POLICES_MOTION.mono, fontWeight: 700, fontSize: 34, letterSpacing: 4}}>{L.service}</span>
        </div>
        <div style={{position: 'absolute', left: 64, right: 64, top: 520}}>
          {ligne(T.heures, L.heures, 230)}
          {ligne(T.tarif, <><span style={{color: C.gris}}>{L.fois} </span>{L.tarif}</>, 230)}
          <div style={{height: 12, background: C.noir, margin: '24px 0 30px', transformOrigin: '0 50%', transform: `scaleX(${ease.inOut(prog(t, T.total - 0.2, T.total + 0.1))})`}} />
          {ligne(
            T.total,
            <>
              <span style={{color: C.gris}}>{L.egal} </span>
              <Surligne p={prog(t, T.total + 0.3, T.total + 0.7)}>{L.total.replace(' FCFA', '')}</Surligne>
            </>,
            190,
          )}
          <div style={{fontFamily: POLICES_MOTION.mono, fontWeight: 800, fontSize: 70, letterSpacing: 8, color: C.noir, marginTop: 10, opacity: ap(T.total + 0.2)}}>FCFA</div>
        </div>
      </AbsoluteFill>
    );
  } else if (t < T.meilleur) {
    const i = t < T.notes[1].de ? 0 : t < T.notes[2].de ? 1 : 2;
    const plan = [P.p1, P.p4, P.p5][i];
    const de = T.notes[i].de;
    const fin = i < 2 ? T.notes[i + 1].de : T.meilleur;
    scene = (
      <>
        <Clip plan={plan} de={de} zoom={mix(1.04, 1.14, prog(t, de, fin))} />
        <Notation t={t} i={i} />
      </>
    );
  } else if (t < T.verdict) {
    // liste qui s'allonge
    scene = (
      <AbsoluteFill style={{background: C.blanc}}>
        <Lignes t={t} des={[T.meilleur]} lignes={[X.meilleur]} taille={110} y={300} />
        <div style={{position: 'absolute', left: 64, right: 64, top: 600}}>
          {X.liste.map((l, k) => {
            const d = T.liste[k];
            if (t < d) return null;
            const p = ressort(t, d, 2.4, 11);
            const pC = ease.back(prog(t, d + 0.15, d + 0.4), 2.5);
            const dernier = k === X.liste.length - 1;
            return (
              <div key={l} style={{display: 'flex', alignItems: 'center', gap: 34, marginBottom: 46, transform: `translateX(${(1 - clamp(p)) * -120}px)`, opacity: clamp(p * 3)}}>
                <div style={{width: 110, height: 110, borderRadius: 22, border: `8px solid ${C.noir}`, background: C.jaune, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0}}>
                  <svg width="70" height="70" viewBox="0 0 24 24" style={{transform: `scale(${clamp(pC)})`}}>
                    <path d="M4 12.5l5 5L20 6.5" fill="none" stroke={C.noir} strokeWidth="3.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </div>
                <div style={{fontFamily: G, fontWeight: 700, fontSize: dernier ? 84 : 92, letterSpacing: -3, color: C.noir, whiteSpace: 'nowrap'}}>
                  {dernier ? <Surligne p={prog(t, d + 0.4, d + 0.8)}>{l}</Surligne> : l}
                </div>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    );
  } else if (t < T.fin) {
    // verdict : tampon massif jaune sur noir
    const pT = ease.outQuint(prog(t, T.tampon, T.tampon + 0.16));
    const choc = t >= T.tampon ? Math.exp(-10 * (t - T.tampon)) * 22 : 0;
    scene = (
      <AbsoluteFill style={{background: C.noir, transform: `translate(${(hasard(Math.floor(t * 60)) - 0.5) * choc}px, ${(hasard(Math.floor(t * 60) + 7) - 0.5) * choc}px)`}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 400, textAlign: 'center', fontFamily: POLICES_MOTION.mono, fontWeight: 800, fontSize: 48, letterSpacing: 18, color: C.jaune, opacity: ease.out(prog(t, T.verdict, T.verdict + 0.3))}}>{X.verdict}</div>
        <div style={{position: 'absolute', left: 64, right: 64, top: 520, textAlign: 'center', fontFamily: POLICES.texte, fontWeight: 600, fontSize: 60, color: '#fff', opacity: ease.out(prog(t, T.pourQui, T.pourQui + 0.4))}}>{X.pourQui}</div>
        {t >= T.tampon && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 820, display: 'flex', justifyContent: 'center'}}>
            <div style={{padding: '30px 50px', border: `14px solid ${C.jaune}`, borderRadius: 30, transform: `rotate(-6deg) scale(${mix(2.2, 1, pT)})`, opacity: clamp(pT * 2)}}>
              <div style={{fontFamily: G, fontWeight: 700, fontSize: 210, lineHeight: 0.95, letterSpacing: -10, color: C.jaune, whiteSpace: 'nowrap'}}>{X.tampon}</div>
            </div>
          </div>
        )}
      </AbsoluteFill>
    );
  } else {
    // fin : logo, WhatsApp, numéro, question au public
    const pL = ressort(t, T.fin, 1.4, 6);
    const pR = ease.out(prog(t, T.reservez, T.reservez + 0.35));
    const pQ = ease.out(prog(t, T.question2, T.question2 + 0.4));
    const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
    const visibles = [3, 5, 7, 9];
    let nb = 0;
    T.numero.forEach((d, i) => {
      if (t >= d) nb = visibles[i];
    });
    scene = (
      <AbsoluteFill style={{background: C.noir}}>
        <div style={{position: 'absolute', left: 0, right: 0, top: 330, display: 'flex', justifyContent: 'center', transform: `scale(${mix(1.25, 1, clamp(pL))})`, opacity: clamp(pL * 2)}}>
          <Img src={logoT} style={{width: 600}} />
        </div>
        {t >= T.reservez && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 820, textAlign: 'center', opacity: pR, transform: `translateY(${(1 - pR) * 30}px)`}}>
            <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 36px', borderRadius: 60, background: 'rgba(255,255,255,0.1)', border: '2px solid rgba(255,255,255,0.3)', fontFamily: POLICES.texte, fontWeight: 700, fontSize: 50, color: '#fff'}}>
              <span style={{width: 62, height: 62, borderRadius: 31, background: '#2FCB6A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                <svg width="34" height="34" viewBox="0 0 24 24">
                  <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                </svg>
              </span>
              {X.reservez}
            </span>
            <div style={{fontFamily: G, fontWeight: 700, fontSize: 66, color: C.jaune, marginTop: 34}}>+237</div>
            <div style={{fontFamily: G, fontWeight: 700, fontSize: 150, lineHeight: 1.05, color: '#fff', letterSpacing: -4, whiteSpace: 'nowrap'}}>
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
        {t >= T.question2 && (
          <div style={{position: 'absolute', left: 0, right: 0, top: 1400, textAlign: 'center', opacity: pQ, transform: `translateY(${(1 - pQ) * 20}px)`}}>
            <span style={{display: 'inline-block', padding: '16px 34px', borderRadius: 18, background: C.jaune, color: C.noir, fontFamily: G, fontWeight: 700, fontSize: 64, letterSpacing: -1}}>{X.question2}</span>
          </div>
        )}
      </AbsoluteFill>
    );
  }

  return (
    <AbsoluteFill style={{background: C.blanc}}>
      {scene}
      {/* petit logo JP, coin haut droit, sur pastille noire, jusqu'à la fin */}
      {t < T.fin && (
        <div style={{position: 'absolute', top: 150, right: 56, padding: '10px 14px', borderRadius: 18, background: C.noir, opacity: DEC.logoPetit.opacite}}>
          <Img src={logoT} style={{width: DEC.logoPetit.largeur - 28, display: 'block'}} />
        </div>
      )}
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
