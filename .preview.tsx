import { createRoot } from 'react-dom/client';
import '@fontsource-variable/space-grotesk';
import '@fontsource-variable/jetbrains-mono';
import '@fontsource-variable/noto-sans-sc';
import './src/index.css';
import { LanguageProvider } from './src/i18n/LanguageContext';
import ResistorLab from './src/labs/ResistorLab';
import CapacitorLab from './src/labs/CapacitorLab';
import InductorLab from './src/labs/InductorLab';
import TransformerLab from './src/labs/TransformerLab';
import CrystalLab from './src/labs/CrystalLab';

const params = new URLSearchParams(location.search);
const lab = params.get('lab') || 'resistor';
const lang = params.get('lang') || 'zh';
const labs: Record<string, typeof ResistorLab> = {
  resistor: ResistorLab,
  capacitor: CapacitorLab,
  inductor: InductorLab,
  transformer: TransformerLab,
  crystal: CrystalLab,
};
const Comp = labs[lab] || ResistorLab;
try {
  localStorage.setItem('circuit-atlas-lang', lang);
} catch {
  /* ignore */
}
const bg = params.get('bg');
if (bg === 'dark') document.documentElement.style.background = '#0b1824';

createRoot(document.getElementById('root')!).render(
  <LanguageProvider>
    <div style={{ padding: 20, maxWidth: 1180, margin: '0 auto' }}>
      <Comp config={{}} />
    </div>
  </LanguageProvider>,
);
