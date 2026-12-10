import { Chapter } from '../types/lesson';

export const ch08: Chapter = {
  id: 'ch8',
  number: 8,
  partTitle: 'بخش دوم: برنامه‌نویسی پیمانه‌ای و حافظه',
  title: 'فصل هشتم: فایل‌ها (Files)',
  subtitle: 'جریان‌های ورودی و خروجی فایل، open و close، حالت‌های باز کردن فایل، فایل‌های متنی و باینری و جستجو در فایل',
  bookPages: '۱۴۷ تا ۱۵۶',
  pdfPages: '۱۵۶ تا ۱۶۵',
  exercisePdfPages: '۱۶۵',
  estimatedMinutes: 25,
  sections: [
    {
      id: 'ch8-streams',
      title: '۸-۱ تا ۸-۳ جریان‌های فایل، باز کردن و بستن فایل',
      pdfPages: '۱۵۶–۱۵۹',
      blocks: [
        {
          type: 'paragraph',
          text: 'مقدار متغیرهای حافظه با پایان برنامه از بین می‌رود. برای نگهداری داده در فایل از `<fstream>` استفاده می‌کنیم: `ifstream` برای خواندن، `ofstream` برای نوشتن و `fstream` برای هر دو.',
        },
        {
          type: 'table',
          caption: 'جدول ۸-۱ جزوه: حالت‌های باز شدن فایل',
          headers: ['حالت', 'توضیح'],
          ltrColumns: [0],
          rows: [
            ['ios::in', 'باز کردن فایل در حالت ورودی (خواندن)'],
            ['ios::out', 'باز کردن فایل در حالت خروجی (نوشتن)'],
            ['ios::app', 'اضافه کردن داده‌ها به انتهای فایل موجود (Append)'],
            ['ios::binary', 'باز کردن فایل به صورت باینری'],
            ['ios::trunc', 'پاک شدن محتوای قبلی فایل در صورت موجود بودن'],
          ],
        },
        {
          type: 'syntax',
          title: 'نحوه باز کردن، بررسی موفقیت و بستن فایل',
          code: `ifstream p1("ali.dat");
if (!p1) {
    cout << "Opening Process failed...";
    exit(0);
}
// کار با فایل...
p1.close();`,
          caption: 'برای خواندن امن تا پایان فایل، خودِ عملیات خواندن را شرط حلقه بگذارید؛ مانند `while (p1 >> data)`. بررسی `!p1.eof()` پیش از خواندن می‌تواند باعث پردازش دوبارهٔ دادهٔ نامعتبر شود.',
        },
      ],
    },
    {
      id: 'ch8-types-io',
      title: '۸-۴ و ۸-۵ انواع فایل و عملیات ورودی/خروجی',
      pdfPages: '۱۵۹–۱۶۴',
      blocks: [
        {
          type: 'paragraph',
          text: 'فایل **متنی** را می‌توان با ویرایشگر متن خواند؛ فایل **باینری** داده‌ها را به شکل بایت ذخیره می‌کند و معمولاً برای خواندن به برنامه نیاز دارد. دسترسی به فایل هم می‌تواند **ترتیبی** یا **تصادفی** باشد.',
        },
        {
          type: 'code',
          id: 'ch8-ex-8-1',
          title: 'مثال ۸-۱ جزوه: نوشتن ۵ نام در فایل و خواندن مجدد از فایل',
          sampleInput: 'Leila Samira Zahra Maryam Sahar',
          expectedOutput: 'Getting...\nReading and Showing...\nLeila\tSamira\tZahra\tMaryam\tSahar\t',
          pdfNote: 'در جزوه هنگام خواندن از `while(!Reading.eof())` استفاده شده بود که گاهی آخرین کلمه را دوبار می‌خواند؛ با الگوی `while (Reading >> name)` این باگ برطرف می‌شود. ضمناً `<windows.h>` به `<cstdlib>` تغییر یافته تا در لینوکس/مرورگر اجرا شود.',
          code: `#include <iostream>
#include <fstream>
#include <cstdlib>
#include <string>
using namespace std;

int main() {
    string name;
    ofstream Writing("test.dat");
    if (!Writing) {
        cout << "Opening Process Failed";
        exit(0);
    }

    cout << "Getting..." << endl;
    for (int i = 1; i <= 5; i++) {
        cin >> name;
        Writing << name << "\\t";
    }
    Writing.close();

    cout << "Reading and Showing..." << endl;
    ifstream Reading("test.dat");
    while (Reading >> name) {
        cout << name << "\\t";
    }
    Reading.close();
    return 0;
}`,
        },
        {
          type: 'code',
          id: 'ch8-ex-8-2',
          title: 'مثال ۸-۲ جزوه: دفترچه تلفن (ذخیره و جستجو در فایل phonebook.txt)',
          sampleInput: 'Leila 0936\nSamira 0937\nZahra 0938\nMaryam 0939\nSahar 0910\n0939',
          expectedOutput: 'Name For Entered Number : Maryam',
          pdfNote: 'در جزوه شماره تلفن به صورت `int` بود که صفر ابتدایی (`0939`) را حذف می‌کرد! با استفاده از `string` شماره تلفن به شکل دقیق و واقعی با صفر اول ذخیره و جستجو می‌شود.',
          code: `#include <iostream>
#include <fstream>
#include <cstdlib>
#include <string>
using namespace std;

int main() {
    bool flag = false;
    string name, number, searchKey;

    ofstream Writing("phonebook.txt");
    if (!Writing) {
        cout << "Opening Process Failed";
        exit(0);
    }

    for (int i = 1; i <= 5; i++) {
        cin >> name >> number;
        Writing << name << "\\t" << number << endl;
    }
    Writing.close();

    cin >> searchKey;
    ifstream Reading("phonebook.txt");
    while (Reading >> name >> number) {
        if (number == searchKey) {
            cout << "Name For Entered Number : " << name << endl;
            flag = true;
        }
    }
    Reading.close();

    if (!flag)
        cout << "Don't Exist...";

    return 0;
}`,
        },
      ],
    },
  ],
  exercises: [
    {
      id: 'ch8-e1',
      number: 1,
      prompt: 'برنامه‌ای بنویسید که اطلاعات دانشجو (نام، نام خانوادگی، شماره دانشجویی، معدل) را گرفته در فایل `student1.txt` بریزد؛ سپس از `student1.txt` بخواند، بر اساس شماره دانشجویی مرتب کند و در `student2.txt` ذخیره کند.',
      hint: 'ابتدا اطلاعات را در `student1.txt` بنویسید و فایل را ببندید؛ سپس در آرایه‌ای از `struct Student` بخوانید، مرتب کنید و در `student2.txt` بنویسید.',
      sampleInput: '3\nali rad 105 17.5\nsara amini 101 19.2\nreza moradi 103 16.0',
      expectedOutput: 'Sorted students written to student2.txt:\n101 sara amini 19.2\n103 reza moradi 16\n105 ali rad 17.5',
      solutionCode: `#include <iostream>
#include <fstream>
#include <string>
#include <utility>
using namespace std;

struct Student {
    string fname, lname;
    int id;
    float avg;
};

int main() {
    int n;
    cin >> n;

    ofstream out1("student1.txt");
    for (int i = 0; i < n; i++) {
        string f, l; int id; float avg;
        cin >> f >> l >> id >> avg;
        out1 << f << " " << l << " " << id << " " << avg << endl;
    }
    out1.close();

    Student* stu = new Student[n];
    ifstream in1("student1.txt");
    int count = 0;
    while (count < n && (in1 >> stu[count].fname >> stu[count].lname >> stu[count].id >> stu[count].avg)) {
        count++;
    }
    in1.close();

    for (int i = 0; i < count - 1; i++)
        for (int j = 0; j < count - 1 - i; j++)
            if (stu[j].id > stu[j + 1].id)
                swap(stu[j], stu[j + 1]);

    ofstream out2("student2.txt");
    cout << "Sorted students written to student2.txt:\\n";
    for (int i = 0; i < count; i++) {
        out2 << stu[i].id << " " << stu[i].fname << " " << stu[i].lname << " " << stu[i].avg << endl;
        cout << stu[i].id << " " << stu[i].fname << " " << stu[i].lname << " " << stu[i].avg << endl;
    }
    out2.close();
    delete[] stu;
    return 0;
}`,
    },
  ],
  quiz: [
    {
      id: 'ch8-q1',
      question: 'کدام کلاس برای **نوشتن** اطلاعات در فایل استفاده می‌شود؟',
      options: ['`ifstream`', '`ofstream`', '`iostream`', '`istream`'],
      correctIndex: 1,
      explanation: '`ofstream` (Output File Stream) برای نوشتن در فایل و `ifstream` برای خواندن از فایل است.',
    },
    {
      id: 'ch8-q2',
      question: 'اگر بخواهیم داده‌های جدید به **انتهای** یک فایل متنی اضافه شوند (بدون پاک شدن داده‌های قبلی)، از چه حالتی استفاده می‌کنیم؟',
      options: ['`ios::trunc`', '`ios::in`', '`ios::app`', '`ios::binary`'],
      correctIndex: 2,
      explanation: 'حالت `ios::app` (Append) داده‌ها را به انتهای فایل اضافه می‌کند.',
    },
    {
      id: 'ch8-q3',
      question: 'چرا سرعت کار با فایل‌های باینری از فایل‌های متنی بیشتر است؟',
      options: [
        'چون حجم فایل همیشه صفر است',
        'چون داده‌ها بدون تبدیل به کد اسکی، دقیقاً به همان شکل باینری داخل حافظه ذخیره می‌شوند',
        'چون نیازی به `close()` ندارند',
        'چون در RAM ذخیره می‌شوند',
      ],
      correctIndex: 1,
      explanation: 'در فایل باینری داده‌ها مستقیماً با همان نمایش بیتی حافظه (۰ و ۱) بدون تبدیل متنی ذخیره می‌شوند.',
    },
  ],
};
