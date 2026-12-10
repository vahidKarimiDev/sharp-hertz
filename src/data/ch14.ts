import { Chapter } from '../types/lesson';

export const ch14: Chapter = {
  id: 'ch14',
  number: 14,
  partTitle: 'بخش پنجم: بانک مسائل حل‌شده و تمرین بیشتر',
  title: 'فصل چهاردهم: ۳۳ مسئله C++ همراه با پاسخ',
  subtitle: 'همهٔ ۳۳ مسئلهٔ فصل ۱۴ از مفاهیم پایه تا شئ‌گرایی و قالب‌ها، با اصلاح خطاهای نمونه‌های جزوه',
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
          id: 'ch14-p1',
          title: 'مسئله ۱: چاپ پیام در چند سطر',
          expectedOutput: 'Hello World!\nThis is my first program in C++.',
          code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello World!" << endl;
    cout << "This is my first program in C++." << endl;
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p2',
          title: 'مسئله ۲: دریافت دو عدد و چاپ مجموع آن‌ها',
          sampleInput: '12 8',
          expectedOutput: '20',
          code: `#include <iostream>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;
    cout << a + b;
    return 0;
}`,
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
          id: 'ch14-p5',
          title: 'مسئله ۵: محاسبهٔ یک عبارت با عملگرهای حسابی',
          expectedOutput: '11',
          pdfNote: 'چون همهٔ عملوندها از نوع صحیح‌اند، تقسیم `2 / 2` نتیجهٔ صحیح `1` می‌دهد؛ پس مقدار کل عبارت `11` است.',
          code: `#include <iostream>
using namespace std;

int main() {
    cout << (2 * 5) + (3 - 1) / 2;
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
          id: 'ch14-p8',
          title: 'مسئله ۸: محاسبهٔ ریشه‌های حقیقی معادلهٔ درجهٔ دوم',
          sampleInput: '1 -5 6',
          expectedOutput: 'x1: 2\nx2: 3',
          code: `#include <iostream>
#include <cmath>
using namespace std;

int main() {
    double a, b, c, d;
    cin >> a >> b >> c;
    if (a == 0) {
        cout << "Not a quadratic equation.";
        return 0;
    }

    d = b * b - 4 * a * c;
    if (d >= 0) {
        cout << "x1: " << (-b - sqrt(d)) / (2 * a) << endl;
        cout << "x2: " << (-b + sqrt(d)) / (2 * a) << endl;
    } else {
        cout << "No real roots.";
    }
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p9',
          title: 'مسئله ۹: مقایسهٔ رمز واردشده با رمز تأیید',
          sampleInput: '2468 2468',
          expectedOutput: 'Right Password.',
          description: 'برای حفظ سادگی تمرین، هر دو مقدار از ورودی خوانده می‌شوند؛ دستور پاک‌کردن صفحهٔ مخصوص ویندوز از نمونهٔ قدیمی حذف شده است.',
          code: `#include <iostream>
using namespace std;

int main() {
    int password, confirmation;
    cin >> password >> confirmation;

    if (password == confirmation)
        cout << "Right Password.";
    else
        cout << "Wrong Password.";
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p10',
          title: 'مسئله ۱۰: محاسبهٔ توان عدد بزرگ‌تر به توان عدد کوچک‌تر',
          sampleInput: '3 4',
          expectedOutput: 'b^a = 64',
          code: `#include <iostream>
#include <cmath>
using namespace std;

int main() {
    int a, b;
    cin >> a >> b;

    if (a > b)
        cout << "a^b = " << pow(a, b);
    else
        cout << "b^a = " << pow(b, a);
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
          id: 'ch14-p11',
          title: 'مسئله ۱۱: چاپ اعداد صفر تا ده با دستور goto',
          expectedOutput: '0 1 2 3 4 5 6 7 8 9 10 ',
          code: `#include <iostream>
using namespace std;

int main() {
    int number = 0;
MyLabel:
    if (number <= 10) {
        cout << number << " ";
        number++;
        goto MyLabel;
    }
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p12',
          title: 'مسئله ۱۲: شمارش دانشجویان قبول و مردود',
          sampleInput: '3\n18 9 10',
          expectedOutput: 'Accepted students: 2\nRejected students: 1',
          pdfNote: 'دستور پاک‌کردن صفحهٔ مختص ویندوز حذف شده است؛ شرط قبولی مطابق جزوه نمرهٔ ۱۰ یا بیشتر است.',
          code: `#include <iostream>
using namespace std;

int main() {
    int numberOfStudents;
    cin >> numberOfStudents;

    int accepted = 0;
    int rejected = 0;
    for (int i = 0; i < numberOfStudents; i++) {
        int rank;
        cin >> rank;
        if (rank >= 10) accepted++;
        else rejected++;
    }

    cout << "Accepted students: " << accepted << endl;
    cout << "Rejected students: " << rejected;
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p13',
          title: 'مسئله ۱۳: یافتن بزرگ‌ترینِ هفت عدد ورودی',
          sampleInput: '-8 0 17 12 -3 4 11',
          expectedOutput: 'Max in entered numbers: 17',
          code: `#include <iostream>
using namespace std;

int main() {
    int maxNumber;
    cin >> maxNumber;

    for (int i = 1; i < 7; i++) {
        int number;
        cin >> number;
        if (number > maxNumber) maxNumber = number;
    }

    cout << "Max in entered numbers: " << maxNumber;
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p14',
          title: 'مسئله ۱۴: چاپ هفت جملهٔ نخست دنبالهٔ فیبوناچی با while',
          expectedOutput: '1 1 2 3 5 8 13',
          code: `#include <iostream>
using namespace std;

int main() {
    int first = 1, second = 1;
    cout << first << " " << second;
    int count = 2;
    while (count < 7) {
        int next = first + second;
        cout << " " << next;
        first = second;
        second = next;
        count++;
    }
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p15',
          title: 'مسئله ۱۵: بررسی متقارن بودن عدد با مقلوب آن',
          sampleInput: '12321',
          expectedOutput: 'Is same.',
          code: `#include <iostream>
using namespace std;

int main() {
    int num;
    cin >> num;
    int original = num;
    int reversed = 0;
    while (num > 0) {
        reversed = reversed * 10 + num % 10;
        num /= 10;
    }
    cout << (original == reversed ? "Is same." : "Is not same.");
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
          id: 'ch14-p18',
          title: 'مسئله ۱۸: محاسبهٔ مجموع و میانگین اعضای آرایه',
          sampleInput: '1 2 3 4 5 6 7 8 9 10',
          expectedOutput: 'Sum = 55\nAverage = 5.5',
          code: `#include <iostream>
using namespace std;

int main() {
    int values[10];
    int sum = 0;
    for (int i = 0; i < 10; i++) {
        cin >> values[i];
        sum += values[i];
    }

    double average = static_cast<double>(sum) / 10;
    cout << "Sum = " << sum << endl;
    cout << "Average = " << average;
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p19',
          title: 'مسئله ۱۹: یافتن بزرگ‌ترین عضو ماتریس ۲×۳',
          sampleInput: '-8 -2 -5 -7 -1 -3',
          expectedOutput: 'Max = -1',
          pdfNote: 'برای درست کار کردن با ورودی‌های منفی، مقدار اولیهٔ بیشینه از خانهٔ اول ماتریس گرفته شده است؛ مقداردهی اولیه با صفر پاسخ نادرست می‌داد.',
          code: `#include <iostream>
using namespace std;

int main() {
    int values[2][3];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++)
            cin >> values[i][j];

    int maximum = values[0][0];
    for (int i = 0; i < 2; i++)
        for (int j = 0; j < 3; j++)
            if (values[i][j] > maximum)
                maximum = values[i][j];

    cout << "Max = " << maximum;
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
          id: 'ch14-p21',
          title: 'مسئله ۲۱: محاسبهٔ توان با تابع و حلقه',
          sampleInput: '2 5',
          expectedOutput: 'Power result: 32',
          code: `#include <iostream>
using namespace std;

double power(double base, int exponent) {
    long long count = exponent;
    bool reciprocal = count < 0;
    if (reciprocal) count = -count;

    double result = 1;
    for (long long i = 0; i < count; i++)
        result *= base;
    return reciprocal ? 1 / result : result;
}

int main() {
    double base;
    int exponent;
    cin >> base >> exponent;
    if (base == 0 && exponent < 0) {
        cout << "Undefined for zero base and negative exponent.";
        return 0;
    }
    cout << "Power result: " << power(base, exponent);
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p22',
          title: 'مسئله ۲۲: چاپ معکوس آرایه با کمک تابع',
          sampleInput: '1 2 3 4 5 6 7 8 9 10',
          expectedOutput: '10 9 8 7 6 5 4 3 2 1',
          code: `#include <iostream>
using namespace std;

void printReversed(const int values[], int size) {
    for (int i = size - 1; i >= 0; i--)
        cout << values[i] << (i == 0 ? '\\n' : ' ');
}

int main() {
    int values[10];
    for (int i = 0; i < 10; i++)
        cin >> values[i];

    printReversed(values, 10);
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p23',
          title: 'مسئله ۲۳: برگرداندن عدد با یک تابع',
          sampleInput: '4829',
          expectedOutput: 'Reverse of number: 9284',
          code: `#include <iostream>
using namespace std;

int reverseNumber(int number) {
    int reversed = 0;
    while (number != 0) {
        reversed = reversed * 10 + number % 10;
        number /= 10;
    }
    return reversed;
}

int main() {
    int number;
    cin >> number;
    cout << "Reverse of number: " << reverseNumber(number);
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p24',
          title: 'مسئله ۲۴: چاپ جدول ضرب با تابع',
          description: 'هر خانهٔ جدول حاصل‌ضرب شمارهٔ سطر و ستون است؛ برنامه جدول کامل ۱۰×۱۰ را چاپ می‌کند.',
          code: `#include <iostream>
using namespace std;

void printMultiplicationTable() {
    for (int row = 1; row <= 10; row++) {
        for (int column = 1; column <= 10; column++)
            cout << row * column << (column == 10 ? '\\n' : '\\t');
    }
}

int main() {
    printMultiplicationTable();
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p25',
          title: 'مسئله ۲۵: رسم مثلث ستاره‌ای با تابع بازگشتی',
          expectedOutput: '*\n**\n***\n****\n*****\n******',
          code: `#include <iostream>
using namespace std;

void printStars(int count) {
    if (count == 0) return;
    cout << "*";
    printStars(count - 1);
}

void drawTriangle(int row, int rowCount) {
    if (row > rowCount) return;
    printStars(row);
    cout << endl;
    drawTriangle(row + 1, rowCount);
}

int main() {
    drawTriangle(1, 6);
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
        {
          type: 'code',
          id: 'ch14-p30',
          title: 'مسئله ۳۰: خواندن و نمایش محتوای فایل A.txt',
          description: 'برای اجرای محلی، فایل A.txt را کنار برنامه قرار دهید. محیط کامپایل آنلاین این پروژه امکان بارگذاری فایل ورودی جداگانه ندارد؛ کد را می‌توان ویرایش یا کپی کرد، اما دکمهٔ اجرا غیرفعال است.',
          pdfNote: 'به‌جای حلقهٔ `while (!eof())` از نتیجهٔ واقعی خواندن استفاده شده تا نویسهٔ پایانی دوبار پردازش نشود.',
          runnable: false,
          code: `#include <fstream>
#include <iostream>
using namespace std;

int main() {
    ifstream inputFile("A.txt");
    if (!inputFile) {
        cerr << "Cannot open A.txt";
        return 1;
    }

    char character;
    while (inputFile.get(character))
        cout << character;
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch14-p31',
          title: 'مسئله ۳۱: کپی کردن فایل A.txt در فایل B.txt',
          description: 'برای اجرای محلی، فایل A.txt را کنار برنامه قرار دهید. محیط کامپایل آنلاین این پروژه امکان بارگذاری فایل ورودی جداگانه ندارد؛ کد را می‌توان ویرایش یا کپی کرد، اما دکمهٔ اجرا غیرفعال است.',
          pdfNote: 'خواندن نویسه‌به‌نویسه با بررسی موفقیت stream انجام می‌شود تا خطای الگوی `while (!eof())` در نسخهٔ جزوه تکرار نشود.',
          runnable: false,
          code: `#include <fstream>
#include <iostream>
using namespace std;

int main() {
    ifstream inputFile("A.txt", ios::binary);
    if (!inputFile) {
        cerr << "Cannot open A.txt";
        return 1;
    }

    ofstream outputFile("B.txt", ios::binary);
    if (!outputFile) {
        cerr << "Cannot open B.txt";
        return 1;
    }

    char character;
    while (inputFile.get(character)) {
        outputFile.put(character);
        if (!outputFile) {
            cerr << "Write to B.txt failed";
            return 1;
        }
    }
    if (!inputFile.eof()) {
        cerr << "Read from A.txt failed";
        return 1;
    }

    cout << "A.txt copied to B.txt";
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
