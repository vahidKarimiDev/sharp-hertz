import { Chapter } from '../types/lesson';

export const appendices: Chapter = {
  id: 'appendices',
  number: 15,
  partTitle: 'ضمایم و مراجع کتاب',
  title: 'ضمایم الف، ب، ج و منابع',
  subtitle: 'جدول کامل کلمات کلیدی C++، جدول کدهای اسکی (ASCII)، جدول اولویت عملگرها و فهرست منابع',
  bookPages: '۲۴۱ تا ۲۴۹',
  pdfPages: '۲۴۹ تا ۲۵۷',
  estimatedMinutes: 15,
  sections: [
    {
      id: 'app-a-keywords',
      title: 'ضمیمه الف: کلمات کلیدی در C++',
      pdfPages: '۲۴۹–۲۵۲',
      blocks: [
        {
          type: 'paragraph',
          text: 'این جدول، کلمات کلیدی آمده در نسخهٔ کتاب را گردآوری می‌کند؛ از آن‌ها نمی‌توان به‌عنوان نام متغیر، تابع یا کلاس استفاده کرد. بعضی موارد مانند `register` و `export` در استانداردهای جدید کاربرد قدیمی یا متفاوت دارند، پس این جدول را با فهرست کامل نسخه‌های جدیدتر C++ یکی ندانید.',
        },
        {
          type: 'table',
          caption: 'جدول کلمات کلیدی C++ (صفحات ۲۴۹ تا ۲۵۱ جزوه)',
          headers: ['کلمه کلیدی', 'کاربرد', 'کلمه کلیدی', 'کاربرد'],
          ltrColumns: [0, 2],
          rows: [
            ['asm', 'قرار دادن کد زبان اسمبلی', 'auto', 'کلاس حافظه اتوماتیک / استنتاج نوع'],
            ['bool', 'تعریف متغیر دوحالتی (پرچم)', 'break', 'شکستن حلقه یا switch'],
            ['case', 'گزینه شرط در دستور switch', 'catch', 'مدیریت خطا در دستور throw'],
            ['char', 'تعریف متغیر کاراکتری', 'class', 'تعریف یک کلاس'],
            ['const', 'تعریف ثوابت غیرقابل تغییر', 'const_cast', 'تغییر وضعیت const'],
            ['continue', 'پرش به دور بعدی حلقه', 'default', 'حالت پیش‌فرض در switch'],
            ['delete', 'آزادسازی حافظه پویا', 'do', 'شروع حلقه do...while'],
            ['double', 'عدد اعشاری با دقت مضاعف', 'dynamic_cast', 'تبدیل نوع در زمان اجرا'],
            ['else', 'شاخه عدم برقراری شرط if', 'enum', 'تعریف نوع شمارشی'],
            ['explicit', 'جلوگیری از تبدیل ضمنی سازنده', 'export', 'تصدیر قالب‌ها (قدیمی)'],
            ['extern', 'دسترسی به متغیر/تابع خارجی', 'false', 'مقدار نادرست (۰) برای bool'],
            ['float', 'تعریف متغیر اعشاری', 'for', 'ساختار حلقه تکرار'],
            ['friend', 'معرفی تابع/کلاس دوست', 'goto', 'پرش به برچسب در برنامه'],
            ['if', 'دستور شرطی', 'inline', 'پیشنهاد جایگذاری مستقیم تابع'],
            ['int', 'عدد صحیح', 'long', 'نوع صحیح با دامنه‌ای دست‌کم به بزرگی `int`'],
            ['mutable', 'قابل تغییر بودن عضو در شئ const', 'namespace', 'تعیین فضای نام'],
            ['new', 'تخصیص حافظه پویا', 'operator', 'سربارگذاری عملگرها'],
            ['private', 'حوزه خصوصی کلاس', 'protected', 'حوزه حفاظت‌شده کلاس'],
            ['public', 'حوزه عمومی کلاس', 'register', 'کلمه‌ای قدیمی؛ از C++17 حذف شده است'],
            ['reinterpret_cast', 'تبدیل سطح پایین نوع اشاره‌گر', 'return', 'بازگشت از تابع'],
            ['short', 'نوع صحیح با دامنه‌ای حداکثر برابر `int`', 'signed', 'نوع داده‌ای علامت‌دار'],
            ['sizeof', 'اندازه نوع یا متغیر بر حسب بایت', 'static', 'متغیر یا عضو ایستا'],
            ['static_cast', 'تبدیل نوع ایستا', 'struct', 'تعریف ساختار'],
            ['switch', 'ساختار تصمیم چندحالته', 'template', 'تعریف قالب تابع یا کلاس'],
            ['this', 'اشاره‌گر به شئ کنونی', 'throw', 'پرتاب استثنا'],
            ['true', 'مقدار درست (۱) برای bool', 'try', 'بلوک آزمایش برای مدیریت خطا'],
            ['typedef', 'نام مستعار برای نوع داده', 'typeid', 'دریافت اطلاعات نوع شئ'],
            ['typename', 'معرفی نوع ناشناخته در template', 'union', 'ساختار با حافظه مشترک'],
            ['unsigned', 'نوع عددی بدون علامت (نامنفی)', 'using', 'دسترسی به اعضای namespace'],
            ['virtual', 'تابع مجازی برای چندریختی', 'void', 'تابعی که مقدار برنمی‌گرداند'],
            ['volatile', 'اعلام دسترسی‌های قابل مشاهده برای کامپایلر؛ جایگزین همگام‌سازی نخ‌ها نیست', 'wchar_t', 'نوع کاراکتر عریض؛ نمایش Unicode را تضمین نمی‌کند'],
            ['while', 'ساختار حلقه شرطی', '—', '—'],
          ],
        },
      ],
    },
    {
      id: 'app-b-ascii',
      title: 'ضمیمه ب: جدول کدهای اسکی (ASCII)',
      pdfPages: '۲۵۳–۲۵۴',
      blocks: [
        {
          type: 'paragraph',
          text: 'ASCII برای کدگذاری پایهٔ نویسه‌ها به‌کار می‌رود. برای پیدا کردن سریع کد هر نماد، جدول را جستجو یا بر اساس محدوده فیلتر کنید. در نسخهٔ کتاب، بخش توسعه‌یافته بر پایهٔ کدصفحهٔ قدیمی رایانه نمایش داده شده؛ آن را با ASCII استاندارد یا UTF-8 یکی نگیرید.',
        },
        {
          type: 'code',
          id: 'app-b-code',
          title: 'برنامه صفحه ۲۵۳ جزوه: نمایش کدهای اسکی قابل چاپ (۳۲ تا ۱۲۶)',
          description: 'برای کوتاه ماندن نمونهٔ خروجی، چند کد نماینده نشان داده می‌شود؛ برنامه همهٔ نویسه‌های چاپ‌پذیر این بازه را تولید می‌کند.',
          expectedOutput: '32 :  \n33 : !\n...\n65 : A\n...\n97 : a',
          pdfNote: 'در جزوه حلقه از `1` تا سرریز `unsigned char` بود که کاراکترهای کنترلی و توسعه‌یافته را هم چاپ می‌کرد؛ برای نمایش تمیز در مرورگر محدوده قابل چاپ (`32` تا `126`) چاپ شده است.',
          code: `#include <iostream>
using namespace std;

int main() {
    for (int ascii = 32; ascii <= 126; ascii++) {
        cout << ascii << " : " << (char)ascii << "\\t";
        if ((ascii - 31) % 6 == 0) cout << endl;
    }
    return 0;
}`,
        },
        {
          type: 'ascii-reference',
        },
      ],
    },
    {
      id: 'app-c-precedence',
      title: 'ضمیمه ج: جدول اولویت عملگرهای زبان C++',
      pdfPages: '۲۵۵–۲۵۶',
      blocks: [
        {
          type: 'table',
          caption: 'ترتیب اولویت عملگرها از بالا (بیشترین اولویت) به پایین (صفحه ۲۵۵ جزوه)',
          headers: ['دسته', 'عملگرها', 'جهت ارزیابی (اولویت)'],
          ltrColumns: [0, 1, 2],
          rows: [
            ['Postfix', '()  []  ->  .  ++  --', 'Left to Right'],
            ['Unary', '+  -  !  ~  ++  --  (type)*  &  sizeof', 'Right to Left'],
            ['Multiplicative', '*  /  %', 'Left to Right'],
            ['Additive', '+  -', 'Left to Right'],
            ['Shift', '<<  >>', 'Left to Right'],
            ['Relational', '<  <=  >  >=', 'Left to Right'],
            ['Equality', '==  !=', 'Left to Right'],
            ['Bitwise AND', '&', 'Left to Right'],
            ['Bitwise XOR', '^', 'Left to Right'],
            ['Bitwise OR', '|', 'Left to Right'],
            ['Logical AND', '&&', 'Left to Right'],
            ['Logical OR', '||', 'Left to Right'],
            ['Conditional', '?:', 'Right to Left'],
            ['Assignment', '=  +=  -=  *=  /=  %=  >>=  <<=  &=  ^=  |=', 'Right to Left'],
            ['Comma', ',', 'Left to Right'],
          ],
        },
      ],
    },
    {
      id: 'app-refs',
      title: 'منابع کتاب',
      pdfPages: '۲۵۷',
      blocks: [
        {
          type: 'list',
          ordered: true,
          items: [
            'جعفرنژاد قمی، عین‌الله. **برنامه‌نویسی به زبان ++C**. چاپ ششم، علوم رایانه، ۱۳۹۱.',
            'ابراهیم‌زاده قلزم، حسین. **چگونه با ++C برنامه‌نویسی کنیم؟**. چاپ پانزدهم، سیمای دانش، ۱۳۹۱.',
            'رحیمی، غلامرضا. **تمرین‌های ++C با الگوریتم و فلوچارت**. چاپ هفتم، الماس دانش، ۱۳۹۱.',
            'Perry & Levin: *An Introduction To Object-Oriented Design In C++*, Addison Wesley, 1996.',
            'John R. Hubbard: *Programming With C++*, McGraw-Hill, 2000.',
            'Herbert Schildt: *C++ The Complete Reference*, 4th Ed., McGraw-Hill, 2002.',
            'Walter Savitch: *Problem Solving With C++*, 9th Ed., Addison Wesley, 2014.',
            'Nicolai M. Josuttis: *The C++ Standard Library*, 2nd Ed., Addison Wesley, 2012.',
            'Dave Shreiner: *OpenGL Programming Guide*, 7th Ed., Addison Wesley, 2009.',
          ],
        },
      ],
    },
  ],
  exercises: [],
  quiz: [],
};
