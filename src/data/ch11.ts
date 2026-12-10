import { Chapter } from '../types/lesson';

export const ch11: Chapter = {
  id: 'ch11',
  number: 11,
  partTitle: 'بخش سوم: برنامه‌نویسی شئ‌گرا (OOP)',
  title: 'فصل یازدهم: سربارگذاری عملگرها',
  subtitle: 'تعریف مجدد عملگرها (operator)، اشاره‌گر this، توابع دوست (friend)، سربارگذاری =، +، -، ++ و <=',
  bookPages: '۱۸۵ تا ۱۹۴',
  pdfPages: '۱۹۴ تا ۲۰۳',
  exercisePdfPages: '۲۰۲–۲۰۳',
  estimatedMinutes: 30,
  sections: [
    {
      id: 'ch11-assign-this',
      title: '۱۱-۱ سربارگذاری عملگر جایگزینی (=) و اشاره‌گر this',
      pdfPages: '۱۹۴–۱۹۶',
      blocks: [
        {
          type: 'paragraph',
          text: 'در ++C می‌توانیم رفتار عملگرها (مثل `+`, `-`, `=`, `++`, `<=`) را برای اشیاء کلاس‌های خودمان با تابع `operator` تعریف کنیم. برخی عملگرها مانند `::`، `.` و `?:` قابل سربارگذاری نیستند. اشاره‌گر مخفی `this` همیشه به شئ جاری اشاره می‌کند و با `return *this;` امکان انتساب زنجیره‌ای (`R3 = R2 = R1;`) فراهم می‌شود.',
        },
        {
          type: 'code',
          id: 'ch11-ex-11-1',
          title: 'مثال ۱۱-۱ جزوه (صفحه ۱۹۶): سربارگذاری عملگر = برای انتساب زنجیره‌ای با this',
          expectedOutput: 'R3: a=10\tb=20',
          code: `#include <iostream>
using namespace std;

class Test {
public:
    Test() : a(0), b(0) {}
    Test(int x, int y) : a(x), b(y) {}
    Test(const Test &t) : a(t.a), b(t.b) {}

    Test& operator=(const Test &t) {
        a = t.a;
        b = t.b;
        return *this;
    }

    void Print() const { cout << "a=" << a << "\\tb=" << b << endl; }
private:
    int a, b;
};

int main() {
    Test R1(10, 20);
    Test R2, R3;
    R3 = R2 = R1;
    cout << "R3: ";
    R3.Print();
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch11-friend-arith',
      title: '۱۱-۱-۲ توابع دوست (friend) و عملگرهای حسابی و رابطه‌ای',
      pdfPages: '۱۹۷–۲۰۱',
      blocks: [
        {
          type: 'paragraph',
          text: '**تابع دوست (`friend`):** تابعی است که عضو کلاس نیست اما اجازه دسترسی به اعضای `private` کلاس را دارد. برای سربارگذاری عملگرهای دودویی مثل `T1 + T2` یا `T1 <= T2` به صورت متقارن، می‌توان آن‌ها را به صورت تابع دوست با دو پارامتر تعریف کرد.',
        },
        {
          type: 'code',
          id: 'ch11-ex-11-2',
          title: 'مثال ۱۱-۲ و ۱۱-۴ جزوه: سربارگذاری عملگرهای +، - و <= با تابع دوست',
          expectedOutput: 'T3: \ta=15\tb=30\nT4: \ta=5\tb=10\nT2 Is Less Than T1.',
          code: `#include <iostream>
using namespace std;

class Test {
    friend Test operator+(Test T1, Test T2);
    friend Test operator-(Test T1, Test T2);
    friend bool operator<=(Test T1, Test T2);
public:
    Test() : a(0), b(0) {}
    Test(int x, int y) : a(x), b(y) {}
    void Print() const { cout << "\\ta=" << a << "\\tb=" << b; }
private:
    int a, b;
};

Test operator+(Test T1, Test T2) {
    return Test(T1.a + T2.a, T1.b + T2.b);
}

Test operator-(Test T1, Test T2) {
    return Test(T1.a - T2.a, T1.b - T2.b);
}

bool operator<=(Test T1, Test T2) {
    return (T1.a + T1.b <= T2.a + T2.b);
}

int main() {
    Test T1(10, 20), T2(5, 10), T3, T4;
    T3 = T1 + T2;
    T4 = T1 - T2;

    cout << "T3: "; T3.Print();
    cout << "\\nT4: "; T4.Print();
    cout << endl;

    if (T1 <= T2)
        cout << "T1 Is Less Than Or Equal To T2.";
    else
        cout << "T2 Is Less Than T1.";
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch11-ex-11-3',
          title: 'مثال ۱۱-۳ جزوه: سربارگذاری پیش‌افزایشی (++T) و پس‌افزایشی (T++)',
          expectedOutput: 'Before: \ta=10\tb=20\nAfter ++T: \ta=11\tb=21\nDuring T++: \ta=11\tb=21\nAfter T++: \ta=12\tb=22',
          pdfNote: 'در صفحه ۲۰۰ جزوه امضای پس‌افزایشی نیز مثل پیش‌افزایشی `operator++()` نوشته شده بود. در C++ برای تمایز پس‌افزایشی (`T++`) باید پارامتر صوری `(int)` اضافه شود: `Test operator++(int)`.',
          code: `#include <iostream>
using namespace std;

class Test {
public:
    Test(int x = 0, int y = 0) : a(x), b(y) {}
    // پیش افزایشی: ++T
    Test& operator++() {
        a++;
        b++;
        return *this;
    }
    // پس افزایشی: T++
    Test operator++(int) {
        Test temp = *this;
        a++;
        b++;
        return temp;
    }
    void Print() const { cout << "\\ta=" << a << "\\tb=" << b << endl; }
private:
    int a, b;
};

int main() {
    Test T(10, 20);
    cout << "Before: "; T.Print();
    ++T;
    cout << "After ++T: "; T.Print();
    Test old = T++;
    cout << "During T++: "; old.Print();
    cout << "After T++: "; T.Print();
    return 0;
}`,
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch11-e1',
      number: 1,
      prompt: 'برای کلاس `Test`، عملگرهای ترکیبی `+=` و `-=` را سربارگذاری کنید.',
      expectedOutput: 'After +=: \ta=15\tb=30\nAfter -=: \ta=10\tb=20',
      solutionCode: `#include <iostream>
using namespace std;

class Test {
public:
    Test(int x = 0, int y = 0) : a(x), b(y) {}
    Test& operator+=(const Test &t) {
        a += t.a;
        b += t.b;
        return *this;
    }
    Test& operator-=(const Test &t) {
        a -= t.a;
        b -= t.b;
        return *this;
    }
    void Print() const { cout << "\\ta=" << a << "\\tb=" << b << endl; }
private:
    int a, b;
};

int main() {
    Test T1(10, 20), T2(5, 10);
    T1 += T2;
    cout << "After +=: "; T1.Print();
    T1 -= T2;
    cout << "After -=: "; T1.Print();
    return 0;
}`,
    },
    {
      id: 'ch11-e2',
      number: 2,
      prompt: 'کلاسی برای آرایه یک‌بعدی تعریف کنید (سازنده، سازنده کپی، چاپ) و عملگر `+` را برای جمع خانه‌های متناظر دو آرایه سربارگذاری کنید.',
      expectedOutput: '11 22 33 44 55 ',
      solutionCode: `#include <iostream>
using namespace std;

class MyArray {
    friend MyArray operator+(const MyArray &A, const MyArray &B);
public:
    static const int N = 5; // در جزوه: 100
    MyArray(int initVal = 0) {
        for (int i = 0; i < N; i++) arr[i] = initVal;
    }
    MyArray(const MyArray &other) {
        for (int i = 0; i < N; i++) arr[i] = other.arr[i];
    }
    void set(int idx, int val) { arr[idx] = val; }
    void print() const {
        for (int i = 0; i < N; i++) cout << arr[i] << " ";
        cout << endl;
    }
private:
    int arr[N];
};

MyArray operator+(const MyArray &A, const MyArray &B) {
    MyArray C;
    for (int i = 0; i < MyArray::N; i++)
        C.arr[i] = A.arr[i] + B.arr[i];
    return C;
}

int main() {
    MyArray a1, a2;
    for (int i = 0; i < MyArray::N; i++) {
        a1.set(i, i + 1);
        a2.set(i, (i + 1) * 10);
    }
    MyArray a3 = a1 + a2;
    a3.print();
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch11-q1',
      question: 'کدام عملگر در C++ **قابل سربارگذاری نیست**؟',
      options: ['`+`', '`<=`', '`::` (Scope Resolution)', '`++`'],
      correctIndex: 2,
      explanation: 'عملگرهای `::`، `.`، `.*` و `?:` جزو عملگرهایی هستند که در C++ قابل سربارگذاری نیستند.',
    },
    {
      id: 'ch11-q2',
      question: 'چرا در سربارگذاری عملگر `=` مقدار `*this` را با نوع برگشتی `Test&` برمی‌گردانیم؟',
      options: [
        'تا خطای حافظه ندهد',
        'برای امکان انتساب زنجیره‌ای مانند `R3 = R2 = R1;`',
        'چون `friend` است',
        'برای تبدیل به `const`',
      ],
      correctIndex: 1,
      explanation: 'برگرداندن مرجعِ شئ جاری (`*this`) اجازه می‌دهد خروجی `R2 = R1` به `R3` نیز نسبت داده شود.',
    },
    {
      id: 'ch11-q3',
      question: 'تابع `friend` در یک کلاس چه دسترسی‌ای دارد؟',
      options: [
        'فقط به بخش `public` دسترسی دارد',
        'به اعضای `private` و `protected` کلاس دسترسی دارد اما عضو کلاس نیست',
        'فقط در وراثت کار می‌کند',
        'نمی‌تواند پارامتر بگیرد',
      ],
      correctIndex: 1,
      explanation: 'تابع دوست بیرون از کلاس تعریف می‌شود اما به واسطه اعلان `friend` داخل کلاس به اعضای خصوصی دسترسی دارد.',
    },
  ],
};
