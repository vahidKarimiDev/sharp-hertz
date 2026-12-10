import { Chapter } from '../types/lesson';

export const ch12: Chapter = {
  id: 'ch12',
  number: 12,
  partTitle: 'بخش چهارم: مفاهیم پیشرفته و گرافیک',
  title: 'فصل دوازدهم: مفاهیم پیشرفته در C++',
  subtitle: 'فضاهای نام، پیوند با زبان C، ماکروها و ترجمهٔ شرطی و توابع پورت سخت‌افزاری',
  bookPages: '۱۹۷ تا ۲۰۴',
  pdfPages: '۲۰۶ تا ۲۱۳',
  estimatedMinutes: 25,
  sections: [
    {
      id: 'ch12-transition',
      title: 'پیش‌درآمد مفاهیم پیشرفته',
      pdfPages: '۲۰۴–۲۰۵',
      blocks: [
        {
          type: 'paragraph',
          text: 'صفحه‌های ۲۰۴ و ۲۰۵ در نسخهٔ اسکن‌شده عنوان و جداکنندهٔ فصل‌اند؛ متن آموزشی از صفحهٔ ۲۰۶ آغاز می‌شود. در این فصل سراغ ابزارهایی می‌رویم که در فصل‌های مقدماتی جا نمی‌گیرند: فضای نام برای سامان‌دهی شناسه‌ها، پیش‌پردازنده برای انتخاب بخش‌های کد، و توابع قدیمی DOS برای دسترسی سخت‌افزاری.',
        },
      ],
    },
    {
      id: 'ch12-namespace',
      title: '۱۲-۱ و ۱۲-۲ فضای نام (namespace) و دستور using',
      pdfPages: '۲۰۶–۲۰۸',
      blocks: [
        {
          type: 'paragraph',
          text: 'برای جلوگیری از تداخل نام متغیرها، توابع و کلاس‌ها در کتابخانه‌های مختلف، از **فضای نام (`namespace`)** استفاده می‌شود. مثلاً `cin` و `cout` در فضای نام `std` تعریف شده‌اند. برای دسترسی به اعضای یک فضا می‌توان از `T::k` یا دستور `using namespace T;` استفاده کرد.',
        },
        {
          type: 'code',
          id: 'ch12-ex-ns',
          title: 'مثال صفحات ۲۰۷–۲۰۸ جزوه: تعریف فضای نام T و دسترسی به اعضای آن',
          expectedOutput: 'k = 10\na = 7, r = 5',
          code: `#include <iostream>
using namespace std;

namespace T {
    int k, r;
    class Test {
    public:
        Test(int x) { a = x; b = k; }
        void Print() { cout << "a = " << a << ", r = " << r << endl; }
    private:
        int a, b;
    };
}

int main() {
    T::k = 10;
    T::r = 5;
    cout << "k = " << T::k << endl;

    T::Test U1(7);
    U1.Print();
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch12-language-linkage',
      title: '۱۲-۳ اجرای تابع‌های C++ از زبان‌های دیگر',
      pdfPages: '۲۰۸',
      blocks: [
        {
          type: 'paragraph',
          text: 'برای فراخوانی تابع C++ از برنامه‌ای که با C نوشته شده، باید قرارداد پیوند و نام تابع با ABI مورد انتظار هماهنگ باشد. `extern "C"` نام‌گذاری به سبک C را درخواست می‌کند و از name mangling معمول C++ جلوگیری می‌کند؛ اما به‌تنهایی کتابخانه را نمی‌سازد یا سازگاری نوع‌ها و قرارداد فراخوانی با Pascal و Fortran را تضمین نمی‌کند.',
        },
        {
          type: 'code',
          id: 'ch12-ex-extern-c',
          title: 'نمونه: تعریف تابع با پیوند C در فایل C++',
          expectedOutput: '7',
          code: `#include <iostream>

extern "C" int add(int left, int right) {
    return left + right;
}

int main() {
    std::cout << add(3, 4);
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch12-macros',
      title: '۱۲-۴ تا ۱۲-۷ ماکروها، فایل‌های سرآیند، #if و #undef',
      pdfPages: '۲۰۹–۲۱۲',
      blocks: [
        {
          type: 'paragraph',
          text: 'ماکروها با دستور پیش‌پردازنده `#define` تعریف می‌شوند و می‌توانند مانند یک ثابت (`#define PI 3.14`) یا یک شبه‌تابع (`#define Area(x, y) ((x)*(y))`) عمل کنند. برای حذف یک ماکرو از ادامه برنامه از `#undef X` استفاده می‌کنیم.',
        },
        {
          type: 'code',
          id: 'ch12-ex-macro',
          title: 'مثال صفحات ۲۰۹–۲۱۰ جزوه: ماکروهای محاسبه مساحت',
          sampleInput: '4 6 3',
          expectedOutput: 'Rectangle Area = 24\nCircle Area = 28.2735',
          code: `#include <iostream>
using namespace std;

#define PI 3.1415
#define Circle_Area(r) (PI * (r) * (r))
#define Rectangle_Area(Len, Wid) ((Len) * (Wid))

int main() {
    int a, b, r;
    cin >> a >> b >> r;

    cout << "Rectangle Area = " << Rectangle_Area(a, b) << endl;
    cout << "Circle Area = " << Circle_Area(r) << endl;
    return 0;
}`,
        },
        {
          type: 'callout',
          variant: 'fix',
          title: 'اصلاح دستور ترجمه شرطی (#if) در صفحات ۲۱۱–۲۱۲ جزوه',
          text: 'دستورات پیش‌پردازنده مثل `#if` قبل از کامپایل اجرا می‌شوند و مشخص می‌کنند کدام بخش کد کامپایل شود. در صفحه ۲۱۲ جزوه بعد از `#if` آکولاد `{ }` نوشته شده بود؛ در C++ پیش‌پردازنده از `#if ... #elif ... #else ... #endif` (بدون `{ }`) استفاده می‌کند.',
        },
        {
          type: 'code',
          id: 'ch12-ex-preproc',
          title: 'مثال: ترجمه شرطی با #if / #else / #endif و #undef',
          expectedOutput: 'Debug Mode is ON\nMacro MODE removed.',
          code: `#include <iostream>
using namespace std;

#define MODE 1

int main() {
#if MODE == 1
    cout << "Debug Mode is ON\\n";
#else
    cout << "Release Mode\\n";
#endif

#undef MODE
#ifndef MODE
    cout << "Macro MODE removed.\\n";
#endif
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch12-ports',
      title: '۱۲-۸ و ۱۲-۹ توابع خواندن و نوشتن پورت سخت‌افزاری (DOS)',
      pdfPages: '۲۱۳',
      blocks: [
        {
          type: 'paragraph',
          text: 'در محیط‌های قدیمی DOS و فایل سرآیند `<conio.h>` برای ارتباط مستقیم با پورت‌های سخت‌افزاری از ماکروهای زیر استفاده می‌شد (در سیستم‌عامل‌های مدرن ویندوز/لینوکس دسترسی مستقیم کاربری به پورت‌ها محدود است):',
        },
        {
          type: 'table',
          caption: 'توابع خواندن و نوشتن در پورت سخت‌افزاری (صفحه ۲۱۳ جزوه)',
          headers: ['تابع', 'عملکرد'],
          ltrColumns: [0],
          rows: [
            ['int inp(port) / inportb(port)', 'خواندن یک بایت از پورت سخت‌افزاری'],
            ['int inpw(port) / inport(port)', 'خواندن یک کلمه (Word) از پورت سخت‌افزاری'],
            ['int outp(port, Value)', 'نوشتن یک بایت در پورت موردنظر'],
            ['int outpw(port, Value)', 'نوشتن یک کلمه در پورت موردنظر'],
          ],
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch12-e1',
      number: 1,
      prompt: 'دو فضای نام `Math2D` و `Math3D` بسازید که هر دو تابعی همنام به نام `area` داشته باشند؛ سپس از هر دو در `main` استفاده کنید.',
      sampleInput: '4 5',
      expectedOutput: '2D Area = 20\n3D Cube Surface Area = 96',
      solutionCode: `#include <iostream>
using namespace std;

namespace Math2D {
    int area(int w, int h) { return w * h; }
}

namespace Math3D {
    int area(int side) { return 6 * side * side; }
}

int main() {
    int a, b;
    cin >> a >> b;
    cout << "2D Area = " << Math2D::area(a, b) << endl;
    cout << "3D Cube Surface Area = " << Math3D::area(a) << endl;
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch12-q1',
      question: 'کاربرد اصلی `namespace` در زبان C++ چیست؟',
      options: [
        'افزایش سرعت حلقه‌ها',
        'جلوگیری از تداخل نام شناسه‌ها (توابع، متغیرها، کلاس‌ها) و دسته‌بندی محلی آن‌ها',
        'تخصیص حافظه پویا',
        'رسم اشکال گرافیکی',
      ],
      correctIndex: 1,
      explanation: 'فضای نام محدوده‌ای برای شناسه‌ها تعریف می‌کند تا کتابخانه‌های مختلف با نام‌های یکسان دچار تداخل نشوند.',
    },
    {
      id: 'ch12-q2',
      question: 'دستور `#undef X` چه کاری انجام می‌دهد؟',
      options: [
        'متغیر `X` را صفر می‌کند',
        'تعریف ماکرو `X` را از آن نقطه به بعد در برنامه حذف می‌کند',
        'فایل سرآیند `X` را ضمیمه می‌کند',
        'خطاهای کامپایل را خاموش می‌کند',
      ],
      correctIndex: 1,
      explanation: 'دستور پیش‌پردازنده `#undef` یک ماکروی تعریف‌شده با `#define` را لغو می‌کند.',
    },
    {
      id: 'ch12-q3',
      question: 'دستور `#if` چه تفاوتی با `if` معمولی دارد؟',
      options: [
        'هیچ تفاوتی ندارد',
        '`#if` در زمان پیش‌پردازش (قبل از کامپایل) تصمیم می‌گیرد کدام بخش از کد اصلاً ترجمه شود',
        '`#if` فقط با اعداد اعشاری کار می‌کند',
        '`#if` در زمان اجرا بررسی می‌شود',
      ],
      correctIndex: 1,
      explanation: 'به `#if` ترجمه شرطی (Conditional Compilation) می‌گویند؛ کد شاخه نادرست اصلاً کامپایل نمی‌شود.',
    },
  ],
};
