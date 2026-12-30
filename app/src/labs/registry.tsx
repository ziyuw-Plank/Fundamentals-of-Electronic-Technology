import { lazy, Suspense, type ComponentType, type LazyExoticComponent } from 'react';
import type { LabProps } from './types';

type LabComponent = LazyExoticComponent<ComponentType<LabProps>>;

const registry: Record<string, LabComponent> = {
  resistor: lazy(() => import('./ResistorLab')),
  capacitor: lazy(() => import('./CapacitorLab')),
  inductor: lazy(() => import('./InductorLab')),
  transformer: lazy(() => import('./TransformerLab')),
  diode: lazy(() => import('./DiodeLab')),
  zener: lazy(() => import('./ZenerLab')),
  led: lazy(() => import('./LedLab')),
  photodiode: lazy(() => import('./PhotodiodeLab')),
  bjt: lazy(() => import('./BjtLab')),
  mosfet: lazy(() => import('./MosfetLab')),
  jfet: lazy(() => import('./JfetLab')),
  opamp: lazy(() => import('./OpAmpLab')),
  comparator: lazy(() => import('./ComparatorLab')),
  'current-mirror': lazy(() => import('./CurrentMirrorLab')),
  regulator: lazy(() => import('./RegulatorLab')),
  crystal: lazy(() => import('./CrystalLab')),
  timer555: lazy(() => import('./Timer555Lab')),
  'logic-gate': lazy(() => import('./LogicGateLab')),
  'tri-state': lazy(() => import('./TriStateLab')),
  'od-gate': lazy(() => import('./OdGateLab')),
  'transmission-gate': lazy(() => import('./TransmissionGateLab')),
  schmitt: lazy(() => import('./SchmittLab')),
  latch: lazy(() => import('./LatchLab')),
  flipflop: lazy(() => import('./FlipFlopLab')),
  counter: lazy(() => import('./CounterLab')),
  'shift-register': lazy(() => import('./ShiftRegisterLab')),
  decoder: lazy(() => import('./DecoderLab')),
  mux: lazy(() => import('./MuxLab')),
  encoder: lazy(() => import('./EncoderLab')),
  adder: lazy(() => import('./AdderLab')),
  'magnitude-comparator': lazy(() => import('./MagnitudeComparatorLab')),
  'seven-segment': lazy(() => import('./SevenSegLab')),
  memory: lazy(() => import('./MemoryLab')),
  dac: lazy(() => import('./DacLab')),
  adc: lazy(() => import('./AdcLab')),
  lut: lazy(() => import('./LutLab')),
  'special-diode': lazy(() => import('./SpecialDiodeLab')),
};

function LabFallback() {
  return (
    <div className="flex min-h-[320px] flex-col items-center justify-center gap-3 rounded-2xl border border-ink/10 bg-[#fbfaf6] p-8">
      <div className="h-7 w-7 animate-spin rounded-full border-2 border-ink/15 border-t-signal" />
      <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-ink/40">Loading bench…</div>
    </div>
  );
}

export function LabRenderer({ engine, config }: { engine: string; config?: Record<string, unknown> }) {
  const Comp = registry[engine];
  if (!Comp) {
    return (
      <div className="rounded-2xl border border-dashed border-ink/20 bg-[#fbfaf6] p-8 text-center text-sm text-ink/50">
        Interactive bench is being wired up for “{engine}”.
      </div>
    );
  }
  return (
    <Suspense fallback={<LabFallback />}>
      <Comp config={config} />
    </Suspense>
  );
}
