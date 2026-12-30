import React from 'react';

(globalThis as unknown as { React: typeof React }).React = React;

function assert(cond: unknown, msg: string) {
  if (!cond) {
    console.error('FAIL:', msg);
    process.exitCode = 1;
  } else {
    console.log('pass:', msg);
  }
}

async function main() {
  /* ---------------- SR latch ---------------- */
  const { solveNor, nextSr } = await import('./src/labs/LatchLab');
  let st = { s: false, r: false, q: false, racy: false, raceSeq: 0 };
  st = nextSr(st, true, false);
  assert(st.q === true && !st.racy, 'SR set → Q=1');
  st = nextSr(st, false, false);
  assert(st.q === true, 'SR hold after set → Q=1');
  st = nextSr(st, false, true);
  assert(st.q === false, 'SR reset → Q=0');
  st = nextSr(st, false, false);
  assert(st.q === false, 'SR hold after reset → Q=0');
  st = nextSr(st, true, true);
  assert(st.q === false, 'SR forbidden → Q=0');
  const inv = solveNor(true, true, true);
  assert(inv.q === false && inv.qn === false, 'NOR solver gives Q=Q\'=0 for S=R=1');
  const rel1 = nextSr(st, false, false);
  assert(rel1.racy === true && rel1.q === true && rel1.raceSeq === 1, 'SR race release #1 → Q=1, racy');
  const forb2 = nextSr(rel1, true, true);
  const rel2 = nextSr(forb2, false, false);
  assert(rel2.racy === true && rel2.q === false && rel2.raceSeq === 2, 'SR race release #2 → Q=0, racy');
  const forb3 = nextSr(rel2, true, true);
  const toSet = nextSr(forb3, true, false);
  assert(toSet.q === true && !toSet.racy, 'SR forbidden → S=1,R=0 resolves to set');
  const forb4 = nextSr(toSet, true, true);
  const toReset = nextSr(forb4, false, true);
  assert(toReset.q === false && !toReset.racy, 'SR forbidden → S=0,R=1 resolves to reset');

  /* ---------------- Flip-flops ---------------- */
  const { nextQ, clockFF } = await import('./src/labs/FlipFlopLab');
  const I = (j: boolean, k: boolean, d: boolean, t: boolean) => ({ j, k, d, t });
  assert(nextQ('jk', I(false, false, false, false), false) === false, 'JK 00 hold 0');
  assert(nextQ('jk', I(false, false, false, false), true) === true, 'JK 00 hold 1');
  assert(nextQ('jk', I(false, true, false, false), true) === false, 'JK 01 reset');
  assert(nextQ('jk', I(true, false, false, false), false) === true, 'JK 10 set');
  assert(nextQ('jk', I(true, true, false, false), false) === true, 'JK 11 toggle 0→1');
  assert(nextQ('jk', I(true, true, false, false), true) === false, 'JK 11 toggle 1→0');
  assert(nextQ('d', I(false, false, true, false), false) === true, 'D=1 → 1');
  assert(nextQ('d', I(false, false, false, true), true) === false, 'D=0 → 0');
  assert(nextQ('t', I(false, false, false, false), true) === true, 'T=0 hold 1');
  assert(nextQ('t', I(false, false, false, true), true) === false, 'T=1 toggle 1→0');
  assert(nextQ('t', I(false, false, false, true), false) === true, 'T=1 toggle 0→1');
  let ff = { j: true, k: true, d: false, t: false, q: false, edges: [] as import('./src/labs/FlipFlopLab').EdgeRec[], auto: false, edgeCount: 0 };
  for (let i = 0; i < 20; i++) ff = clockFF('jk', ff);
  assert(ff.edges.length === 16 && ff.edgeCount === 20 && ff.q === false, 'JK toggles 20 times, history capped at 16');
  assert(ff.edges[0].qBefore === false && ff.edges[0].qAfter === true && ff.edges[15].qAfter === false, 'FF edge records chronological');

  /* ---------------- 74LS160 counter ---------------- */
  const { computeNext, clockCtr, effLdN, effD } = await import('./src/labs/CounterLab');
  const base: import('./src/labs/CounterLab').CtrState = {
    crN: true, ldN: true, ep: true, et: true, d: 0, q: 0, mod6: false, auto: false, intervalMs: 700, history: [],
  };
  let c = base;
  const seq: number[] = [];
  const rcos: boolean[] = [];
  for (let i = 0; i < 12; i++) {
    c = clockCtr(c);
    seq.push(c.q);
    rcos.push(c.history[c.history.length - 1].rco);
  }
  assert(seq.join(',') === '1,2,3,4,5,6,7,8,9,0,1,2', '74LS160 counts 0→9→0');
  assert(rcos[8] === true && rcos.filter(Boolean).length === 1, 'RCO high only at count 9 with ET=1');
  assert(c.history.length === 12, 'counter history length 12');

  let c2 = { ...base, q: 9, et: false };
  assert(computeNext(c2).q === 9 && computeNext(c2).mode === 'hold' && computeNext(c2).rco === false, 'ET=0 holds at 9, RCO=0');
  assert(base.ep === true, 'base untouched');
  let c3 = { ...base, q: 9 };
  assert(computeNext(c3).rco === false && computeNext(c3).q === 0, 'at 9: next state 0, RCO after edge is 0 (live RCO = ET·Q=9)');
  let c4 = { ...base, q: 7, ldN: false, d: 5, et: false };
  let c4n = clockCtr(c4);
  assert(c4n.q === 5 && c4n.history[0].mode === 'load', 'sync load requires only CR\'=1 & LD\'=0 (even with EP/ET=0)');
  let c5 = { ...base, q: 7, ldN: false, d: 5, crN: false };
  let c5n = clockCtr(c5);
  assert(c5n.q === 0 && c5n.history[0].mode === 'clear', 'CR\'=0 overrides sync load');
  let c6 = { ...base, q: 9, ldN: false, d: 9 };
  let c6n = clockCtr(c6);
  assert(c6n.q === 9 && c6n.history[0].mode === 'load' && c6n.history[0].rco === true, 'loading 9 with ET=1 sets RCO');

  // mod-6 experiment
  let m: import('./src/labs/CounterLab').CtrState = { ...base, mod6: true, ep: true, et: true, q: 0, d: 5, history: [] };
  const mseq: number[] = [];
  const mmodes: string[] = [];
  for (let i = 0; i < 14; i++) {
    m = clockCtr(m);
    mseq.push(m.q);
    mmodes.push(m.history[m.history.length - 1].mode);
  }
  assert(mseq.join(',') === '1,2,3,4,5,0,1,2,3,4,5,0,1,2', 'mod-6 cycles 0..5');
  assert(effLdN({ mod6: true, ldN: true, q: 5 }) === false && effLdN({ mod6: true, ldN: true, q: 4 }) === true, 'mod-6 LD\' decodes 5 (Q2·Q0)');
  assert(effD({ mod6: true, d: 9 }) === 0, 'mod-6 forces D=0000');
  assert(mmodes[5] === 'load' && mmodes[4] === 'count' && mmodes[0] === 'count', 'mod-6 mode is load at 5, count otherwise');
  let mh = m;
  for (let i = 0; i < 25; i++) mh = clockCtr(mh);
  assert(mh.history.length === 20, 'counter history capped at 20');

  /* ---------------- 74HC194 shift register ---------------- */
  const { clockReg } = await import('./src/labs/ShiftRegisterLab');
  const rbase: import('./src/labs/ShiftRegisterLab').RegState = {
    s1: false, s0: false, sr: false, sl: false, clrN: true, d: 0, q: 0, auto: false, history: [],
    challengeLoaded: false, challengeShifts: 0,
  };
  // parallel load 1011
  let r = clockReg({ ...rbase, s1: true, s0: true, d: 0b1011 });
  assert(r.q === 0b1011 && r.challengeLoaded && r.challengeShifts === 0, 'load 1011 → Q3..Q0=1011, challenge loaded');
  assert(r.history[0].mode === '11', 'load recorded as mode 11');
  // hold
  let rh = clockReg({ ...r, s1: false, s0: false });
  assert(rh.q === 0b1011, '00 hold keeps Q');
  // shift right with SR=0 through 4 edges
  let rs = r;
  const rseq: number[] = [];
  for (let i = 0; i < 4; i++) {
    rs = clockReg({ ...rs, s1: false, s0: true, sr: false });
    rseq.push(rs.q);
  }
  assert(rseq.join(',') === '6,12,8,0', 'shift right 1011 → 0110 → 1100 → 1000 → 0000');
  assert(rs.challengeShifts === 4 && rs.challengeLoaded, 'challenge track 4 shifts');
  // bit-level check of shift right: Q0→Q1→Q2→Q3, SR→Q0
  let rbit = clockReg({ ...rbase, q: 0b1011, s1: false, s0: true, sr: true });
  assert(rbit.q === 0b0111, 'shift right with SR=1: SR→Q0, old Q0→Q1, Q1→Q2, Q2→Q3');
  // shift left with SL=0: Q3→Q2→Q1→Q0, SL→Q3
  let rl = clockReg({ ...rbase, q: 0b1011, s1: true, s0: false, sl: false });
  assert(rl.q === 0b0101, 'shift left with SL=0: old Q1→Q0, Q2→Q1, Q3→Q2, SL→Q3');
  let rl2 = clockReg({ ...rbase, q: 0b1011, s1: true, s0: false, sl: true });
  assert(rl2.q === 0b1101, 'shift left with SL=1: SL→Q3');
  // clear overrides
  let rc = clockReg({ ...r, q: 0b1011, clrN: false, s1: true, s0: true, d: 0b1111 });
  assert(rc.q === 0 && rc.history[rc.history.length - 1].mode === 'clr' && !rc.challengeLoaded, 'CLR\'=0 overrides all modes');
  // left shift resets challenge
  let rcl = clockReg({ ...r, s1: true, s0: false, sl: false });
  assert(rcl.q === 0b0101 && !rcl.challengeLoaded && rcl.challengeShifts === 0, 'left shift after load resets challenge');
  // load other data resets challenge
  let rlo = clockReg({ ...r, s1: true, s0: true, d: 0b0101 });
  assert(rlo.q === 0b0101 && !rlo.challengeLoaded, 'load other data resets challenge');
  // history cap 12
  let rr = rbase;
  for (let i = 0; i < 20; i++) rr = clockReg({ ...rr, s1: true, s0: false, sl: true });
  assert(rr.history.length === 12, 'shift register history capped at 12');
}

main();
