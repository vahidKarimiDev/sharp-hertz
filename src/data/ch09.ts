import { Chapter } from '../types/lesson';

export const ch09: Chapter = {
  id: 'ch9',
  number: 9,
  partTitle: 'بخش سوم: برنامه‌نویسی شئ‌گرا (OOP)',
  title: 'فصل نهم: شئ‌گرایی — کلاس‌ها',
  subtitle: 'مفاهیم OOP، اعلان و پیاده‌سازی کلاس، سطوح دسترسی، سازنده، ویرانگر، سازنده کپی و اشیاء ثابت',
  bookPages: '۱۵۹ تا ۱۷۲',
  pdfPages: '۱۶۸ تا ۱۸۱',
  exercisePdfPages: '۱۸۱',
  estimatedMinutes: 35,
  sections: [
    {
      id: 'ch9-transition',
      title: 'گذار از برنامه‌نویسی ساخت‌یافته به شئ‌گرا',
      pdfPages: '۱۶۶–۱۶۷',
      blocks: [
        {
          type: 'paragraph',
          text: 'این دو صفحه در نسخهٔ PDF نقش صفحهٔ گذار و عنوان دارند. تا اینجا برنامه‌ها را با دستورها و تابع‌ها سازمان‌دهی کردیم؛ از این فصل، داده‌ها و رفتارهای مرتبط را در قالب کلاس کنار هم قرار می‌دهیم. کلاس نقشهٔ ساخت است و هر شئ، نمونه‌ای ساخته‌شده از آن نقشه است.',
        },
      ],
    },
    {
      id: 'ch9-oop-class',
      title: '۹-۱ اصول شئ‌گرایی و اعلان کلاس',
      pdfPages: '۱۶۸–۱۷۴',
      blocks: [
        {
          type: 'paragraph',
          text: 'در برنامه‌نویسی شئ‌گرا داده‌ها و توابعی که روی آن‌ها کار می‌کنند در یک بسته به نام **کلاس (Class)** قرار می‌گیرند. از روی کلاس می‌توان متغیرهایی به نام **شئ (Object)** ساخت. سه اصل اساسی OOP عبارتند از: **بسته‌بندی / کپسوله‌سازی** (مخفی‌سازی جزئیات)، **وراثت** (استفاده مجدد از کلاس پایه) و **چندریختی** (یک نام با رفتارهای مختلف).',
        },
        {
          type: 'table',
          caption: 'سطوح دسترسی اعضای کلاس',
          headers: ['سطح دسترسی', 'میزان دسترسی'],
          ltrColumns: [0],
          rows: [
            ['public', 'قابل دسترسی در داخل کلاس و از بیرون کلاس توسط اشیاء'],
            ['private', 'فقط در دسترس توابع عضو خود کلاس (و توابع دوست)'],
            ['protected', 'قابل دسترسی در خود کلاس و کلاس‌های مشتق‌شده (فرزند)، ولی نه از بیرون توسط اشیاء'],
          ],
        },
        {
          type: 'code',
          id: 'ch9-ex-rect',
          title: 'مثال صفحه ۱۷۱–۱۷۴ جزوه: کلاس Rectangle (اعلان و پیاده‌سازی جداگانه)',
          expectedOutput: 'Area=28\tPerimeter=22\nArea=80\tPerimeter=36',
          code: `#include <iostream>
using namespace std;

class Rectangle {
public:
    void Get_Parameter(int, int);
    void Area();
    void Perimeter();
    void Print_Result();
private:
    int a, b, s, p;
};

void Rectangle::Get_Parameter(int x, int y) {
    a = x;
    b = y;
}

void Rectangle::Area() {
    s = a * b;
}

void Rectangle::Perimeter() {
    p = (a + b) * 2;
}

void Rectangle::Print_Result() {
    cout << "Area=" << s << "\\tPerimeter=" << p << endl;
}

int main() {
    Rectangle Q1, Q2;
    Q1.Get_Parameter(7, 4);
    Q2.Get_Parameter(10, 8);
    Q1.Area();
    Q1.Perimeter();
    Q2.Area();
    Q2.Perimeter();
    Q1.Print_Result();
    Q2.Print_Result();
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch9-ctor-dtor',
      title: '۹-۲ تا ۹-۴ تابع سازنده، ویرانگر و سازنده کپی',
      pdfPages: '۱۷۵–۱۷۹',
      blocks: [
        {
          type: 'list',
          items: [
            '**تابع سازنده (Constructor):** همنام با کلاس، بدون نوع برگشتی، در بخش `public`، که هنگام ساخت شئ به‌طور خودکار برای مقداردهی اولیه فراخوانی می‌شود. یک کلاس می‌تواند چندین سازنده همنام با پارامترهای مختلف داشته باشد.',
            '**تابع ویرانگر (Destructor):** همنام با کلاس با پیشوند `~` (مثل `~Rectangle()`). بدون پارامتر و بدون نوع برگشتی؛ هنگام اتمام عمر شئ به‌طور خودکار اجرا می‌شود.',
            '**تابع سازنده کپی (Copy Constructor):** از روی یک شئ موجود شئ جدید می‌سازد؛ پارامتر آن به صورت ارجاع ثابت از همان کلاس است: `Rectangle(const Rectangle &var)`.',
          ],
        },
        {
          type: 'code',
          id: 'ch9-ex-ctors',
          title: 'مثال صفحات ۱۷۵–۱۷۹ جزوه: سازنده‌های چندگانه، سازنده کپی و ویرانگر',
          expectedOutput: 'Area=40\tPerimeter=26\nArea=25\tPerimeter=20\nArea=0\tPerimeter=0\nCopy Area=40\tPerimeter=26\nObject destroyed.\nObject destroyed.\nObject destroyed.\nObject destroyed.',
          code: `#include <iostream>
using namespace std;

class Rectangle {
public:
    Rectangle(int x, int y) : a(x), b(y), s(0), p(0) {}
    Rectangle(int g) : a(g), b(g), s(0), p(0) {}
    Rectangle() : a(0), b(0), s(0), p(0) {}
    Rectangle(const Rectangle &var) : a(var.a), b(var.b), s(var.s), p(var.p) {}

    ~Rectangle() {
        cout << "Object destroyed.\\n";
    }

    void Calc() { s = a * b; p = (a + b) * 2; }
    void Print_Result() const {
        cout << "Area=" << s << "\\tPerimeter=" << p << endl;
    }

private:
    int a, b, s, p;
};

int main() {
    Rectangle w1(10, 4);
    Rectangle w2(5);
    Rectangle w3;

    w1.Calc(); w2.Calc(); w3.Calc();
    w1.Print_Result();
    w2.Print_Result();
    w3.Print_Result();

    Rectangle R2(w1); // فراخوانی سازنده کپی
    cout << "Copy ";
    R2.Print_Result();
    return 0;
}`,
        },
      ],
    },
    {
      id: 'ch9-const-obj',
      title: '۹-۵ اشیاء ثابت (const) و اشاره‌گر به شئ',
      pdfPages: '۱۷۹–۱۸۰',
      blocks: [
        {
          type: 'paragraph',
          text: 'اشیاء ثابت (`const Rectangle R3(10, 6);`) در طول برنامه تغییر نمی‌کنند؛ به همین دلیل **فقط می‌توانند توابع عضوی را فراخوانی کنند که خودشان با `const` تعریف شده باشند** (مثل `void Print_Result() const`). همچنین می‌توان با `Rectangle *p = new Rectangle;` اشاره‌گری به یک شئ در حافظه پویا ساخت.',
        },
        {
          type: 'code',
          id: 'ch9-ex-const',
          title: 'مثال صفحه ۱۸۰ جزوه: شئ ثابت و تابع عضو const',
          expectedOutput: 'a=10, b=6\nDynamic object: a=3, b=4',
          code: `#include <iostream>
using namespace std;

class Rectangle {
public:
    Rectangle(int x = 0, int y = 0) : a(x), b(y) {}
    void Show() const {
        cout << "a=" << a << ", b=" << b << endl;
    }
private:
    int a, b;
};

int main() {
    const Rectangle R3(10, 6);
    R3.Show();

    Rectangle *p = new Rectangle(3, 4);
    cout << "Dynamic object: ";
    p->Show();
    delete p;
    return 0;
}`,
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch9-e1',
      number: 1,
      prompt: 'یک کلاس `Circle` (دایره) تعریف کنید شامل: سازنده (با پارامتر شعاع)، سازنده کپی، تابع محاسبه مساحت، تابع محاسبه محیط و تابع چاپ مشخصات.',
      sampleInput: '5',
      expectedOutput: 'Radius: 5, Area: 78.5, Perimeter: 31.4\nCopy -> Radius: 5, Area: 78.5, Perimeter: 31.4',
      solutionCode: `#include <iostream>
using namespace std;

class Circle {
public:
    Circle(double radius = 0) : r(radius), area(0), perim(0) {}
    Circle(const Circle &c) : r(c.r), area(c.area), perim(c.perim) {}

    void CalcArea() { area = 3.14 * r * r; }
    void CalcPerimeter() { perim = 2 * 3.14 * r; }
    void Print() const {
        cout << "Radius: " << r << ", Area: " << area << ", Perimeter: " << perim << endl;
    }
private:
    double r, area, perim;
};

int main() {
    double r;
    cin >> r;
    Circle c1(r);
    c1.CalcArea();
    c1.CalcPerimeter();
    c1.Print();

    Circle c2(c1);
    cout << "Copy -> ";
    c2.Print();
    return 0;
}`,
    },
    {
      id: 'ch9-e2',
      number: 2,
      prompt: 'یک کلاس لیست پیوندی (`LinkedList`) تعریف کنید که شامل گره‌ها (`data` و `next`)، سازنده لیست، اضافه کردن گره به اول لیست، حذف یک گره بر اساس مقدار `data` و تابع `print()` باشد.',
      hint: 'ساختار `Node` را با `int data; Node* next;` تعریف کنید و در کلاس `LinkedList` اشاره‌گر `Node* head;` نگه دارید.',
      expectedOutput: 'List: 30 20 10 \nAfter deleting 20: 30 10 ',
      solutionCode: `#include <iostream>
using namespace std;

struct Node {
    int data;
    Node* next;
};

class LinkedList {
public:
    LinkedList() : head(nullptr) {}
    ~LinkedList() {
        while (head) {
            Node* temp = head;
            head = head->next;
            delete temp;
        }
    }
    void pushFront(int val) {
        Node* n = new Node{val, head};
        head = n;
    }
    void removeVal(int val) {
        Node *curr = head, *prev = nullptr;
        while (curr && curr->data != val) {
            prev = curr;
            curr = curr->next;
        }
        if (!curr) return;
        if (!prev) head = curr->next;
        else prev->next = curr->next;
        delete curr;
    }
    void print() const {
        Node* curr = head;
        while (curr) {
            cout << curr->data << " ";
            curr = curr->next;
        }
        cout << endl;
    }
private:
    Node* head;
};

int main() {
    LinkedList list;
    list.pushFront(10);
    list.pushFront(20);
    list.pushFront(30);
    cout << "List: ";
    list.print();

    list.removeVal(20);
    cout << "After deleting 20: ";
    list.print();
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch9-q1',
      question: 'تفاوت سطح دسترسی `protected` با `private` در کلاس چیست؟',
      options: [
        'تفاوتی ندارند',
        'اعضای `protected` در کلاس‌های مشتق‌شده (ارث‌بری) قابل استفاده‌اند اما `private` نه',
        'اعضای `protected` از بیرون کلاس با عملگر `.` قابل دسترس‌اند',
        'اعضای `private` فقط یک بار قابل مقداردهی هستند',
      ],
      correctIndex: 1,
      explanation: 'اعضای `protected` از دید دنیای بیرون خصوصی‌اند اما کلاس‌های فرزند می‌توانند به آن‌ها دسترسی داشته باشند.',
    },
    {
      id: 'ch9-q2',
      question: 'کدام ویژگی مربوط به **تابع ویرانگر (Destructor)** درست است؟',
      options: [
        'یک کلاس می‌تواند چندین ویرانگر مختلف داشته باشد',
        'نوع برگشتی آن `void` است',
        'با علامت `~` قبل از نام کلاس تعریف می‌شود و هنگام اتمام عمر شئ خودکار اجرا می‌شود',
        'باید حتماً به‌صورت دستی در `main` فراخوانی شود',
      ],
      correctIndex: 2,
      explanation: 'هر کلاس فقط یک ویرانگر دارد، نوع برگشتی و پارامتر ندارد، با `~` شروع می‌شود و خودکار صدا زده می‌شود.',
    },
    {
      id: 'ch9-q3',
      question: 'یک شئ ثابت (`const Rectangle R(5, 4);`) کدام تابع عضو را می‌تواند فراخوانی کند؟',
      options: [
        'فقط توابعی که `public` و `const` باشند (علاوه بر سازنده و ویرانگر)',
        'همه توابع `public` کلاس را',
        'هیچ تابعی را حتی سازنده را',
        'فقط توابع `private` را',
      ],
      correctIndex: 0,
      explanation: 'اشیاء ثابت فقط مجاز به فراخوانی توابع عضوی هستند که با کلمه کلیدی `const` در انتهای امضای خود تضمین کنند شئ را تغییر نمی‌دهند.',
    },
  ],
};
