// JP #15 « Obsédé » : trend « Doomsday interview meme ». Une note de téléphone qui se tape au rythme de la voix,
// sans personnage. Blanc cassé, texte noir, soulignement jaune. Rouge : seulement le logo.
// Fonction pure du temps t (s). Valeurs : JP15 dans ./config.
import {AbsoluteFill, Audio, Img, staticFile} from 'remotion';
import type {ReactNode} from 'react';
import {POLICES} from '../config';
import {clamp, ease, hasard, mix, prog, ressort, useT} from '../motion/commun';
import {fichierOuNull} from '../lib/assets';
import {DEC, JP15} from './config';

const C = JP15.couleurs;
const T = JP15.t;
const X = JP15.textes;

const HAUT = 420; // début du texte de la note
const PAGE = 1460; // hauteur d'une « page » de note (on fait défiler page par page)

/** Surlignage jaune façon stylo (sous le bas des lettres). */
const Souligne: React.FC<{p?: number; children: ReactNode}> = ({p = 1, children}) => (
  <span style={{backgroundImage: `linear-gradient(transparent 60%, ${C.jaune} 60%, ${C.jaune} 92%, transparent 92%)`, backgroundRepeat: 'no-repeat', backgroundSize: `${clamp(p) * 100}% 100%`}}>{children}</span>
);

/** Texte tapé lettre à lettre entre `de` et `a`, avec curseur clignotant pendant la frappe. */
const Tape: React.FC<{t: number; de: number; a: number; texte: string; rendu?: (s: string, fini: boolean) => ReactNode}> = ({t, de, a, texte, rendu}) => {
  if (t < de) return null;
  const lettres = Array.from(texte);
  const n = Math.round(lettres.length * prog(t, de, a));
  const s = lettres.slice(0, n).join('');
  const fini = n >= lettres.length;
  const curseur = t < a + 0.4 && Math.floor(t * 3) % 2 === 0;
  return (
    <>
      {rendu ? rendu(s, fini) : s}
      <span style={{display: 'inline-block', width: 6, height: '0.95em', marginLeft: 4, verticalAlign: '-0.12em', background: C.jaune, opacity: curseur ? 1 : 0}} />
    </>
  );
};

export const JPDec15: React.FC<{tendance?: boolean}> = ({tendance = false}) => {
  const t = useT();
  const bande = fichierOuNull(tendance ? JP15.bandeTendance : JP15.bande);
  const logoT = fichierOuNull('logo-transparent.png') ?? staticFile('logo.png');

  // défilement de la note : page 1 → page 2 (après « obsédé ») → page 3 (logo)
  const defile = ease.inOut(prog(t, T.savez[0] - 0.45, T.savez[0] - 0.05)) * PAGE + ease.inOut(prog(t, T.logo - 0.4, T.logo)) * PAGE;
  // secousse sur « AVANT DE MONTER. »
  const choc = t >= T.avant ? Math.exp(-9 * (t - T.avant)) * 26 : 0;
  const sx = (hasard(Math.floor(t * 40)) - 0.5) * choc;
  const sy = (hasard(Math.floor(t * 40) + 5) - 0.5) * choc;

  const pAvant = ressort(t, T.avant, 2.4, 12);
  const pObs = ease.out(prog(t, T.obsede, T.obsede + 0.4));
  const pLogo = ressort(t, T.logo, 1.6, 8);
  const pR = ease.out(prog(t, T.ecrivez, T.ecrivez + 0.4));
  const chiffres = DEC.numero.replace('+237', '').replace(/\s/g, '');
  const visibles = [3, 5, 7, 9];
  let nb = 0;
  T.numero.forEach((d, i) => {
    if (t >= d) nb = visibles[i];
  });

  return (
    <AbsoluteFill style={{background: C.papier, overflow: 'hidden'}}>
      {/* en-tête de l'appli de notes */}
      <div style={{position: 'absolute', left: 50, right: 50, top: 250, display: 'flex', alignItems: 'center', fontFamily: POLICES.texte, fontWeight: 600, fontSize: 44, color: '#B8901A'}}>
        <svg width="34" height="34" viewBox="0 0 24 24" style={{marginRight: 6}}>
          <path d="M15 5l-7 7 7 7" fill="none" stroke="#B8901A" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        {X.entete}
      </div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 330, textAlign: 'center', fontFamily: POLICES.texte, fontSize: 28, color: C.gris}}>{X.date}</div>
      <div style={{position: 'absolute', left: 0, right: 0, top: 385, height: 2, background: C.trait}} />

      {/* corps de la note (défile) */}
      <div style={{position: 'absolute', left: 0, right: 0, top: 390, bottom: 0, overflow: 'hidden'}}>
        <div style={{position: 'absolute', left: 64, right: 64, top: HAUT - 390, transform: `translate(${sx}px, ${sy - defile}px)`, color: C.encre}}>
          {/* page 1 */}
          <div style={{height: PAGE}}>
            <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 100, lineHeight: 1.1, letterSpacing: -3}}>
              <Tape
                t={t}
                de={T.eux[0]}
                a={T.eux[1]}
                texte={X.eux}
                rendu={(s) => {
                  // « taxi » souligné en jaune dès qu'il est tapé
                  const morceaux = s.split(/(taxi)/);
                  return morceaux.map((m, i) => (m === 'taxi' ? <Souligne key={i}>{m}</Souligne> : <span key={i}>{m}</span>));
                }}
              />
            </div>
            <div style={{fontFamily: POLICES.texte, fontWeight: 600, fontSize: 52, color: '#444', marginTop: 50}}>
              <Tape t={t} de={T.moi[0]} a={T.moi[1]} texte={X.moi} />
            </div>
            {X.liste.map((l, i) => {
              const [d, a] = T.liste[i];
              if (t < d) return null;
              return (
                <div key={l} style={{display: 'flex', alignItems: 'center', gap: 28, marginTop: 26, fontFamily: POLICES.titre, fontWeight: 800, fontSize: 92, letterSpacing: -2}}>
                  <span style={{width: 58, height: 58, borderRadius: 29, border: `5px solid ${C.encre}`, background: t >= a ? C.jaune : 'transparent', flexShrink: 0}} />
                  <span>
                    <Tape t={t} de={d} a={a} texte={l} rendu={(s, fini) => (fini ? <Souligne p={prog(t, a, a + 0.3)}>{s}</Souligne> : s)} />
                  </span>
                </div>
              );
            })}
            {t >= T.avant && (
              <div style={{marginTop: 70, transform: `scale(${mix(1.5, 1, clamp(pAvant))}) rotate(-2deg)`, transformOrigin: '0 50%', opacity: clamp(pAvant * 3)}}>
                <span style={{display: 'inline-block', padding: '10px 24px', background: C.jaune, fontFamily: POLICES.titre, fontWeight: 900, fontSize: 150, letterSpacing: -5, lineHeight: 1.0, whiteSpace: 'pre'}}>{X.avant.replace('DE ', 'DE\n')}</span>
              </div>
            )}
            {t >= T.obsede && <div style={{fontFamily: POLICES.texte, fontStyle: 'italic', fontWeight: 600, fontSize: 54, color: '#444', marginTop: 40, opacity: pObs}}>{X.obsede}</div>}
          </div>

          {/* page 2 */}
          <div style={{height: PAGE}}>
            <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 76, lineHeight: 1.15, letterSpacing: -2}}>
              <Tape t={t} de={T.savez[0]} a={T.savez[1]} texte={X.savez} />
            </div>
            {t >= T.carte[0] && (
              <div style={{marginTop: 60, padding: '40px 44px', borderRadius: 36, background: C.encre, color: '#fff', transform: `translateY(${(1 - clamp(ressort(t, T.carte[0], 2.2, 10))) * 60}px)`, opacity: clamp(ressort(t, T.carte[0], 2.2, 10) * 3)}}>
                <div style={{fontFamily: POLICES.texte, fontWeight: 700, fontSize: 30, letterSpacing: 6, color: C.jaune}}>JP SERVICE EXPRESS URBAINE</div>
                {X.carte.map((c, i) => {
                  const d = T.carte[i];
                  if (t < d) return null;
                  const p = ease.back(prog(t, d + 0.2, d + 0.5), 2.5);
                  return (
                    <div key={c} style={{display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 30, fontFamily: POLICES.titre, fontWeight: 800, fontSize: 62}}>
                      <span>
                        <Tape t={t} de={d} a={d + 0.7} texte={c} />
                      </span>
                      <span style={{width: 78, height: 78, borderRadius: 39, background: C.jaune, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', transform: `scale(${clamp(p)})`, flexShrink: 0}}>
                        <svg width="48" height="48" viewBox="0 0 24 24">
                          <path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke={C.encre} strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" />
                        </svg>
                      </span>
                    </div>
                  );
                })}
              </div>
            )}
            <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 96, lineHeight: 1.1, letterSpacing: -3, marginTop: 70}}>
              <Tape t={t} de={T.slogan[0]} a={T.slogan[1]} texte={X.slogan} />
            </div>
          </div>

          {/* page 3 : logo collé dans la note, WhatsApp, numéro */}
          <div style={{height: PAGE}}>
            {t >= T.logo - 0.4 && (
              <div style={{display: 'flex', justifyContent: 'center', transform: `scale(${mix(0.85, 1, clamp(pLogo))}) rotate(${mix(-4, -1.5, clamp(pLogo))}deg)`, opacity: clamp(pLogo * 2 + 0.2)}}>
                <div style={{padding: '50px 60px', borderRadius: 36, background: C.encre, boxShadow: '0 20px 40px rgba(0,0,0,0.18)'}}>
                  <Img src={logoT} style={{width: 560, display: 'block'}} />
                </div>
              </div>
            )}
            {t >= T.ecrivez && (
              <div style={{marginTop: 90, textAlign: 'center', opacity: pR, transform: `translateY(${(1 - pR) * 30}px)`}}>
                <span style={{display: 'inline-flex', alignItems: 'center', gap: 18, padding: '16px 34px', borderRadius: 60, background: '#fff', border: `3px solid ${C.encre}`, fontFamily: POLICES.texte, fontWeight: 700, fontSize: 46, color: C.encre}}>
                  <span style={{width: 58, height: 58, borderRadius: 29, background: '#2FCB6A', display: 'inline-flex', alignItems: 'center', justifyContent: 'center'}}>
                    <svg width="32" height="32" viewBox="0 0 24 24">
                      <path fill="#fff" d="M12 3C6.5 3 2 6.6 2 11c0 2.4 1.3 4.5 3.4 6L4.5 21l4.3-2.3c1 .2 2.1.3 3.2.3 5.5 0 10-3.6 10-8s-4.5-8-10-8z" />
                    </svg>
                  </span>
                  {X.ecrivez}
                </span>
                <div style={{fontFamily: POLICES.titre, fontWeight: 800, fontSize: 64, color: C.gris, marginTop: 34}}>+237</div>
                <div style={{fontFamily: POLICES.titre, fontWeight: 900, fontSize: 140, lineHeight: 1.1, color: C.encre, letterSpacing: -3, whiteSpace: 'nowrap'}}>
                  {chiffres.split('').map((ch, i) => {
                    const ordre = visibles.findIndex((v) => i < v);
                    const q = ease.back(prog(t, T.numero[ordre], T.numero[ordre] + 0.25), 2);
                    const on = i < nb;
                    return (
                      <span key={i} style={{display: 'inline-block', marginLeft: i === 3 || i === 6 ? 34 : 0, opacity: on ? 1 : 0.12, transform: `translateY(${(1 - q) * 26}px)`, backgroundImage: on ? `linear-gradient(transparent 70%, ${C.jaune} 70%, ${C.jaune} 92%, transparent 92%)` : 'none'}}>
                        {ch}
                      </span>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* petit logo JP, coin haut droit, jusqu'au logo final */}
      {t < T.logo - 0.4 && (
        <div style={{position: 'absolute', top: 150, right: 56, padding: '10px 14px', borderRadius: 18, background: C.encre, opacity: DEC.logoPetit.opacite}}>
          <Img src={logoT} style={{width: DEC.logoPetit.largeur - 28, display: 'block'}} />
        </div>
      )}
      {bande && <Audio src={bande} />}
    </AbsoluteFill>
  );
};
