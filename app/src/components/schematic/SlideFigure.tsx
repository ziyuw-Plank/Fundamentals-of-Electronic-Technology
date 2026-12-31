import type { ComponentType } from 'react';
import { figureRegistry } from './figures';

export default function SlideFigure({ id, className }: { id: string; className?: string }) {
  const Comp = figureRegistry[id] as ComponentType<{ className?: string }> | undefined;
  if (!Comp) {
    return (
      <div className="flex aspect-[16/9] w-full items-center justify-center text-[12px] text-ink/40">
        {id}
      </div>
    );
  }
  return <Comp className={className} />;
}
