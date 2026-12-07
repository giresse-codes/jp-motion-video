// Enregistre les compositions du programme de décembre 2026 (JPDec<n>). Règles : decembre/PROMPT-GLOBAL.md.
import {Composition} from 'remotion';
import {chargerPolicesDec} from './commun';
import {DEC, JP2, JP5} from './config';
import {JPDec2} from './JPDec2';
import {JPDec5} from './JPDec5';

chargerPolicesDec();

const VIDEOS = [
  {id: JP2.id, duree: JP2.duree, composant: JPDec2},
  {id: JP5.id, duree: JP5.duree, composant: JPDec5},
];

export const CompositionsDecembre: React.FC = () => (
  <>
    {VIDEOS.map((v) => (
      <Composition key={v.id} id={v.id} component={v.composant} durationInFrames={Math.round(v.duree * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    ))}
  </>
);
