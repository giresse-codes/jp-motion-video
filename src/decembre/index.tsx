// Enregistre les compositions du programme de décembre (JPDec1, JPDec2…).
import {Composition} from 'remotion';
import {DECEMBRE, JP1} from './config';
import {Jp1} from './Jp1';

const VIDEOS = [{...JP1, composant: Jp1}];

export const CompositionsDecembre: React.FC = () => (
  <>
    {VIDEOS.map((v) => (
      <Composition key={v.id} id={v.id} component={v.composant} durationInFrames={Math.round(v.duree * DECEMBRE.fps)} fps={DECEMBRE.fps} width={DECEMBRE.largeur} height={DECEMBRE.hauteur} />
    ))}
  </>
);
