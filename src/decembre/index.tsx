// Compositions du programme de décembre 2026 (JPDecN), une par fiche de decembre/fiches/.
import {Composition} from 'remotion';
import {DEC, JP1} from './config';
import {JPDec1} from './JPDec1';

export const CompositionsDecembre: React.FC = () => (
  <>
    <Composition id="JPDec1" component={JPDec1} durationInFrames={JP1.dureeS * DEC.fps} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
  </>
);
