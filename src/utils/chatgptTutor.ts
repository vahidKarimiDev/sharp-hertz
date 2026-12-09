import type { Chapter, ContentBlock } from '../types/lesson';

const LOCAL_PREVIEW_FALLBACK = 'https://vahidkarimidev.github.io/sharp-hertz/';

function getBlockSummary(block: ContentBlock): string {
  switch (block.type) {
    case 'ascii-reference':
      return 'مرجع کدهای ASCII و نویسه‌های کنترلی';
    case 'paragraph':
      return block.text;
    case 'list':
      return block.items.slice(0, 2).join('؛ ');
    case 'callout':
      return `${block.title}: ${block.text}`;
    case 'table':
      return [block.caption, block.headers.join('، ')].filter(Boolean).join('؛ ');
    case 'algorithm':
      return [block.title, ...block.steps.slice(0, 2)].filter(Boolean).join('؛ ');
    case 'code':
      return [block.title, block.description].filter(Boolean).join('؛ ');
    case 'diagram':
      return block.caption ?? '';
    case 'syntax':
      return [block.title, block.caption].filter(Boolean).join('؛ ');
  }
}

function shorten(text: string, maxLength: number): string {
  const normalized = text.replace(/\s+/g, ' ').trim();
  if (normalized.length <= maxLength) return normalized;

  const cutoff = normalized.lastIndexOf(' ', maxLength - 1);
  const end = cutoff > maxLength * 0.65 ? cutoff : maxLength;
  return `${normalized.slice(0, end)}…`;
}

export function createChapterPageUrl(chapterId: string): string {
  const url = new URL(window.location.href);
  if (url.hostname === 'localhost' || url.hostname === '127.0.0.1') {
    url.href = LOCAL_PREVIEW_FALLBACK;
  }
  url.search = '';
  url.hash = '';
  url.searchParams.set('chapter', chapterId);
  return url.toString();
}

export function createChatGptTutorUrl(chapter: Chapter, chapterUrl: string): string {
  const detailedSections = chapter.sections.slice(0, 8).map((section) => {
    const note = section.blocks.map(getBlockSummary).find((text) => text.trim());
    return `- ${section.title}${note ? `: ${shorten(note, 65)}` : ''}`;
  });
  const remainingSections = chapter.sections.slice(8).map((section) => section.title);

  const prompt = [
    'به‌عنوان مربی صبور، این درس را به فارسی روان و مناسب مبتدی آموزش بده. اول در ۴ نکته خلاصه کن، بعد مفاهیم را با مثال کوتاه و درست C++17 توضیح بده. هر بار یک سؤال بپرس و منتظر پاسخ بمان؛ اگر اشتباه کردم اول راهنمایی بده. اگر چکیده برای جزئیاتی کافی نیست، صریح بگو.',
    `فصل: ${chapter.title}`,
    `توضیح درس‌نامه: ${chapter.subtitle}`,
    `لینک همین فصل: ${chapterUrl}`,
    'اگر به وب دسترسی داری، صفحه را از روی لینک بررسی و توضیحت را با محتوای آن هماهنگ کن. اگر نتوانستی صفحه را باز کنی، صریح بگو و فقط بر اساس چکیده پیش برو.',
    '',
    'چکیدهٔ بخش‌های درس:',
    ...detailedSections,
    remainingSections.length
      ? `سرفصل‌های دیگر: ${remainingSections.join('، ')}`
      : '',
  ]
    .filter(Boolean)
    .join('\n');

  return `https://chatgpt.com/?q=${encodeURIComponent(prompt)}`;
}
