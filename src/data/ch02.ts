import { Chapter } from '../types/lesson';

export const ch02: Chapter = {
  id: 'ch2',
  number: 2,
  partTitle: 'بخش اول: مبانی و ساختارهای پایه',
  title: 'فصل دوم: ساختارهای تصمیم',
  subtitle: 'شرط ساده if، ساختار if...else، شرط‌های متداخل، ساختار switch و عملگر سه‌تایی ?:',
  bookPages: '۲۵ تا ۳۸',
  pdfPages: '۳۴ تا ۴۷',
  exercisePdfPages: '۴۷',
  estimatedMinutes: 25,
  sections: [
    {
      id: 'ch2-if-simple',
      title: '۲-۱-۱ ساختار if به شکل ساده',
      pdfPages: '۳۴–۳۶',
      blocks: [
        {
          type: 'paragraph',
          text: 'هرگاه بخواهیم تحت شرایطی خاص دستوری اجرا شود و در غیر این صورت نادیده گرفته شود، از دستور `if` استفاده می‌کنیم. اگر تعداد دستورات بدنه شرط بیشتر از یک دستور باشد، باید آن‌ها را درون `{ }` قرار دهیم.',
        },
        {
          type: 'algorithm',
          title: 'الگوریتم مثال ۲-۱: تشخیص زوج بودن عدد',
          variables: [
            { name: 'x', role: 'عدد ورودی' },
            { name: 'y', role: 'باقیمانده تقسیم بر ۲' },
          ],
          steps: [
            'شروع',
            '`x` را از ورودی بخوان',
            '`y ← x % 2`',
            'اگر `y = 0` ⇐ چاپ کن «عدد زوج است»',
            'پایان',
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'قواعد الگوریتم‌نویسی در جزوه',
          text: 'در الگوریتم: «شروع» معادل `{` و «پایان» معادل `}` است؛ نماد `←` به معنای «بریز در» (انتساب) و نماد `⇐` به معنای «آنگاه» است. تعریف نوع متغیرها معمولاً در الگوریتم نوشته نمی‌شود.',
        },
        {
          type: 'code',
          id: 'ch2-ex-2-1',
          title: 'مثال ۲-۱ جزوه: چاپ پیغام در صورت زوج بودن عدد',
          sampleInput: '4',
          expectedOutput: 'عدد زوج است (Even)',
          pdfNote: 'برای نمایش بدون مشکل در همه ترمینال‌ها (از جمله مرورگر و cmd)، متن خروجی با الفبای انگلیسی/فینگیلیش هم‌ارز نیز قابل چاپ است.',
          code: `#include <iostream>
using namespace std;

int main() {
    int x, y;
    cin >> x;
    y = x % 2;
    if (y == 0)
        cout << "عدد زوج است (Even)";
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch2-if-else',
      title: '۲-۱-۲ ساختار if به همراه else',
      pdfPages: '۳۷–۳۹',
      blocks: [
        {
          type: 'paragraph',
          text: 'زمانی که بخواهیم در صورت برقرار بودن شرط یک کار، و در صورت برقرار **نبودن** شرط کار دیگری انجام شود، از `if ... else` استفاده می‌کنیم.',
        },
        {
          type: 'code',
          id: 'ch2-ex-2-2',
          title: 'مثال ۲-۲ جزوه: تشخیص زوج یا فرد بودن عدد',
          sampleInput: '3',
          expectedOutput: 'عدد فرد است',
          code: `#include <iostream>
using namespace std;

int main() {
    int x, y;
    cin >> x;
    y = x % 2;
    if (y == 0)
        cout << "عدد زوج است";
    else
        cout << "عدد فرد است";
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch2-ex-2-3',
          title: 'مثال ۲-۳ جزوه: ضرب زوج در ۳ و فرد در ۵',
          description: 'اگر عدد ورودی زوج باشد در `3` ضرب می‌شود وگرنه در `5` ضرب شده و چاپ می‌شود.',
          sampleInput: '4',
          expectedOutput: '12',
          code: `#include <iostream>
using namespace std;

int main() {
    int x, y;
    cin >> x;
    y = x % 2;
    if (y == 0) {
        x = x * 3;
        cout << x;
    } else {
        x = x * 5;
        cout << x;
    }
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch2-nested-if',
      title: '۲-۱-۳ ساختار if else های متداخل (بهینه)',
      pdfPages: '۳۹–۴۲',
      blocks: [
        {
          type: 'paragraph',
          text: 'برای بررسی چند حالت، مثل بازه‌های حقوق، از `if ... else if` استفاده می‌کنیم. به محض درست‌شدن یک شرط، بدنهٔ همان شاخه اجرا می‌شود و شرط‌های بعدی بررسی نمی‌شوند.',
        },
        {
          type: 'table',
          caption: 'جدول مالیات مثال ۲-۴ جزوه',
          headers: ['بازه حقوق (sal)', 'درصد مالیات'],
          ltrColumns: [0],
          rows: [
            ['sal < 500', '٪۰'],
            ['500 <= sal < 700', '٪۵'],
            ['700 <= sal < 1000', '٪۷'],
            ['1000 <= sal', '٪۱۰'],
          ],
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'خواندن بازه‌ها',
          text: 'بازه‌های جدول به زبان ریاضی نوشته شده‌اند. در C++ مقایسهٔ زنجیره‌ای مثل `500 <= sal < 700` درست کار نمی‌کند؛ به‌جای آن از شرط‌های جداگانه یا `else if` استفاده می‌کنیم.',
        },
        {
          type: 'code',
          id: 'ch2-ex-2-4',
          title: 'مثال ۲-۴ جزوه: محاسبه مالیات و خالص پرداختی با if else متداخل',
          sampleInput: '840',
          expectedOutput: 'Khales Pardakhti = 781.2\nMaliat = 58.8',
          code: `#include <iostream>
using namespace std;

int main() {
    int sal;
    float psal, m;
    cin >> sal;

    if (sal < 500) {
        m = 0;
        psal = sal - m;
    } else if (sal < 700) {
        m = sal * 0.05;
        psal = sal - m;
    } else if (sal < 1000) {
        m = sal * 0.07;
        psal = sal - m;
    } else {
        m = sal * 0.1;
        psal = sal - m;
    }

    cout << "خالص پرداختی = " << psal << "\\nمالیات = " << m;
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch2-switch',
      title: '۲-۲ ساختار switch و عملگر شرطی ?:',
      pdfPages: '۴۲–۴۶',
      blocks: [
        {
          type: 'paragraph',
          text: 'دستور `switch` برای بررسی برابری یک عبارت با چند مقدار ثابت (`case`) به کار می‌رود و خوانایی بالایی دارد. در انتهای هر `case` باید `break;` نوشت تا دستورات `case`های بعدی اجرا نشوند. بخش `default` زمانی اجرا می‌شود که هیچ‌کدام از مقادیر برابر نباشند.',
        },
        {
          type: 'code',
          id: 'ch2-ex-2-5',
          title: 'مثال ۲-۵ جزوه: نمایش نام روز هفته با switch',
          sampleInput: '6',
          expectedOutput: 'thursday',
          code: `#include <iostream>
using namespace std;

int main() {
    int x;
    cin >> x;

    switch (x) {
        case 1: cout << "saturday"; break;
        case 2: cout << "sunday"; break;
        case 3: cout << "monday"; break;
        case 4: cout << "tuesday"; break;
        case 5: cout << "wednesday"; break;
        case 6: cout << "thursday"; break;
        case 7: cout << "friday"; break;
        default: cout << "Entered Number Is Out Of Range";
    }
    return 0;
}`,
        },
        {
          type: 'callout',
          variant: 'tip',
          title: 'عملگر شرطی سه‌تایی (?:) و نکات مهم if',
          text: 'عبارت `x = (y > 10) ? x * 3 : x * y;` معادل یک `if/else` کوتاه است: اگر شرط درست باشد مقدار اول وگرنه مقدار دوم برگردانده می‌شود. همچنین در `if(x)` هر مقدار غیرصفر `true` و مقدار `0` به عنوان `false` در نظر گرفته می‌شود.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch2-e1',
      number: 1,
      prompt: 'الگوریتم و برنامه‌ای بنویسید که سه عدد را از ورودی گرفته و بزرگ‌ترین و کوچک‌ترین عدد را بیابد و چاپ کند.',
      hint: 'ابتدا فرض کنید اولین عدد هم بزرگ‌ترین و هم کوچک‌ترین است، سپس با دو شرط `if` آن را با عدد دوم و سوم مقایسه کنید.',
      sampleInput: '14 3 27',
      expectedOutput: 'Max = 27\nMin = 3',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a, b, c, maxVal, minVal;
    cin >> a >> b >> c;

    maxVal = minVal = a;
    if (b > maxVal) maxVal = b;
    if (c > maxVal) maxVal = c;

    if (b < minVal) minVal = b;
    if (c < minVal) minVal = c;

    cout << "Max = " << maxVal << "\\nMin = " << minVal << endl;
    return 0;
}`,
    },
    {
      id: 'ch2-e2',
      number: 2,
      prompt: 'برنامه‌ای بنویسید که ضرایب یک معادله درجه دو (`ax² + bx + c = 0`) را از ورودی گرفته و در صورت داشتن ریشه، ریشه‌های آن را چاپ کند.',
      hint: 'دلتا `d = b*b - 4*a*c` را حساب کنید؛ اگر `d > 0` دو ریشه، اگر `d == 0` یک ریشه مضاعف و اگر `d < 0` بدون ریشه حقیقی است. از `<cmath>` و `sqrt(d)` استفاده کنید.',
      sampleInput: '1 -5 6',
      expectedOutput: 'x1 = 3\nx2 = 2',
      solutionCode: `#include <iostream>
#include <cmath>
using namespace std;

int main() {
    double a, b, c, d;
    cin >> a >> b >> c;

    if (a == 0) {
        cout << "Not a quadratic equation." << endl;
        return 0;
    }

    d = b * b - 4 * a * c;
    if (d > 0) {
        cout << "x1 = " << (-b + sqrt(d)) / (2 * a) << endl;
        cout << "x2 = " << (-b - sqrt(d)) / (2 * a) << endl;
    } else if (d == 0) {
        cout << "x = " << -b / (2 * a) << endl;
    } else {
        cout << "No real roots." << endl;
    }
    return 0;
}`,
    },
    {
      id: 'ch2-e3',
      number: 3,
      prompt: 'برنامه‌ای بنویسید که یک عملگر (`+`, `-`, `*`, `/`) و دو عملوند را از ورودی گرفته و نتیجه عمل را چاپ کند؛ در غیر این صورت پیغام خطا دهد.',
      hint: 'بهترین ساختار برای بررسی ۴ عملگر کاراکتری، دستور `switch` است. تقسیم بر صفر را هم کنترل کنید!',
      sampleInput: '+ 12 8',
      expectedOutput: '20',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    char op;
    double a, b;
    cin >> op >> a >> b;

    switch (op) {
        case '+': cout << a + b; break;
        case '-': cout << a - b; break;
        case '*': cout << a * b; break;
        case '/':
            if (b != 0) cout << a / b;
            else cout << "Error: Division by zero!";
            break;
        default:
            cout << "Error: Invalid operator!";
    }
    return 0;
}`,
    },
    {
      id: 'ch2-e4',
      number: 4,
      prompt: 'برنامه‌ای بنویسید که تاریخ تولد یک شخص و تاریخ فعلی (سال، ماه، روز) را از ورودی بگیرد و مشخص کند چند سال، چند ماه و چند روز عمر کرده است.',
      hint: 'ابتدا روزها را تفریق کنید؛ اگر منفی شد از ماه یک واحد کم کرده و ۳۰ روز اضافه کنید (در تقویم آموزشی ۳۰ روزه). برای ماه هم اگر منفی شد از سال یک واحد کم و ۱۲ ماه اضافه کنید.',
      sampleInput: '1380 10 25\n1403 4 10',
      expectedOutput: '22 years, 5 months, 15 days',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    int by, bm, bd, cy, cm, cd;
    cin >> by >> bm >> bd;
    cin >> cy >> cm >> cd;

    if (cd < bd) {
        cd += 30;
        cm -= 1;
    }
    if (cm < bm) {
        cm += 12;
        cy -= 1;
    }

    cout << (cy - by) << " years, "
         << (cm - bm) << " months, "
         << (cd - bd) << " days" << endl;
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch2-q1',
      question: 'اگر در ساختار `switch` دستور `break;` را در پایان یک `case` فراموش کنیم چه اتفاقی می‌افتد؟',
      options: [
        'خطای کامپایل رخ می‌دهد',
        'اجرا وارد `case`های بعدی هم می‌شود تا به `break` یا پایان `switch` برسد',
        'برنامه فوراً بسته می‌شود',
        'فقط بخش `default` اجرا می‌شود',
      ],
      correctIndex: 1,
      explanation: 'در C++ نبود `break` باعث Fall-through می‌شود و دستورات بخش بعدی نیز بدون بررسی شرط آن اجرا می‌شوند.',
    },
    {
      id: 'ch2-q2',
      question: 'خروجی قطعه کد زیر به ازای `y = 12` و `x = 4` چیست؟',
      codeSnippet: `int x = 4, y = 12;\nx = (y > 10) ? x * 3 : x * y;\ncout << x;`,
      options: ['4', '12', '48', '10'],
      correctIndex: 1,
      explanation: 'چون `y > 10` درست است، مقدار `x * 3` یعنی `4 * 3 = 12` در `x` قرار می‌گیرد.',
    },
    {
      id: 'ch2-q3',
      question: 'ضعف اصلی ساختار `switch` نسبت به `if ... else if` متداخل چیست؟',
      options: [
        'سرعت اجرای کمتر',
        'فقط می‌تواند برابری با مقادیر ثابت صحیح/کاراکتری را بررسی کند و برای بازه‌های نامساوی (`<`, `>`) کاربرد ندارد',
        'نمی‌تواند `default` داشته باشد',
        'در حلقه‌ها قابل استفاده نیست',
      ],
      correctIndex: 1,
      explanation: 'برخلاف `if` که هر شرط منطقی و بازه‌ای را می‌پذیرد، `switch` فقط برابری را چک می‌کند.',
    },
    {
      id: 'ch2-q4',
      question: 'نتیجه شرط `if (x = 0)` در زبان C++ چیست؟',
      options: [
        'همیشه درست (true)',
        'همیشه غلط (false) زیرا مقدار `0` در `x` ریخته و نتیجه عبارت `0` می‌شود',
        'مقدار `x` را با `0` مقایسه می‌کند',
        'خطای سینتکس می‌دهد',
      ],
      correctIndex: 1,
      explanation: 'عملگر `=` انتساب است نه مقایسه (`==`)؛ بنابراین `0` به `x` نسبت داده شده و شرط نادرست ارزیابی می‌شود.',
    },
  ],
};
