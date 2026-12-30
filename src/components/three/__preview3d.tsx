import { useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import '../../index.css';
import { LanguageProvider } from '../../i18n/LanguageContext';
import type { Model3D, Pin } from '../../types';
import Component3D from './Component3D';

const params = new URLSearchParams(location.search);
const lang = params.get('lang') || 'en';
try {
  localStorage.setItem('circuit-atlas-lang', lang);
} catch {
  /* ignore */
}

const L = (zh: string, en: string, ja: string, ko: string) => ({ zh, en, ja, ko });
const pin = (name: string, zh: string, en: string): Pin => ({ name, role: L(zh, en, en, en) });

interface Case {
  id: string;
  model: Model3D;
  pins?: Pin[];
}

const cases: Case[] = [
  {
    id: 'axial',
    model: { kind: 'axial', label: '1 kΩ ±5%', bodyColor: '#d9c39a', accent: '#ee5b2b', pins: 2 },
    pins: [pin('1', '引脚 1：无极性，可任意方向接入电路。', 'Lead 1: non-polar, connect either way.'), pin('2', '引脚 2：两端电压与电流满足 $v=iR$。', 'Lead 2: obeys $v=iR$ with lead 1.')],
  },
  { id: 'axial-blue', model: { kind: 'axial', label: '4.7 kΩ ±1%', bodyColor: '#2f6db0', accent: '#e8a520', pins: 2 } },
  { id: 'diode', model: { kind: 'diode', label: '1N4007', bodyColor: '#1b1e24', accent: '#c9ced6', pins: 2 }, pins: [pin('A', '阳极（Anode）：正偏时接高电位。', 'Anode: higher potential when forward biased.'), pin('K', '阴极（Cathode）：色环一端。', 'Cathode: banded end.')] },
  { id: 'led', model: { kind: 'led', label: 'LED Red 5mm', bodyColor: '#e2402c', accent: '#ff8448', pins: 2 }, pins: [pin('A', '阳极：长脚。', 'Anode: longer lead.'), pin('K', '阴极：短脚、平边。', 'Cathode: short lead, flat side.')] },
  {
    id: 'radial',
    model: { kind: 'radial', label: '470 µF 25 V', bodyColor: '#20304a', accent: '#e8e2d0', pins: 2 },
    pins: [pin('1', '引脚 1（正极）：接高电位。', 'Pin 1 (positive): higher potential.'), pin('2', '引脚 2（负极）：外壳色带一侧。', 'Pin 2 (negative): striped side.')],
  },
  { id: 'film', model: { kind: 'radial', label: 'Film 105J 400V', bodyColor: '#d9a13b', accent: '#ee5b2b', pins: 2 } },
  { id: 'photo', model: { kind: 'radial', label: 'BPW34', bodyColor: '#20242b', accent: '#38bdf8', pins: 2 }, pins: [pin('A', '阳极（Anode）', 'Anode'), pin('K', '阴极（Cathode）', 'Cathode')] },
  {
    id: 'to92',
    model: { kind: 'to92', label: 'J201', pins: 3, bodyColor: '#1b1e24', accent: '#ee5b2b' },
    pins: [pin('G', '栅极（Gate）：控制端。', 'Gate: control terminal.'), pin('D', '漏极（Drain）。', 'Drain.'), pin('S', '源极（Source）。', 'Source.')],
  },
  {
    id: 'to220',
    model: { kind: 'to220', label: 'LM7805', pins: 3, bodyColor: '#1b1e24', accent: '#ee5b2b' },
    pins: [pin('IN', '输入电压端', 'Input supply'), pin('GND', '接地端', 'Ground'), pin('OUT', '稳压输出 +5 V', 'Regulated +5 V output')],
  },
  {
    id: 'dip8',
    model: { kind: 'dip', label: 'LM334', pins: 8, bodyColor: '#1b1e24', accent: '#0b7d79' },
    pins: [
      pin('1', '设定端 R', 'Set terminal R'),
      pin('2', '电流流出端 V−', 'Current out V−'),
      pin('3', '电流流出端 V−', 'Current out V−'),
      pin('4', '电流流入端 V+', 'Current in V+'),
      pin('5', '空脚 NC', 'No connect'),
      pin('6', '电流流出端 V−', 'Current out V−'),
      pin('7', '电流流出端 V−', 'Current out V−'),
      pin('8', '电流流入端 V+', 'Current in V+'),
    ],
  },
  {
    id: 'dip14',
    model: { kind: 'dip', label: '74HC04', pins: 14, bodyColor: '#1b1e24', accent: '#ee5b2b' },
    pins: [
      pin('1A', '第 1 路反相器的输入（引脚 1）：$1Y=(1A)^{\\prime}$。', 'Input of inverter 1 (pin 1): its logic level determines output 1Y.'),
      pin('1Y', '第 1 路反相器的输出（引脚 2）。', 'Output of inverter 1 (pin 2).'),
      pin('2A', '第 2 路反相器的输入（引脚 3）。', 'Input of inverter 2 (pin 3).'),
      pin('2Y', '第 2 路反相器的输出（引脚 4）。', 'Output of inverter 2 (pin 4).'),
      pin('3A', '第 3 路反相器的输入（引脚 5）。', 'Input of inverter 3 (pin 5).'),
      pin('3Y', '第 3 路反相器的输出（引脚 6）。', 'Output of inverter 3 (pin 6).'),
      pin('GND', '接地端（引脚 7）：0 V 参考点。', 'Ground (pin 7): the 0 V reference.'),
      pin('VCC', '正电源端（引脚 14）：74HC 系列 2–6 V。', 'Positive supply (pin 14): 2–6 V for 74HC.'),
    ],
  },
  {
    id: 'dip28',
    model: { kind: 'dip', label: 'ATmega328P', pins: 28, bodyColor: '#1b1e24', accent: '#3d5bd9' },
    pins: Array.from({ length: 28 }, (_, i) => pin(`P${i + 1}`, `引脚 ${i + 1} 的功能说明。`, `Pin ${i + 1} function.`)),
  },
  { id: 'crystal', model: { kind: 'crystal', label: '12.000 MHz', bodyColor: '#d2d7dd', accent: '#ee5b2b', pins: 2 }, pins: [pin('1', '晶片引脚 1', 'Crystal pin 1'), pin('2', '晶片引脚 2', 'Crystal pin 2')] },
  { id: 'sevenseg', model: { kind: 'sevenseg', label: '7-Segment', pins: 10, bodyColor: '#1d1f25', accent: '#ff4a2a' } },
  {
    id: 'can',
    model: { kind: 'can', label: '2N2222', pins: 3, bodyColor: '#cfd5db', accent: '#ee5b2b' },
    pins: [pin('E', '发射极 Emitter', 'Emitter'), pin('B', '基极 Base', 'Base'), pin('C', '集电极 Collector', 'Collector')],
  },
  { id: 'can8', model: { kind: 'can', label: 'LM741H', pins: 8, bodyColor: '#cfd5db', accent: '#ee5b2b' } },
  {
    id: 'module',
    model: { kind: 'module', label: 'GAL16V8', pins: 20, bodyColor: '#1b4f9c', accent: '#ee5b2b' },
    pins: Array.from({ length: 20 }, (_, i) => pin(`${i + 1}`, `模块引脚 ${i + 1}`, `Header pin ${i + 1}`)),
  },
  { id: 'module8', model: { kind: 'module', label: '24LC256', pins: 8, bodyColor: '#1f2a36', accent: '#0b7d79' } },
];

function Preview() {
  const single = params.get('v');
  const autoPin = params.get('pin');
  const ev = params.get('ev') || 'hover';
  const delay = Number(params.get('delay') || 1300);

  useEffect(() => {
    if (!autoPin) return;
    const t = window.setTimeout(() => {
      const el = document.querySelector(`[data-pin="${autoPin}"]`) as HTMLElement | null;
      if (!el) return;
      el.dispatchEvent(new PointerEvent('pointerenter', { bubbles: true }));
      if (ev === 'click') el.click();
      if (ev === 'focus') el.focus();
    }, delay);
    return () => window.clearTimeout(t);
  }, [autoPin, ev, delay]);

  if (single) {
    const c = cases.find((x) => x.id === single) ?? cases[0];
    return (
      <div style={{ minHeight: '100vh', background: '#0b1824', padding: 24, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <div style={{ width: 760, maxWidth: '100%' }}>
          <Component3D model={c.model} pins={c.pins} />
        </div>
      </div>
    );
  }

  const filter = params.get('only');
  const list = filter ? cases.filter((c) => filter.split(',').includes(c.id)) : cases;
  const width = Number(params.get('w') || 470);
  return (
    <div style={{ minHeight: '100vh', background: '#0b1824', padding: 18 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 18, alignItems: 'flex-start' }}>
        {list.map((c) => (
          <div key={c.id} style={{ width, maxWidth: '100%' }}>
            <div style={{ color: 'rgba(244,240,230,.55)', font: '600 11px ui-monospace, monospace', marginBottom: 6, letterSpacing: '.08em' }}>{c.id}</div>
            <Component3D model={c.model} pins={c.pins} />
          </div>
        ))}
      </div>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <Preview />
  </LanguageProvider>,
);
