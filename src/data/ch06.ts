import { Chapter } from '../types/lesson';

export const ch06: Chapter = {
  id: 'ch6',
  number: 6,
  partTitle: 'بخش دوم: برنامه‌نویسی پیمانه‌ای و حافظه',
  title: 'فصل ششم: اشاره‌گرها (Pointers)',
  subtitle: 'تعریف اشاره‌گر، عملگرهای & و *، عملیات روی اشاره‌گر، حافظه پویا new/delete، فراخوانی با ارجاع و ارسال آرایه به تابع',
  bookPages: '۱۰۵ تا ۱۲۶',
  pdfPages: '۱۱۴ تا ۱۳۵',
  exercisePdfPages: '۱۳۴–۱۳۵',
  estimatedMinutes: 35,
  sections: [
    {
      id: 'ch6-intro',
      title: '۶-۱ تعریف اشاره‌گر و عملگرهای & و *',
      pdfPages: '۱۱۴–۱۱۹',
      blocks: [
        {
          type: 'paragraph',
          text: '**اشاره‌گر** متغیری است که آدرس یک خانهٔ حافظه را نگه می‌دارد. در یک عبارت، `&x` آدرس `x` و `*p` مقداری را می‌دهد که `p` به آن اشاره می‌کند. در تعریف متغیر، `*` نشان می‌دهد متغیر اشاره‌گر است؛ `&` هم می‌تواند برای تعریف ارجاع به‌کار برود.',
        },
        {
          type: 'diagram',
          kind: 'pointer-basic',
          caption: 'شکل صفحه ۱۱۶ جزوه: p حاوی آدرس x است (اصطلاحاً p به x اشاره می‌کند)',
        },
        {
          type: 'code',
          id: 'ch6-basic-ptr',
          title: 'مثال صفحه ۱۱۶ جزوه: کار با * و & روی اشاره‌گر',
          expectedOutput: '*p = 20\nx  = 20\n(&x == p): 1',
          code: `#include <iostream>
using namespace std;

int main() {
    int x, *p;
    x = 20;
    p = &x;

    cout << "*p = " << *p << endl;
    cout << "x  = " << x << endl;
    cout << "(&x == p): " << (&x == p) << endl;
    return 0;
}`,
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'اندازه و نوع اشاره‌گر (صفحات ۱۱۷–۱۱۹)',
          text: 'اشاره‌گرها آدرس نگه می‌دارند و اندازه‌شان به سیستم بستگی دارد. نوع اشاره‌گر مشخص می‌کند با آدرس چگونه کار شود؛ برای نمونه، `int*` به یک `int` اشاره می‌کند. اشاره‌گر را به آدرس متغیری از نوع سازگار نسبت دهید.',
        },
      ],
    },
    {
      id: 'ch6-ops',
      title: '۶-۲ و ۶-۳ عملیات روی اشاره‌گرها و حافظه پویا (new / delete)',
      pdfPages: '۱۱۹–۱۲۶',
      blocks: [
        {
          type: 'paragraph',
          text: 'در `p = q` آدرس کپی می‌شود؛ پس هر دو اشاره‌گر به یک خانه می‌رسند. در `*p = *q` مقدار خانه‌ای که `q` به آن اشاره می‌کند در خانهٔ مقصدِ `p` کپی می‌شود. جمع یک عدد با اشاره‌گرِ آرایه، آن را به خانه‌ای دیگر می‌برد؛ جمع دو اشاره‌گر مجاز نیست.',
        },
        {
          type: 'paragraph',
          text: 'با `new` می‌توان در زمان اجرا حافظهٔ پویا گرفت و پس از پایان استفاده آزاد کرد. برای حافظه‌ای که با `new[]` گرفته شده، از `delete[]` استفاده کنید؛ برای یک مقدار که با `new` ساخته شده، `delete` به‌کار می‌رود.',
        },
        {
          type: 'code',
          id: 'ch6-ex-6-1',
          title: 'مثال ۶-۱ جزوه: یافتن بزرگ‌ترین بین ۳ عدد با حافظه پویا',
          sampleInput: '2 9 4',
          expectedOutput: '9',
          pdfNote: 'در جزوه از `<windows.h>` برای `exit(0)` استفاده شده بود؛ در استاندارد C++ تابع `exit` در `<cstdlib>` است.',
          code: `#include <iostream>
#include <cstdlib>
using namespace std;

int main() {
    int *p, *q, *r, maxVal;
    p = new int;
    q = new int;
    r = new int;

    if (!p || !q || !r)
        exit(0);

    cin >> *p >> *q >> *r;
    maxVal = *p;
    if (maxVal < *q) maxVal = *q;
    if (maxVal < *r) maxVal = *r;

    delete p;
    delete q;
    delete r;

    cout << maxVal;
    return 0;
}`,
        },
        {
          type: 'callout',
          variant: 'warning',
          title: 'نشت حافظه و اشاره‌گر آویزان',
          text: '**نشت حافظه (Memory leak):** حافظهٔ گرفته‌شده آزاد نشود و دیگر راهی برای دسترسی به آن نماند. **اشاره‌گر آویزان (Dangling pointer):** اشاره‌گری که پس از آزادشدن حافظه هنوز به آن آدرس اشاره می‌کند؛ استفاده از آن مجاز نیست.',
        },
      ],
    },
    {
      id: 'ch6-call-by-ref',
      title: '۶-۴ و ۶-۵ فراخوانی با ارجاع و ارسال آرایه به تابع',
      pdfPages: '۱۲۷–۱۳۳',
      blocks: [
        {
          type: 'paragraph',
          text: 'برای تغییر چند مقدار در تابع، می‌توان آن‌ها را با اشاره‌گر یا ارجاع فرستاد. هنگام ارسال آرایه به تابع، معمولاً آدرس عنصر اول در اختیار تابع قرار می‌گیرد؛ بنابراین تغییر عناصر در تابع روی آرایهٔ اصلی اثر می‌گذارد. برای نمونه، `A[i]` معادل `*(A + i)` است.',
        },
        {
          type: 'code',
          id: 'ch6-ex-6-2',
          title: 'مثال ۶-۲ جزوه: برگرداندن مساحت و محیط با اشاره‌گر و با ارجاع (&)',
          sampleInput: '2 2',
          expectedOutput: 'Pointer: 4\t8\nReference: 4\t8',
          code: `#include <iostream>
using namespace std;

void F_ptr(int x, int y, int *s, int *p) {
    *s = x * y;
    *p = (x + y) * 2;
}

void F_ref(int x, int y, int &s, int &p) {
    s = x * y;
    p = (x + y) * 2;
}

int main() {
    int a, b, s1, p1;
    cin >> a >> b;

    F_ptr(a, b, &s1, &p1);
    cout << "Pointer: " << s1 << "\\t" << p1 << endl;

    F_ref(a, b, s1, p1);
    cout << "Reference: " << s1 << "\\t" << p1 << endl;
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch6-ex-6-4',
          title: 'مثال ۶-۴ جزوه: ارسال آرایه با اندازه نامشخص به تابع برای مرتب‌سازی',
          sampleInput: '5\n19 4 12 1 8',
          expectedOutput: '1 4 8 12 19 ',
          code: `#include <iostream>
using namespace std;

void F1(int d[], int x) {
    for (int i = 0; i < x - 1; i++)
        for (int j = 0; j < x - 1 - i; j++)
            if (d[j] > d[j + 1]) {
                int temp = d[j];
                d[j] = d[j + 1];
                d[j + 1] = temp;
            }
}

int main() {
    int n;
    cin >> n;
    int *a = new int[n];
    for (int i = 0; i < n; i++) cin >> a[i];

    F1(a, n);

    for (int i = 0; i < n; i++) cout << a[i] << " ";
    delete[] a;
    return 0;
}`,
        },
        {
          type: 'callout',
          variant: 'fix',
          title: 'اصلاح نکته آرایه‌های چندبعدی در صفحه ۱۳۳ جزوه',
          text: 'در صفحه ۱۳۳ جزوه هنگام ارسال آرایه سه‌بعدی به تابع، به اشتباه بعد آخر خالی گذاشته شده بود (`int a[10][20][]`). در استاندارد C++ تنها **اولین بعد** می‌تواند خالی باشد (`int a[][20][30]`) و ابعاد بعدی باید مشخص باشند.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch6-e1',
      number: 1,
      prompt: 'برنامه‌ای بنویسید که یک آرایه از جنس اشاره‌گر تعریف کرده، با حافظه پویا برای آن فضا بگیرد، مقادیر را از ورودی بخواند و با جابه‌جا کردن **آدرس‌ها** (بدون جابه‌جا کردن خود داده‌ها در حافظه) آرایه را صعودی مرتب و چاپ کند.',
      hint: 'آرایه `int* ptr[N]` بسازید، برای هر خانه `ptr[i] = new int;` تخصیص دهید، در مقایسه از `*ptr[j] > *ptr[j+1]` استفاده کنید و هنگام جابه‌جایی خود اشاره‌گرهای `ptr[j]` و `ptr[j+1]` را جابه‌جا کنید.',
      sampleInput: '15 3 22 8 1',
      expectedOutput: '1 3 8 15 22 ',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    const int N = 5; // در جزوه: 100
    int* ptr[N];

    for (int i = 0; i < N; i++) {
        ptr[i] = new int;
        cin >> *ptr[i];
    }

    for (int i = 0; i < N - 1; i++) {
        for (int j = 0; j < N - 1 - i; j++) {
            if (*ptr[j] > *ptr[j + 1]) {
                int* temp = ptr[j];
                ptr[j] = ptr[j + 1];
                ptr[j + 1] = temp;
            }
        }
    }

    for (int i = 0; i < N; i++) {
        cout << *ptr[i] << " ";
        delete ptr[i];
    }
    return 0;
}`,
    },
    {
      id: 'ch6-e2',
      number: 2,
      prompt: 'برنامه‌ای بنویسید که یک آرایه را گرفته و به تابع `f1` بدهد تا بزرگ‌ترین و کوچک‌ترین مقدار آرایه را بیابد و به `main` برگرداند و `main` آن‌ها را چاپ کند.',
      sampleInput: '12 4 99 -5 30',
      expectedOutput: 'Max = 99, Min = -5',
      starterCode: `#include <iostream>
using namespace std;

void f1(int a[], int n, int &maxVal, int &minVal) {
    // TODO: بیشترین و کمترین مقدار را پیدا کنید.
}

int main() {
    const int N = 5;
    int a[N], maxVal, minVal;
    for (int i = 0; i < N; i++)
        cin >> a[i];

    f1(a, N, maxVal, minVal);
    cout << "Max = " << maxVal << ", Min = " << minVal << endl;
    return 0;
}`,
      testCases: [
        {
          input: '12 4 99 -5 30',
          expectedOutput: 'Max = 99, Min = -5',
        },
        {
          input: '-4 -1 -9 -2 -5',
          expectedOutput: 'Max = -1, Min = -9',
        },
      ],
      solutionCode: `#include <iostream>
using namespace std;

void f1(int a[], int n, int &maxVal, int &minVal) {
    maxVal = minVal = a[0];
    for (int i = 1; i < n; i++) {
        if (a[i] > maxVal) maxVal = a[i];
        if (a[i] < minVal) minVal = a[i];
    }
}

int main() {
    const int N = 5; // در جزوه: 100
    int a[N], mx, mn;
    for (int i = 0; i < N; i++) cin >> a[i];

    f1(a, N, mx, mn);
    cout << "Max = " << mx << ", Min = " << mn << endl;
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch6-q1',
      question: 'اگر `p` و `q` هر دو از نوع `int*` باشند، دستور `p = q;` چه تفاوتی با `*p = *q;` دارد؟',
      options: [
        'هیچ تفاوتی ندارند',
        '`p = q` آدرس را کپی می‌کند (هر دو به یک جا اشاره می‌کنند) ولی `*p = *q` مقدار خانه مقصد را کپی می‌کند',
        '`*p = *q` خطای کامپایل دارد',
        '`p = q` باعث حذف حافظه `q` می‌شود',
      ],
      correctIndex: 1,
      explanation: 'در `p = q` خود اشاره‌گر (آدرس) تغییر می‌کند، اما در `*p = *q` محتوای خانه‌ای که `p` به آن اشاره دارد تغییر می‌کند.',
    },
    {
      id: 'ch6-q2',
      question: 'اگر آرایه پویایی با `int* p = new int[50];` ساخته شود، روش صحیح آزادسازی آن چیست؟',
      options: ['`delete p;`', '`delete *p;`', '`delete[] p;`', '`free p;`'],
      correctIndex: 2,
      explanation: 'برای آرایه‌های تخصیص‌یافته با `new[]` باید حتماً از `delete[] p;` استفاده کرد تا کل آرایه آزاد شود و زباله حافظه نماند.',
    },
    {
      id: 'ch6-q3',
      question: 'کدام عملیات روی دو اشاره‌گر `p` و `q` مجاز **نیست**؟',
      options: ['`p == q`', '`p = q`', '`p = p + 3`', '`p = p + q`'],
      correctIndex: 3,
      explanation: 'جمع دو آدرس حافظه (`p + q`) معنایی ندارد و در C++ غیرمجاز است.',
    },
    {
      id: 'ch6-q4',
      question: 'اگر `int A[10];` و `int* p = A;` باشد، عبارت `A[2]` معادل کدام گزینه است؟',
      options: ['`p + 2`', '`*(p + 2)`', '`&p[2]`', '`*p + 2`'],
      correctIndex: 1,
      explanation: 'نام آرایه آدرس خانه صفر است و `*(p + 2)` مقدار خانه ۲ آرایه یعنی `A[2]` را برمی‌گرداند.',
    },
  ],
};
