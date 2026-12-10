import React, { useEffect, useRef, useState } from 'react';
import {
  Play,
  Copy,
  Check,
  RotateCcw,
  Pencil,
  Eye,
  Terminal,
  Loader2,
  Info,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { highlightCpp } from '../utils/cppHighlight';
import { runCppCode, RunResult } from '../utils/cppRunner';
import { RichText } from './RichText';

interface OutputTestCase {
  input: string;
  expectedOutput: string;
}

interface ChallengeCaseResult {
  testCase: OutputTestCase;
  passed: boolean;
  result: RunResult;
}

interface CodePlaygroundProps {
  title: string;
  description?: string;
  initialCode: string;
  draftStorageKey?: string;
  sampleInput?: string;
  expectedOutput?: string;
  pdfNote?: string;
  runnable?: boolean;
  challengeMode?: boolean;
  testCases?: OutputTestCase[];
}

function normalizeOutput(output: string): string {
  return output.replace(/\r\n?/g, '\n').trim().replace(/\s+/g, ' ');
}

function readDraft(storageKey: string | undefined, code: string, stdin: string) {
  if (!storageKey) return { code, stdin };
  try {
    const stored = localStorage.getItem(storageKey);
    if (!stored) return { code, stdin };
    const value: unknown = JSON.parse(stored);
    if (
      typeof value === 'object' &&
      value !== null &&
      'code' in value &&
      typeof value.code === 'string' &&
      'stdin' in value &&
      typeof value.stdin === 'string'
    ) {
      return { code: value.code, stdin: value.stdin };
    }
  } catch {
    return { code, stdin };
  }
  return { code, stdin };
}

export const CodePlayground: React.FC<CodePlaygroundProps> = ({
  title,
  description,
  initialCode,
  draftStorageKey,
  sampleInput = '',
  expectedOutput,
  pdfNote,
  runnable = true,
  challengeMode = false,
  testCases = [],
}) => {
  const [initialDraft] = useState(() => readDraft(draftStorageKey, initialCode, sampleInput));
  const [code, setCode] = useState(initialDraft.code);
  const [stdin, setStdin] = useState(initialDraft.stdin);
  const [draftDirty, setDraftDirty] = useState(
    initialDraft.code !== initialCode || initialDraft.stdin !== sampleInput
  );
  const [isEditing, setIsEditing] = useState(challengeMode);
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState('');
  const [draftSaveError, setDraftSaveError] = useState(false);
  const [draftSaved, setDraftSaved] = useState(false);
  const [running, setRunning] = useState(false);
  const [result, setResult] = useState<RunResult | null>(null);
  const [challengeResults, setChallengeResults] = useState<ChallengeCaseResult[] | null>(null);
  const [showSampleOut, setShowSampleOut] = useState(false);
  const [showStdin, setShowStdin] = useState(Boolean(sampleInput) && !challengeMode);
  const [showTestInputs, setShowTestInputs] = useState(false);
  const editorRef = useRef<HTMLTextAreaElement>(null);
  const highlightedCodeRef = useRef<HTMLPreElement>(null);

  useEffect(() => {
    if (!draftStorageKey || !draftDirty) return;
    const timeout = window.setTimeout(() => {
      try {
        const isDefault = code === initialCode && stdin === sampleInput;
        if (isDefault) localStorage.removeItem(draftStorageKey);
        else localStorage.setItem(draftStorageKey, JSON.stringify({ code, stdin }));
        setDraftSaved(!isDefault);
        setDraftSaveError(false);
      } catch {
        setDraftSaveError(true);
      }
    }, 400);
    return () => window.clearTimeout(timeout);
  }, [code, draftDirty, draftStorageKey, initialCode, sampleInput, stdin]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      setCopyError('');
      window.setTimeout(() => setCopied(false), 1800);
    } catch (error) {
      setCopied(false);
      setCopyError(
        error instanceof Error
          ? 'کپی خودکار انجام نشد؛ کد را انتخاب و دستی کپی کنید.'
          : 'کپی کد انجام نشد؛ دوباره تلاش کنید.'
      );
    }
  };

  const handleReset = () => {
    setCode(initialCode);
    setStdin(sampleInput);
    setDraftDirty(false);
    setResult(null);
    setChallengeResults(null);
    setDraftSaved(false);
    setDraftSaveError(false);
    if (draftStorageKey) {
      try {
        localStorage.removeItem(draftStorageKey);
      } catch {
        setDraftSaveError(true);
      }
    }
  };

  const handleRun = async () => {
    if (!runnable || running) return;
    setRunning(true);
    setResult(null);
    setChallengeResults(null);
    try {
      if (challengeMode && testCases.length > 0) {
        const caseResults: ChallengeCaseResult[] = [];

        for (const testCase of testCases) {
          const runResult = await runCppCode(code, testCase.input);
          const actualOutput = runResult.rawOutput ?? runResult.output;
          const passed =
            runResult.success &&
            normalizeOutput(actualOutput) === normalizeOutput(testCase.expectedOutput);

          caseResults.push({ testCase, passed, result: runResult });
          if (!runResult.success) break;
        }

        setChallengeResults(caseResults);
      } else {
        setResult(await runCppCode(code, stdin));
      }
    } catch (error) {
      const failure: RunResult = {
        success: false,
        output: '',
        compilerError: error instanceof Error ? error.message : 'خطای پیش‌بینی‌نشده هنگام اجرای کد.',
        statusText: 'خطا در اجرای درخواست',
      };
      if (challengeMode) {
        setChallengeResults([
          {
            testCase: { input: stdin, expectedOutput: '' },
            passed: false,
            result: failure,
          },
        ]);
      } else {
        setResult(failure);
      }
    } finally {
      setRunning(false);
    }
  };

  const lines = code.split('\n');
  const isModified = code !== initialCode || stdin !== sampleInput;
  const syncEditorScroll = () => {
    const editor = editorRef.current;
    const highlighted = highlightedCodeRef.current;
    if (editor && highlighted) {
      highlighted.style.transform = `translate(${-editor.scrollLeft}px, ${-editor.scrollTop}px)`;
    }
  };

  return (
    <div className="code-playground my-5 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-sm overflow-hidden">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 bg-slate-100/90 dark:bg-slate-800/80 border-b border-slate-200 dark:border-slate-700/80">
        <div className="flex items-center gap-2 min-w-0">
          <h4 className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
            <RichText text={title} />
          </h4>
        </div>

        <div className="flex items-center gap-1.5 flex-wrap">
          {isModified && (
            <button
              type="button"
              onClick={handleReset}
              title="بازگردانی به کد اصلی"
              className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">بازنشانی</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsEditing((v) => !v)}
            aria-pressed={isEditing}
            className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium transition cursor-pointer ${
              isEditing
                ? 'bg-indigo-600 text-white'
                : 'text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
            }`}
          >
            {isEditing ? (
              <>
                <Eye className="w-3.5 h-3.5" />
                <span>نمایش رنگی</span>
              </>
            ) : (
              <>
                <Pencil className="w-3.5 h-3.5" />
                <span>ویرایش</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-medium text-slate-600 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-500" />
                <span className="text-emerald-600 dark:text-emerald-400">کپی شد</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">کپی</span>
              </>
            )}
          </button>

          {runnable && (
            <button
              type="button"
              onClick={handleRun}
              disabled={running}
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-bold bg-emerald-600 hover:bg-emerald-500 active:scale-[0.98] disabled:opacity-60 text-white shadow-sm transition cursor-pointer"
            >
              {running ? (
                <>
                  <Loader2 className="w-3.5 h-3.5 animate-spin" />
                  <span>در حال اجرا...</span>
                </>
              ) : (
                <>
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>اجرای کد</span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {description && (
        <div className="px-4 py-2.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 bg-slate-50/70 dark:bg-slate-900/60 border-b border-slate-200/70 dark:border-slate-800">
          <RichText text={description} />
        </div>
      )}

      {/* Code Area */}
      <div className="relative bg-slate-50 dark:bg-[#0b1120] text-[12.5px] sm:text-[13.5px] leading-6">
        {isEditing ? (
          <div className="relative">
            <div className="code-edit-highlight code-editor-layer" aria-hidden="true">
              <pre ref={highlightedCodeRef} className="code-editor-layer">
                {highlightCpp(code)}
                {'\n'}
              </pre>
            </div>
            <textarea
              ref={editorRef}
              value={code}
              onChange={(e) => {
                setCode(e.target.value);
                setDraftDirty(true);
                setDraftSaved(false);
                setDraftSaveError(false);
                if (challengeMode) setChallengeResults(null);
              }}
              onScroll={syncEditorScroll}
              spellCheck={false}
              autoCapitalize="off"
              autoCorrect="off"
              wrap="off"
              rows={Math.min(Math.max(lines.length + 1, 6), 24)}
              className="code-editor code-editor-highlighted code-editor-layer w-full p-3.5 text-[13px] leading-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
              aria-label={`ویرایشگر کد ${title}`}
            />
          </div>
        ) : (
          <div className="overflow-x-auto py-3 px-2 sm:px-3" dir="ltr">
            <table className="w-full border-collapse font-mono">
              <tbody>
                {lines.map((line, i) => (
                  <tr key={i} className="hover:bg-slate-200/40 dark:hover:bg-slate-800/40">
                    <td className="select-none pr-3 pl-1 text-right text-[11px] text-slate-400 dark:text-slate-600 w-7 align-top">
                      {i + 1}
                    </td>
                    <td className="whitespace-pre text-slate-800 dark:text-slate-100 pr-3">
                      {line.length > 0 ? highlightCpp(line) : ' '}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {copyError && (
        <p role="status" className="border-t border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
          {copyError}
        </p>
      )}

      {/* Controls Bar */}
      {(runnable || expectedOutput) && (
        <div className="px-3.5 py-2 bg-slate-100/60 dark:bg-slate-900/90 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-3">
            {challengeMode && (
              <button
                type="button"
                onClick={() => setShowTestInputs((visible) => !visible)}
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>ورودی آزمون‌ها ({testCases.length})</span>
                {showTestInputs ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
            {runnable && !challengeMode && (
              <button
                type="button"
                onClick={() => setShowStdin((v) => !v)}
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-indigo-600 dark:hover:text-indigo-400 font-medium cursor-pointer"
              >
                <Terminal className="w-3.5 h-3.5" />
                <span>ورودی برنامه (cin)</span>
                {showStdin ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
            {expectedOutput && !challengeMode && (
              <button
                type="button"
                onClick={() => setShowSampleOut((v) => !v)}
                className="inline-flex items-center gap-1 text-slate-600 dark:text-slate-300 hover:text-emerald-600 dark:hover:text-emerald-400 font-medium cursor-pointer"
              >
                <span>خروجی نمونه جزوه</span>
                {showSampleOut ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
              </button>
            )}
          </div>
          {runnable && (
            <span className="text-[11px] text-slate-400 dark:text-slate-500">
              C++17 (GCC)
            </span>
          )}
          {draftStorageKey && draftSaved && !draftSaveError && (
            <span className="text-[11px] text-slate-500 dark:text-slate-400">
              پیش‌نویس ذخیره شد
            </span>
          )}
        </div>
      )}
      {draftStorageKey && draftSaveError && (
        <p role="status" className="border-t border-amber-200 bg-amber-50 px-3.5 py-2 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/30 dark:text-amber-200">
          ذخیرهٔ خودکار این پیش‌نویس در مرورگر ممکن نشد.
        </p>
      )}

      {challengeMode && showTestInputs && (
        <div className="space-y-2 border-t border-slate-200 bg-slate-50 px-3.5 py-3 dark:border-slate-800 dark:bg-slate-950/60">
          {testCases.length > 0 ? (
            testCases.map((testCase, index) => (
              <div key={index}>
                <div className="mb-1 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                  ورودی آزمون {index + 1}
                </div>
                <pre
                  dir="ltr"
                  className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-slate-200 bg-white p-2.5 font-mono text-xs text-slate-700 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-200"
                >
                  {testCase.input || '(ورودی خالی)'}
                </pre>
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-500 dark:text-slate-400">
              برای این تمرین آزمون خودکار تعریف نشده است.
            </p>
          )}
        </div>
      )}

      {/* Stdin input */}
      {runnable && showStdin && (
        <div className="px-3.5 py-2.5 bg-slate-50 dark:bg-slate-950/60 border-t border-slate-200 dark:border-slate-800">
          <label className="block text-[11px] font-medium text-slate-500 dark:text-slate-400 mb-1">
            ورودی استاندارد (هر ورودی در یک خط یا با فاصله — جایگزین <code className="font-mono">cin</code>):
          </label>
          <textarea
            value={stdin}
            onChange={(e) => {
              setStdin(e.target.value);
              setDraftDirty(true);
              setDraftSaved(false);
              setDraftSaveError(false);
            }}
            rows={2}
            placeholder="مثلاً: 12 5"
            className="code-editor w-full rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 px-3 py-1.5 text-xs text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500/50"
          />
        </div>
      )}

      {/* Expected Output from PDF */}
      {expectedOutput && showSampleOut && (
        <div className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-950/80 border-t border-slate-200 dark:border-slate-800">
          <div className="text-[11px] font-semibold text-slate-500 dark:text-slate-400 mb-1">
            خروجی نمونه:
          </div>
          <pre
            dir="ltr"
            className="font-mono text-xs text-slate-700 dark:text-emerald-300 bg-white dark:bg-slate-900 rounded-lg border border-dashed border-slate-300 dark:border-slate-700 p-2.5 overflow-x-auto whitespace-pre-wrap"
          >
            {expectedOutput}
          </pre>
        </div>
      )}

      {challengeMode && challengeResults && (
        <div className="space-y-2 border-t border-slate-800 bg-slate-900 px-3.5 py-3 text-slate-100">
          <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
            <span>
              {challengeResults.length === testCases.length &&
              challengeResults.length > 0 &&
              challengeResults.every((test) => test.passed)
                ? 'آفرین! همهٔ آزمون‌ها موفق شدند.'
                : 'بعضی آزمون‌ها نیاز به بررسی دارند.'}
            </span>
            <span className="text-xs text-slate-300">
              {challengeResults.filter((test) => test.passed).length} از {testCases.length} آزمون
            </span>
          </div>

          {challengeResults.map(({ testCase, passed, result: testResult }, index) => {
            const actualOutput = testResult.rawOutput ?? testResult.output;
            return (
              <div
                key={index}
                className="rounded-lg border border-slate-700 bg-slate-800/60 p-3"
              >
                <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-slate-200">آزمون {index + 1}</span>
                  <span
                    className={`rounded-full px-2 py-0.5 font-medium ${
                      !testResult.success
                        ? 'bg-rose-500/20 text-rose-300'
                        : passed
                          ? 'bg-emerald-500/20 text-emerald-300'
                          : 'bg-amber-500/20 text-amber-200'
                    }`}
                  >
                    {!testResult.success
                      ? testResult.statusText
                      : passed
                        ? 'خروجی درست'
                        : 'خروجی متفاوت'}
                  </span>
                </div>

                {testResult.compilerError && (
                  <div className="mb-2">
                    <div className="mb-1 text-[11px] text-amber-200">
                      {testResult.success ? 'پیام کامپایلر' : 'خطای کامپایلر'}
                    </div>
                    <pre
                      dir="ltr"
                      className="overflow-x-auto whitespace-pre-wrap rounded-lg border border-amber-800/50 bg-amber-950/40 p-2.5 font-mono text-xs text-amber-200"
                    >
                      {testResult.compilerError}
                    </pre>
                  </div>
                )}

                <div className="mb-2">
                  <div className="mb-1 text-[11px] text-slate-400">ورودی آزمون</div>
                  <pre
                    dir="ltr"
                    className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-black/30 p-2 font-mono text-xs text-slate-200"
                  >
                    {testCase.input || '(ورودی خالی)'}
                  </pre>
                </div>

                {!testResult.success && testResult.output && (
                  <pre
                    dir="ltr"
                    className="mb-2 overflow-x-auto whitespace-pre-wrap rounded-lg bg-black/30 p-2 font-mono text-xs text-rose-200"
                  >
                    {testResult.output}
                  </pre>
                )}

                {testResult.success && (
                  <div className={`grid gap-2 ${passed ? 'grid-cols-1' : 'sm:grid-cols-2'}`}>
                    {!passed && (
                      <div>
                        <div className="mb-1 text-[11px] text-slate-400">خروجی مورد انتظار</div>
                        <pre
                          dir="ltr"
                          className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-black/30 p-2 font-mono text-xs text-slate-200"
                        >
                          {testCase.expectedOutput || '(خروجی خالی)'}
                        </pre>
                      </div>
                    )}
                    <div>
                      <div className="mb-1 text-[11px] text-slate-400">خروجی برنامه</div>
                      <pre
                        dir="ltr"
                        className="overflow-x-auto whitespace-pre-wrap rounded-lg bg-black/30 p-2 font-mono text-xs text-emerald-200"
                      >
                        {actualOutput || '(خروجی خالی)'}
                      </pre>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
          <p className="text-[11px] text-slate-400">
            فاصله‌ها و رفتن به خط بعد در مقایسه نادیده گرفته می‌شوند.
          </p>
        </div>
      )}

      {/* Live Execution Output */}
      {result && (!challengeMode || testCases.length === 0) && (
        <div className="px-3.5 py-3 bg-slate-900 text-slate-100 border-t border-slate-800">
          <div className="flex items-center justify-between text-[11px] mb-1.5">
            <span className="font-semibold text-slate-300 flex items-center gap-1.5">
              <Terminal className="w-3.5 h-3.5 text-emerald-400" />
              نتیجه اجرا
            </span>
            <span
              className={`px-2 py-0.5 rounded-full font-medium ${
                result.success
                  ? 'bg-emerald-500/20 text-emerald-300'
                  : 'bg-rose-500/20 text-rose-300'
              }`}
            >
              {result.statusText}
            </span>
          </div>
          {result.compilerError && (
            <pre
              dir="ltr"
              className="font-mono text-xs text-amber-300 bg-amber-950/40 border border-amber-800/50 rounded-lg p-2.5 mb-2 overflow-x-auto whitespace-pre-wrap"
            >
              {result.compilerError}
            </pre>
          )}
          {result.output && (
            <pre
              dir="ltr"
              className="font-mono text-xs text-emerald-300 bg-black/40 rounded-lg p-2.5 overflow-x-auto whitespace-pre-wrap"
            >
              {result.output}
            </pre>
          )}
        </div>
      )}

      {/* PDF Fix Note */}
      {pdfNote && (
        <div className="px-3.5 py-2 bg-indigo-50/70 dark:bg-indigo-950/30 border-t border-indigo-200/70 dark:border-indigo-900/50 flex items-start gap-2 text-xs text-indigo-800 dark:text-indigo-200">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-indigo-500" />
          <span>
            <strong className="font-bold">نکته تطبیق با جزوه: </strong>
            <RichText text={pdfNote} />
          </span>
        </div>
      )}
    </div>
  );
};
