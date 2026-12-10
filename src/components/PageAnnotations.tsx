import { useEffect, useRef, useState, type PointerEvent } from 'react';
import { Eraser, Hand, PenLine, RotateCcw, Trash2, X } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

interface Stroke {
  points: Point[];
  color: string;
  size: number;
}

interface PageAnnotationsProps {
  chapterId: string;
  onClose: () => void;
}

const COLORS = ['#17211f', '#176b63', '#2563eb', '#dc2626'];
const STORAGE_KEY_PREFIX = 'cpp_notes_page_ink_v1_';

function readStrokes(chapterId: string): Stroke[] {
  try {
    const stored = localStorage.getItem(`${STORAGE_KEY_PREFIX}${chapterId}`);
    if (!stored) return [];
    const value: unknown = JSON.parse(stored);
    if (!Array.isArray(value)) return [];
    return value.filter(
      (stroke): stroke is Stroke =>
        stroke &&
        typeof stroke.color === 'string' &&
        typeof stroke.size === 'number' &&
        Array.isArray(stroke.points) &&
        stroke.points.every(
          (point: Point) =>
            typeof point?.x === 'number' &&
            typeof point?.y === 'number' &&
            point.x >= 0 &&
            point.x <= 1 &&
            point.y >= 0
        )
    );
  } catch {
    return [];
  }
}

function pointToSvg(point: Point, pageWidth: number): string {
  return `${point.x * pageWidth} ${point.y}`;
}

function strokePath(stroke: Stroke, pageWidth: number): string {
  const [first, ...rest] = stroke.points;
  if (!first) return '';

  let path = `M ${pointToSvg(first, pageWidth)}`;
  for (let index = 1; index < stroke.points.length; index += 1) {
    const previous = stroke.points[index - 1];
    const current = stroke.points[index];
    const midpoint = {
      x: (previous.x + current.x) / 2,
      y: (previous.y + current.y) / 2,
    };
    path += ` Q ${pointToSvg(previous, pageWidth)} ${pointToSvg(midpoint, pageWidth)}`;
  }

  const last = rest[rest.length - 1];
  if (last) path += ` L ${pointToSvg(last, pageWidth)}`;
  return path;
}

function distanceToSegment(point: Point, start: Point, end: Point, width: number): number {
  const px = point.x * width;
  const ax = start.x * width;
  const bx = end.x * width;
  const dx = bx - ax;
  const dy = end.y - start.y;
  const lengthSquared = dx * dx + dy * dy;
  const t =
    lengthSquared === 0
      ? 0
      : Math.max(0, Math.min(1, ((px - ax) * dx + (point.y - start.y) * dy) / lengthSquared));
  return Math.hypot(px - (ax + t * dx), point.y - (start.y + t * dy));
}

function hitStroke(stroke: Stroke, point: Point, width: number): boolean {
  const tolerance = 14 + stroke.size / 2;
  if (stroke.points.length === 1) {
    return Math.hypot(
      (point.x - stroke.points[0].x) * width,
      point.y - stroke.points[0].y
    ) <= tolerance;
  }

  return stroke.points.some((current, index) => {
    if (index === 0) return false;
    return distanceToSegment(point, stroke.points[index - 1], current, width) <= tolerance;
  });
}

export function PageAnnotations({ chapterId, onClose }: PageAnnotationsProps) {
  const activeStrokeRef = useRef<Stroke | null>(null);
  const [strokes, setStrokes] = useState<Stroke[]>(() => readStrokes(chapterId));
  const [undoStack, setUndoStack] = useState<Stroke[][]>([]);
  const [previewStroke, setPreviewStroke] = useState<Stroke | null>(null);
  const [tool, setTool] = useState<'pen' | 'eraser' | 'pan'>('pen');
  const [color, setColor] = useState(COLORS[0]);
  const [size, setSize] = useState(3);
  const [pageSize, setPageSize] = useState({ width: 0, height: 0 });
  const [saveError, setSaveError] = useState(false);

  useEffect(() => {
    const updatePageSize = () => {
      const main = document.querySelector('main');
      if (!main) return;
      setPageSize({
        width: document.documentElement.clientWidth,
        height: Math.max(
          document.documentElement.clientHeight,
          Math.ceil(main.getBoundingClientRect().bottom + window.scrollY)
        ),
      });
    };
    updatePageSize();
    const observer = new ResizeObserver(updatePageSize);
    const main = document.querySelector('main');
    if (main) observer.observe(main);
    window.addEventListener('resize', updatePageSize);
    return () => {
      observer.disconnect();
      window.removeEventListener('resize', updatePageSize);
    };
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(`${STORAGE_KEY_PREFIX}${chapterId}`, JSON.stringify(strokes));
      setSaveError(false);
    } catch {
      setSaveError(true);
    }
  }, [chapterId, strokes]);

  const getPagePoint = (event: PointerEvent<SVGSVGElement>): Point => {
    const width = document.documentElement.clientWidth;
    return {
      x: Math.max(0, Math.min(1, (event.clientX + window.scrollX) / width)),
      y: event.clientY + window.scrollY,
    };
  };

  const startStroke = (event: PointerEvent<SVGSVGElement>) => {
    if (tool === 'pan' || event.button !== 0) return;
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    const point = getPagePoint(event);

    if (tool === 'eraser') {
      let index = strokes.length - 1;
      while (
        index >= 0 &&
        !hitStroke(strokes[index], point, document.documentElement.clientWidth)
      ) {
        index -= 1;
      }
      if (index >= 0) {
        setUndoStack((current) => [...current, strokes]);
        setStrokes(strokes.filter((_, strokeIndex) => strokeIndex !== index));
      }
      return;
    }

    const stroke = { points: [point], color, size };
    activeStrokeRef.current = stroke;
    setPreviewStroke(stroke);
  };

  const continueStroke = (event: PointerEvent<SVGSVGElement>) => {
    const stroke = activeStrokeRef.current;
    if (!stroke) return;
    event.preventDefault();
    const points = event.nativeEvent.getCoalescedEvents?.() ?? [event.nativeEvent];
    const pageWidth = document.documentElement.clientWidth;

    for (const nativeEvent of points) {
      const nextPoint = {
        x: Math.max(0, Math.min(1, (nativeEvent.clientX + window.scrollX) / pageWidth)),
        y: nativeEvent.clientY + window.scrollY,
      };
      const lastPoint = stroke.points[stroke.points.length - 1];
      const distance = Math.hypot(
        (nextPoint.x - lastPoint.x) * pageWidth,
        nextPoint.y - lastPoint.y
      );
      if (distance >= 0.8) stroke.points.push(nextPoint);
    }
    setPreviewStroke({ ...stroke, points: [...stroke.points] });
  };

  const finishStroke = (event: PointerEvent<SVGSVGElement>) => {
    const stroke = activeStrokeRef.current;
    if (!stroke) return;
    event.preventDefault();
    activeStrokeRef.current = null;
    setPreviewStroke(null);
    setUndoStack((current) => [...current, strokes]);
    setStrokes([...strokes, stroke]);
  };

  const allStrokes = previewStroke ? [...strokes, previewStroke] : strokes;
  const undo = () => {
    if (undoStack.length === 0) return;
    setStrokes(undoStack[undoStack.length - 1]);
    setUndoStack((current) => current.slice(0, -1));
  };
  const clearAll = () => {
    if (strokes.length === 0) return;
    setUndoStack((current) => [...current, strokes]);
    setStrokes([]);
  };

  return (
    <>
      <svg
        aria-label="لایهٔ نوشتن روی محتوای صفحه"
        className="page-annotation-layer"
        width={pageSize.width}
        height={pageSize.height}
        viewBox={`0 0 ${pageSize.width} ${pageSize.height}`}
        style={{
          position: 'absolute',
          top: 0,
          left: 0,
          zIndex: 50,
          overflow: 'visible',
          touchAction: 'none',
          cursor: tool === 'pan' ? 'default' : 'crosshair',
          pointerEvents: tool === 'pan' ? 'none' : 'auto',
        }}
        onPointerDown={startStroke}
        onPointerMove={continueStroke}
        onPointerUp={finishStroke}
        onPointerCancel={finishStroke}
      >
        {allStrokes.map((stroke, index) => (
          <g key={index} fill="none" stroke={stroke.color} strokeWidth={stroke.size} strokeLinecap="round" strokeLinejoin="round">
            {stroke.points.length === 1 ? (
              <circle
                cx={stroke.points[0].x * pageSize.width}
                cy={stroke.points[0].y}
                r={stroke.size / 2}
                fill={stroke.color}
                stroke="none"
              />
            ) : (
              <path d={strokePath(stroke, pageSize.width)} />
            )}
          </g>
        ))}
      </svg>

      <div
        dir="rtl"
        className="fixed left-2 right-2 top-[4.25rem] z-[60] mx-auto flex max-w-3xl flex-wrap items-center justify-between gap-2 rounded-xl border border-slate-200 bg-white/95 p-2 shadow-lg backdrop-blur dark:border-slate-700 dark:bg-slate-900/95"
      >
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setTool('pen')}
            aria-pressed={tool === 'pen'}
            className={`inline-flex h-9 items-center gap-1 rounded-lg px-2 text-xs font-semibold ${
              tool === 'pen' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <PenLine className="h-4 w-4" />
            قلم
          </button>
          <button
            type="button"
            onClick={() => setTool('eraser')}
            aria-pressed={tool === 'eraser'}
            title="با کلیک روی یک خط، همان خط پاک می‌شود"
            className={`inline-flex h-9 items-center gap-1 rounded-lg px-2 text-xs font-semibold ${
              tool === 'eraser' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Eraser className="h-4 w-4" />
            پاک‌کن خط
          </button>
          <button
            type="button"
            onClick={() => setTool('pan')}
            aria-pressed={tool === 'pan'}
            title="برای اسکرول و جابه‌جایی صفحه"
            className={`inline-flex h-9 items-center gap-1 rounded-lg px-2 text-xs font-semibold ${
              tool === 'pan' ? 'bg-teal-700 text-white' : 'text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800'
            }`}
          >
            <Hand className="h-4 w-4" />
            حرکت صفحه
          </button>
          <div className="mx-1 h-6 w-px bg-slate-300 dark:bg-slate-700" />
          {COLORS.map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => {
                setColor(value);
                setTool('pen');
              }}
              aria-label={`انتخاب رنگ ${value}`}
              aria-pressed={color === value && tool === 'pen'}
              className={`h-6 w-6 rounded-full border-2 ${
                color === value && tool === 'pen' ? 'border-teal-600 ring-2 ring-teal-600/20' : 'border-white shadow-sm dark:border-slate-500'
              }`}
              style={{ backgroundColor: value }}
            />
          ))}
        </div>

        <div className="flex items-center gap-1">
          <label htmlFor="page-ink-size" className="text-[11px] text-slate-500 dark:text-slate-400">
            ضخامت
          </label>
          <input
            id="page-ink-size"
            type="range"
            min="1"
            max="8"
            value={size}
            onChange={(event) => setSize(Number(event.target.value))}
            className="w-16 accent-teal-700"
          />
          <button
            type="button"
            onClick={undo}
            disabled={undoStack.length === 0}
            aria-label="واگرد آخرین خط"
            title="واگرد"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 disabled:opacity-40 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={clearAll}
            disabled={strokes.length === 0}
            aria-label="پاک‌کردن همه یادداشت‌های این فصل"
            title="پاک‌کردن همه"
            className="rounded-lg p-2 text-rose-600 hover:bg-rose-50 disabled:opacity-40 dark:text-rose-400 dark:hover:bg-rose-950/40"
          >
            <Trash2 className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            aria-label="پایان نوشتن روی صفحه"
            title="پایان نوشتن"
            className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="w-full px-1 text-[10px] leading-4 text-slate-500 dark:text-slate-400">
          روی متن بنویس؛ برای اسکرول صفحه، «حرکت صفحه» را انتخاب کن.
        </p>
        {saveError && (
          <p role="status" className="w-full px-1 text-[11px] text-rose-600 dark:text-rose-400">
            ذخیرهٔ یادداشت‌ها در این مرورگر ممکن نشد.
          </p>
        )}
      </div>
    </>
  );
}
