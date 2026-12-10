import React, { useState } from 'react';
import { Dumbbell, Lightbulb, Code2, ChevronDown, ChevronUp, Pencil } from 'lucide-react';
import { Exercise } from '../types/lesson';
import { RichText } from './RichText';
import { CodePlayground } from './CodePlayground';

interface ExercisesSectionProps {
  exercises: Exercise[];
  pdfPages?: string;
}

const DEFAULT_STARTER_CODE = `#include <iostream>
using namespace std;

int main() {
    // ورودی را بخوانید، راه‌حل را بنویسید و نتیجه را چاپ کنید.
    return 0;
}`;

function getTestCases(exercise: Exercise) {
  if (exercise.testCases) return exercise.testCases;
  if (exercise.expectedOutput === undefined) return [];
  return [
    {
      input: exercise.sampleInput ?? '',
      expectedOutput: exercise.expectedOutput,
    },
  ];
}

export const ExercisesSection: React.FC<ExercisesSectionProps> = ({ exercises, pdfPages }) => {
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const [openChallenges, setOpenChallenges] = useState<Record<string, boolean>>({});
  const [openSolutions, setOpenSolutions] = useState<Record<string, boolean>>({});

  if (exercises.length === 0) return null;

  return (
    <section id="chapter-exercises" className="mt-10 scroll-mt-20">
      <div className="flex items-center gap-2.5 mb-4">
        <div className="w-9 h-9 rounded-xl bg-amber-500 text-white flex items-center justify-center shadow-sm">
          <Dumbbell className="w-5 h-5" />
        </div>
        <div>
          <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
            تمرین‌های پایان فصل
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            تمرین‌های جزوه همراه با راهنما، ویرایشگر کد و پاسخ قابل اجرا
            {pdfPages && <span className="mr-2 text-slate-400">· PDF ص {pdfPages}</span>}
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {exercises.map((ex) => {
          const hintOpen = Boolean(openHints[ex.id]);
          const challengeOpen = Boolean(openChallenges[ex.id]);
          const solOpen = Boolean(openSolutions[ex.id]);
          const testCases = getTestCases(ex);

          return (
            <div
              key={ex.id}
              className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-4 shadow-sm"
            >
              <div className="text-sm sm:text-base font-medium text-slate-800 dark:text-slate-100 leading-relaxed">
                <span className="inline-flex items-center justify-center px-2 py-0.5 rounded-md bg-amber-100 dark:bg-amber-900/40 text-amber-800 dark:text-amber-300 text-xs font-extrabold ml-2">
                  تمرین {ex.number}
                </span>
                <RichText text={ex.prompt} />
              </div>

              <div className="mt-3 flex flex-wrap gap-2">
                {ex.hint && (
                  <button
                    type="button"
                    onClick={() =>
                      setOpenHints((p) => ({ ...p, [ex.id]: !p[ex.id] }))
                    }
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-amber-300/70 dark:border-amber-700/60 bg-amber-50/70 dark:bg-amber-950/30 text-amber-800 dark:text-amber-300 hover:bg-amber-100 dark:hover:bg-amber-950/50 transition cursor-pointer"
                  >
                    <Lightbulb className="w-3.5 h-3.5" />
                    <span>راهنما</span>
                    {hintOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                  </button>
                )}

                <button
                  type="button"
                  onClick={() =>
                    setOpenChallenges((previous) => ({
                      ...previous,
                      [ex.id]: !previous[ex.id],
                    }))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-emerald-300/70 dark:border-emerald-700/60 bg-emerald-50/70 dark:bg-emerald-950/30 text-emerald-800 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-950/50 transition cursor-pointer"
                >
                  <Pencil className="w-3.5 h-3.5" />
                  <span>{challengeOpen ? 'بستن ویرایشگر' : 'حل تمرین در ویرایشگر'}</span>
                  {challengeOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setOpenSolutions((p) => ({ ...p, [ex.id]: !p[ex.id] }))
                  }
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border border-indigo-300/70 dark:border-indigo-700/60 bg-indigo-50/70 dark:bg-indigo-950/30 text-indigo-800 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-950/50 transition cursor-pointer"
                >
                  <Code2 className="w-3.5 h-3.5" />
                  <span>{solOpen ? 'بستن پاسخ' : 'مشاهده و اجرای پاسخ'}</span>
                  {solOpen ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
                </button>
              </div>

              {hintOpen && ex.hint && (
                <div className="mt-3 rounded-xl bg-amber-50/60 dark:bg-amber-950/20 border border-amber-200 dark:border-amber-900/40 px-3.5 py-2.5 text-xs sm:text-sm text-amber-900 dark:text-amber-200 leading-relaxed">
                  <RichText text={ex.hint} />
                </div>
              )}

              {challengeOpen && (
                <div className="mt-3">
                  <p className="mb-2 text-xs leading-6 text-slate-600 dark:text-slate-300">
                    کد اولیه آماده است. راه‌حل را بنویسید و اجرا کنید؛{' '}
                    {testCases.length > 0
                      ? 'خروجی با آزمون‌های نمونه بررسی می‌شود.'
                      : 'خروجی برنامه برای بررسی نمایش داده می‌شود.'}
                  </p>
                  <CodePlayground
                    key={`challenge-${ex.id}`}
                    title={`محیط حل تمرین ${ex.number}`}
                    initialCode={ex.starterCode ?? DEFAULT_STARTER_CODE}
                    draftStorageKey={`cpp_notes_draft_challenge_v1_${ex.id}`}
                    sampleInput={ex.sampleInput}
                    testCases={testCases}
                    challengeMode
                  />
                </div>
              )}

              {solOpen && (
                <div className="mt-3">
                  <CodePlayground
                    title={`پاسخ تمرین ${ex.number}`}
                    initialCode={ex.solutionCode}
                    draftStorageKey={`cpp_notes_draft_solution_v1_${ex.id}`}
                    sampleInput={ex.sampleInput}
                    expectedOutput={ex.expectedOutput}
                  />
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
};
