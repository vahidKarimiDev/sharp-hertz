import { Chapter } from '../types/lesson';

export const ch14: Chapter = {
  id: 'ch14',
  number: 14,
  partTitle: 'بخش پنجم: بانک مسائل حل‌شده و تمرین بیشتر',
  title: 'فصل چهاردهم: ۳۳ مسئله C++ همراه با پاسخ',
  subtitle: 'مجموعه مسائل طبقه‌بندی‌شده فصل ۱۴ جزوه (مفاهیم پایه تا شئ‌گرایی و قالب‌ها) با اصلاح باگ‌ها و قابلیت اجرا',
  bookPages: '۲۱۷ تا ۲۳۹',
  pdfPages: '۲۲۶ تا ۲۴۸',
  estimatedMinutes: 45,
  sections: [
    {
      id: 'ch14-basics-decision',
      title: 'مسائل ۱ تا ۱۰: مفاهیم پایه و ساختارهای تصمیم',
      pdfPages: '۲۲۶–۲۳۰',
      blocks: [
        {
          type: 'paragraph',
          text: 'در این بخش، مسئله‌های ۱ تا ۱۰ جزوه را دربارهٔ ورودی و خروجی، شرط‌ها و محاسبات تمرین می‌کنید. نمونه‌کدهای این بخش را می‌توانید اجرا و بررسی کنید.',
        },
        {
          type: 'code',
          id: 'ch14-p3-4',
          title: 'مسئله ۳ و ۴: جابه‌جایی دو عدد و نمایش کد اسکی کاراکتر',
          sampleInput: '15 99\nA',
          expectedOutput: 'Before: 15\t99\nAfter: 99\t15\nASCII of A = 65',
          code: `#include <iostream>
using namespace std;

int main() {
    int a, b, c;
    char ch;
    cin >> a >> b >> ch;

    cout << "Before: " << a << "\\t" << b << endl;
    c = a; a = b; b = c;
    cout << "After: " << a << "\\t" << b << endl;
    cout << "ASCII of " << ch << " = " << (int)ch << endl;
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p6-7',
          title: 'مسئله ۶ و ۷: تشخیص زوج/فرد و قائم‌الزاویه بودن مثلث',
          sampleInput: '14\n3 4 5',
          expectedOutput: 'Number is even.\nRight Angled.',
          pdfNote: 'در مسئله ۶ صفحه ۲۲۸ جزوه خط `cin >> a;` از قلم افتاده بود که در اینجا اضافه شده است.',
          code: `#include <iostream>
using namespace std;

int main() {
    int x, a, b, c;
    cin >> x >> a >> b >> c;

    if (x % 2 == 0) cout << "Number is even.\\n";
    else cout << "Number is Odd.\\n";

    if (a*a == b*b + c*c || b*b == a*a + c*c || c*c == a*a + b*b)
        cout << "Right Angled.";
    else
        cout << "Not Right Angled.";
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p8-10',
          title: 'مسئله ۸ و ۱۰: ریشه‌های درجه دو و توان عدد بزرگ‌تر به کوچک‌تر',
          sampleInput: '1 -5 6\n3 4',
          expectedOutput: 'x1: 2\nx2: 3\nb^a = 64',
          code: `#include <iostream>
#include <cmath>
using namespace std;

int main() {
    float a, b, c, d;
    cin >> a >> b >> c;
    d = b * b - 4 * a * c;
    if (d >= 0) {
        cout << "x1: " << (-b - sqrt(d)) / (2 * a) << endl;
        cout << "x2: " << (-b + sqrt(d)) / (2 * a) << endl;
    } else {
        cout << "Not Root.\\n";
    }

    int x, y;
    cin >> x >> y;
    if (x > y) cout << "a^b = " << pow(x, y);
    else cout << "b^a = " << pow(y, x);
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch14-loops-arrays',
      title: 'مسائل ۱۱ تا ۲۰: حلقه‌ها و آرایه‌ها',
      pdfPages: '۲۳۰–۲۳۵',
      blocks: [
        {
          type: 'code',
          id: 'ch14-p11-14-15',
          title: 'مسائل ۱۱، ۱۴ و ۱۵: چاپ ۰ تا ۱۰ با goto، فیبوناچی و عدد متقارن (Palindrome)',
          sampleInput: '12321',
          expectedOutput: '0 1 2 3 4 5 6 7 8 9 10 \nFib(7): 1 1 2 3 5 8 13 \nIs same.',
          code: `#include <iostream>
using namespace std;

int main() {
    // مسئله ۱۱: حلقه با goto
    int a = 0;
MyLabel:
    if (a <= 10) {
        cout << a << " ";
        a++;
        goto MyLabel;
    }
    cout << endl;

    // مسئله ۱۴: ۷ جمله فیبوناچی با while
    int f1 = 1, f2 = 1, c, i = 1;
    cout << "Fib(7): " << f1 << " " << f2 << " ";
    while (i <= 5) {
        c = f1 + f2;
        cout << c << " ";
        f1 = f2; f2 = c;
        i++;
    }
    cout << endl;

    // مسئله ۱۵: تشخیص برابری عدد با مقلوبش
    int num, m, s = 0;
    cin >> num;
    m = num;
    while (num > 0) {
        s = s * 10 + (num % 10);
        num /= 10;
    }
    cout << (m == s ? "Is same." : "Is not same.");
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p16-17',
          title: 'مسئله ۱۶ و ۱۷: معکوس کردن اعضای آرایه و بیشترین تکرار در آرایه',
          sampleInput: '12 45 78 12 90 12 34 56 78 12',
          expectedOutput: 'Reversed digits: 21 54 87 21 9 21 43 65 87 21 \nMax repeat is for 12 with 4 repeat.',
          pdfNote: 'در مسئله ۱۶ صفحه ۲۳۳ جزوه حلقه سوم به اشتباه `i <= 10` بود (دسترسی خارج از محدوده آرایه ۱۰ عضوی!) که به `i < 10` اصلاح شد. همچنین در مسئله ۱۹ مقداردهی اولیه `max = 0` برای اعداد منفی مشکل داشت که با `a[0][0]` حل می‌شود.',
          code: `#include <iostream>
using namespace std;

int main() {
    int a[10], orig[10];
    for (int i = 0; i < 10; i++) {
        cin >> a[i];
        orig[i] = a[i];
    }

    // مسئله ۱۶: مقلوب هر عضو
    for (int i = 0; i < 10; i++) {
        int num = a[i], s = 0;
        while (num != 0) {
            s = s * 10 + (num % 10);
            num /= 10;
        }
        a[i] = s;
    }
    cout << "Reversed digits: ";
    for (int i = 0; i < 10; i++) cout << a[i] << " ";
    cout << endl;

    // مسئله ۱۷: بیشترین تکرار
    int val = orig[0], maxRep = 0;
    for (int i = 0; i < 10; i++) {
        int rep = 0;
        for (int j = 0; j < 10; j++)
            if (orig[i] == orig[j]) rep++;
        if (rep > maxRep) {
            maxRep = rep;
            val = orig[i];
        }
    }
    cout << "Max repeat is for " << val << " with " << maxRep << " repeat.";
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p20',
          title: 'مسئله ۲۰: چاپ ماتریس ۴×۴ قطری (همانی)',
          expectedOutput: '1 0 0 0 \n0 1 0 0 \n0 0 1 0 \n0 0 0 1 ',
          code: `#include <iostream>
using namespace std;

int main() {
    int a[4][4];
    for (int i = 0; i < 4; i++)
        for (int j = 0; j < 4; j++)
            a[i][j] = (i == j) ? 1 : 0;

    for (int i = 0; i < 4; i++) {
        for (int j = 0; j < 4; j++)
            cout << a[i][j] << " ";
        cout << endl;
    }
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch14-funcs-ptrs-str',
      title: 'مسائل ۲۱ تا ۳۱: توابع، اشاره‌گرها، رشته‌ها و فایل‌ها',
      pdfPages: '۲۳۶–۲۴۱',
      blocks: [
        {
          type: 'code',
          id: 'ch14-p23-25',
          title: 'مسائل ۲۳ و ۲۵: تابع مقلوب عدد و رسم مثلث با دو تابع بازگشتی (بدون حلقه)',
          sampleInput: '4829',
          expectedOutput: 'Reverse: 9284\n*\n**\n***\n****\n*****\n******',
          code: `#include <iostream>
using namespace std;

int Rev(int num) {
    int s = 0;
    while (num != 0) {
        s = s * 10 + (num % 10);
        num /= 10;
    }
    return s;
}

int rowLimit = 0;
void Star(int j) {
    if (j == rowLimit) return;
    cout << "*";
    Star(j + 1);
}

void Draw() {
    if (rowLimit == 6) return;
    rowLimit++;
    Star(0);
    cout << endl;
    Draw();
}

int main() {
    int n;
    cin >> n;
    cout << "Reverse: " << Rev(n) << endl;
    Draw();
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p26-27',
          title: 'مسائل ۲۶ و ۲۷: برگرداندن رشته با اشاره‌گر و وارون کردن آرایه با اشاره‌گر',
          sampleInput: '8\n1 2 3 4 5 6',
          expectedOutput: 'Number is even.\n6 5 4 3 2 1 ',
          pdfNote: 'در استاندارد C++17 برگشت دادن رشته ثابت نیازمند `const char*` است (در جزوه `char*` نوشته شده بود).',
          code: `#include <iostream>
using namespace std;

const char* Check(int a) {
    return (a % 2 == 0) ? "Number is even." : "Number is Odd.";
}

int main() {
    int x, a[6];
    cin >> x;
    cout << Check(x) << endl;

    for (int i = 0; i < 6; i++) cin >> a[i];
    int j = 5;
    for (int i = 0; i < 3; i++) {
        int temp = *(a + i);
        *(a + i) = *(a + j);
        *(a + j) = temp;
        j--;
    }
    for (int i = 0; i < 6; i++) cout << a[i] << " ";
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p28-29',
          title: 'مسائل ۲۸ و ۲۹: شمارش فاصله‌ها و جستجوی زیررشته در C-string (اصلاح‌شده)',
          sampleInput: 'Hello C++ World\nC++',
          expectedOutput: 'Spaces: 2\n"C++" is available.',
          pdfNote: 'در مسئله ۲۹ صفحه ۲۴۰ جزوه حلقه تا `strlen(str1) - 1` بود و شرط تطابق باگ off-by-one داشت؛ در اینجا از مقایسه دقیق و صحیح استفاده شده است.',
          code: `#include <iostream>
#include <cstring>
using namespace std;

int main() {
    char str1[80], str2[80];
    cin.getline(str1, 79);
    cin.getline(str2, 79);

    int spaces = 0;
    for (size_t i = 0; i < strlen(str1); i++)
        if (str1[i] == ' ') spaces++;
    cout << "Spaces: " << spaces << endl;

    bool found = (strstr(str1, str2) != nullptr);
    cout << "\\"" << str2 << "\\" is " << (found ? "available." : "not available.");
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch14-oop-problems',
      title: 'مسائل ۳۲ و ۳۳: شئ‌گرایی (سیستم نمرات دانشجو و ماشین‌حساب قالبی)',
      pdfPages: '۲۴۲–۲۴۸',
      blocks: [
        {
          type: 'code',
          id: 'ch14-p32',
          title: 'مسئله ۳۲ جزوه: محاسبه معدل کل دانشجو با کلاس‌های Lesson و Student',
          sampleInput: '1\nAli-Rezaei 101 1403 9 1 2\nMath 1 3 18\nCpp 2 3 20',
          expectedOutput: 'Semester Date: 1403/9/1\nStudent: ID: 101 Name: Ali-Rezaei Average: 19.00\n\tID: 1 Name: Math Value: 3 Rank: 18\n\tID: 2 Name: Cpp Value: 3 Rank: 20',
          pdfNote: 'دستورات مختص ویندوز (`system("CLS")`, `getch()`, `<conio.h>`) حذف شده‌اند و آرایه پویا با `new` جایگزین آرایه با طول متغیر `Stu[NumOfStu]` شده تا کامپایل استاندارد C++ بدهد.',
          code: `#include <iostream>
#include <iomanip>
#include <string>
using namespace std;

const int MAX_LES = 20;

class Lesson {
public:
    void GetLInfo() {
        cin >> LName >> LID >> LValue >> StuRank;
    }
    float RRCalc(float a) const { return a + StuRank * (float)LValue; }
    int RVCalc(int a) const { return a + LValue; }
    void PrintLInfo() const {
        cout << "\\tID: " << LID << " Name: " << LName
             << " Value: " << LValue << " Rank: " << StuRank << endl;
    }
private:
    string LName;
    int LID, LValue;
    float StuRank;
};

struct _Date { int Y, M, D; };

class Student {
public:
    void GetInfo() {
        cin >> FullName >> ID >> SemDate.Y >> SemDate.M >> SemDate.D >> NumOfLes;
        for (int i = 0; i < NumOfLes; i++) StuLes[i].GetLInfo();
    }
    void AveCalc() {
        float sumR = 0;
        int sumV = 0;
        for (int i = 0; i < NumOfLes; i++) {
            sumR = StuLes[i].RRCalc(sumR);
            sumV = StuLes[i].RVCalc(sumV);
        }
        Ave = (sumV > 0) ? (sumR / sumV) : 0;
    }
    void PrintSInfo() const {
        cout << "Semester Date: " << SemDate.Y << "/" << SemDate.M << "/" << SemDate.D << endl;
        cout << "Student: ID: " << ID << " Name: " << FullName
             << " Average: " << fixed << setprecision(2) << Ave << endl;
        for (int i = 0; i < NumOfLes; i++) StuLes[i].PrintLInfo();
    }
private:
    string FullName;
    _Date SemDate;
    int ID, NumOfLes;
    float Ave;
    Lesson StuLes[MAX_LES];
};

int main() {
    int n;
    cin >> n;
    Student* Stu = new Student[n];
    for (int i = 0; i < n; i++) {
        Stu[i].GetInfo();
        Stu[i].AveCalc();
    }
    for (int i = 0; i < n; i++) Stu[i].PrintSInfo();
    delete[] Stu;
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p33',
          title: 'مسئله ۳۳ جزوه: ماشین‌حساب با کلاس قالبی (Template Class Calc)',
          sampleInput: '2\n12.5 2.5\n4',
          expectedOutput: 'Result: 5',
          pdfNote: 'ورودی اول: `1` برای `int` یا `2` برای `double`؛ ورودی دوم و سوم: دو عدد؛ ورودی چهارم: کد عملیات (`1:+`, `2:*`, `3:-`, `4:/`).',
          code: `#include <iostream>
using namespace std;

template <typename Type>
class Calc {
public:
    Type add(Type x, Type y) { return x + y; }
    Type mul(Type x, Type y) { return x * y; }
    Type sub(Type x, Type y) { return x - y; }
    Type div(Type x, Type y) { return x / y; }
};

template <typename Type>
void runCalc() {
    Type n1, n2, res = 0;
    int op;
    Calc<Type> c;
    cin >> n1 >> n2 >> op;
    switch (op) {
        case 1: res = c.add(n1, n2); break;
        case 2: res = c.mul(n1, n2); break;
        case 3: res = c.sub(n1, n2); break;
        case 4: res = (n2 != 0) ? c.div(n1, n2) : 0; break;
        default: cout << "Invalid op\\n"; return;
    }
    cout << "Result: " << res << endl;
}

int main() {
    int mode;
    cin >> mode;
    if (mode == 1) runCalc<int>();
    else if (mode == 2) runCalc<double>();
    else cout << "Invalid mode\\n";
    return 0;
}`,
        },
      ],
    },
  ],
  exercises: [],
  quiz: [
    {
      id: 'ch14-q1',
      question: 'در مسئله ۳۳ (ماشین‌حساب قالبی)، چگونه یک شئ از کلاس `Calc` برای اعداد اعشاری `double` می‌سازیم؟',
      options: ['`Calc doubleCalc;`', '`Calc<double> doubleCalc;`', '`template Calc(double);`', '`double Calc;`'],
      correctIndex: 1,
      explanation: 'هنگام نمونه‌سازی از یک کلاس قالبی باید نوع مورد نظر را درون `< >` قرار دهیم: `Calc<double>`.',
    },
    {
      id: 'ch14-q2',
      question: 'در مسئله ۲۵ جزوه، الگوی مثلث ستاره‌ای با ۶ سطر بدون هیچ حلقه `for` یا `while` چگونه تولید شد؟',
      options: [
        'با `switch`',
        'با دو تابع بازگشتی (`Draw` برای سطرها و `Star` برای ستاره‌های هر سطر)',
        'با `union`',
        'با فایل‌ها',
      ],
      correctIndex: 1,
      explanation: 'هر حلقه تکرار را می‌توان با تابع بازگشتی جایگزین کرد؛ `Draw` سطرها را کنترل می‌کند و `Star` چاپ ستاره‌ها را.',
    },
  ],
};
