import React from 'react';

interface RichTextProps {
  text: string;
  className?: string;
}

const LTR_FRAGMENT =
  /(?:\(|\[)?(?:[+\-*/%=<>!&|^~]+\s*)?[A-Za-z0-9_\u0660-\u0669\u06F0-\u06F9][A-Za-z0-9_\u0660-\u0669\u06F0-\u06F9\t +\-*/%=<>!&|^~.,:;()[\]{}?'"]*(?:\)|\])?/g;

function renderTextWithDirection(text: string, keyPrefix: string): React.ReactNode[] {
  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  let index = 0;

  for (const match of text.matchAll(LTR_FRAGMENT)) {
    const start = match.index ?? cursor;
    if (start > cursor) {
      nodes.push(<React.Fragment key={`${keyPrefix}-text-${index++}`}>{text.slice(cursor, start)}</React.Fragment>);
    }
    nodes.push(
      <bdi key={`${keyPrefix}-ltr-${index++}`} dir="ltr">
        {match[0]}
      </bdi>
    );
    cursor = start + match[0].length;
  }

  if (cursor < text.length) {
    nodes.push(<React.Fragment key={`${keyPrefix}-text-${index}`}>{text.slice(cursor)}</React.Fragment>);
  }

  return nodes;
}

/**
 * Renders Persian prose with inline `code` (isolated LTR) and **bold** spans.
 */
export const RichText: React.FC<RichTextProps> = ({ text, className = '' }) => {
  const parts = text.split(/(`[^`]+`|\*\*[^*]+\*\*)/g);

  return (
    <span dir="auto" className={className}>
      {parts.map((part, idx) => {
        if (part.startsWith('`') && part.endsWith('`')) {
          return (
            <code
              dir="ltr"
              key={idx}
              className="inline-code bg-slate-200/80 text-indigo-700 dark:bg-slate-800 dark:text-indigo-300 border border-slate-300/60 dark:border-slate-700/80"
            >
              {part.slice(1, -1)}
            </code>
          );
        }
        if (part.startsWith('**') && part.endsWith('**')) {
          return (
            <strong key={idx} className="font-bold text-slate-900 dark:text-white">
              {renderTextWithDirection(part.slice(2, -2), `bold-${idx}`)}
            </strong>
          );
        }
        return <React.Fragment key={idx}>{renderTextWithDirection(part, `text-${idx}`)}</React.Fragment>;
      })}
    </span>
  );
};
