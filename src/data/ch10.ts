import { Chapter } from '../types/lesson';

export const ch10: Chapter = {
  id: 'ch10',
  number: 10,
  partTitle: 'بخش سوم: برنامه‌نویسی شئ‌گرا (OOP)',
  title: 'فصل دهم: ترکیب و وراثت',
  subtitle: 'ترکیب کلاس‌ها (Composition)، وراثت (Inheritance)، انواع دسترسی public/private/protected و سازنده در ارث‌بری',
  bookPages: '۱۷۳ تا ۱۸۴',
  pdfPages: '۱۸۲ تا ۱۹۳',
  estimatedMinutes: 30,
  sections: [
    {
      id: 'ch10-composition',
      title: '۱۰-۱ ترکیب کلاس‌ها (Composition)',
      pdfPages: '۱۸۲–۱۸۵',
      blocks: [
        {
          type: 'paragraph',
          text: 'یکی از مهم‌ترین مزایای OOP **استفاده مجدد از کد** است. در **ترکیب (Composition)**، یک یا چند داده عضو یک کلاس جدید، خودشان شئ‌هایی از کلاس‌های دیگر هستند؛ مانند داشتن شئ‌های `Birthday` و `EntranceDate` از کلاس `Date` درون کلاس `Student`.',
        },
        {
          type: 'code',
          id: 'ch10-ex-10-1-2',
          title: 'مثال ۱۰-۱ و ۱۰-۲ جزوه: ترکیب کلاس Date درون کلاس Student',
          sampleInput: 'Mona 312545 11.75\n1374 9 17\n1393 5 2',
          expectedOutput: 'Student Information:\n\tName: Mona\n\tID: 312545\n\tAverage: 11.75\n\tBirthday: 1374/9/17\n\tEntrance Date: 1393/5/2',
          code: `#include <iostream>
#include <string>
using namespace std;

class Date {
public:
    Date(int y = 0, int m = 0, int d = 0) : year(y), month(m), day(d) {}
    void GetDate() {
        cin >> year >> month >> day;
    }
    void PrintDate() const {
        cout << year << "/" << month << "/" << day;
    }
private:
    int year, month, day;
};

class Student {
public:
    Student() {}
    Student(string n, int id = 0, float ave = 0) : ID(id), Average(ave), Name(n) {}

    void GetInfo() {
        cin >> Name >> ID >> Average;
        Birthday.GetDate();
        EntranceDate.GetDate();
    }

    void PrintInfo() const {
        cout << "Student Information:\\n\\tName: " << Name
             << "\\n\\tID: " << ID
             << "\\n\\tAverage: " << Average
             << "\\n\\tBirthday: ";
        Birthday.PrintDate();
        cout << "\\n\\tEntrance Date: ";
        EntranceDate.PrintDate();
    }

private:
    int ID;
    float Average;
    string Name;
    Date Birthday, EntranceDate;
};

int main() {
    Student MiMi;
    MiMi.GetInfo();
    MiMi.PrintInfo();
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch10-inheritance',
      title: '۱۰-۲ وراثت (Inheritance) و انواع دسترسی',
      pdfPages: '۱۸۶–۱۹۲',
      blocks: [
        {
          type: 'paragraph',
          text: 'در **وراثت** یک کلاس جدید (**کلاس مشتق یا فرزند**) از روی یک کلاس موجود (**کلاس پایه یا والد**) ساخته می‌شود و اعضای آن را به ارث می‌برد. اگر نوع دسترسی مشخص نشود، به‌طور پیش‌فرض `private` در نظر گرفته می‌شود.',
        },
        {
          type: 'table',
          caption: 'تأثیر نوع دستیابی در وراثت بر اعضای public کلاس پایه',
          headers: ['نوع دستیابی', 'وضعیت در کلاس مشتق و اشیاء آن'],
          ltrColumns: [0],
          rows: [
            ['public', 'اعضای `public` پایه در `public` مشتق قرار می‌گیرند و اشیاء فرزند هم دسترسی دارند'],
            ['private', 'اعضای `public` پایه برای کلاس مشتق `private` می‌شوند (اشیاء فرزند دسترسی مستقیم ندارند)'],
            ['protected', 'اعضای `public` پایه در فرزند و نوه‌ها شناخته می‌شوند ولی اشیاء بیرون کلاس دسترسی ندارند'],
          ],
        },
        {
          type: 'code',
          id: 'ch10-ex-10-4-5',
          title: 'مثال ۱۰-۴ و ۱۰-۶ جزوه: وراثت public و چندسطحی (Base → Derived1 → Derived2)',
          expectedOutput: 'OBJBase:\n\ta=10\tb=20\nOBJD1:\n\ta=30\tb=40\tc=50\nOBJD2:\n\ta=60\tb=70\tc=80\td=90',
          code: `#include <iostream>
using namespace std;

class Base {
public:
    void Set(int x, int y) { a = x; b = y; }
    void Print() { cout << "\\ta=" << a << "\\tb=" << b; }
private:
    int a, b;
};

class Derived1 : public Base {
public:
    void Set1(int t) { c = t; }
    void Print1() { cout << "\\tc=" << c; }
private:
    int c;
};

class Derived2 : public Derived1 {
public:
    Derived2(int r) { d = r; }
    void Print2() { cout << "\\td=" << d; }
private:
    int d;
};

int main() {
    Base OBJBase;
    OBJBase.Set(10, 20);
    cout << "OBJBase:\\n";
    OBJBase.Print();

    Derived1 OBJD1;
    OBJD1.Set(30, 40);
    OBJD1.Set1(50);
    cout << "\\nOBJD1:\\n";
    OBJD1.Print();
    OBJD1.Print1();

    Derived2 OBJD2(90);
    OBJD2.Set(60, 70);
    OBJD2.Set1(80);
    cout << "\\nOBJD2:\\n";
    OBJD2.Print();
    OBJD2.Print1();
    OBJD2.Print2();
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch10-ctor-order',
      title: '۱۰-۳ سازنده و ویرانگر در کلاس پایه و مشتق',
      pdfPages: '۱۹۲–۱۹۳',
      blocks: [
        {
          type: 'paragraph',
          text: 'هنگام ساخت شئ از کلاس مشتق، **ابتدا سازنده کلاس پایه** و سپس **سازنده کلاس مشتق** اجرا می‌شود. هنگام تخریب شئ برعکس است (**ابتدا ویرانگر مشتق** و سپس **ویرانگر پایه**). برای ارسال آرگومان به سازنده پارامتردار کلاس پایه، از لیست مقداردهی بعد از `:` استفاده می‌کنیم.',
        },
        {
          type: 'code',
          id: 'ch10-ex-10-7',
          title: 'مثال ۱۰-۷ جزوه: ارسال پارامتر به سازنده کلاس پایه',
          expectedOutput: 'Base Constructor Done...\nDerived Constructor Done...\n\tc=10\ta=20\tb=30',
          code: `#include <iostream>
using namespace std;

class Base {
public:
    Base(int x, int y) {
        a = x; b = y;
        cout << "Base Constructor Done...\\n";
    }
    void Print() {
        cout << "\\ta=" << a << "\\tb=" << b;
    }
private:
    int a, b;
};

class Derived : public Base {
public:
    Derived(int t, int x, int y) : Base(x, y) {
        c = t;
        cout << "Derived Constructor Done...\\n";
    }
    void Print1() {
        cout << "\\tc=" << c;
        Print();
    }
private:
    int c;
};

int main() {
    Derived OBJ(10, 20, 30);
    OBJ.Print1();
    return 0;
}`,
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch10-e1',
      number: 1,
      prompt: 'کلاسی به نام `Shape` با فیلد رنگ (`color`) و کلاسی به نام `Rectangle` مشتق‌شده از آن با طول و عرض تعریف کنید که از طریق سازنده مشتق مقدار رنگ را به سازنده کلاس پایه بفرستد و مشخصات را چاپ کند.',
      sampleInput: 'Blue 8 5',
      expectedOutput: 'Color: Blue, Area: 40',
      solutionCode: `#include <iostream>
#include <string>
using namespace std;

class Shape {
public:
    Shape(string c) : color(c) {}
    void showColor() const { cout << "Color: " << color; }
private:
    string color;
};

class Rectangle : public Shape {
public:
    Rectangle(string c, int w, int h) : Shape(c), width(w), height(h) {}
    void show() const {
        showColor();
        cout << ", Area: " << width * height << endl;
    }
private:
    int width, height;
};

int main() {
    string c; int w, h;
    cin >> c >> w >> h;
    Rectangle r(c, w, h);
    r.show();
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch10-q1',
      question: 'اگر در تعریف ارث‌بری `class B : A { ... };` نوع دستیابی را ننویسیم، به‌طور پیش‌فرض چه نوعی در نظر گرفته می‌شود؟',
      options: ['`public`', '`protected`', '`private`', 'خطای کامپایل'],
      correctIndex: 2,
      explanation: 'در تعریف `class` وراثت پیش‌فرض `private` است (در `struct` پیش‌فرض `public` است).',
    },
    {
      id: 'ch10-q2',
      question: 'ترتیب اجرای سازنده‌ها و ویرانگرها در یک شئ از کلاس مشتق (`Derived` از `Base`) چگونه است؟',
      options: [
        'سازنده Derived ← سازنده Base ← ویرانگر Base ← ویرانگر Derived',
        'سازنده Base ← سازنده Derived ← ویرانگر Derived ← ویرانگر Base',
        'فقط سازنده و ویرانگر Derived اجرا می‌شود',
        'هم‌زمان اجرا می‌شوند',
      ],
      correctIndex: 1,
      explanation: 'ابتدا پایه ساخته می‌شود، سپس بخش مشتق؛ و هنگام تخریب به ترتیب معکوس ابتدا مشتق و سپس پایه از بین می‌روند.',
    },
    {
      id: 'ch10-q3',
      question: 'قرار دادن یک شئ از کلاس `Date` به عنوان فیلد درون کلاس `Student` چه نام دارد؟',
      options: ['وراثت (Inheritance)', 'ترکیب (Composition)', 'چندریختی (Polymorphism)', 'سربارگذاری (Overloading)'],
      correctIndex: 1,
      explanation: 'استفاده از شئ یک کلاس دیگر در قالب عضو داده‌ای یک کلاس جدید، ترکیب (Composition) نامیده می‌شود.',
    },
  ],
};
