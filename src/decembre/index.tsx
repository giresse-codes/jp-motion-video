// Compositions du programme de décembre 2026 (JPDecN), une par fiche de decembre/fiches/.
import {Composition} from 'remotion';
import {DEC, JP1, JP2, JP3, JP4} from './config';
import {JPDec1} from './JPDec1';
import {JPDec2} from './JPDec2';
import {JPDec3} from './JPDec3';
import {JPDec4} from './JPDec4';

export const CompositionsDecembre: React.FC = () => (
  <>
    <Composition id="JPDec1" component={JPDec1} durationInFrames={JP1.dureeS * DEC.fps} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec2" component={JPDec2} durationInFrames={JP2.dureeS * DEC.fps} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec3" component={JPDec3} durationInFrames={JP3.dureeS * DEC.fps} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec4" component={JPDec4} durationInFrames={Math.round(JP4.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
  </>
);
