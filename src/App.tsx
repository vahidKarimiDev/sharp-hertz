import { useEffect, useMemo, useState } from 'react';
import {
  BookOpen,
  Menu,
  X,
  Search,
  Sun,
  Moon,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  FileText,
  ArrowUp,
  Code2,
  MessageCircle,
  ExternalLink,
  Pencil,
} from 'lucide-react';
import { CHAPTERS } from './data/chapters';
import { BlockRenderer } from './components/BlockRenderer';
import { ExercisesSection } from './components/ExercisesSection';
import { QuizSection } from './components/QuizSection';
import { RichText } from './components/RichText';
import { PageAnnotations } from './components/PageAnnotations';
import type { ContentBlock } from './types/lesson';
import { createChapterPageUrl, createChatGptTutorUrl } from './utils/chatgptTutor';

const STORAGE_COMPLETED_KEY = 'cpp_notes_completed_v1';
const STORAGE_SCORES_KEY = 'cpp_notes_scores_v1';
const STORAGE_THEME_KEY = 'cpp_notes_theme_v1';
const STORAGE_ACTIVE_KEY = 'cpp_notes_active_ch_v1';

function getInitialChapterId(): string {
  const requestedChapterId = new URLSearchParams(window.location.search).get('chapter');
  if (requestedChapterId && CHAPTERS.some((chapter) => chapter.id === requestedChapterId)) {
    return requestedChapterId;
  }

  try {
    return localStorage.getItem(STORAGE_ACTIVE_KEY) || CHAPTERS[0].id;
  } catch {
    return CHAPTERS[0].id;
  }
}

interface SearchResult {
  chapterId: string;
  chapterTitle: string;
  sectionId?: string;
  matchTitle: string;
  matchType: 'فصل' | 'بخش' | 'کد' | 'تمرین';
}

function normalizeSearchText(text: string): string {
  return text.toLowerCase().replace(/[يى]/g, 'ی').replace(/ك/g, 'ک');
}

function getSearchableBlockText(block: ContentBlock): string {
  switch (block.type) {
    case 'ascii-reference':
      return 'ASCII کد اسکی CP437 نویسه‌های کنترلی printable character codes';
    case 'paragraph':
      return block.text;
    case 'list':
      return block.items.join(' ');
    case 'callout':
      return `${block.title} ${block.text}`;
    case 'table':
      return [block.caption, ...block.headers, ...block.rows.flat()].filter(Boolean).join(' ');
    case 'algorithm':
      return [
        block.title,
        ...(block.variables?.flatMap((variable) => [variable.name, variable.role]) ?? []),
        ...block.steps,
      ].filter(Boolean).join(' ');
    case 'code':
      return [block.title, block.description, block.code, block.pdfNote].filter(Boolean).join(' ');
    case 'diagram':
      return block.caption ?? '';
    case 'syntax':
      return [block.title, block.code, block.caption].filter(Boolean).join(' ');
  }
}

export function App() {
  const [activeChapterId, setActiveChapterId] = useState<string>(getInitialChapterId);

  const [darkMode, setDarkMode] = useState<boolean>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_THEME_KEY);
      return saved === 'dark';
    } catch {
      return true;
    }
  });

  const [completedIds, setCompletedIds] = useState<string[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(STORAGE_COMPLETED_KEY) || '[]');
    } catch {
      return [];
    }
  });

  const [quizScores, setQuizScores] = useState<Record<string, { score: number; total: number }>>(
    () => {
      try {
        return JSON.parse(localStorage.getItem(STORAGE_SCORES_KEY) || '{}');
      } catch {
        return {};
      }
    }
  );

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [chatGptModalOpen, setChatGptModalOpen] = useState(false);
  const [pageAnnotationsOpen, setPageAnnotationsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const html = document.documentElement;
    if (darkMode) html.classList.add('dark');
    else html.classList.remove('dark');
    document
      .querySelector('meta[name="theme-color"]')
      ?.setAttribute('content', darkMode ? '#111716' : '#f5f4ef');
    try {
      localStorage.setItem(STORAGE_THEME_KEY, darkMode ? 'dark' : 'light');
    } catch {
      // ignore
    }
  }, [darkMode]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_ACTIVE_KEY, activeChapterId);
    } catch {
      // ignore
    }
  }, [activeChapterId]);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((v) => !v);
      } else if (e.key === 'Escape') {
        setSearchOpen(false);
        setSidebarOpen(false);
        setChatGptModalOpen(false);
        setPageAnnotationsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const activeIndex = CHAPTERS.findIndex((c) => c.id === activeChapterId);
  const chapter = CHAPTERS[activeIndex >= 0 ? activeIndex : 0];
  const chatGptTutorUrl = useMemo(
    () => createChatGptTutorUrl(chapter, createChapterPageUrl(chapter.id)),
    [chapter]
  );
  const prevChapter = activeIndex > 0 ? CHAPTERS[activeIndex - 1] : null;
  const nextChapter = activeIndex < CHAPTERS.length - 1 ? CHAPTERS[activeIndex + 1] : null;

  const groupedChapters = useMemo(() => {
    const groups: { partTitle: string; items: typeof CHAPTERS }[] = [];
    for (const ch of CHAPTERS) {
      const last = groups[groups.length - 1];
      if (!last || last.partTitle !== ch.partTitle) {
        groups.push({ partTitle: ch.partTitle, items: [ch] });
      } else {
        last.items.push(ch);
      }
    }
    return groups;
  }, []);

  const searchResults = useMemo<SearchResult[]>(() => {
    const q = normalizeSearchText(searchQuery.trim());
    if (!q) return [];
    const results: SearchResult[] = [];

    for (const ch of CHAPTERS) {
      if (
        normalizeSearchText(ch.title).includes(q) ||
        normalizeSearchText(ch.subtitle).includes(q)
      ) {
        results.push({
          chapterId: ch.id,
          chapterTitle: ch.title,
          matchTitle: ch.title,
          matchType: 'فصل',
        });
      }
      for (const sec of ch.sections) {
        const sectionMatches =
          normalizeSearchText(sec.title).includes(q) ||
          sec.blocks.some((block) => normalizeSearchText(getSearchableBlockText(block)).includes(q));
        if (sectionMatches) {
          results.push({
            chapterId: ch.id,
            chapterTitle: ch.title,
            sectionId: sec.id,
            matchTitle: sec.title,
            matchType: 'بخش',
          });
        }
        for (const blk of sec.blocks) {
          if (
            blk.type === 'code' &&
            [blk.title, blk.description, blk.code, blk.pdfNote]
              .filter((value): value is string => typeof value === 'string')
              .some((value) => normalizeSearchText(value).includes(q))
          ) {
            results.push({
              chapterId: ch.id,
              chapterTitle: ch.title,
              sectionId: sec.id,
              matchTitle: blk.title,
              matchType: 'کد',
            });
          }
        }
      }
      for (const ex of ch.exercises) {
        if (
          [ex.prompt, ex.hint, ex.solutionCode]
            .filter((value): value is string => typeof value === 'string')
            .some((value) => normalizeSearchText(value).includes(q))
        ) {
          results.push({
            chapterId: ch.id,
            chapterTitle: ch.title,
            sectionId: 'chapter-exercises',
            matchTitle: `تمرین ${ex.number}: ${ex.prompt.slice(0, 60)}...`,
            matchType: 'تمرین',
          });
        }
      }
    }
    return results.slice(0, 20);
  }, [searchQuery]);

  const selectChapter = (id: string, targetSectionId?: string) => {
    setActiveChapterId(id);
    const url = new URL(window.location.href);
    url.searchParams.set('chapter', id);
    url.hash = '';
    window.history.replaceState(null, '', url);
    setSidebarOpen(false);
    setSearchOpen(false);
    window.setTimeout(() => {
      if (targetSectionId) {
        document.getElementById(targetSectionId)?.scrollIntoView({ behavior: 'smooth' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 60);
  };

  const toggleCompleted = (id: string) => {
    setCompletedIds((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_COMPLETED_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const handleSaveScore = (chId: string, score: number, total: number) => {
    setQuizScores((prev) => {
      const old = prev[chId];
      const best = old && old.score > score ? old : { score, total };
      const next = { ...prev, [chId]: best };
      try {
        localStorage.setItem(STORAGE_SCORES_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
  };

  const progressPercent = Math.round((completedIds.length / CHAPTERS.length) * 100);
  const isCompleted = completedIds.includes(chapter.id);

  return (
    <div className="study-app min-h-screen flex flex-col bg-[#f5f4ef] dark:bg-[#111716] text-slate-900 dark:text-slate-100">
      {/* Top Navbar */}
      <header className="study-header sticky top-0 z-40 h-14 sm:h-16 border-b border-slate-200/80 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto h-full px-3 sm:px-5 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 sm:gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="باز کردن فهرست مطالب"
              className="lg:hidden p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 min-w-0">
              <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-[#176b63] text-white flex items-center justify-center shadow-sm shrink-0">
                <Code2 className="w-4 h-4 sm:w-5 sm:h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-xs sm:text-sm font-extrabold truncate text-slate-900 dark:text-white">
                  الگوریتم و برنامه‌نویسی C++
                </div>
                <div className="text-[10px] sm:text-[11px] text-slate-500 dark:text-slate-400 truncate">
                  درس‌نامه، مثال‌های تعاملی و تمرین
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Progress pill */}
            <div
              className="hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs"
              title="پیشرفت مطالعه فصول"
            >
              <span className="text-slate-500 dark:text-slate-400">پیشرفت:</span>
              <span className="font-bold text-indigo-600 dark:text-indigo-400">{progressPercent}٪</span>
              <div className="w-16 h-1.5 rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                <div
                  className="h-full bg-indigo-600 transition-all duration-300"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSearchOpen(true)}
              className="inline-flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 text-xs font-medium text-slate-600 dark:text-slate-300 hover:border-indigo-400 transition cursor-pointer"
            >
              <Search className="w-4 h-4" />
              <span className="hidden md:inline">جستجو در جزوه</span>
              <kbd className="hidden lg:inline-block text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-700 font-mono">
                Ctrl+K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setDarkMode((d) => !d)}
              aria-label="تغییر تم تیره و روشن"
              className="p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-100/80 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:text-indigo-500 transition cursor-pointer"
            >
              {darkMode ? <Sun className="w-4 h-4 sm:w-5 sm:h-5" /> : <Moon className="w-4 h-4 sm:w-5 sm:h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Main Layout */}
      <div className="max-w-7xl w-full mx-auto flex-1 flex items-start gap-6 px-3 sm:px-5 py-5 sm:py-7">
        {/* Desktop Sidebar */}
        <aside className="study-sidebar hidden lg:block w-72 shrink-0 sticky top-22 max-h-[calc(100vh-6.5rem)] overflow-y-auto rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900/70 p-3 shadow-sm">
          <div className="px-2 py-1.5 mb-2 flex items-center justify-between">
            <span className="text-xs font-extrabold text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
              <BookOpen className="w-4 h-4 text-indigo-500" />
              فهرست کامل جزوه (۱ تا ۲۵۷)
            </span>
          </div>

          <nav className="space-y-4">
            {groupedChapters.map((grp) => (
              <div key={grp.partTitle}>
                <div className="px-2 mb-1.5 text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                  <RichText text={grp.partTitle} />
                </div>
                <div className="space-y-1">
                  {grp.items.map((ch) => {
                    const active = ch.id === chapter.id;
                    const done = completedIds.includes(ch.id);
                    const sc = quizScores[ch.id];
                    return (
                      <button
                        key={ch.id}
                        type="button"
                        onClick={() => selectChapter(ch.id)}
                        className={`w-full text-right px-2.5 py-2 rounded-xl text-xs transition flex items-start justify-between gap-2 cursor-pointer ${
                          active
                            ? 'bg-indigo-600 text-white font-bold shadow-sm'
                            : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/70'
                        }`}
                      >
                        <span className="leading-relaxed line-clamp-2">
                          <RichText text={ch.title} />
                        </span>
                        <span className="flex items-center gap-1 shrink-0 mt-0.5">
                          {sc && (
                            <span
                              className={`text-[10px] px-1.5 py-0.5 rounded-md font-bold ${
                                active
                                  ? 'bg-white/20 text-white'
                                  : 'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300'
                              }`}
                            >
                              {sc.score}/{sc.total}
                            </span>
                          )}
                          {done && (
                            <CheckCircle2
                              className={`w-3.5 h-3.5 ${
                                active ? 'text-emerald-200' : 'text-emerald-500'
                              }`}
                            />
                          )}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </nav>
        </aside>

        {/* Mobile Drawer Sidebar */}
        {sidebarOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            <div
              className="fixed inset-0 bg-black/60 backdrop-blur-xs"
              onClick={() => setSidebarOpen(false)}
            />
            <aside className="relative w-[84vw] max-w-xs h-full bg-white dark:bg-slate-950 border-l border-slate-200 dark:border-slate-800 p-4 overflow-y-auto shadow-2xl">
              <div className="flex items-center justify-between pb-3 mb-3 border-b border-slate-200 dark:border-slate-800">
                <div>
                  <div className="font-extrabold text-sm">فهرست مطالب جزوه</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">
                    پیشرفت مطالعه: {progressPercent}٪
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setSidebarOpen(false)}
                  className="p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <nav className="space-y-4 pb-8">
                {groupedChapters.map((grp) => (
                  <div key={grp.partTitle}>
                    <div className="px-2 mb-1.5 text-[11px] font-bold text-indigo-600 dark:text-indigo-400">
                      <RichText text={grp.partTitle} />
                    </div>
                    <div className="space-y-1">
                      {grp.items.map((ch) => {
                        const active = ch.id === chapter.id;
                        const done = completedIds.includes(ch.id);
                        return (
                          <button
                            key={ch.id}
                            type="button"
                            onClick={() => selectChapter(ch.id)}
                            className={`w-full text-right px-3 py-2.5 rounded-xl text-xs transition flex items-center justify-between gap-2 cursor-pointer ${
                              active
                                ? 'bg-indigo-600 text-white font-bold'
                                : 'text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800'
                            }`}
                          >
                            <RichText text={ch.title} />
                            {done && (
                              <CheckCircle2
                                className={`w-4 h-4 shrink-0 ${
                                  active ? 'text-emerald-200' : 'text-emerald-500'
                                }`}
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </nav>
            </aside>
          </div>
        )}

        {/* Main Lesson Column */}
        <main className="flex-1 min-w-0 max-w-4xl">
          {/* Chapter Hero Card */}
          <div className="chapter-hero rounded-2xl sm:rounded-3xl border border-slate-200 dark:border-slate-800 bg-[#fbfaf6] dark:bg-[#19211f] p-4 sm:p-6 mb-5">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
              <span className="inline-flex items-center px-2.5 py-1 rounded-full text-[11px] font-bold bg-indigo-100 text-indigo-800 dark:bg-indigo-900/50 dark:text-indigo-300">
                <RichText text={chapter.partTitle} />
              </span>
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-500 dark:text-slate-400">
                <span className="inline-flex items-center gap-1">
                  <FileText className="w-3.5 h-3.5" />
                  صفحات کتاب: {chapter.bookPages} (PDF: {chapter.pdfPages})
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  ~{chapter.estimatedMinutes} دقیقه
                </span>
              </div>
            </div>

            <h1 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white leading-snug">
              <RichText text={chapter.title} />
            </h1>
            <p className="mt-1.5 text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
              <RichText text={chapter.subtitle} />
            </p>

            {/* Quick actions & jump links */}
            <div className="mt-4 pt-4 border-t border-slate-200/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-full">
                {chapter.sections.map((sec) => (
                  <a
                    key={sec.id}
                    href={`#${sec.id}`}
                    className="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-medium bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/50 hover:text-indigo-700 dark:hover:text-indigo-300 transition"
                  >
                    <RichText text={sec.title} />
                  </a>
                ))}
                {chapter.exercises.length > 0 && (
                  <a
                    href="#chapter-exercises"
                    className="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-amber-100/80 dark:bg-amber-900/30 text-amber-800 dark:text-amber-300"
                  >
                    تمرین‌ها ({chapter.exercises.length})
                  </a>
                )}
                {chapter.quiz.length > 0 && (
                  <a
                    href="#chapter-quiz"
                    className="shrink-0 px-2.5 py-1 rounded-lg text-[11px] font-bold bg-indigo-100/80 dark:bg-indigo-900/40 text-indigo-800 dark:text-indigo-300"
                  >
                    آزمون ({chapter.quiz.length})
                  </a>
                )}
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setChatGptModalOpen(true)}
                  aria-label="آموزش این فصل با ChatGPT"
                  title="آموزش این فصل با ChatGPT"
                  className="inline-flex items-center gap-1.5 rounded-xl border border-teal-300 dark:border-teal-800 px-2.5 py-1.5 text-xs font-semibold text-teal-800 dark:text-teal-200 hover:bg-teal-50 dark:hover:bg-teal-950/40 transition cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>آموزش با ChatGPT</span>
                </button>
                <button
                  type="button"
                  onClick={() => toggleCompleted(chapter.id)}
                  className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold transition cursor-pointer ${
                    isCompleted
                      ? 'bg-emerald-600 text-white shadow-sm'
                      : 'border border-slate-300 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:border-emerald-500'
                  }`}
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>{isCompleted ? 'مطالعه شده' : 'علامت‌گذاری به عنوان خوانده‌شده'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* Lesson Sections */}
          <div className="space-y-6">
            {chapter.sections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="lesson-section scroll-mt-20 rounded-2xl border border-slate-200/90 dark:border-slate-800/90 bg-white dark:bg-slate-900/60 p-4 sm:p-6 shadow-sm"
              >
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-slate-100 dark:border-slate-800">
                  <h2 className="text-base sm:text-lg font-extrabold text-slate-900 dark:text-white">
                    {sec.title}
                  </h2>
                  {sec.pdfPages && (
                    <span className="text-[11px] px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400">
                      PDF ص {sec.pdfPages}
                    </span>
                  )}
                </div>

                {sec.blocks.map((blk, bIdx) => (
                  <BlockRenderer key={bIdx} block={blk} />
                ))}
              </section>
            ))}
          </div>

          {/* Exercises */}
          <ExercisesSection exercises={chapter.exercises} pdfPages={chapter.exercisePdfPages} />

          {/* Quiz */}
          {chapter.quiz.length > 0 && (
            <QuizSection
              key={chapter.id}
              chapterId={chapter.id}
              questions={chapter.quiz}
              savedScore={quizScores[chapter.id]?.score}
              onScoreSave={handleSaveScore}
            />
          )}

          {/* Prev / Next Navigation */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-3">
            {prevChapter ? (
              <button
                type="button"
                onClick={() => selectChapter(prevChapter.id)}
                className="flex items-center gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 text-right transition cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 text-indigo-500 shrink-0" />
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-400">فصل قبلی</div>
                  <div className="text-xs sm:text-sm font-bold truncate">{prevChapter.title}</div>
                </div>
              </button>
            ) : (
              <div />
            )}

            {nextChapter && (
              <button
                type="button"
                onClick={() => selectChapter(nextChapter.id)}
                className="flex items-center justify-between gap-3 p-4 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 hover:border-indigo-400 text-right transition cursor-pointer"
              >
                <div className="min-w-0">
                  <div className="text-[11px] text-slate-400">فصل بعدی</div>
                  <div className="text-xs sm:text-sm font-bold truncate">{nextChapter.title}</div>
                </div>
                <ChevronLeft className="w-5 h-5 text-indigo-500 shrink-0" />
              </button>
            )}
          </div>

          {/* Footer */}
          <footer className="mt-10 mb-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-5 py-6 text-center">
            <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
              طراحی و توسعهٔ درس‌نامه: وحید کریمی
            </p>
            <p className="mt-2 text-sm leading-7 text-slate-600 dark:text-slate-300">
              پیشنهاد یا انتقادی دارید؟ در تلگرام پیام دهید تا بررسی و برای بهبود درس‌نامه پیگیری شود.
            </p>
            <a
              href="https://t.me/v01100001hid"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="ارسال پیام به وحید کریمی در تلگرام"
              className="mt-3 inline-flex min-h-10 items-center rounded-lg border border-teal-700/30 bg-teal-50 px-4 py-2 text-sm font-semibold text-teal-800 transition hover:bg-teal-100 dark:border-teal-400/30 dark:bg-teal-950/40 dark:text-teal-200 dark:hover:bg-teal-950/70"
            >
              پیام در تلگرام: <span className="ml-1.5" dir="ltr">@v01100001hid</span>
            </a>
            <p className="mt-4 border-t border-slate-200 pt-3 text-xs text-slate-500 dark:border-slate-800 dark:text-slate-400">
              محتوای آموزشی بر پایهٔ کتاب «الگوریتم و مقدمات برنامه‌نویسی به زبان ++C» اثر مهندس مهدی خزاعی‌پور
              · ارجاع به صفحات ۱ تا ۲۵۷
            </p>
          </footer>
        </main>
      </div>

      {/* Search Modal */}
      {searchOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-3">
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs"
            onClick={() => setSearchOpen(false)}
          />
          <div className="relative w-full max-w-xl rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 shadow-2xl overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-3 border-b border-slate-200 dark:border-slate-800">
              <Search className="w-4 h-4 text-slate-400 shrink-0" />
              <input
                type="text"
                dir="auto"
                autoFocus
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="جستجو بین فصول، مفاهیم، مثال‌های کد و تمرین‌ها (مثلاً: اشاره گر، حبابی، switch، کلاس)..."
                className="w-full bg-transparent text-sm focus:outline-none text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setSearchOpen(false)}
                className="p-1 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2">
              {searchQuery.trim() === '' ? (
                <div className="py-8 text-center text-xs text-slate-400">
                  عبارت مورد نظر خود را تایپ کنید تا در تمام ۱۵ فصل و ضمایم جستجو شود.
                </div>
              ) : searchResults.length === 0 ? (
                <div className="py-8 text-center text-xs text-slate-400">
                  موردی یافت نشد.
                </div>
              ) : (
                <div className="space-y-1">
                  {searchResults.map((res, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => selectChapter(res.chapterId, res.sectionId)}
                      className="w-full text-right px-3 py-2.5 rounded-xl hover:bg-indigo-50 dark:hover:bg-indigo-950/40 flex items-center justify-between gap-2 transition cursor-pointer"
                    >
                      <div className="min-w-0">
                        <div className="text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
                          <RichText text={res.matchTitle} />
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                          <RichText text={res.chapterTitle} />
                        </div>
                      </div>
                      <span className="shrink-0 text-[10px] font-bold px-2 py-0.5 rounded-md bg-slate-100 dark:bg-slate-800 text-indigo-600 dark:text-indigo-400">
                        {res.matchType}
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {chatGptModalOpen && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center px-4 py-6">
          <button
            type="button"
            aria-label="بستن پنجره"
            className="fixed inset-0 bg-black/60 backdrop-blur-xs cursor-default"
            onClick={() => setChatGptModalOpen(false)}
          />
          <section
            role="dialog"
            aria-modal="true"
            aria-labelledby="chatgpt-dialog-title"
            dir="rtl"
            className="relative w-full max-w-sm rounded-2xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 p-5 shadow-2xl"
          >
            <div className="flex items-center gap-2.5">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-100 text-teal-800 dark:bg-teal-900/50 dark:text-teal-200">
                <MessageCircle className="h-5 w-5" />
              </span>
              <h2 id="chatgpt-dialog-title" className="text-base font-bold text-slate-900 dark:text-white">
                رفتن به ChatGPT؟
              </h2>
            </div>
            <p className="mt-3 text-sm leading-6 text-slate-600 dark:text-slate-300">
              چکیده و لینک همین فصل در پیام آماده قرار می‌گیرد. صفحهٔ ChatGPT در زبانهٔ جدید باز می‌شود؛ برای شروع آموزش، پیام را آنجا ارسال کن.
            </p>
            <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
              برای ادامه، اتصال اینترنت و ورود به حساب ChatGPT لازم است.
            </p>
            <div className="mt-5 flex items-center justify-end gap-2">
              <button
                type="button"
                onClick={() => setChatGptModalOpen(false)}
                className="rounded-xl border border-slate-300 dark:border-slate-700 px-3.5 py-2 text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                انصراف
              </button>
              <a
                href={chatGptTutorUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setChatGptModalOpen(false)}
                className="inline-flex items-center gap-2 rounded-xl bg-teal-700 px-3.5 py-2 text-sm font-bold text-white hover:bg-teal-800 transition"
              >
                ورود به ChatGPT
                <ExternalLink className="h-4 w-4" />
              </a>
            </div>
          </section>
        </div>
      )}

      {/* Floating Scroll to Top on Mobile */}
      <button
        type="button"
        onClick={() => setPageAnnotationsOpen(true)}
        aria-label="نوشتن روی صفحه"
        title="نوشتن روی صفحه"
        className="fixed bottom-4 right-4 z-30 inline-flex h-11 items-center gap-2 rounded-full border border-teal-700/20 bg-white px-3.5 text-sm font-semibold text-teal-800 shadow-lg transition hover:bg-teal-50 dark:border-teal-400/20 dark:bg-slate-900 dark:text-teal-200 dark:hover:bg-slate-800"
      >
        <Pencil className="h-4 w-4" />
        <span>نوشتن</span>
      </button>
      {pageAnnotationsOpen && (
        <PageAnnotations
          key={chapter.id}
          chapterId={chapter.id}
          onClose={() => setPageAnnotationsOpen(false)}
        />
      )}
      {showScrollTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          aria-label="بازگشت به بالا"
          className="fixed bottom-4 left-4 z-30 p-3 rounded-full bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg transition cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}

export default App;
