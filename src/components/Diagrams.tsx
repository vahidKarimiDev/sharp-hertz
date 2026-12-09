import React from 'react';
import { RichText } from './RichText';

interface DiagramProps {
  kind: 'for-loop' | 'memory-f1' | 'pointer-basic' | 'pointer-assign';
  caption?: string;
}

export const Diagram: React.FC<DiagramProps> = ({ kind, caption }) => {
  return (
    <figure className="my-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-4 shadow-sm overflow-x-auto">
      {kind === 'for-loop' && (
        <div className="min-w-[320px] max-w-2xl mx-auto">
          <svg viewBox="0 0 680 230" className="w-full h-auto" role="img" aria-label="ترتیب اجرای حلقه for">
            <defs>
              <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                <path d="M 0 1 L 10 5 L 0 9 z" className="fill-indigo-500" />
              </marker>
            </defs>
            {/* 1. Init */}
            <rect x="480" y="25" width="165" height="52" rx="14" className="fill-indigo-50 dark:fill-indigo-950/60 stroke-indigo-500" strokeWidth="2" />
            <text x="562" y="48" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold">۱. مقداردهی اولیه</text>
            <text x="562" y="66" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11px]" direction="ltr">i = 0 (فقط ۱ بار)</text>

            {/* 2. Condition */}
            <rect x="255" y="25" width="165" height="52" rx="26" className="fill-amber-50 dark:fill-amber-950/50 stroke-amber-500" strokeWidth="2" />
            <text x="337" y="48" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold">۲. بررسی شرط حلقه</text>
            <text x="337" y="66" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11px]" direction="ltr">i &lt; 100</text>

            {/* 4. Step */}
            <rect x="30" y="25" width="165" height="52" rx="14" className="fill-emerald-50 dark:fill-emerald-950/50 stroke-emerald-500" strokeWidth="2" />
            <text x="112" y="48" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold">۴. گام افزایش</text>
            <text x="112" y="66" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11px]" direction="ltr">i++</text>

            {/* 3. Body */}
            <rect x="240" y="140" width="195" height="56" rx="12" className="fill-sky-50 dark:fill-sky-950/50 stroke-sky-500" strokeWidth="2" />
            <text x="337" y="165" textAnchor="middle" className="fill-slate-800 dark:fill-slate-100 text-[13px] font-bold">۳. دستورات تکرار شونده</text>
            <text x="337" y="183" textAnchor="middle" className="fill-slate-500 dark:fill-slate-400 text-[11px]">بدنه حلقه</text>

            {/* Exit */}
            <rect x="495" y="145" width="150" height="46" rx="10" className="fill-rose-50 dark:fill-rose-950/40 stroke-rose-400" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="570" y="172" textAnchor="middle" className="fill-rose-700 dark:fill-rose-300 text-[12px] font-medium">خروج و ادامه برنامه</text>

            {/* Arrows */}
            <path d="M 480 51 L 424 51" fill="none" className="stroke-indigo-500" strokeWidth="2" markerEnd="url(#arrow)" />
            <path d="M 337 77 L 337 136" fill="none" className="stroke-indigo-500" strokeWidth="2" markerEnd="url(#arrow)" />
            <text x="372" y="112" className="fill-emerald-600 dark:fill-emerald-400 text-[11px] font-semibold">شرط درست</text>

            <path d="M 240 168 Q 112 168 112 81" fill="none" className="stroke-indigo-500" strokeWidth="2" markerEnd="url(#arrow)" />
            <path d="M 195 51 L 251 51" fill="none" className="stroke-indigo-500" strokeWidth="2" markerEnd="url(#arrow)" />

            <path d="M 390 77 Q 450 115 495 160" fill="none" className="stroke-rose-400" strokeWidth="1.8" strokeDasharray="4 3" markerEnd="url(#arrow)" />
            <text x="470" y="115" className="fill-rose-500 text-[11px] font-semibold">شرط غلط</text>
          </svg>
        </div>
      )}

      {kind === 'memory-f1' && (
        <div className="min-w-[300px] max-w-xl mx-auto grid grid-cols-2 gap-4 text-sm" dir="rtl">
          <div className="rounded-xl border border-indigo-400/50 bg-indigo-50/60 dark:bg-indigo-950/30 p-3">
            <div className="font-bold text-indigo-700 dark:text-indigo-300 mb-2 text-center">حافظه تابع <span className="font-mono">main</span></div>
            <div className="space-y-2 font-mono text-xs" dir="ltr">
              <div className="flex justify-between rounded bg-white dark:bg-slate-900 px-3 py-1.5 border border-slate-200 dark:border-slate-700">
                <span>a</span><span className="text-slate-400">→ x (کپی)</span>
              </div>
              <div className="flex justify-between rounded bg-white dark:bg-slate-900 px-3 py-1.5 border border-slate-200 dark:border-slate-700">
                <span>b</span><span className="text-slate-400">→ y (کپی)</span>
              </div>
              <div className="flex justify-between rounded bg-white dark:bg-slate-900 px-3 py-1.5 border border-emerald-400/60">
                <span>k</span><span className="text-emerald-600 dark:text-emerald-400">← return p</span>
              </div>
            </div>
          </div>
          <div className="rounded-xl border border-sky-400/50 bg-sky-50/60 dark:bg-sky-950/30 p-3">
            <div className="font-bold text-sky-700 dark:text-sky-300 mb-2 text-center">حافظه تابع <span className="font-mono">f1</span></div>
            <div className="space-y-2 font-mono text-xs" dir="ltr">
              <div className="flex justify-between rounded bg-white dark:bg-slate-900 px-3 py-1.5 border border-slate-200 dark:border-slate-700">
                <span>x, y</span><span className="text-slate-400">پارامترها</span>
              </div>
              <div className="flex justify-between rounded bg-white dark:bg-slate-900 px-3 py-1.5 border border-slate-200 dark:border-slate-700">
                <span>s = x * y</span><span className="text-sky-500">چاپ در cout</span>
              </div>
              <div className="flex justify-between rounded bg-white dark:bg-slate-900 px-3 py-1.5 border border-emerald-400/60">
                <span>p = 2*(x+y)</span><span className="text-emerald-600 dark:text-emerald-400">برگشت</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {(kind === 'pointer-basic' || kind === 'pointer-assign') && (
        <div className="min-w-[260px] max-w-md mx-auto flex items-center justify-center gap-4 py-2 font-mono text-sm" dir="ltr">
          <div className="rounded-xl border-2 border-indigo-500 bg-indigo-50 dark:bg-indigo-950/40 px-4 py-2 text-center">
            <div className="text-xs text-slate-500 dark:text-slate-400">pointer p</div>
            <div className="font-bold text-indigo-600 dark:text-indigo-300">&amp;x</div>
          </div>
          <span className="text-xl text-indigo-500">───▶</span>
          <div className="rounded-xl border-2 border-emerald-500 bg-emerald-50 dark:bg-emerald-950/40 px-5 py-2 text-center">
            <div className="text-xs text-slate-500 dark:text-slate-400">int x</div>
            <div className="font-bold text-emerald-600 dark:text-emerald-300">{kind === 'pointer-basic' ? '20' : '30'}</div>
          </div>
        </div>
      )}

      {caption && (
        <figcaption className="mt-3 text-center text-xs text-slate-500 dark:text-slate-400">
          <RichText text={caption} />
        </figcaption>
      )}
    </figure>
  );
};
