import { Chapter } from '../types/lesson';

export const ch03: Chapter = {
  id: 'ch3',
  number: 3,
  partTitle: 'بخش اول: مبانی و ساختارهای پایه',
  title: 'فصل سوم: ساختارهای تکرار (حلقه‌ها)',
  subtitle: 'حلقه معین for، حلقه‌های متداخل، حلقه نامعین while و حلقه do...while',
  bookPages: '۳۹ تا ۵۸',
  pdfPages: '۴۸ تا ۶۷',
  exercisePdfPages: '۶۵–۶۷',
  estimatedMinutes: 30,
  sections: [
    {
      id: 'ch3-for',
      title: '۳-۱ حلقه تکرار for و ترتیب اجرای آن',
      pdfPages: '۴۸–۵۱',
      blocks: [
        {
          type: 'paragraph',
          text: 'وقتی تعداد دفعات تکرار از همان ابتدای کار **مشخص (معین)** باشد، از حلقه `for` استفاده می‌کنیم. این حلقه دارای سه بخش است: مقداردهی اولیه شمارنده، شرط ادامه حلقه، و گام افزایش/کاهش شمارنده.',
        },
        {
          type: 'diagram',
          kind: 'for-loop',
          caption: 'نمودار ترتیب اجرای ۴ مرحله‌ای حلقه for (صفحه ۴۹ جزوه)',
        },
        {
          type: 'code',
          id: 'ch3-ex-3-1',
          title: 'مثال ۳-۱ جزوه: مجموع و میانگین اعداد ورودی',
          description: 'خواندن اعداد از ورودی و محاسبه مجموع (`sum`) و میانگین (`ave`) آن‌ها.',
          sampleInput: '10 20 30 15 25',
          expectedOutput: 'sum = 100\tAverage = 20',
          pdfNote: 'در جزوه تعداد تکرار `100` و تقسیم به صورت `sum / 100` است (که در C++ اگر `sum` از نوع `int` باشد تقسیم صحیح می‌دهد). برای تست راحت‌تر در مرورگر، مقدار `N = 5` و تقسیم اعشاری `sum / (float)N` قرار داده شده است.',
          code: `#include <iostream>
using namespace std;

int main() {
    const int N = 5; // در جزوه: 100
    int a, i, sum = 0;
    float ave;

    for (i = 0; i < N; i++) {
        cin >> a;
        sum = sum + a;
    }

    ave = sum / (float)N;
    cout << "sum = " << sum << "\\tAverage = " << ave;
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch3-ex-3-2',
          title: 'مثال ۳-۲ جزوه: محاسبه فاکتوریل عدد ورودی',
          description: 'دریافت عدد `a` و محاسبه `a!` با حلقه `for`.',
          sampleInput: '5',
          expectedOutput: 'fact (5) = 120',
          pdfNote: 'در کد صفحه ۵۱ جزوه شرط حلقه به اشتباه `i < a` نوشته شده بود که برای ۵ خروجی ۲۴ می‌داد. شرط صحیح `i <= a` است تا خروجی `120` حاصل شود.',
          code: `#include <iostream>
using namespace std;

int main() {
    int a, i, fact = 1;
    cin >> a;

    for (i = 1; i <= a; i++)
        fact = fact * i;

    cout << "fact (" << a << ") = " << fact;
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch3-for-forms',
      title: 'شکل‌های مختلف نوشتن حلقه for و حلقه‌های متداخل',
      pdfPages: '۵۲–۵۷',
      blocks: [
        {
          type: 'paragraph',
          text: 'در حلقه `for( ; ; )` هر یک از سه بخش می‌توانند حذف یا جابه‌جا شوند (اما وجود دو `;` الزامی است). همچنین در حلقه `for` می‌توان چندین شمارنده را با کاما `,` همزمان مقداردهی و به‌روزرسانی کرد.',
        },
        {
          type: 'code',
          id: 'ch3-ex-3-3',
          title: 'مثال ۳-۳ و ۳-۴ جزوه: حلقه بی‌نهایت با break و مضارب نزولی ۳',
          description: 'نمایش دو مثال مهم جزوه: شکستن حلقه `for(;;)` با `break` و شمارش معکوس مضارب ۳ کوچک‌تر از ۱۰۰.',
          expectedOutput: '99 96 93 90 87 84 81 78 75 72 69 66 63 60 57 54 51 48 45 42 39 36 33 30 27 24 21 18 15 12 9 6 3',
          code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 99; i > 0; i = i - 3)
        cout << i << " ";
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch3-nested-stars',
          title: 'مثال صفحه ۵۷ جزوه: حلقه‌های متداخل برای رسم مثلث ستاره‌ای',
          description: 'شمارنده حلقه داخلی (`j`) به شمارنده حلقه خارجی (`i`) وابسته است؛ در سطر اول ۱ ستاره، سطر دوم ۲ ستاره و الی آخر چاپ می‌شود.',
          expectedOutput: '*\n**\n***\n****\n*****',
          code: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        for (int j = 1; j <= i; j++)
            cout << '*';
        cout << endl;
    }
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch3-while',
      title: '۳-۲ حلقه تکرار while (تکرار نامعین)',
      pdfPages: '۵۷–۶۳',
      blocks: [
        {
          type: 'paragraph',
          text: 'وقتی تعداد تکرار از ابتدا معلوم نیست و ادامهٔ کار به یک شرط بستگی دارد، از `while` استفاده می‌کنیم. شرط پیش از هر دور بررسی می‌شود؛ اگر از ابتدا نادرست باشد، بدنه اجرا نمی‌شود.',
        },
        {
          type: 'code',
          id: 'ch3-ex-3-6',
          title: 'مثال ۳-۶ جزوه: مجموع و میانگین تعداد نامشخص عدد تا ورود عدد منفی',
          sampleInput: '4 8 6 2 -1',
          expectedOutput: 'sum of [ 4 ] numbers = 20\naverage = 5',
          pdfNote: 'در جزوه `ave = sum / count` تقسیم صحیح بود؛ برای حفظ دقت اعشاری از `(float)sum / count` استفاده شده است.',
          code: `#include <iostream>
using namespace std;

int main() {
    int a, count = 0, sum = 0;
    float ave = 0;

    cin >> a;
    while (a >= 0) {
        sum = sum + a;
        count = count + 1;
        cin >> a;
    }

    if (count != 0)
        ave = (float)sum / count;

    cout << "sum of [ " << count << " ] numbers = " << sum
         << "\\naverage = " << ave;
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch3-ex-3-8',
          title: 'مثال ۳-۸ جزوه: تشخیص اعداد اول در ورودی نامشخص',
          description: 'تا زمانی که عدد مثبت باشد، اول بودن آن با تقسیم بر `2` تا `a/2` بررسی می‌شود. عددهای کمتر از `2` اول نیستند.',
          sampleInput: '5 9 11 0',
          expectedOutput: '5 is prime\n11 is prime',
          pdfNote: 'در متن مثال ۳-۸ گفته شده «با عدد کوچک‌تر یا مساوی صفر خاتمه یابد» (پس شرط `a > 0` و `a >= 2` برای عدد اول دقیق‌تر از `a >= 0` در جزوه است).',
          code: `#include <iostream>
using namespace std;

int main() {
    int a, i;
    bool flag;

    cin >> a;
    while (a > 0) {
        flag = false;
        if (a < 2) flag = true;
        for (i = 2; i <= a / 2; i++) {
            if (a % i == 0) {
                flag = true;
                break;
            }
        }
        if (!flag)
            cout << a << " is prime" << endl;
        cin >> a;
    }
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch3-dowhile',
      title: '۳-۳ حلقه تکرار do...while',
      pdfPages: '۶۳–۶۴',
      blocks: [
        {
          type: 'paragraph',
          text: 'در حلقه `do...while` شرط در **پایان** حلقه بررسی می‌شود. بنابراین دستورات داخل حلقه **حداقل یک بار** اجرا می‌شوند، حتی اگر شرط از ابتدا نادرست باشد. به وجود `;` بعد از `while(شرط);` دقت کنید.',
        },
        {
          type: 'code',
          id: 'ch3-ex-3-9',
          title: 'مثال ۳-۹ جزوه: جمع اعداد تا ورود صفر با do...while',
          sampleInput: '10 25 5 0',
          expectedOutput: 'sum of numbers = 40',
          code: `#include <iostream>
using namespace std;

int main() {
    int a, sum = 0;
    do {
        cin >> a;
        sum = sum + a;
    } while (a != 0);

    cout << "\\nsum of numbers = " << sum;
    return 0;
}`,
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch3-e1',
      number: 1,
      prompt: 'الگوریتم و برنامه‌ای بنویسید که عددی را از ورودی گرفته و معکوس (مقلوب) آن را چاپ کند (مثلاً معکوس `123` می‌شود `321`).',
      hint: 'در یک حلقه `while (n > 0)` هر بار رقم یکان را با `n % 10` جدا کنید و در `rev = rev * 10 + (n % 10)` بسازید و سپس `n /= 10`.',
      sampleInput: '123',
      expectedOutput: '321',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n, rev = 0;
    cin >> n;
    while (n > 0) {
        rev = rev * 10 + (n % 10);
        n /= 10;
    }
    cout << rev << endl;
    return 0;
}`,
    },
    {
      id: 'ch3-e2',
      number: 2,
      prompt: 'برنامه‌ای بنویسید که عددی را از ورودی گرفته و معادل باینری (دودویی) آن را چاپ کند.',
      hint: 'تقسیم متوالی بر ۲ انجام دهید و باقیمانده‌ها را از آخر به اول چاپ کنید (یا با توان‌های ۱۰ در یک عدد ذخیره کنید).',
      sampleInput: '13',
      expectedOutput: '1101',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n, bits[32], idx = 0;
    cin >> n;
    if (n == 0) {
        cout << 0;
        return 0;
    }
    while (n > 0) {
        bits[idx++] = n % 2;
        n /= 2;
    }
    for (int i = idx - 1; i >= 0; i--)
        cout << bits[i];
    return 0;
}`,
    },
    {
      id: 'ch3-e3',
      number: 3,
      prompt: 'برنامه‌ای بنویسید که الگوی لوزی/مثلث ستاره‌ای (۱ تا ۴ ستاره صعودی و سپس ۳ تا ۱ ستاره نزولی) را چاپ کند.',
      expectedOutput: '*\n**\n***\n****\n***\n**\n*',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 4; i++) {
        for (int j = 1; j <= i; j++) cout << '*';
        cout << endl;
    }
    for (int i = 3; i >= 1; i--) {
        for (int j = 1; j <= i; j++) cout << '*';
        cout << endl;
    }
    return 0;
}`,
    },
    {
      id: 'ch3-e4',
      number: 4,
      prompt: 'برنامه‌ای بنویسید که در ۵ سطر به صورت متناوب در سطرهای فرد `****` و در سطرهای زوج `&&&&` را چاپ کند.',
      expectedOutput: '****\n&&&&\n****\n&&&&\n****',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 5; i++) {
        char ch = (i % 2 == 1) ? '*' : '&';
        for (int j = 1; j <= 4; j++) cout << ch;
        cout << endl;
    }
    return 0;
}`,
    },
    {
      id: 'ch3-e5',
      number: 5,
      prompt: 'برنامه‌ای بنویسید که جدول ضرب `14×14` را در خروجی چاپ کند؛ هر سطر در یک خط جداگانه.',
      expectedOutput: '1\t2\t3\t4\t5\t6\t7\t8\t9\t10\t11\t12\t13\t14\n2\t4\t6\t8\t10\t12\t14\t16\t18\t20\t22\t24\t26\t28\n3\t6\t9\t12\t15\t18\t21\t24\t27\t30\t33\t36\t39\t42\n4\t8\t12\t16\t20\t24\t28\t32\t36\t40\t44\t48\t52\t56\n5\t10\t15\t20\t25\t30\t35\t40\t45\t50\t55\t60\t65\t70\n6\t12\t18\t24\t30\t36\t42\t48\t54\t60\t66\t72\t78\t84\n7\t14\t21\t28\t35\t42\t49\t56\t63\t70\t77\t84\t91\t98\n8\t16\t24\t32\t40\t48\t56\t64\t72\t80\t88\t96\t104\t112\n9\t18\t27\t36\t45\t54\t63\t72\t81\t90\t99\t108\t117\t126\n10\t20\t30\t40\t50\t60\t70\t80\t90\t100\t110\t120\t130\t140\n11\t22\t33\t44\t55\t66\t77\t88\t99\t110\t121\t132\t143\t154\n12\t24\t36\t48\t60\t72\t84\t96\t108\t120\t132\t144\t156\t168\n13\t26\t39\t52\t65\t78\t91\t104\t117\t130\t143\t156\t169\t182\n14\t28\t42\t56\t70\t84\t98\t112\t126\t140\t154\t168\t182\t196',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    for (int i = 1; i <= 14; i++) {
        for (int j = 1; j <= 14; j++)
            cout << i * j << "\\t";
        cout << endl;
    }
    return 0;
}`,
    },
    {
      id: 'ch3-e6',
      number: 6,
      prompt: 'برنامه‌ای بنویسید که ۱۴ جملهٔ اول سری فیبوناچی را تولید و چاپ کند (جملهٔ اول و دوم برابر ۱ است).',
      expectedOutput: '1 1 2 3 5 8 13 21 34 55 89 144 233 377',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a = 1, b = 1, c;
    cout << a << " " << b << " ";
    for (int i = 3; i <= 14; i++) {
        c = a + b;
        cout << c << " ";
        a = b;
        b = c;
    }
    return 0;
}`,
    },
    {
      id: 'ch3-e7',
      number: 7,
      prompt: 'برنامه‌ای بنویسید که عددی را از ورودی گرفته و بزرگ‌ترین مقسوم‌علیه غیر از خودش (یا مقسوم‌علیه مشترک با عدد دیگر) را محاسبه و چاپ کند.',
      sampleInput: '24',
      expectedOutput: '12',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    int n, maxDiv = 1;
    cin >> n;
    for (int i = n / 2; i >= 1; i--) {
        if (n % i == 0) {
            maxDiv = i;
            break;
        }
    }
    cout << maxDiv << endl;
    return 0;
}`,
    },
    {
      id: 'ch3-e8',
      number: 8,
      prompt: 'برنامه‌ای بنویسید که دو عدد را از ورودی گرفته و کوچک‌ترین مضرب مشترک (ک.م.م / LCM) آن‌ها را محاسبه و چاپ کند.',
      sampleInput: '12 18',
      expectedOutput: '36',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    int a, b, x, y;
    cin >> a >> b;
    x = a; y = b;
    while (y != 0) {
        int r = x % y;
        x = y;
        y = r;
    }
    // ب.م.م در x قرار دارد
    int lcm = (a * b) / x;
    cout << lcm << endl;
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch3-q1',
      question: 'ترتیب اجرای بخش‌های حلقه `for (1; 2; 4) { 3 }` کدام است؟',
      options: [
        '۱ ← ۳ ← ۴ ← ۲',
        '۱ ← ۲ ← ۳ ← ۴ ← ۲ ← ۳ ...',
        '۲ ← ۱ ← ۳ ← ۴',
        '۱ ← ۲ ← ۴ ← ۳',
      ],
      correctIndex: 1,
      explanation: 'مقداردهی اولیه (۱) فقط یک بار در ابتدا اجرا می‌شود؛ سپس در هر دور شرط (۲)، بدنه (۳) و گام افزایش (۴) اجرا می‌شوند.',
    },
    {
      id: 'ch3-q2',
      question: 'تفاوت اصلی حلقه `while` و `do...while` چیست؟',
      options: [
        'در `while` شمارنده نداریم',
        '`do...while` حتی اگر شرط از ابتدا غلط باشد حداقل یک بار اجرا می‌شود',
        '`do...while` سریع‌تر است',
        'در `while` نمی‌توان از `break` استفاده کرد',
      ],
      correctIndex: 1,
      explanation: 'در `do...while` شرط در پایان بدنه چک می‌شود، بنابراین بدنه حداقل یک مرتبه اجرا خواهد شد.',
    },
    {
      id: 'ch3-q3',
      question: 'حلقه `for ( ; ; )` بدون دستور `break` چگونه عمل می‌کند؟',
      options: [
        'خطای کامپایل می‌دهد',
        'اصلاً اجرا نمی‌شود',
        'یک حلقه تکرار بی‌نهایت ایجاد می‌کند',
        'فقط یک بار اجرا می‌شود',
      ],
      correctIndex: 2,
      explanation: 'وقتی شرط میانی `for` خالی باشد، همواره درست (`true`) فرض شده و حلقه بی‌نهایت می‌شود.',
    },
    {
      id: 'ch3-q4',
      question: 'خروجی کد زیر چند بار ستاره `*` چاپ می‌کند؟',
      codeSnippet: `for (int i = 1; i <= 3; i++)\n    for (int j = 1; j <= i; j++)\n        cout << '*';`,
      options: ['۳ بار', '۶ بار', '۹ بار', '۵ بار'],
      correctIndex: 1,
      explanation: 'در دور اول ۱، دور دوم ۲ و دور سوم ۳ بار؛ مجموعاً `1 + 2 + 3 = 6` ستاره چاپ می‌شود.',
    },
  ],
};
