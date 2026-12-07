// Enregistre les compositions du programme de décembre (JPDec1, JPDec2…).
import {Composition} from 'remotion';
import {DECEMBRE, JP1, JP3, JP4} from './config';
import {Jp1} from './Jp1';
import {Jp3} from './Jp3';
import {Jp4} from './Jp4';

const VIDEOS = [
  {...JP1, composant: Jp1},
  {...JP3, composant: Jp3},
  {...JP4, composant: Jp4},
];

export const CompositionsDecembre: React.FC = () => (
  <>
    {VIDEOS.map((v) => (
      <Composition key={v.id} id={v.id} component={v.composant} durationInFrames={Math.round(v.duree * DECEMBRE.fps)} fps={DECEMBRE.fps} width={DECEMBRE.largeur} height={DECEMBRE.hauteur} />
    ))}
  </>
);
