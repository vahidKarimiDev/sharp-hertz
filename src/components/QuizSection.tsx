import React, { useState } from 'react';
import { CheckCircle2, XCircle, HelpCircle, RotateCcw, Trophy } from 'lucide-react';
import { QuizQuestion } from '../types/lesson';
import { RichText } from './RichText';
import { highlightCpp } from '../utils/cppHighlight';

interface QuizSectionProps {
  chapterId: string;
  questions: QuizQuestion[];
  savedScore?: number;
  onScoreSave: (chapterId: string, score: number, total: number) => void;
}

export const QuizSection: React.FC<QuizSectionProps> = ({
  chapterId,
  questions,
  savedScore,
  onScoreSave,
}) => {
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);

  const total = questions.length;
  const answeredCount = Object.keys(answers).length;
  const correctCount = questions.reduce(
    (acc, q) => (answers[q.id] === q.correctIndex ? acc + 1 : acc),
    0
  );

  const handleSelect = (qId: string, idx: number) => {
    if (submitted) return;
    setAnswers((prev) => ({ ...prev, [qId]: idx }));
  };

  const handleSubmit = () => {
    setSubmitted(true);
    onScoreSave(chapterId, correctCount, total);
  };

  const handleReset = () => {
    setAnswers({});
    setSubmitted(false);
  };

  return (
    <section id="chapter-quiz" className="mt-10 scroll-mt-20">
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-[#fbfaf6] dark:bg-[#19211f] p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-indigo-600 text-white flex items-center justify-center shadow-sm">
              <HelpCircle className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                آزمون سریع این فصل
              </h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                {total} سوال تستی برای سنجش یادگیری شما
              </p>
            </div>
          </div>

          {typeof savedScore === 'number' && !submitted && (
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300">
              <Trophy className="w-3.5 h-3.5" />
              بهترین نمره قبلی: {savedScore} از {total}
            </span>
          )}
        </div>

        <div className="space-y-5">
          {questions.map((q, qIdx) => {
            const selected = answers[q.id];
            const isCorrect = selected === q.correctIndex;

            return (
              <div
                key={q.id}
                className="rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/90 p-4"
              >
                <div className="font-bold text-sm sm:text-base text-slate-800 dark:text-slate-100 mb-3 leading-relaxed">
                  <span className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-indigo-100 dark:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 text-xs font-extrabold ml-2">
                    {qIdx + 1}
                  </span>
                  <RichText text={q.question} />
                </div>

                {q.codeSnippet && (
                  <pre
                    dir="ltr"
                    className="mb-3 rounded-xl bg-slate-100 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-3 text-xs sm:text-[13px] font-mono overflow-x-auto text-slate-800 dark:text-slate-100"
                  >
                    {highlightCpp(q.codeSnippet)}
                  </pre>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {q.options.map((opt, optIdx) => {
                    const isPicked = selected === optIdx;
                    const isRightOpt = optIdx === q.correctIndex;

                    let style =
                      'border-slate-200 dark:border-slate-700/80 hover:border-indigo-400 dark:hover:border-indigo-500 bg-slate-50/70 dark:bg-slate-800/40 text-slate-700 dark:text-slate-200';
                    if (isPicked && !submitted) {
                      style =
                        'border-indigo-600 bg-indigo-50 dark:bg-indigo-950/60 text-indigo-900 dark:text-indigo-200 ring-2 ring-indigo-500/30';
                    } else if (submitted && isRightOpt) {
                      style =
                        'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/50 text-emerald-900 dark:text-emerald-200';
                    } else if (submitted && isPicked && !isRightOpt) {
                      style =
                        'border-rose-500 bg-rose-50 dark:bg-rose-950/50 text-rose-900 dark:text-rose-200';
                    }

                    return (
                      <button
                        key={optIdx}
                        type="button"
                        disabled={submitted}
                        onClick={() => handleSelect(q.id, optIdx)}
                        className={`text-right px-3.5 py-2.5 rounded-xl border text-xs sm:text-sm font-medium transition flex items-center justify-between gap-2 cursor-pointer disabled:cursor-default ${style}`}
                      >
                        <span className="leading-relaxed">
                          <RichText text={opt} />
                        </span>
                        {submitted && isRightOpt && (
                          <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                        )}
                        {submitted && isPicked && !isRightOpt && (
                          <XCircle className="w-4 h-4 text-rose-500 shrink-0" />
                        )}
                      </button>
                    );
                  })}
                </div>

                {submitted && (
                  <div
                    className={`mt-3 rounded-lg px-3 py-2 text-xs leading-relaxed ${
                      isCorrect
                        ? 'bg-emerald-500/10 text-emerald-800 dark:text-emerald-300'
                        : 'bg-amber-500/10 text-amber-900 dark:text-amber-200'
                    }`}
                  >
                    <strong className="font-bold">توضیح: </strong>
                    <RichText text={q.explanation} />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Footer actions */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-3">
          {!submitted ? (
            <button
              type="button"
              disabled={answeredCount < total}
              onClick={handleSubmit}
              className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-45 text-white font-bold text-sm shadow-sm transition cursor-pointer disabled:cursor-not-allowed"
            >
              ثبت پاسخ‌ها و مشاهده نمره ({answeredCount}/{total})
            </button>
          ) : (
            <div className="flex flex-wrap items-center gap-3 w-full justify-between">
              <div className="flex items-center gap-2 text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">
                <Trophy className="w-5 h-5 text-amber-500" />
                <span>
                  نتیجه شما: {correctCount} از {total} (
                  {Math.round((correctCount / total) * 100)}٪)
                </span>
              </div>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-slate-300 dark:border-slate-700 text-xs sm:text-sm font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                <span>آزمون مجدد</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
