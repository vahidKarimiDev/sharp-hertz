import { Chapter } from '../types/lesson';

export const ch07: Chapter = {
  id: 'ch7',
  number: 7,
  partTitle: 'بخش دوم: برنامه‌نویسی پیمانه‌ای و حافظه',
  title: 'فصل هفتم: رشته‌ها و ساختارها',
  subtitle: 'آرایه‌های کاراکتری (cstring)، توابع استاندارد رشته، نوع string در C++، ساختارها (struct) و union',
  bookPages: '۱۲۷ تا ۱۴۶',
  pdfPages: '۱۳۶ تا ۱۵۵',
  exercisePdfPages: '۱۵۵',
  estimatedMinutes: 40,
  sections: [
    {
      id: 'ch7-cstrings',
      title: '۷-۱ تا ۷-۳ رشته‌های کاراکتری و توابع کتابخانه cstring',
      pdfPages: '۱۳۶–۱۴۶',
      blocks: [
        {
          type: 'paragraph',
          text: 'رشته‌های کاراکتری از زبان C به ++C آمده‌اند و به‌صورت آرایه‌ای از `char` تعریف می‌شوند که انتهای آن همیشه با کاراکتر تهی `\'\\0\'` مشخص می‌شود؛ بنابراین طول آرایه باید حداقل یک خانه بیشتر از طول رشته باشد. برای خواندن رشته همراه با فاصله (Space) به جای `cin >> s` از `cin.getline(str, size)` استفاده می‌کنیم.',
        },
        {
          type: 'table',
          caption: 'مهم‌ترین توابع استاندارد کتابخانه cstring',
          headers: ['تابع', 'عملکرد'],
          ltrColumns: [0],
          rows: [
            ['strlen(s)', 'برگرداندن طول مفید رشته (بدون احتساب `\\0`)'],
            ['strchr(s, ch) / strrchr(s, ch)', 'جستجوی اولین / آخرین رخداد کاراکتر `ch` و برگرداندن اشاره‌گر به مکان آن (یا NULL)'],
            ['strstr(s1, s2)', 'جستجوی زیررشته `s2` در `s1` و برگرداندن مکان شروع اولین تکرار'],
            ['strcpy(s1, s2) / strncpy(s1, s2, x)', 'کپی کل رشته (یا `x` کاراکتر اول) از `s2` در `s1`'],
            ['strcat(s1, s2) / strncat(s1, s2, x)', 'الصاق کل (یا `x` کاراکتر اول) `s2` به انتهای `s1`'],
            ['strcmp(s1, s2)', 'مقایسه الفبایی: `0` یعنی برابر، مثبت یعنی `s1 > s2`، منفی یعنی `s1 < s2`'],
          ],
        },
        {
          type: 'code',
          id: 'ch7-ex-7-3-4',
          title: 'مثال ۷-۲، ۷-۳ و ۷-۴ جزوه: طول رشته و جستجوی کاراکتر و زیررشته',
          sampleInput: 'In the Name Of God',
          expectedOutput: 'Length: 18\nFirst e at: 5\nLast a at: 8\nFirst "the" at: 3',
          pdfNote: 'در مثال ۷-۲ جزوه نام متغیر به اشتباه `strlen(s)` به جای `s1` تایپ شده بود و در مثال ۷-۴ جزوه جمله `"In The Name Of God"` با `T` بزرگ بود در حالی که `strstr` به حروف بزرگ/کوچک حساس است و `"the"` را پیدا نمی‌کرد (باید چک `p != nullptr` هم انجام شود).',
          code: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char str[80], *p, *q, *sub;
    cin.getline(str, 79);

    cout << "Length: " << strlen(str) << endl;

    p = strchr(str, 'e');
    q = strrchr(str, 'a');
    sub = strstr(str, "the");

    if (p) cout << "First e at: " << (p - str) << endl;
    if (q) cout << "Last a at: " << (q - str) << endl;
    if (sub) cout << "First \\"the\\" at: " << (sub - str) << endl;
    else cout << "\\"the\\" not found!" << endl;

    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch7-ex-7-6',
          title: 'مثال ۷-۶ جزوه: مرتب‌سازی الفبایی اسامی با strcmp و strcpy',
          sampleInput: 'Naghi\nBehbood\nArastoo\nMoosa',
          expectedOutput: 'Arastoo\tBehbood\tMoosa\tNaghi\t',
          code: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    int i, j;
    char name[4][20], temp[20];

    for (i = 0; i < 4; i++)
        cin.getline(name[i], 19);

    for (i = 0; i < 3; i++)
        for (j = 0; j < 3 - i; j++)
            if (strcmp(name[j], name[j + 1]) > 0) {
                strcpy(temp, name[j]);
                strcpy(name[j], name[j + 1]);
                strcpy(name[j + 1], temp);
            }

    for (i = 0; i < 4; i++)
        cout << name[i] << "\\t";
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch7-string-type',
      title: '۷-۴ و ۷-۵ نوع string در C++ و توابع آن',
      pdfPages: '۱۴۶–۱۵۱',
      blocks: [
        {
          type: 'paragraph',
          text: 'نوع داده‌ای `string` (در کتابخانه `<string>`) بسیار ساده‌تر و امن‌تر از آرایه‌های کاراکتری است. می‌توان رشته‌ها را مستقیماً با `+` به هم چسباند و با عملگرهای رابطه‌ای (`==`, `<`, `>`) مقایسه کرد. برای خواندن خط کامل از `getline(cin, s);` استفاده می‌شود.',
        },
        {
          type: 'table',
          caption: 'توابع پرکاربرد نوع string',
          headers: ['متد', 'عملکرد و مثال'],
          ltrColumns: [0],
          rows: [
            ['s.length()', 'برگرداندن طول رشته `s`'],
            ['s1.find(s2)', 'یافتن مکان شروع `s2` در `s1` (در صورت نبودن مقدار `string::npos` برمی‌گرداند)'],
            ['s.erase(pos, count)', 'حذف `count` کاراکتر از موقعیت `pos` (مثال: `ABCDEF` ← `ABF` با `(2, 3)`)'],
            ['s1.replace(pos, count, s2)', 'جایگزینی `count` کاراکتر از `pos` با رشته `s2`'],
            ['s2.substr(pos, count)', 'استخراج زیررشته‌ای به طول `count` از مکان `pos`'],
          ],
        },
        {
          type: 'code',
          id: 'ch7-ex-7-8',
          title: 'مثال ۷-۸ جزوه: مرتب‌سازی اسامی و جایگزینی ali با reza (به شرط تنها نبودن ali)',
          sampleInput: 'ali\nreza\nalireza\nmohammad',
          expectedOutput: 'ali\trezareza\tmohammad\treza\t',
          pdfNote: 'در جزوه از `<string.h>` استفاده شده بود که برای کلاس `std::string` در C++ مدرن باید `<string>` باشد؛ همچنین جای مقایسه با `-1` از `string::npos` استفاده شده است.',
          code: `#include <iostream>
#include <string>
using namespace std;

int main() {
    int i, j;
    string name[4], temp;

    for (i = 0; i < 4; i++)
        getline(cin, name[i]);

    for (i = 0; i < 3; i++)
        for (j = 0; j < 3 - i; j++)
            if (name[j] > name[j + 1]) {
                temp = name[j];
                name[j] = name[j + 1];
                name[j + 1] = temp;
            }

    for (i = 0; i < 4; i++) {
        size_t pos = name[i].find("ali");
        if (pos != string::npos && name[i].length() != 3)
            name[i].replace(pos, 3, "reza");
    }

    for (i = 0; i < 4; i++)
        cout << name[i] << "\\t";
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch7-struct-union',
      title: '۷-۶ ساختارها (struct) و union',
      pdfPages: '۱۵۱–۱۵۴',
      blocks: [
        {
          type: 'paragraph',
          text: 'وقتی بخواهیم چند داده از **نوع‌های مختلف** (مثل شماره دانشجویی `int`، نام `string` و معدل `float`) را در قالب یک نوع جدید کنار هم نگه داریم، از `struct` استفاده می‌کنیم. دسترسی به فیلدهای ساختار با عملگر نقطه (`.`) انجام می‌شود و دو ساختار هم‌نوع را می‌توان مستقیماً با `st2 = st1;` به هم نسبت داد.',
        },
        {
          type: 'code',
          id: 'ch7-ex-7-9',
          title: 'مثال ۷-۹ جزوه: مرتب‌سازی ۴ دانشجو بر اساس شماره دانشجویی با struct',
          sampleInput: '12 ali hamidi\n11 majid kermani\n19 reza ahmadi\n14 mohammad ebrahimi',
          expectedOutput: '11\tmajid\tkermani\n12\tali\thamidi\n14\tmohammad\tebrahimi\n19\treza\tahmadi',
          code: `#include <iostream>
#include <string>
using namespace std;

struct Student {
    int ID;
    string FName, LName;
};

int main() {
    Student stu[4], temp;

    for (int i = 0; i < 4; i++)
        cin >> stu[i].ID >> stu[i].FName >> stu[i].LName;

    for (int i = 0; i < 3; i++)
        for (int j = 0; j < 3 - i; j++)
            if (stu[j].ID > stu[j + 1].ID) {
                temp = stu[j];
                stu[j] = stu[j + 1];
                stu[j + 1] = temp;
            }

    for (int i = 0; i < 4; i++)
        cout << stu[i].ID << "\\t" << stu[i].FName << "\\t" << stu[i].LName << endl;

    return 0;
}`,
        },
        {
          type: 'callout',
          variant: 'info',
          title: 'تفاوت struct و union (صفحه ۱۵۴ جزوه)',
          text: 'در `struct` هر عضو فضای جداگانه دارد؛ در `union` همهٔ اعضا حافظهٔ مشترک دارند. نوشتن در یک عضو، دادهٔ قبلی را جایگزین می‌کند؛ بنابراین `union` برای نگهداری هم‌زمان چند مقدار مستقل مناسب نیست. نمونهٔ جزوه را با احتیاط بخوانید: خواندن عضوی که آخرین‌بار در آن ننوشته‌ایم، در C++ رفتار قابل‌اتکایی ندارد.',
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch7-e1',
      number: 1,
      prompt: 'برنامه‌ای بنویسید که یک جمله را از ورودی بگیرد و تعداد تکرار زیررشته `"the"` را در آن بشمارد.',
      hint: 'از متد `find("the", pos)` در یک حلقه استفاده کنید؛ هر بار که پیدا شد شمارنده را یکی زیاد و `pos` را به بعد از آن منتقل کنید.',
      sampleInput: 'the cat and the dog saw the bird',
      expectedOutput: 'Count of "the": 3',
      solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    string s;
    getline(cin, s);
    int count = 0;
    size_t pos = s.find("the");
    while (pos != string::npos) {
        count++;
        pos = s.find("the", pos + 3);
    }
    cout << "Count of \\"the\\": " << count << endl;
    return 0;
}`,
    },
    {
      id: 'ch7-e2',
      number: 2,
      prompt: 'برنامه‌ای بنویسید که اسامی افراد را بگیرد، مرتب کند و اگر `"ali"` بخشی از اسم بود (و تنها نبود) و `"reza"` در آن اسم وجود نداشت، `"ali"` را با `"reza"` جایگزین کند.',
      sampleInput: 'ali\nalireza\naliakbar\nmohammad ali',
      expectedOutput: 'ali\nrezaakbar\nalireza\nmohammad reza',
      solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    const int N = 4; // در جزوه: 100
    string name[N];
    for (int i = 0; i < N; i++) getline(cin, name[i]);

    for (int i = 0; i < N - 1; i++)
        for (int j = 0; j < N - 1 - i; j++)
            if (name[j] > name[j + 1]) swap(name[j], name[j + 1]);

    for (int i = 0; i < N; i++) {
        size_t pos = name[i].find("ali");
        if (pos != string::npos && name[i] != "ali" && name[i].find("reza") == string::npos) {
            name[i].replace(pos, 3, "reza");
        }
        cout << name[i] << endl;
    }
    return 0;
}`,
    },
    {
      id: 'ch7-e3',
      number: 3,
      prompt: 'برنامه‌ای بنویسید که اسامی افراد را بگیرد و تعداد اسامی چندبخشی (دارای فاصله، مثل `ali reza`) را بشمارد.',
      sampleInput: 'ali reza\nsara\nmohammad ali\nreza',
      expectedOutput: 'Multi-part names: 2',
      solutionCode: `#include <iostream>
#include <string>
using namespace std;

int main() {
    const int N = 4; // در جزوه: 100
    string s;
    int count = 0;
    for (int i = 0; i < N; i++) {
        getline(cin, s);
        if (s.find(' ') != string::npos) count++;
    }
    cout << "Multi-part names: " << count << endl;
    return 0;
}`,
    },
    {
      id: 'ch7-e4',
      number: 4,
      prompt: 'برنامه‌ای بنویسید که اطلاعات دانشجویان (نام، نام خانوادگی، معدل، شماره دانشجویی) را گرفته، بر اساس معدل مرتب کند و هر دانشجو را در یک سطر چاپ کند.',
      sampleInput: '101 ali rad 17.5\n102 sara amini 19.2\n103 reza moradi 15.8',
      expectedOutput: '103 - reza - moradi - 15.8\n101 - ali - rad - 17.5\n102 - sara - amini - 19.2',
      solutionCode: `#include <iostream>
#include <string>
#include <utility>
#include <utility>
using namespace std;

struct Student {
    int id;
    string fname, lname;
    float avg;
};

int main() {
    const int N = 3; // در جزوه: 100
    Student s[N];
    for (int i = 0; i < N; i++)
        cin >> s[i].id >> s[i].fname >> s[i].lname >> s[i].avg;

    for (int i = 0; i < N - 1; i++)
        for (int j = 0; j < N - 1 - i; j++)
            if (s[j].avg > s[j + 1].avg) swap(s[j], s[j + 1]);

    for (int i = 0; i < N; i++)
        cout << s[i].id << " - " << s[i].fname << " - " << s[i].lname << " - " << s[i].avg << endl;
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch7-q1',
      question: 'انتهای هر رشته کاراکتری (`char s[]`) در C++ به طور خودکار با چه کاراکتری مشخص می‌شود؟',
      options: ['`\\n`', '`\\t`', '`\\0`', '`EOF`'],
      correctIndex: 2,
      explanation: 'کاراکتر تهی `\'\\0\'` نشانگر پایان رشته در آرایه‌های کاراکتری است.',
    },
    {
      id: 'ch7-q2',
      question: 'اگر `string n = "ABCDEF";` باشد، پس از اجرای `n.erase(2, 3);` مقدار `n` چیست؟',
      options: ['`"AB"`', '`ABF`', '`ABEF`', '`CDEF`'],
      correctIndex: 1,
      explanation: 'شماره‌گذاری از ۰ است؛ از اندیس ۲ (`C`) به تعداد ۳ کاراکتر (`C`, `D`, `E`) حذف می‌شود و `"ABF"` باقی می‌ماند.',
    },
    {
      id: 'ch7-q3',
      question: 'اگر در تابع `strcmp(s1, s2)` مقدار `0` برگردانده شود، چه معنایی دارد؟',
      options: ['`s1` بزرگ‌تر است', '`s1` کوچک‌تر است', 'دو رشته کاملاً برابرند', 'خطا رخ داده است'],
      correctIndex: 2,
      explanation: 'تابع `strcmp` در صورت یکسان بودن دو رشته مقدار `0` برمی‌گرداند.',
    },
    {
      id: 'ch7-q4',
      question: 'فرق اصلی `struct` و `union` چیست؟',
      options: [
        'در `union` نمی‌توان فیلد عددی تعریف کرد',
        'در `union` همه اعضا در یک فضای حافظه مشترک قرار دارند، ولی در `struct` فضای مجزا دارند',
        '`struct` فقط در زبان C است',
        '`union` برای مرتب‌سازی استفاده می‌شود',
      ],
      correctIndex: 1,
      explanation: 'اعضای یک `union` هم‌زمان روی یک ناحیه حافظه مشترک نگاشت می‌شوند.',
    },
  ],
};
