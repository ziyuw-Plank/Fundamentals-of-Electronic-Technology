import { useMemo, type ReactNode } from 'react';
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

/** Lightweight sub/superscript formatting for ASCII symbols left outside $...$ (e.g. A_vo, 10^5). */
function RichPlain({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /([A-Za-z0-9)\]])(?:_(\{[^}]+\}|[A-Za-z0-9]+)|\^(\{[^}]+\}|[-+]?[A-Za-z0-9]+))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let key = 0;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    out.push(m[1]);
    if (m[2] !== undefined) {
      out.push(
        <sub key={key++} className="text-[0.72em] leading-none">
          {m[2].replace(/[{}]/g, '')}
        </sub>,
      );
    } else if (m[3] !== undefined) {
      out.push(
        <sup key={key++} className="text-[0.72em] leading-none">
          {m[3].replace(/[{}]/g, '')}
        </sup>,
      );
    }
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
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
          <RichPlain key={i} text={part.value} />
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
