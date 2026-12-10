import React from 'react';
import { Info, AlertTriangle, Lightbulb, Wrench, CheckCircle, Cpu } from 'lucide-react';
import { ContentBlock } from '../types/lesson';
import { RichText } from './RichText';
import { CodePlayground } from './CodePlayground';
import { Diagram } from './Diagrams';
import { AsciiReference } from './AsciiReference';

interface BlockRendererProps {
  block: ContentBlock;
}

export const BlockRenderer: React.FC<BlockRendererProps> = ({ block }) => {
  switch (block.type) {
    case 'paragraph':
      return (
        <p className="text-[14.5px] sm:text-[15.5px] leading-8 text-slate-700 dark:text-slate-300 my-3">
          <RichText text={block.text} />
        </p>
      );

    case 'list':
      return block.ordered ? (
        <ol className="my-3.5 space-y-2 pr-5 list-decimal text-[14.5px] sm:text-[15px] leading-7 text-slate-700 dark:text-slate-300 marker:font-bold marker:text-indigo-500">
          {block.items.map((item, idx) => (
            <li key={idx}>
              <RichText text={item} />
            </li>
          ))}
        </ol>
      ) : (
        <ul className="my-3.5 space-y-2 text-[14.5px] sm:text-[15px] leading-7 text-slate-700 dark:text-slate-300">
          {block.items.map((item, idx) => (
            <li key={idx} className="flex items-start gap-2.5">
              <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-1.5" />
              <span>
                <RichText text={item} />
              </span>
            </li>
          ))}
        </ul>
      );

    case 'callout': {
      const config = {
        tip: {
          wrap: 'border-emerald-300/70 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/25',
          icon: <Lightbulb className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />,
          title: 'text-emerald-900 dark:text-emerald-300',
          body: 'text-emerald-900/90 dark:text-emerald-200/90',
        },
        warning: {
          wrap: 'border-amber-300/70 dark:border-amber-800/70 bg-amber-50/70 dark:bg-amber-950/25',
          icon: <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />,
          title: 'text-amber-900 dark:text-amber-300',
          body: 'text-amber-900/90 dark:text-amber-200/90',
        },
        fix: {
          wrap: 'border-indigo-300/70 dark:border-indigo-800/70 bg-indigo-50/70 dark:bg-indigo-950/25',
          icon: <Wrench className="w-4 h-4 text-indigo-600 dark:text-indigo-400 shrink-0 mt-0.5" />,
          title: 'text-indigo-900 dark:text-indigo-300',
          body: 'text-indigo-900/90 dark:text-indigo-200/90',
        },
        info: {
          wrap: 'border-sky-300/70 dark:border-sky-800/70 bg-sky-50/70 dark:bg-sky-950/25',
          icon: <Info className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />,
          title: 'text-sky-900 dark:text-sky-300',
          body: 'text-sky-900/90 dark:text-sky-200/90',
        },
      }[block.variant];

      return (
        <div className={`my-4 rounded-2xl border p-3.5 sm:p-4 ${config.wrap}`}>
          <div className={`flex items-center gap-2 font-bold text-xs sm:text-sm mb-1 ${config.title}`}>
            {config.icon}
            <RichText text={block.title} />
          </div>
          <p className={`text-xs sm:text-sm leading-7 ${config.body}`}>
            <RichText text={block.text} />
          </p>
        </div>
      );
    }

    case 'syntax':
      return (
        <div className="my-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900/80 p-3.5 sm:p-4">
          {block.title && (
            <div className="text-xs font-bold text-indigo-600 dark:text-indigo-400 mb-2">
              <RichText text={block.title} />
            </div>
          )}
          <pre
            dir="ltr"
            className="font-mono text-xs sm:text-sm text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-950 rounded-xl border border-slate-200 dark:border-slate-800 p-3 overflow-x-auto leading-6"
          >
            {block.code}
          </pre>
          {block.caption && (
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              <RichText text={block.caption} />
            </p>
          )}
        </div>
      );

    case 'table':
      return (
        <div className="my-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 overflow-hidden shadow-sm">
          {block.caption && (
            <div className="px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 bg-slate-50 dark:bg-slate-800/70 border-b border-slate-200 dark:border-slate-800">
              <RichText text={block.caption} />
            </div>
          )}
          <div className="overflow-x-auto">
            <table className="w-full text-xs sm:text-sm text-right border-collapse">
              <thead>
                <tr className="bg-slate-100/80 dark:bg-slate-800/80 text-slate-700 dark:text-slate-200 border-b border-slate-200 dark:border-slate-700">
                  {block.headers.map((h, i) => (
                    <th key={i} className="px-3.5 py-2.5 font-bold whitespace-nowrap">
                      <RichText text={h} />
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200/80 dark:divide-slate-800">
                {block.rows.map((row, rIdx) => (
                  <tr
                    key={rIdx}
                    className="hover:bg-slate-50 dark:hover:bg-slate-800/40 transition"
                  >
                    {row.map((cell, cIdx) => {
                      const isLtr = block.ltrColumns?.includes(cIdx);
                      return (
                        <td
                          key={cIdx}
                          dir={isLtr ? 'ltr' : undefined}
                          className={`px-3.5 py-2.5 text-slate-700 dark:text-slate-300 ${
                            isLtr ? 'font-mono text-left text-indigo-700 dark:text-indigo-300' : ''
                          }`}
                        >
                          <RichText text={cell} />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      );

    case 'algorithm':
      return (
        <div className="my-5 rounded-2xl border border-cyan-300/60 dark:border-cyan-800/60 bg-cyan-50/40 dark:bg-cyan-950/20 p-4">
          <div className="flex items-center gap-2 font-bold text-sm text-cyan-800 dark:text-cyan-300 mb-3">
            <Cpu className="w-4 h-4" />
            <RichText text={block.title || 'الگوریتم حل مسئله'} />
          </div>

          {block.variables && block.variables.length > 0 && (
            <div className="mb-3 flex flex-wrap gap-2">
              {block.variables.map((v, i) => (
                <span
                  key={i}
                  dir="rtl"
                  className="inline-flex items-center gap-1.5 text-xs rounded-lg bg-white dark:bg-slate-900 border border-cyan-200 dark:border-cyan-800/60 px-2.5 py-1"
                >
                  <code className="font-mono font-bold text-cyan-700 dark:text-cyan-300" dir="ltr">
                    {v.name}
                  </code>
                  <span className="text-slate-500 dark:text-slate-400">{v.role}</span>
                </span>
              ))}
            </div>
          )}

          <ol
            dir="rtl"
            className="list-none space-y-1.5 p-0 text-xs sm:text-sm text-slate-800 dark:text-slate-200"
          >
            {block.steps.map((step, i) => (
              <li key={i} className="flex items-start gap-2.5 leading-7">
                <span className="inline-flex items-center justify-center min-w-[22px] h-[22px] rounded-md bg-cyan-600/15 text-cyan-800 dark:text-cyan-300 font-bold text-xs mt-1">
                  {i + 1}
                </span>
                <span>
                  <RichText text={step} />
                </span>
              </li>
            ))}
          </ol>
        </div>
      );

    case 'code':
      return (
        <CodePlayground
          key={block.id}
          title={block.title}
          description={block.description}
          initialCode={block.code}
          draftStorageKey={`cpp_notes_draft_lesson_v1_${block.id}`}
          sampleInput={block.sampleInput}
          expectedOutput={block.expectedOutput}
          pdfNote={block.pdfNote}
          runnable={block.runnable ?? true}
        />
      );

    case 'diagram':
      return <Diagram kind={block.kind} caption={block.caption} />;

    case 'ascii-reference':
      return <AsciiReference />;

    default:
      return null;
  }
};
