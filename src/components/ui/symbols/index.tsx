import { AnalogSymbol } from './analog';
import { DigitalSymbol, DIGITAL_SYMBOL_NAMES } from './digital';

const digitalKeys = new Set<string>(DIGITAL_SYMBOL_NAMES as string[]);

export interface SymbolSVGProps {
  name: string;
  className?: string;
  title?: string;
}

/**
 * Unified schematic symbol. Draws inside a responsive 160 × 120 viewBox;
 * color follows `currentColor`, so set text color on a parent or via className.
 */
export function SymbolSVG({ name, className, title }: SymbolSVGProps) {
  if (digitalKeys.has(name)) {
    return <DigitalSymbol name={name} className={className} title={title} />;
  }
  return <AnalogSymbol name={name} className={className} title={title} />;
}

export default SymbolSVG;
