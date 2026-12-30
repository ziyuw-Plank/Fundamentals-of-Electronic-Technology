import { useMemo } from 'react';
import katex from 'katex';
import { cn } from '../../lib/utils';

function renderKatex(tex: string, displayMode: boolean) {
  try {
    return katex.renderToString(tex, {
      displayMode,
      throwOnError: false,
      strict: false,
      trust: true,
      output: 'htmlAndMathml',
    });
  } catch {
    return tex;
  }
}

interface MathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders plain text mixed with inline math delimited by $...$.
 * Example: "When $V_{GS} > V_{TN}$, the channel forms."
 */
export function MathText({ text, className }: MathTextProps) {
  const parts = useMemo(() => {
    const out: { type: 'text' | 'math'; value: string }[] = [];
    const regex = /\$([^$]+)\$/g;
    let last = 0;
    let match: RegExpExecArray | null;
    while ((match = regex.exec(text))) {
      if (match.index > last) out.push({ type: 'text', value: text.slice(last, match.index) });
      out.push({ type: 'math', value: match[1] });
      last = match.index + match[0].length;
    }
    if (last < text.length) out.push({ type: 'text', value: text.slice(last) });
    return out;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, i) =>
        part.type === 'math' ? (
          <span
            key={i}
            className="mx-0.5 inline-block max-w-full align-baseline"
            dangerouslySetInnerHTML={{ __html: renderKatex(part.value, false) }}
          />
        ) : (
          <span key={i}>{part.value}</span>
        ),
      )}
    </span>
  );
}

interface FormulaProps {
  tex: string;
  block?: boolean;
  className?: string;
}

export function Formula({ tex, block = false, className }: FormulaProps) {
  return (
    <span
      className={cn('formula-block', className)}
      dangerouslySetInnerHTML={{ __html: renderKatex(tex, block) }}
    />
  );
}
