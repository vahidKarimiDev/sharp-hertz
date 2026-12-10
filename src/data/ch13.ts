import { Chapter } from '../types/lesson';

export const ch13: Chapter = {
  id: 'ch13',
  number: 13,
  partTitle: 'بخش چهارم: مفاهیم پیشرفته و گرافیک',
  title: 'فصل سیزدهم: گرافیک و صدا در C++',
  subtitle: 'کتابخانه قدیمی graphics.h (Turbo C++)، توابع صوتی dos.h و آشنایی با OpenGL و GLUT',
  bookPages: '۲۰۵ تا ۲۱۶',
  pdfPages: '۲۱۴ تا ۲۲۵',
  estimatedMinutes: 20,
  sections: [
    {
      id: 'ch13-bgi',
      title: '۱۳-۱ و ۱۳-۲ کتابخانه graphics.h و ارتباط با دستگاه صوتی',
      pdfPages: '۲۱۴–۲۱۹',
      blocks: [
        {
          type: 'paragraph',
          text: 'کتابخانه `graphics.h` متعلق به کامپایلر قدیمی `Turbo C++ v3` در محیط DOS است و در سیستم‌عامل‌های جدید تنها با شبیه‌سازهایی مثل `DOSBox` اجرا می‌شود، اما برای آشنایی با منطق رسم دو‌بعدی بسیار آموزنده است.',
        },
        {
          type: 'table',
          caption: 'مهم‌ترین توابع کتابخانه graphics.h و dos.h در جزوه',
          headers: ['تابع', 'کاربرد و پارامترها'],
          ltrColumns: [0],
          rows: [
            ['initgraph(&Gd, &Gm, "")', 'شروع محیط گرافیکی با تشخیص خودکار درایور (`DETECT`)'],
            ['closegraph()', 'بستن محیط گرافیکی'],
            ['putpixel(x, y, color)', 'روشن کردن یک پیکسل در مختصات `(x, y)` با رنگ مشخص'],
            ['line(x1, y1, x2, y2)', 'رسم خط بین دو نقطه'],
            ['rectangle(x1, y1, x2, y2)', 'رسم مستطیل با مختصات گوشه بالا-چپ و پایین-راست'],
            ['circle(x, y, r) / arc(...)', 'رسم دایره به مرکز `(x, y)` و شعاع `r` / رسم کمان'],
            ['fillellipse(x, y, rx, ry)', 'رسم بیضی توپر'],
            ['setcolor(c) / setbkcolor(c)', 'تعیین رنگ قلم (۰ تا ۱۵) و رنگ پس‌زمینه'],
            ['getmaxx() / getmaxy()', 'برگرداندن بیشینه مختصات افقی و عمودی صفحه'],
            ['outtextxy(x, y, "text")', 'چاپ رشته در مختصات مشخص'],
            ['sound(freq) / nosound()', 'توابع `<dos.h>` برای پخش صدا با فرکانس مشخص و قطع آن'],
          ],
        },
        {
          type: 'code',
          id: 'ch13-ex-bgi',
          title: 'مثال صفحه ۲۱۸ جزوه: رسم مستطیل‌های تصادفی تا فشردن کلید',
          runnable: false,
          pdfNote: 'این کد مختص کامپایلر قدیمی Turbo C++ / DOSBox است و در کامپایلرهای استاندارد تحت وب قابل اجرا نیست. در کد صفحه ۲۱۸ جزوه کامای بین `random(y)` و `random(x)` جا افتاده بود که اینجا اصلاح شده است.',
          code: `#include <graphics.h>
#include <stdlib.h>
#include <dos.h>
#include <conio.h>

int main() {
    int Gd = DETECT, Gm;
    initgraph(&Gd, &Gm, "");
    int x = getmaxx();
    int y = getmaxy();

    while (!kbhit()) {
        setcolor(random(15));
        rectangle(random(x), random(y), random(x), random(y));
        delay(100);
    }

    closegraph();
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch13-opengl',
      title: '۱۳-۳ کتابخانه OpenGL و GLUT',
      pdfPages: '۲۲۰–۲۲۳',
      blocks: [
        {
          type: 'paragraph',
          text: '**OpenGL** (Open Graphics Library) یک رابط برنامه‌نویسی برای رسم گرافیک دوبعدی و سه‌بعدی است که در ابتدا با مشارکت Silicon Graphics توسعه یافت. OpenGL به‌تنهایی پنجره یا ورودی کاربر را مدیریت نمی‌کند؛ کتابخانه‌هایی مثل **GLUT** این امکانات را فراهم می‌کنند. نام بیشتر توابع OpenGL با `gl` و توابع GLUT با `glut` آغاز می‌شود.',
        },
        {
          type: 'table',
          caption: 'پارامترهای دستور glBegin(...) در صفحه ۲۲۲ جزوه',
          headers: ['ثابت OpenGL', 'نحوه رسم رئوس'],
          ltrColumns: [0],
          rows: [
            ['GL_POINTS', 'هر رأس به صورت یک نقطه مستقل'],
            ['GL_LINES', 'هر جفت رأس به صورت یک خط مستقل'],
            ['GL_LINE_STRIP / GL_LINE_LOOP', 'خطوط متصل به هم (و در LOOP اتصال آخر به اول)'],
            ['GL_TRIANGLES / GL_TRIANGLE_STRIP', 'مثلث‌های مستقل / گروه مثلث‌های متصل'],
            ['GL_QUADS / GL_QUAD_STRIP', 'چهارضلعی‌های مستقل / متصل'],
            ['GL_POLYGON', 'رسم یک چندضلعی (حداقل ۳ رأس)'],
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'نکته دربارهٔ نمونه‌های OpenGL',
          text: 'دستورهای `glBegin` و `glEnd` و ثابت‌هایی مثل `GL_QUADS` مربوط به شیوهٔ قدیمی و سازگار OpenGL هستند؛ در OpenGL مدرنِ هسته‌ای باید از بافرها و شیدرها استفاده کرد.',
        },
        {
          type: 'code',
          id: 'ch13-ex-opengl',
          title: 'مثال صفحه ۲۲۳ جزوه: رسم یک خط با OpenGL و GLUT',
          runnable: false,
          pdfNote: 'برای اجرای این برنامه به پروژه GLUT (مانند بسته `GLUT-7.3.devpak` در Dev-C++ یا کتابخانه `freeglut`) نیاز است. در جزوه غلط املایی `qlutInitWindowPosition` وجود داشت که به `glutInitWindowPosition` اصلاح شده است.',
          code: `#include <GL/glut.h>
#include <stdlib.h>

void DrawLine() {
    glClearColor(1.0, 1.0, 1.0, 0);
    glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);
    glColor3f(0.0, 0.0, 1.0);
    glLineWidth(4);
    glBegin(GL_LINES);
        glVertex2f(-0.5, 0.0);
        glVertex2f(0.5, 0.0);
    glEnd();
    glutSwapBuffers();
}

int main(int argc, char *argv[]) {
    glutInit(&argc, argv);
    glutInitWindowSize(600, 400);
    glutInitWindowPosition(10, 10);
    glutInitDisplayMode(GLUT_RGB | GLUT_DOUBLE | GLUT_DEPTH);
    glutCreateWindow("Draw a line");
    glutDisplayFunc(DrawLine);
    glutMainLoop();
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch13-ending',
      title: 'جمع‌بندی و پایان فصل',
      pdfPages: '۲۲۴–۲۲۵',
      blocks: [
        {
          type: 'paragraph',
          text: 'در اسکن جزوه برای صفحهٔ ۲۲۴ متن آموزشی جداگانه‌ای ثبت نشده و صفحهٔ ۲۲۵ فقط سربرگ پایانی فصل است. مثال‌های این فصل به کتابخانه‌های قدیمی یا وابسته نیاز دارند؛ به همین دلیل نمونه‌های `graphics.h` و `GLUT` در این درس‌نامه به‌صورت کد مرجع نمایش داده می‌شوند و اجرای آن‌ها در کامپایلر آنلاین استاندارد فعال نیست.',
        },
      ],
    },
  ],
  exercises: [],
  quiz: [
    {
      id: 'ch13-q1',
      question: 'در کتابخانه `graphics.h` کدام تابع برای شروع محیط گرافیکی استفاده می‌شود؟',
      options: ['`startgraph()`', '`initgraph(&Gd, &Gm, "")`', '`glutMainLoop()`', '`opengraph()`'],
      correctIndex: 1,
      explanation: 'تابع `initgraph` محیط گرافیکی BGI را مقداردهی اولیه می‌کند و در پایان با `closegraph()` بسته می‌شود.',
    },
    {
      id: 'ch13-q2',
      question: 'در OpenGL نقش تابع `glutMainLoop()` چیست؟',
      options: [
        'بستن پنجره',
        'پاک کردن بافر رنگ',
        'ایجاد حلقه پردازشی بی‌نهایت برای رسم مکرر و دریافت رویدادها تا زمان بستن پنجره',
        'پخش صدا',
      ],
      correctIndex: 2,
      explanation: '`glutMainLoop()` حلقه اصلی رویدادهای پنجره GLUT را اجرا می‌کند.',
    },
    {
      id: 'ch13-q3',
      question: 'برای رسم یک چندضلعی با `glBegin(...)` از چه ثابتی استفاده می‌کنیم؟',
      options: ['`GL_POINTS`', '`GL_LINES`', '`GL_POLYGON`', '`GL_TRIANGLES`'],
      correctIndex: 2,
      explanation: 'ثابت `GL_POLYGON` برای رسم چندضلعی با حداقل ۳ رأس به کار می‌رود.',
    },
  ],
};
