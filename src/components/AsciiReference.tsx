import { useMemo, useState } from 'react';

type AsciiRange = 'printable' | 'control' | 'extended' | 'all';

const CONTROL_NAMES = [
  'NUL', 'SOH', 'STX', 'ETX', 'EOT', 'ENQ', 'ACK', 'BEL',
  'BS', 'HT', 'LF', 'VT', 'FF', 'CR', 'SO', 'SI',
  'DLE', 'DC1', 'DC2', 'DC3', 'DC4', 'NAK', 'SYN', 'ETB',
  'CAN', 'EM', 'SUB', 'ESC', 'FS', 'GS', 'RS', 'US',
];

const CP437_EXTENDED =
  '\u00c7\u00fc\u00e9\u00e2\u00e4\u00e0\u00e5\u00e7\u00ea\u00eb\u00e8\u00ef\u00ee\u00ec\u00c4\u00c5\u00c9\u00e6\u00c6\u00f4\u00f6\u00f2\u00fb\u00f9\u00ff\u00d6\u00dc\u00a2\u00a3\u00a5\u20a7\u0192\u00e1\u00ed\u00f3\u00fa\u00f1\u00d1\u00aa\u00ba\u00bf\u2310\u00ac\u00bd\u00bc\u00a1\u00ab\u00bb\u2591\u2592\u2593\u2502\u2524\u2561\u2562\u2556\u2555\u2563\u2551\u2557\u255d\u255c\u255b\u2510\u2514\u2534\u252c\u251c\u2500\u253c\u255e\u255f\u255a\u2554\u2569\u2566\u2560\u2550\u256c\u2567\u2568\u2564\u2565\u2559\u2558\u2552\u2553\u256b\u256a\u2518\u250c\u2588\u2584\u258c\u2590\u2580\u03b1\u00df\u0393\u03c0\u03a3\u03c3\u00b5\u03c4\u03a6\u0398\u03a9\u03b4\u221e\u03c6\u03b5\u2229\u2261\u00b1\u2265\u2264\u2320\u2321\u00f7\u2248\u00b0\u2219\u00b7\u221a\u207f\u00b2\u25a0\u00a0';
const CP437_CHARACTERS = Array.from(CP437_EXTENDED);
const ASCII_RANGES: AsciiRange[] = ['printable', 'control', 'extended', 'all'];

function isAsciiRange(value: string): value is AsciiRange {
  return ASCII_RANGES.some((range) => range === value);
}

function normalizeDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
}

export function AsciiReference() {
  const [range, setRange] = useState<AsciiRange>('printable');
  const [query, setQuery] = useState('');
  const entries = useMemo(
    () =>
      Array.from({ length: 256 }, (_, code) => {
        const isControl = code < 32 || code === 127;
        const character = code < 32
          ? String.fromCodePoint(0x2400 + code)
          : code === 127
            ? '\u2421'
            : code < 127
              ? String.fromCharCode(code)
              : CP437_CHARACTERS[code - 128];

        return {
          code,
          character,
          name: code < 32
            ? CONTROL_NAMES[code]
            : code === 32
              ? 'SPACE'
              : code === 127
                ? 'DEL'
                : isControl
                  ? 'کنترلی'
                  : code < 127
                    ? 'ASCII'
                    : 'CP437',
        };
      }),
    []
  );
  const normalizedQuery = normalizeDigits(query.trim().toLowerCase());
  const filteredEntries = entries.filter((entry) => {
    const inRange =
      range === 'all' ||
      (range === 'control' && (entry.code < 32 || entry.code === 127)) ||
      (range === 'printable' && entry.code >= 32 && entry.code <= 126) ||
      (range === 'extended' && entry.code >= 128);

    return (
      inRange &&
      (!normalizedQuery ||
        String(entry.code).includes(normalizedQuery) ||
        entry.character.toLowerCase().includes(normalizedQuery) ||
        entry.name.toLowerCase().includes(normalizedQuery))
    );
  });

  return (
    <div className="my-4 rounded-xl border border-slate-200 bg-white p-3.5 dark:border-slate-800 dark:bg-slate-900 sm:p-4">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
          محدودهٔ جدول
          <select
            value={range}
            onChange={(event) => {
              const nextRange = event.target.value;
              if (isAsciiRange(nextRange)) setRange(nextRange);
            }}
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm dark:border-slate-700 dark:bg-slate-950"
          >
            <option value="printable">ASCII چاپ‌پذیر (۳۲ تا ۱۲۶)</option>
            <option value="control">کدهای کنترلی (۰ تا ۳۱ و ۱۲۷)</option>
            <option value="extended">بخش توسعه‌یافتهٔ CP437 (۱۲۸ تا ۲۵۵)</option>
            <option value="all">همهٔ کدها (۰ تا ۲۵۵)</option>
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-semibold text-slate-700 dark:text-slate-200">
          جستجو
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="کد، نماد یا نام؛ مثلاً 65 یا A"
            className="min-h-10 rounded-lg border border-slate-300 bg-white px-3 text-sm font-normal dark:border-slate-700 dark:bg-slate-950"
          />
        </label>
      </div>

      <p className="mt-3 text-xs leading-6 text-slate-600 dark:text-slate-300">
        در ASCII استاندارد، کدهای ۰ تا ۳۱ و ۱۲۷ کنترلی‌اند و ۳۲ تا ۱۲۶ چاپ‌پذیرند. نمایش ۱۲۸ تا ۲۵۵ در این جدول با کدصفحهٔ قدیمی CP437 انجام می‌شود؛ این بخش در UTF-8 و سیستم‌های امروزی یکسان نیست.
      </p>

      <div className="mt-3 flex items-center justify-between text-xs text-slate-500 dark:text-slate-400" aria-live="polite">
        <span>{filteredEntries.length} کد</span>
        <span>منبع: جدول اسکی جزوه، صفحه‌های ۲۵۳–۲۵۴</span>
      </div>

      {filteredEntries.length > 0 ? (
        <div dir="ltr" className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-4">
          {filteredEntries.map((entry) => (
            <div
              key={entry.code}
              className="flex min-w-0 items-center gap-3 rounded-lg border border-slate-200 px-3 py-2 dark:border-slate-800"
            >
              <code className="w-8 shrink-0 text-right text-xs text-slate-500 dark:text-slate-400">
                {String(entry.code).padStart(3, '0')}
              </code>
              <span className="w-7 shrink-0 text-center font-mono text-lg text-teal-800 dark:text-teal-300">
                {entry.character}
              </span>
              <span className="truncate text-xs text-slate-600 dark:text-slate-300">
                {entry.name}
              </span>
            </div>
          ))}
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-slate-500 dark:text-slate-400">
          برای این جستجو کدی پیدا نشد.
        </p>
      )}
    </div>
  );
}
