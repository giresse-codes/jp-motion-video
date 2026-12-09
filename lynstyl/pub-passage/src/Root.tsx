import React from 'react';
import {Composition} from 'remotion';
import {Passage} from './Passage';
import {VIDEO} from './config';
import {TOTAL_FRAMES} from './timing';

export const RemotionRoot: React.FC = () => (
  <Composition id="Passage" component={Passage} durationInFrames={TOTAL_FRAMES} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
);
