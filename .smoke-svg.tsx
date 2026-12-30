import React from 'react';
import { mkdirSync, writeFileSync } from 'node:fs';

(globalThis as unknown as { React: typeof React }).React = React;

const l = (zh: string) => zh;
const OUT = '/tmp/opencode/svg';

async function main() {
  const { renderToStaticMarkup } = await import('react-dom/server');
  const { SrDiagram, DDiagram, DLatchTiming } = await import('./src/labs/LatchLab');
  const { TransitionDiagram, FFTiming } = await import('./src/labs/FlipFlopLab');
  const { CounterTrace } = await import('./src/labs/CounterLab');
  const { RegDiagram, RegTrace } = await import('./src/labs/ShiftRegisterLab');
  mkdirSync(OUT, { recursive: true });

  const svgOut = (name: string, el: React.ReactElement, bg: string) => {
    let s = renderToStaticMarkup(el);
    s = s.replace(/^<svg /, '<svg xmlns="http://www.w3.org/2000/svg" ');
    s = s.replace(/(<svg[^>]*>)/, `$1<rect width="100%" height="100%" fill="${bg}"/>`);
    writeFileSync(`${OUT}/${name}.svg`, s);
  };

  svgOut('sr_set', <SrDiagram s r={false} q qn={false} invalid={false} />, '#0b1824');
  svgOut('sr_invalid', <SrDiagram s r q={false} qn={false} invalid />, '#0b1824');
  svgOut('d_transparent', <DDiagram d en q l={l as never} />, '#0b1824');
  svgOut('d_hold', <DDiagram d en={false} q l={l as never} />, '#0b1824');
  svgOut('dlatch_timing', <DLatchTiming l={l as never} />, '#fffdf8');

  svgOut('ff_jk', <TransitionDiagram type="jk" q={false} j k={false} d={false} t={false} l={l as never} />, '#fbfaf6');
  svgOut('ff_d', <TransitionDiagram type="d" q d={false} j={false} k={false} t={false} l={l as never} />, '#fbfaf6');

  const ffEdges = [
    { j: true, k: false, d: false, t: false, qBefore: false, qAfter: true },
    { j: false, k: false, d: false, t: false, qBefore: true, qAfter: true },
    { j: true, k: true, d: false, t: false, qBefore: true, qAfter: false },
    { j: true, k: true, d: false, t: false, qBefore: false, qAfter: true },
    { j: false, k: true, d: false, t: false, qBefore: true, qAfter: false },
    { j: true, k: true, d: false, t: false, qBefore: false, qAfter: true },
    { j: false, k: false, d: false, t: false, qBefore: true, qAfter: true },
    { j: true, k: true, d: false, t: false, qBefore: true, qAfter: false },
    { j: true, k: true, d: false, t: false, qBefore: false, qAfter: true },
    { j: false, k: true, d: false, t: false, qBefore: true, qAfter: false },
    { j: true, k: false, d: false, t: false, qBefore: false, qAfter: true },
    { j: true, k: true, d: false, t: false, qBefore: true, qAfter: false },
  ];
  svgOut('ff_timing_jk', <FFTiming type="jk" edges={ffEdges} l={l as never} />, '#fffdf8');

  const ctrHist = [
    { kind: 'clk' as const, q: 1, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 2, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 3, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 7, mode: 'load' as const, rco: false },
    { kind: 'clk' as const, q: 8, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 9, mode: 'count' as const, rco: true },
    { kind: 'clk' as const, q: 9, mode: 'hold' as const, rco: true },
    { kind: 'clk' as const, q: 0, mode: 'count' as const, rco: false },
    { kind: 'clr' as const, q: 0, mode: 'clear' as const, rco: false },
    { kind: 'clk' as const, q: 0, mode: 'clear' as const, rco: false },
    { kind: 'clk' as const, q: 1, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 2, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 3, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 4, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 5, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 0, mode: 'load' as const, rco: false },
    { kind: 'clk' as const, q: 1, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 2, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 3, mode: 'count' as const, rco: false },
    { kind: 'clk' as const, q: 4, mode: 'count' as const, rco: false },
  ];
  svgOut('counter_trace', <CounterTrace history={ctrHist} l={l as never} />, '#fffdf8');

  svgOut('reg_right', <RegDiagram q={0b0110} d={0b1011} s1={false} s0 sr={false} sl={false} clrN l={l as never} />, '#0b1824');
  svgOut('reg_load', <RegDiagram q={0b1011} d={0b1011} s1 s0 sr sl={false} clrN l={l as never} />, '#0b1824');
  svgOut('reg_left', <RegDiagram q={0b1011} d={0b1011} s1 s0={false} sr={false} sl clrN={false} l={l as never} />, '#0b1824');

  const regHist = [
    { kind: 'clk' as const, mode: '11' as const, s1: true, s0: true, sr: false, sl: false, qBefore: 0, qAfter: 11 },
    { kind: 'clk' as const, mode: '01' as const, s1: false, s0: true, sr: false, sl: false, qBefore: 11, qAfter: 6 },
    { kind: 'clk' as const, mode: '01' as const, s1: false, s0: true, sr: false, sl: false, qBefore: 6, qAfter: 12 },
    { kind: 'clk' as const, mode: '01' as const, s1: false, s0: true, sr: false, sl: false, qBefore: 12, qAfter: 8 },
    { kind: 'clk' as const, mode: '01' as const, s1: false, s0: true, sr: false, sl: false, qBefore: 8, qAfter: 0 },
    { kind: 'clk' as const, mode: '10' as const, s1: true, s0: false, sr: false, sl: true, qBefore: 0, qAfter: 8 },
    { kind: 'clk' as const, mode: '10' as const, s1: true, s0: false, sr: false, sl: true, qBefore: 8, qAfter: 12 },
    { kind: 'clk' as const, mode: '00' as const, s1: false, s0: false, sr: false, sl: false, qBefore: 12, qAfter: 12 },
    { kind: 'clr' as const, mode: 'clr' as const, s1: false, s0: false, sr: false, sl: false, qBefore: 12, qAfter: 0 },
    { kind: 'clk' as const, mode: '11' as const, s1: true, s0: true, sr: false, sl: false, qBefore: 0, qAfter: 5 },
  ];
  svgOut('reg_trace', <RegTrace history={regHist} l={l as never} />, '#fffdf8');
  console.log('written');
}

main();
