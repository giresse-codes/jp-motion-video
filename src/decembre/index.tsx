// Compositions du programme de décembre 2026 (JPDecN), une par fiche de decembre/fiches/.
import {Composition} from 'remotion';
import {DEC, JP1, JP2, JP3, JP4, JP5, JP6, JP7, JP8, JP11, JP12, JP13, JP14, JP15, JP16, JP23} from './config';
import {JPDec1} from './JPDec1';
import {JPDec2} from './JPDec2';
import {JPDec3} from './JPDec3';
import {JPDec4} from './JPDec4';
import {JPDec5} from './JPDec5';
import {JPDec6} from './JPDec6';
import {JPDec7} from './JPDec7';
import {JPDec8} from './JPDec8';
import {JPDec11} from './JPDec11';
import {JPDec12} from './JPDec12';
import {JPDec13} from './JPDec13';
import {JPDec14} from './JPDec14';
import {JPDec15} from './JPDec15';
import {JPDec16} from './JPDec16';
import {JPDec23} from './JPDec23';

export const CompositionsDecembre: React.FC = () => (
  <>
    <Composition id="JPDec1" component={JPDec1} durationInFrames={JP1.dureeS * DEC.fps} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec2" component={JPDec2} durationInFrames={JP2.dureeS * DEC.fps} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec3" component={JPDec3} durationInFrames={JP3.dureeS * DEC.fps} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec4" component={JPDec4} durationInFrames={Math.round(JP4.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec5" component={JPDec5} durationInFrames={Math.round(JP5.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec6" component={JPDec6} durationInFrames={Math.round(JP6.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec7" component={JPDec7} durationInFrames={Math.round(JP7.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec8" component={JPDec8} durationInFrames={Math.round(JP8.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec11" component={JPDec11} durationInFrames={Math.round(JP11.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: false}} />
    {/* même vidéo avec le son de la trend (bande-tendance.wav, non commitée) */}
    <Composition id="JPDec11Tendance" component={JPDec11} durationInFrames={Math.round(JP11.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: true}} />
    <Composition id="JPDec12" component={JPDec12} durationInFrames={Math.round(JP12.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} />
    <Composition id="JPDec13" component={JPDec13} durationInFrames={Math.round(JP13.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: false}} />
    <Composition id="JPDec13Tendance" component={JPDec13} durationInFrames={Math.round(JP13.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: true}} />
    <Composition id="JPDec14" component={JPDec14} durationInFrames={Math.round(JP14.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: false}} />
    <Composition id="JPDec14Tendance" component={JPDec14} durationInFrames={Math.round(JP14.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: true}} />
    <Composition id="JPDec15" component={JPDec15} durationInFrames={Math.round(JP15.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: false}} />
    <Composition id="JPDec15Tendance" component={JPDec15} durationInFrames={Math.round(JP15.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: true}} />
    <Composition id="JPDec16" component={JPDec16} durationInFrames={Math.round(JP16.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: false}} />
    <Composition id="JPDec16Tendance" component={JPDec16} durationInFrames={Math.round(JP16.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: true}} />
    <Composition id="JPDec23" component={JPDec23} durationInFrames={Math.round(JP23.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: false}} />
    <Composition id="JPDec23Tendance" component={JPDec23} durationInFrames={Math.round(JP23.dureeS * DEC.fps)} fps={DEC.fps} width={DEC.largeur} height={DEC.hauteur} defaultProps={{tendance: true}} />
  </>
);
