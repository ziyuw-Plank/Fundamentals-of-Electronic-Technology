import type { ComponentType } from 'react';
import * as a1 from './analog1';
import * as a2 from './analog2';
import * as a3 from './analog3';
import * as a4 from './analog4';
import * as a5 from './analog5';
import * as a6 from './analog6';
import * as a7 from './analog7';
import * as a8 from './analog8';
import * as a9 from './analog9';
import * as a10 from './analog10';
import * as a11 from './analog11';
import * as d1 from './digital1';
import * as d2 from './digital2';
import * as d3 from './digital3';
import * as d4 from './digital4';
import * as d5 from './digital5';
import * as d6 from './digital6';
import * as d7 from './digital7';
import * as d8 from './digital8';
import * as d9 from './digital9';
import * as d10 from './digital10';

export const figureRegistry: Record<string, ComponentType<{ className?: string }>> = {
  ...a3.figures,
  ...a4.figures,
  ...a5.figures,
  ...a6.figures,
  ...a7.figures,
  ...a8.figures,
  ...a9.figures,
  ...a10.figures,
  ...a11.figures,
  ...d1.figures,
  ...d2.figures,
  ...d3.figures,
  ...d4.figures,
  ...d5.figures,
  ...d6.figures,
  ...d7.figures,
  ...d8.figures,
  ...d9.figures,
  ...d10.figures,
  'a1-source-model': a1.A1SourceModel,
  'a1-amp-model': a1.A1AmpModel,
  'a1-freq-response': a1.A1FreqResponse,
  'a2-symbol': a2.A2Symbol,
  'a2-transfer': a2.A2Transfer,
  'a2-noninv': a2.A2NonInv,
  'a2-follower': a2.A2Follower,
  'a2-inverting': a2.A2Inverting,
  'a2-difference': a2.A2Difference,
  'a2-instrumentation': a2.A2Instrumentation,
  'a2-summing': a2.A2Summing,
  'a2-integrator': a2.A2Integrator,
  'a2-differentiator': a2.A2Differentiator,
};
