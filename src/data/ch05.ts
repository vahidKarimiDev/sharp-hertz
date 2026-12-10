import { Chapter } from '../types/lesson';

export const ch05: Chapter = {
  id: 'ch5',
  number: 5,
  partTitle: 'بخش دوم: برنامه‌نویسی پیمانه‌ای و حافظه',
  title: 'فصل پنجم: توابع',
  subtitle: 'اعلان و تعریف تابع، متغیرهای محلی و سراسری، توابع همنام، آرگومان پیش‌فرض، inline، بازگشتی، کلاس‌های حافظه و قالب تابع',
  bookPages: '۷۹ تا ۱۰۴',
  pdfPages: '۸۸ تا ۱۱۳',
  exercisePdfPages: '۱۱۳',
  estimatedMinutes: 35,
  sections: [
    {
      id: 'ch5-basics',
      title: '۵-۱ نحوه نوشتن، اعلان و فراخوانی توابع',
      pdfPages: '۸۸–۹۷',
      blocks: [
        {
          type: 'paragraph',
          text: 'با تقسیم برنامه به **تابع‌ها (Function)**، هر بخش کار مشخصی انجام می‌دهد و نگهداری برنامه آسان‌تر می‌شود. برای استفاده از تابع، آن را اعلان می‌کنیم، تعریف می‌کنیم و هرجا لازم بود فراخوانی می‌کنیم.',
        },
        {
          type: 'list',
          ordered: true,
          items: [
            '**گروه اول (`void`):** هیچ مقداری به تابع فراخواننده برنمی‌گردانند (مثال ۵-۱).',
            '**گروه دوم:** دقیقاً یک مقدار را با دستور `return` برمی‌گردانند (مثال ۵-۲ تا ۵-۵).',
            '**گروه سوم:** چند نتیجه را معمولاً از راه اشاره‌گر یا ارجاع به پارامترهای خروجی می‌رسانند؛ راه دیگر ساختن یک `struct` برای نگهداری نتیجه‌هاست.',
          ],
        },
        {
          type: 'diagram',
          kind: 'memory-f1',
          caption: 'شکل ۵-۱ جزوه: نحوه ارسال آرگومان‌ها (a, b) به پارامترهای تابع (x, y) و برگشت مقدار p در مثال ۵-۲',
        },
        {
          type: 'code',
          id: 'ch5-ex-5-2',
          title: 'مثال ۵-۲ جزوه: محاسبه مساحت و محیط مستطیل با اعلان و مقدار برگشتی',
          description: 'مساحت (`s`) داخل تابع چاپ می‌شود و محیط (`p`) با `return` به `main` برگردانده می‌شود.',
          sampleInput: '2 2',
          expectedOutput: '4\n8',
          code: `#include <iostream>
using namespace std;

int f1(int x, int y); // اعلان تابع (Prototype)

int main() {
    int a, b, k;
    cin >> a >> b;
    k = f1(a, b);
    cout << "\\n" << k;
    return 0;
}

int f1(int x, int y) {
    int s, p;
    s = x * y;
    p = (x + y) * 2;
    cout << s;
    return p;
}`,
        },
        {
          type: 'code',
          id: 'ch5-ex-5-5',
          title: 'مثال ۵-۵ جزوه: تابع محاسبه فاکتوریل',
          sampleInput: '3\n4 5 6',
          expectedOutput: 'fact(4)=24\nfact(5)=120\nfact(6)=720',
          pdfNote: 'در جزوه تعداد ورودی ۱۰۰ عدد ثابت است؛ برای راحتی اجرا در مرورگر ابتدا تعداد `n` گرفته می‌شود.',
          code: `#include <iostream>
using namespace std;

int fact(int x);

int main() {
    int n, a, k;
    cin >> n; // در جزوه حلقه تا 100
    for (int i = 0; i < n; i++) {
        cin >> a;
        k = fact(a);
        cout << "fact(" << a << ")=" << k << endl;
    }
    return 0;
}

int fact(int x) {
    int f = 1;
    for (int i = 1; i <= x; i++)
        f = f * i;
    return f;
}`,
        },
      ],
    },
    {
      id: 'ch5-scope-overload',
      title: '۵-۲ تا ۵-۴ متغیرهای سراسری، توابع همنام و آرگومان پیش‌فرض',
      pdfPages: '۹۸–۱۰۴',
      blocks: [
        {
          type: 'paragraph',
          text: 'متغیرهایی که بیرون از همه توابع تعریف شوند **سراسری (Global)** و متغیرهای داخل تابع **محلی (Local)** هستند. اگر متغیر محلی همنام با متغیر سراسری باشد، با عملگر `::x` می‌توان به متغیر سراسری دسترسی داشت.',
        },
        {
          type: 'paragraph',
          text: '**توابع همنام (Function Overloading):** در ++C می‌توان چند تابع با نام یکسان ولی تعداد یا نوع پارامترهای متفاوت تعریف کرد. کامپایلر بر اساس آرگومان‌های ارسالی تابع مناسب را انتخاب می‌کند.',
        },
        {
          type: 'code',
          id: 'ch5-ex-5-6',
          title: 'مثال ۵-۶ جزوه: توابع همنام f1 برای مساحت مستطیل و دایره',
          sampleInput: '4 2 3',
          expectedOutput: 'مساحت مستطیل = 8\nمساحت دایره = 28.26',
          pdfNote: 'در صفحه ۱۰۱ جزوه خروجی دایره به اشتباه `28.6` تایپ شده بود که مقدار دقیق `3 * 3 * 3.14 = 28.26` است.',
          code: `#include <iostream>
using namespace std;

int f1(int x, int y);
float f1(int r);

int main() {
    int a, b, r, sr;
    float sc;
    cin >> a >> b >> r;
    sr = f1(a, b);
    sc = f1(r);
    cout << "مساحت مستطیل = " << sr << "\\nمساحت دایره = " << sc;
    return 0;
}

int f1(int x, int y) {
    return x * y;
}

float f1(int r) {
    return r * r * 3.14f;
}`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'قانون مهم آرگومان‌های پیش‌فرض',
          text: 'اگر تابعی هم پارامتر اجباری و هم پارامتر پیش‌فرض داشته باشد، ابتدا باید **پارامترهای اجباری** نوشته شوند و سپس پارامترهای پیش‌فرض در سمت راست قرار گیرند.',
        },
        {
          type: 'code',
          id: 'ch5-ex-5-7',
          title: 'مثال ۵-۷ جزوه: تبدیل مبنای ۱۰ به مبنای y (با پیش‌فرض مبنای ۲)',
          sampleInput: '25',
          expectedOutput: 'Base 2: 11001\nBase 8: 31',
          description: 'این نمونه برای عددهای نامنفی و مبناهای 2 تا 10 است؛ با فراخوانی دوم، مبنای 8 انتخاب شده است.',
          code: `#include <iostream>
using namespace std;

void convertBase(int x, int y = 2) {
    if (x == 0) {
        cout << 0;
        return;
    }
    int a[32], i = 0;
    while (x > 0) {
        a[i] = x % y;
        i++;
        x = x / y;
    }
    for (i--; i >= 0; i--)
        cout << a[i];
}

int main() {
    int num;
    cin >> num;
    cout << "Base 2: ";
    convertBase(num);
    cout << "\\nBase 8: ";
    convertBase(num, 8);
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch5-inline-recursion',
      title: '۵-۵ و ۵-۶ توابع inline و توابع بازگشتی',
      pdfPages: '۱۰۴–۱۰۶',
      blocks: [
        {
          type: 'paragraph',
          text: '`inline` به کامپایلر پیشنهاد می‌کند فراخوانی تابع کوتاه را ساده‌سازی کند؛ تصمیم نهایی با کامپایلر است. **تابع بازگشتی** خودش را فراخوانی می‌کند و برای پایان‌یافتن به یک **شرط توقف (Base Case)** نیاز دارد.',
        },
        {
          type: 'code',
          id: 'ch5-ex-5-8-9',
          title: 'مثال ۵-۸ و ۵-۹ جزوه: فاکتوریل و ضرب دو عدد به صورت بازگشتی',
          sampleInput: '5 4',
          expectedOutput: 'fact(5) = 120\nmul(5, 4) = 20',
          code: `#include <iostream>
using namespace std;

int fact(int x) {
    if (x == 0 || x == 1)
        return 1;
    return x * fact(x - 1);
}

int mul(int x, int y) {
    if (x == 0 || y == 0)
        return 0;
    return x + mul(x, y - 1);
}

int main() {
    int a, b;
    cin >> a >> b;
    cout << "fact(" << a << ") = " << fact(a) << endl;
    cout << "mul(" << a << ", " << b << ") = " << mul(a, b) << endl;
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch5-storage-template',
      title: '۵-۷ و ۵-۸ کلاس‌های حافظه و قالب‌های تابع (Template)',
      pdfPages: '۱۰۶–۱۱۳',
      blocks: [
        {
          type: 'table',
          caption: '۴ کلاس حافظه متغیرها در C++',
          headers: ['کلمه کلیدی', 'حوزه (Scope)', 'طول عمر (Lifetime)'],
          ltrColumns: [0],
          rows: [
            ['auto', 'محلی (فقط درون بلوک `{ }`)', 'از ورود تا خروج از بلوک (پیش‌فرض متغیرهای محلی؛ در C++11+ معنای استنتاج نوع دارد)'],
            ['register', 'محلی', 'کلمه‌ای قدیمی برای پیشنهاد ثبات CPU؛ در C++17 دیگر قابل استفاده نیست'],
            ['static', 'محلی یا محدود به یک فایل', 'مقدار خود را بین فراخوانی‌ها حفظ کرده و تا پایان برنامه زنده می‌ماند'],
            ['extern', 'سراسری در چند فایل', 'دسترسی به متغیر سراسری تعریف‌شده در فایل دیگر بدون تخصیص حافظه مجدد'],
          ],
        },
        {
          type: 'code',
          id: 'ch5-ex-5-10',
          title: 'مثال ۵-۱۰ جزوه: تفاوت متغیر محلی معمولی و static',
          expectedOutput: '1\t1\n1\t2\n1\t3',
          pdfNote: 'در C++17 کلمه کلیدی `auto` معنای استنتاج نوع گرفته است، بنابراین برای متغیر محلی معمولی از `int x = 0;` (که به‌طور پیش‌فرض اتوماتیک است) استفاده می‌کنیم.',
          code: `#include <iostream>
using namespace std;

void test() {
    int x = 0;        // متغیر محلی اتوماتیک
    static int y = 0; // متغیر استاتیک محلی
    x++;
    y++;
    cout << x << "\\t" << y << endl;
}

int main() {
    test();
    test();
    test();
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch5-ex-5-11',
          title: 'مثال ۵-۱۱ جزوه: قالب تابع (Function Template) برای یافتن بزرگ‌ترین عنصر آرایه',
          sampleInput: '12 84 35 19\n10.5 33.5 18.2 7.1',
          expectedOutput: '84\t33.5',
          pdfNote: 'برای جلوگیری از تداخل نام با `std::max` در استاندارد C++17، نام تابع قالب `myMax` گذاشته شده است و برای تست راحت در مرورگر طول آرایه `4` در نظر گرفته شده است.',
          code: `#include <iostream>
using namespace std;

template <class T>
T myMax(T a[], int n) {
    T m = a[0];
    for (int i = 1; i < n; i++)
        if (a[i] > m)
            m = a[i];
    return m;
}

int main() {
    const int N = 4; // در جزوه: 100
    int a[N];
    float b[N];

    for (int i = 0; i < N; i++) cin >> a[i];
    for (int i = 0; i < N; i++) cin >> b[i];

    int max1 = myMax(a, N);
    float max2 = myMax(b, N);
    cout << max1 << "\\t" << max2;
    return 0;
}`,
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch5-e1',
      number: 1,
      prompt: 'برنامه‌ای بنویسید که تعدادی نامشخص عدد را تا ورود عدد منفی از ورودی بگیرد و برای هر عدد توسط تابع `f1` اول بودن آن بررسی شود و در صورت اول بودن، توسط `main` چاپ شود.',
      hint: 'تابع `bool f1(int n)` بسازید که `true` یا `false` برگرداند و در حلقه `while` در `main` بررسی شود.',
      sampleInput: '4 7 9 13 2 -1',
      expectedOutput: '7 is prime\n13 is prime\n2 is prime',
      starterCode: `#include <iostream>
using namespace std;

bool f1(int n) {
    // TODO: تشخیص بده n عدد اول است یا نه.
    return false;
}

int main() {
    int x;
    while (cin >> x && x >= 0) {
        if (f1(x))
            cout << x << " is prime" << endl;
    }
    return 0;
}`,
      testCases: [
        {
          input: '4 7 9 13 2 -1',
          expectedOutput: '7 is prime\n13 is prime\n2 is prime',
        },
        {
          input: '0 1 2 4 17 -1',
          expectedOutput: '2 is prime\n17 is prime',
        },
      ],
      solutionCode: `#include <iostream>
using namespace std;

bool f1(int n) {
    if (n < 2) return false;
    for (int i = 2; i <= n / 2; i++)
        if (n % i == 0) return false;
    return true;
}

int main() {
    int x;
    cin >> x;
    while (x >= 0) {
        if (f1(x))
            cout << x << " is prime" << endl;
        cin >> x;
    }
    return 0;
}`,
    },
    {
      id: 'ch5-e2',
      number: 2,
      prompt: 'برنامه‌ای بنویسید که ضرایب یک معادله درجه ۲ را از ورودی گرفته و به تابع `f1` ارسال کند تا معادله حل و جواب‌ها چاپ شوند.',
      sampleInput: '1 -3 2',
      expectedOutput: 'x1 = 2\nx2 = 1',
      starterCode: `#include <iostream>
#include <cmath>
using namespace std;

void f1(double a, double b, double c) {
    // TODO: مميز را حساب کن و ریشه‌های حقیقی را چاپ کن.
}

int main() {
    double a, b, c;
    cin >> a >> b >> c;
    f1(a, b, c);
    return 0;
}`,
      testCases: [
        { input: '1 -3 2', expectedOutput: 'x1 = 2\nx2 = 1' },
        { input: '1 2 1', expectedOutput: 'x = -1' },
        { input: '1 1 1', expectedOutput: 'No real roots.' },
      ],
      solutionCode: `#include <iostream>
#include <cmath>
using namespace std;

void f1(double a, double b, double c) {
    double d = b * b - 4 * a * c;
    if (d > 0) {
        cout << "x1 = " << (-b + sqrt(d)) / (2 * a) << endl;
        cout << "x2 = " << (-b - sqrt(d)) / (2 * a) << endl;
    } else if (d == 0) {
        cout << "x = " << -b / (2 * a) << endl;
    } else {
        cout << "No real roots." << endl;
    }
}

int main() {
    double a, b, c;
    cin >> a >> b >> c;
    f1(a, b, c);
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch5-q1',
      question: 'اگر تعریفی از یک تابع **بعد** از `main()` نوشته شود، قبل از `main()` چه چیزی باید بنویسیم؟',
      options: [
        'نیازی به هیچ کار اضافه نیست',
        'اعلان تابع (Function Prototype) را با `;` در انتها بنویسیم',
        'کلمه کلیدی `extern` بنویسیم',
        'تابع را `inline` کنیم',
      ],
      correctIndex: 1,
      explanation: 'کامپایلر باید قبل از فراخوانی تابع در `main`، امضای تابع (نوع، نام و پارامترها) را از طریق اعلان تابع بشناسد.',
    },
    {
      id: 'ch5-q2',
      question: 'کدام ویژگی برای هر تابع بازگشتی (Recursive) **الزامی** است؟',
      options: [
        'داشتن حداقل دو پارامتر',
        'استفاده از حلقه `for`',
        'داشتن شرط توقف (Base Case) و فراخوانی خودش با پارامتر متفاوت',
        'برگرداندن مقدار `void`',
      ],
      correctIndex: 2,
      explanation: 'بدون شرط توقف، فراخوانی‌های بازگشتی تا سرریز پشته (Stack Overflow) ادامه پیدا می‌کنند.',
    },
    {
      id: 'ch5-q3',
      question: 'اگر متغیری داخل یک تابع با کلمه کلیدی `static` تعریف شود چه ویژگی دارد؟',
      options: [
        'در کل برنامه و همه توابع دیگر قابل دسترس است',
        'در هر فراخوانی دوباره از صفر مقداردهی می‌شود',
        'فقط در همان تابع قابل دسترس است ولی مقدار خود را تا پایان برنامه حفظ می‌کند',
        'مقدار آن غیرقابل تغییر می‌شود',
      ],
      correctIndex: 2,
      explanation: 'متغیر `static` محلی، حوزه محلی دارد اما طول عمر آن تا پایان اجرای کل برنامه است.',
    },
    {
      id: 'ch5-q4',
      question: 'برای نوشتن یک تابع عمومی که هم برای آرایه `int` و هم `float` کار کند از چه قابلیتی استفاده می‌کنیم؟',
      options: ['`inline`', '`template <class T>`', '`static`', '`namespace`'],
      correctIndex: 1,
      explanation: 'قالب‌های تابع (`template <class T>`) امکان نوشتن یک الگوی تابع مستقل از نوع داده را فراهم می‌کنند.',
    },
  ],
};
