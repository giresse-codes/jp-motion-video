import React from 'react';
import {Composition} from 'remotion';
import {Robes} from './Robes';
import {VIDEO} from './config';
import {TOTAL_FRAMES} from './timing';

export const RemotionRoot: React.FC = () => (
  <Composition id="Robes" component={Robes} durationInFrames={TOTAL_FRAMES} fps={VIDEO.fps} width={VIDEO.width} height={VIDEO.height} />
);
