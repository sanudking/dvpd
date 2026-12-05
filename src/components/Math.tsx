import React, { useMemo } from 'react';
import katex from 'katex';

interface MathTexProps {
  math: string;
  block?: boolean;
  className?: string;
}

export const MathTex: React.FC<MathTexProps> = ({ math, block = false, className }) => {
  const html = useMemo(() => {
    try {
      return katex.renderToString(math, {
        displayMode: block,
        throwOnError: false,
        strict: false,
      });
    } catch {
      return math;
    }
  }, [math, block]);

  if (block) {
    return (
      <div
        className={className}
        style={{ overflowX: 'auto' }}
        dangerouslySetInnerHTML={{ __html: html }}
      />
    );
  }

  return <span className={className} dangerouslySetInnerHTML={{ __html: html }} />;
};

function renderInlineMathAndCode(text: string, keyPrefix: string): React.ReactNode[] {
  const regex = /(\$[^$\n]+?\$|`[^`\n]+?`)/g;
  const nodes: React.ReactNode[] = [];
  let lastIdx = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIdx) {
      nodes.push(text.slice(lastIdx, match.index));
    }
    const raw = match[0];
    if (raw.startsWith('$') && raw.endsWith('$')) {
      nodes.push(<MathTex key={`${keyPrefix}-m-${i++}`} math={raw.slice(1, -1).trim()} />);
    } else if (raw.startsWith('`') && raw.endsWith('`')) {
      nodes.push(
        <code
          key={`${keyPrefix}-c-${i++}`}
          style={{
            background: 'var(--bg-muted)',
            border: '1px solid var(--border)',
            padding: '1px 5px',
            borderRadius: 4,
          }}
        >
          {raw.slice(1, -1)}
        </code>
      );
    }
    lastIdx = regex.lastIndex;
  }

  if (lastIdx < text.length) {
    nodes.push(text.slice(lastIdx));
  }
  return nodes;
}

/**
 * Renders prose containing display $$...$$, bold **...** (with nested math/code),
 * inline $...$ LaTeX segments, and `code` tokens cleanly.
 */
export const MathProse: React.FC<{ text: string; className?: string }> = ({ text, className }) => {
  const nodes = useMemo(() => {
    const out: React.ReactNode[] = [];
    const regex = /(\$\$[\s\S]+?\$\$|\*\*(?:(?!\*\*).)+?\*\*|\$[^$\n]+?\$|`[^`\n]+?`)/g;
    let lastIdx = 0;
    let match: RegExpExecArray | null;
    let idx = 0;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIdx) {
        out.push(text.slice(lastIdx, match.index));
      }
      const raw = match[0];
      if (raw.startsWith('$$') && raw.endsWith('$$')) {
        out.push(<MathTex key={`b-${idx++}`} math={raw.slice(2, -2).trim()} block />);
      } else if (raw.startsWith('**') && raw.endsWith('**')) {
        const inner = raw.slice(2, -2);
        out.push(
          <strong key={`s-${idx}`} style={{ fontWeight: 600, color: 'var(--text)' }}>
            {renderInlineMathAndCode(inner, `s-${idx}`)}
          </strong>
        );
        idx++;
      } else if (raw.startsWith('$') && raw.endsWith('$')) {
        out.push(<MathTex key={`i-${idx++}`} math={raw.slice(1, -1).trim()} />);
      } else if (raw.startsWith('`') && raw.endsWith('`')) {
        out.push(
          <code
            key={`c-${idx++}`}
            style={{
              background: 'var(--bg-muted)',
              border: '1px solid var(--border)',
              padding: '1px 5px',
              borderRadius: 4,
            }}
          >
            {raw.slice(1, -1)}
          </code>
        );
      }
      lastIdx = regex.lastIndex;
    }

    if (lastIdx < text.length) {
      out.push(text.slice(lastIdx));
    }
    return out;
  }, [text]);

  return <span className={className}>{nodes}</span>;
};
