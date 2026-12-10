import { Chapter } from '../types/lesson';

export const ch04: Chapter = {
  id: 'ch4',
  number: 4,
  partTitle: 'بخش اول: مبانی و ساختارهای پایه',
  title: 'فصل چهارم: آرایه‌ها',
  subtitle: 'آرایه‌های یک‌بعدی، جستجوی خطی و دودویی، مرتب‌سازی حبابی و انتخابی، آرایه‌های دوبعدی و ماتریس‌ها',
  bookPages: '۵۹ تا ۷۸',
  pdfPages: '۶۸ تا ۸۷',
  exercisePdfPages: '۸۵–۸۷',
  estimatedMinutes: 35,
  sections: [
    {
      id: 'ch4-1d',
      title: '۴-۱ آرایه یک‌بعدی و جستجوی خطی',
      pdfPages: '۶۸–۷۲',
      blocks: [
        {
          type: 'paragraph',
          text: 'وقتی تعداد زیادی متغیر هم‌نوع نیاز داریم، از **آرایه** استفاده می‌کنیم. عناصر یک آرایه همه هم‌جنس هستند و با شماره خانه (**اندیس**) از هم متمایز می‌شوند. در ++C اندیس‌گذاری آرایه‌ها همیشه از **`0`** شروع می‌شود.',
        },
        {
          type: 'code',
          id: 'ch4-ex-4-1',
          title: 'مثال ۴-۱ جزوه: چاپ جداگانه اعداد زوج و فرد آرایه',
          sampleInput: '4 3 20 9 10 13 12 23 7 41',
          expectedOutput: '4 20 10 12 \n3 9 13 23 7 41 ',
          code: `#include <iostream>
using namespace std;

int main() {
    int a[10], i;
    for (i = 0; i < 10; i++)
        cin >> a[i];

    for (i = 0; i < 10; i++)
        if (a[i] % 2 == 0)
            cout << a[i] << " ";

    cout << endl;

    for (i = 0; i < 10; i++)
        if (a[i] % 2 != 0)
            cout << a[i] << " ";

    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch4-ex-4-2',
          title: 'مثال ۴-۲ جزوه: جستجوی خطی (Linear Search) و شمارش تکرار',
          description: 'تمام خانه‌های آرایه به ترتیب با عدد مورد جستجو (`x`) مقایسه می‌شوند؛ شماره خانه‌ها و تعداد تکرار چاپ می‌گردد.',
          sampleInput: '10 5 20 5 30 5\n5',
          expectedOutput: '1 3 5 \nتعداد تکرار = 3',
          pdfNote: 'در جزوه اندازه آرایه `100` در نظر گرفته شده؛ برای تست سریع در مرورگر با `N = 6` تنظیم شده است.',
          code: `#include <iostream>
using namespace std;

int main() {
    const int N = 6; // در جزوه: 100
    int a[N], count = 0, x, i;

    for (i = 0; i < N; i++)
        cin >> a[i];
    cin >> x;

    for (i = 0; i < N; i++) {
        if (a[i] == x) {
            cout << i << " ";
            count++;
        }
    }
    cout << endl << "تعداد تکرار = " << count;
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch4-sorting',
      title: 'مرتب‌سازی حبابی (Bubble) و انتخابی (Selection)',
      pdfPages: '۷۲–۷۹',
      blocks: [
        {
          type: 'paragraph',
          text: 'در **مرتب‌سازی حبابی**، هر دو عنصرِ کنار هم مقایسه می‌شوند و اگر ترتیبشان نادرست باشد، جابه‌جا می‌شوند. با هر دور، بزرگ‌ترین مقدارِ باقی‌مانده به انتهای آرایه می‌رود. متغیر `flag` کمک می‌کند اگر آرایه زودتر مرتب شد، حلقه‌ها زودتر پایان یابند.',
        },
        {
          type: 'code',
          id: 'ch4-ex-4-3',
          title: 'مثال ۴-۳ جزوه: مرتب‌سازی حبابی بهینه',
          sampleInput: '2 7 1 5 3 4 1 5 22 11 55 70',
          expectedOutput: '1 1 2 3 4 5 5 7 11 22 55 70 ',
          pdfNote: 'در کد اولیه صفحه ۷۵ جزوه به اشتباه `a[j] = temp;` به جای `a[j+1] = temp;` نوشته شده بود که در صفحه ۷۶ اصلاح شد. در اینجا نسخه صحیح و بهینه آورده شده است.',
          code: `#include <iostream>
using namespace std;

int main() {
    const int N = 12; // در جزوه: 100
    int a[N], i, j, temp;
    bool flag;

    for (i = 0; i < N; i++)
        cin >> a[i];

    for (i = 0; i < N - 1; i++) {
        flag = false;
        for (j = 0; j < N - 1 - i; j++) {
            if (a[j] > a[j + 1]) {
                temp = a[j];
                a[j] = a[j + 1];
                a[j + 1] = temp;
                flag = true;
            }
        }
        if (!flag) break;
    }

    for (i = 0; i < N; i++)
        cout << a[i] << " ";
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch4-ex-4-4',
          title: 'مثال ۴-۴ جزوه: مرتب‌سازی انتخابی (Selection Sort)',
          description: 'در هر مرحله کوچک‌ترین عنصر باقی‌مانده پیدا شده و با خانه `i`ام جابه‌جا می‌شود.',
          sampleInput: '2 7 1 5 3 4 1 5 22 11 55 70',
          expectedOutput: '1 1 2 3 4 5 5 7 11 22 55 70 ',
          code: `#include <iostream>
using namespace std;

int main() {
    const int N = 12; // در جزوه: 100
    int a[N], i, j, index, minVal;

    for (i = 0; i < N; i++)
        cin >> a[i];

    for (i = 0; i < N - 1; i++) {
        index = i;
        minVal = a[i];
        for (j = i + 1; j < N; j++) {
            if (a[j] < minVal) {
                minVal = a[j];
                index = j;
            }
        }
        a[index] = a[i];
        a[i] = minVal;
    }

    for (i = 0; i < N; i++)
        cout << a[i] << " ";
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch4-binary-search',
      title: 'جستجوی دودویی (Binary Search)',
      pdfPages: '۷۹–۸۲',
      blocks: [
        {
          type: 'paragraph',
          text: 'جستجوی دودویی **فقط روی آرایه‌های مرتب** کار می‌کند و سرعت بسیار بالاتری نسبت به جستجوی خطی دارد. در هر مرحله عنصر وسط (`mid`) با عدد مورد جستجو (`x`) مقایسه می‌شود و نیمی از آرایه کنار گذاشته می‌شود.',
        },
        {
          type: 'code',
          id: 'ch4-ex-4-5',
          title: 'مثال ۴-۵ جزوه: جستجوی دودویی در آرایه مرتب',
          sampleInput: '5 7 9 11 18 19 25 30\n18',
          expectedOutput: 'Found at index: 4',
          code: `#include <iostream>
using namespace std;

int main() {
    const int N = 8; // در جزوه: 100
    int a[N], i, low, high, mid, x;

    for (i = 0; i < N; i++)
        cin >> a[i];
    cin >> x;

    low = 0;
    high = N - 1;
    while (low <= high) {
        mid = (low + high) / 2;
        if (x < a[mid])
            high = mid - 1;
        else if (x > a[mid])
            low = mid + 1;
        else
            break;
    }

    if (low > high)
        cout << "عنصر وجود ندارد";
    else
        cout << "Found at index: " << mid;

    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch4-2d',
      title: '۴-۲ آرایه‌های دوبعدی و ماتریس‌ها',
      pdfPages: '۸۲–۸۴',
      blocks: [
        {
          type: 'paragraph',
          text: 'آرایه دوبعدی مانند جدول از تعدادی سطر (بعد اول) و ستون (بعد دوم) تشکیل می‌شود (`int a[10][20];`) و برای پیاده‌سازی ماتریس‌ها استفاده می‌شود. شرط ضرب دو ماتریس این است که **تعداد ستون ماتریس اول با تعداد سطر ماتریس دوم برابر باشد**.',
        },
        {
          type: 'code',
          id: 'ch4-ex-4-6',
          title: 'مثال ۴-۶ جزوه: جمع دو ماتریس',
          sampleInput: '1 2 3 4\n5 6 7 8',
          expectedOutput: '6 8 \n10 12 ',
          pdfNote: 'در جزوه ابعاد `10×20` است؛ در این مثال قابل اجرا از ابعاد `2×2` استفاده شده است.',
          code: `#include <iostream>
using namespace std;

int main() {
    const int R = 2, C = 2; // در جزوه: 10 و 20
    int a[R][C], b[R][C], c[R][C], i, j;

    for (i = 0; i < R; i++)
        for (j = 0; j < C; j++)
            cin >> a[i][j];

    for (i = 0; i < R; i++)
        for (j = 0; j < C; j++)
            cin >> b[i][j];

    for (i = 0; i < R; i++) {
        for (j = 0; j < C; j++) {
            c[i][j] = a[i][j] + b[i][j];
            cout << c[i][j] << " ";
        }
        cout << endl;
    }
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch4-ex-4-7',
          title: 'مثال ۴-۷ جزوه: ضرب دو ماتریس (اصلاح‌شده)',
          sampleInput: '1 2 3\n4 5 6\n7 8\n9 10\n11 12',
          expectedOutput: '58 64 \n139 154 ',
          pdfNote: 'در صفحه ۸۴ جزوه آرایه‌ها `a[5][8]`، `b[8][12]` و `c[5][12]` تعریف شده بودند ولی حلقه ضرب به اشتباه تا `i<10` و `j<20` نوشته شده بود که باعث سرریز آرایه می‌شد. در اینجا ابعاد و حلقه‌ها با هم منطبق و اصلاح شده‌اند.',
          code: `#include <iostream>
using namespace std;

int main() {
    const int R1 = 2, C1 = 3, C2 = 2; // ماتریس A(2x3) در B(3x2)
    int a[R1][C1], b[C1][C2], c[R1][C2];

    for (int i = 0; i < R1; i++)
        for (int j = 0; j < C1; j++)
            cin >> a[i][j];

    for (int i = 0; i < C1; i++)
        for (int j = 0; j < C2; j++)
            cin >> b[i][j];

    for (int i = 0; i < R1; i++) {
        for (int j = 0; j < C2; j++) {
            c[i][j] = 0;
            for (int k = 0; k < C1; k++)
                c[i][j] += a[i][k] * b[k][j];
            cout << c[i][j] << " ";
        }
        cout << endl;
    }
    return 0;
}`,
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch4-e1',
      number: 1,
      prompt: 'برنامه‌ای بنویسید که اعدادی را در آرایه‌ای بریزد و سپس اعداد فرد را در اول آرایه و اعداد زوج را در آخر آرایه بچیند (مانند `7 4 3 9 10 11` ← `7 3 9 11 4 10`).',
      hint: 'می‌توانید از دو اشاره/اندیس از چپ و راست یا جابه‌جایی حبابی/کمکی برای حفظ ترتیب استفاده کنید.',
      sampleInput: '7 4 3 9 10 11',
      expectedOutput: '7 3 9 11 4 10 ',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    const int N = 6; // در جزوه: 100
    int a[N], res[N], idx = 0;
    for (int i = 0; i < N; i++) cin >> a[i];

    for (int i = 0; i < N; i++)
        if (a[i] % 2 != 0) res[idx++] = a[i];
    for (int i = 0; i < N; i++)
        if (a[i] % 2 == 0) res[idx++] = a[i];

    for (int i = 0; i < N; i++) cout << res[i] << " ";
    return 0;
}`,
    },
    {
      id: 'ch4-e2',
      number: 2,
      prompt: 'برنامه‌ای بنویسید که یک ماتریس مربع `N×N` را از ورودی بگیرد و در **همان آرایه** ترانهاده کند (عوض کردن سطر و ستون).',
      hint: 'فقط خانه‌های بالای قطر اصلی (`j > i`) را با قرینه آن‌ها (`a[j][i]`) جابه‌جا کنید تا دوبار جابه‌جا نشوند!',
      sampleInput: '1 2 3\n4 5 6\n7 8 9',
      expectedOutput: '1 4 7 \n2 5 8 \n3 6 9 ',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    const int N = 3; // در جزوه: 10
    int a[N][N];
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            cin >> a[i][j];

    for (int i = 0; i < N; i++) {
        for (int j = i + 1; j < N; j++) {
            int temp = a[i][j];
            a[i][j] = a[j][i];
            a[j][i] = temp;
        }
    }

    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) cout << a[i][j] << " ";
        cout << endl;
    }
    return 0;
}`,
    },
    {
      id: 'ch4-e3',
      number: 3,
      prompt: 'برنامه‌ای بنویسید که یک ماتریس `N×N` را گرفته و هم سطرها و هم ستون‌های آن را به صورت صعودی مرتب کند.',
      sampleInput: '9 3 5\n4 8 1\n7 2 6',
      expectedOutput: '1 4 7 \n2 5 8 \n3 6 9 ',
      solutionCode: `#include <iostream>
#include <utility>
using namespace std;

int main() {
    const int N = 3; // در جزوه: 10
    int a[N][N];
    for (int i = 0; i < N; i++)
        for (int j = 0; j < N; j++)
            cin >> a[i][j];

    // مرتب سازی هر سطر
    for (int r = 0; r < N; r++)
        for (int i = 0; i < N - 1; i++)
            for (int j = 0; j < N - 1 - i; j++)
                if (a[r][j] > a[r][j + 1]) swap(a[r][j], a[r][j + 1]);

    // مرتب سازی هر ستون
    for (int c = 0; c < N; c++)
        for (int i = 0; i < N - 1; i++)
            for (int j = 0; j < N - 1 - i; j++)
                if (a[j][c] > a[j + 1][c]) swap(a[j][c], a[j + 1][c]);

    for (int i = 0; i < N; i++) {
        for (int j = 0; j < N; j++) cout << a[i][j] << " ";
        cout << endl;
    }
    return 0;
}`,
    },
    {
      id: 'ch4-e4',
      number: 4,
      prompt: 'برنامه‌ای بنویسید که اعدادی را در آرایه گرفته و دو عنصر متمایزی که از همه بیشتر تکرار شده‌اند را همراه با تعداد تکرارشان چاپ کند.',
      sampleInput: '4 2 4 7 2 4 9 2 4 5',
      expectedOutput: '1st Most Frequent: 4 (4 times)\n2nd Most Frequent: 2 (3 times)',
      solutionCode: `#include <iostream>
using namespace std;

int main() {
    const int N = 10; // در جزوه: 100
    int a[N];
    for (int i = 0; i < N; i++) cin >> a[i];

    int val1 = a[0], cnt1 = 0, val2 = a[0], cnt2 = 0;
    for (int i = 0; i < N; i++) {
        int c = 0;
        for (int j = 0; j < N; j++)
            if (a[i] == a[j]) c++;

        if (c > cnt1) {
            if (a[i] != val1) {
                val2 = val1;
                cnt2 = cnt1;
            }
            val1 = a[i];
            cnt1 = c;
        } else if (c > cnt2 && a[i] != val1) {
            val2 = a[i];
            cnt2 = c;
        }
    }

    cout << "1st Most Frequent: " << val1 << " (" << cnt1 << " times)\\n";
    cout << "2nd Most Frequent: " << val2 << " (" << cnt2 << " times)\\n";
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch4-q1',
      question: 'اندیس اولین و آخرین عنصر آرایه `int a[12];` در C++ کدام‌اند؟',
      options: ['۱ و ۱۲', '۰ و ۱۲', '۰ و ۱۱', '۱ و ۱۱'],
      correctIndex: 2,
      explanation: 'اندیس آرایه از `0` شروع می‌شود و آخرین اندیس برابر `طول - 1` یعنی `11` است.',
    },
    {
      id: 'ch4-q2',
      question: 'پیش‌شرط اصلی برای استفاده از **جستجوی دودویی (Binary Search)** چیست؟',
      options: [
        'آرایه باید از نوع `float` باشد',
        'آرایه حتماً باید از قبل مرتب شده باشد',
        'طول آرایه باید زوج باشد',
        'عناصر آرایه باید مثبت باشند',
      ],
      correctIndex: 1,
      explanation: 'جستجوی دودویی با مقایسه عنصر وسط تصمیم می‌گیرد به نیمه چپ یا راست برود؛ لذا آرایه الزاماً باید مرتب باشد.',
    },
    {
      id: 'ch4-q3',
      question: 'در ضرب ماتریس `A[5][8]` در `B[8][12]` ابعاد ماتریس حاصل `C` چیست؟',
      options: ['`C[8][8]`', '`C[5][12]`', '`C[12][5]`', '`C[5][8]`'],
      correctIndex: 1,
      explanation: 'ابعاد ماتریس حاصل برابر است با تعداد سطرهای ماتریس اول (`5`) در تعداد ستون‌های ماتریس دوم (`12`).',
    },
    {
      id: 'ch4-q4',
      question: 'در مرتب‌سازی حبابیِ بهینه برای چه منظوری از متغیر بولی `flag` استفاده می‌کنیم؟',
      options: [
        'برای مرتب‌سازی نزولی',
        'اگر در یک دور هیچ جابه‌جایی رخ نداد، یعنی آرایه مرتب است و حلقه زودتر متوقف شود',
        'برای شمارش تعداد عناصر',
        'برای جلوگیری از ورود عدد منفی',
      ],
      correctIndex: 1,
      explanation: 'عدم رخداد جابه‌جایی در یک پیمایش نشان‌دهنده مرتب بودن کامل آرایه است و با `break` از ادامه دورهای اضافی جلوگیری می‌شود.',
    },
  ],
};
