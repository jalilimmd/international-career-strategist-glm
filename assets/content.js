/* Content written by hand. Everything that can be parsed from the project documents lives in
   generated.js (run site/tools/build_data.py). Paths in comments point at the source document. */
window.IJS_CONTENT = {
  meta: {
    title: 'مسیر',
    tagline: 'کاریابی بین‌المللی · امنیت سایبری · هلند و آلمان',
    goal: 'رسیدن به پیشنهاد کاری مناسب با مسیر ویزای عملی، در هلند یا آلمان، در نقش Senior Security Engineer؛ در مسیر DevSecOps و امنیت نرم‌افزار، یا تشخیص و پاسخ. معیار موفقیت، نرخ تبدیل درخواست به مصاحبه و پیشنهاد است، نه شمار درخواست‌ها.',
    origin: 'مشهد',
    destinations: ['آمستردام', 'برلین']
  },

  workstreams: {
    A: { name: 'ارزیابی و جایگاه‌یابی', short: 'ارزیابی' },
    B: { name: 'اطلاعات بازار', short: 'بازار' },
    C: { name: 'رزومه', short: 'رزومه' },
    D: { name: 'لینکدین', short: 'لینکدین' },
    E: { name: 'اتوماسیون و ابزار', short: 'ابزار' },
    F: { name: 'درخواست‌ها', short: 'درخواست' },
    G: { name: 'مهارت و نمونه‌کار', short: 'مهارت' },
    H: { name: 'مصاحبه و شبکه‌سازی', short: 'مصاحبه' },
    I: { name: 'امور مهاجرتی', short: 'مهاجرت' },
    P: { name: 'مدیریت پروژه', short: 'پروژه' },
    O: { name: 'پیشنهاد کاری', short: 'پیشنهاد' },
    R: { name: 'ترک کار', short: 'ترک کار' },
    V: { name: 'ویزا و جابه‌جایی', short: 'ویزا' }
  },

  /* The journey. Phase 0 is finished and has no tasks; 1-4 are calendar weeks; 5-7 are events. */
  phases: [
    { id: 0, title: 'زمینه‌سازی', when: 'انجام‌شده · ۲۳ دسامبر ۲۰۲۶',
      text: 'ارزیابی پروفایل، پژوهش بازار و ویزا، ۲۳ آگهی تاییدشده، بک‌لاگ ۶۳ کاری، برنامهۀ هفتگی، رزومهۀ v12، پیش‌نویس لینکدین، یادداشت‌های همراه درخواست، راهنمای دفاع از اعداد و ابزارهای کشف و پیگیری.' },
    { id: 1, title: 'آغاز', when: 'هفته‌های ۱ و ۲',
      text: 'رزومهۀ نهایی، تیتر و About لینکدین، پروفایل GitHub، هشدارها، صف ویزای تهران، هفت درخواست اول و پنج پیام مستقیم.' },
    { id: 2, title: 'جهت‌گیری', when: 'هفته‌های ۳ و ۴',
      text: 'چهار درخواست دیگر، شروع نمونه‌کار و آزمایشگاه AWS، هشت داستان STAR، اولین پست، مرور ماهانه. هدف هفتهۀ ۴: ۱۲ درخواست.' },
    { id: 3, title: 'شتاب', when: 'هفته‌های ۵ تا ۸',
      text: 'هفته‌ای دو تا سه درخواست تازه، Terraform، آزمایشگاه EDR، DataSnipper بعد از نمونه‌کار. هدف هفتهۀ ۸: ۲۵ درخواست و نرخ پاسخ ۲۰ درصد.' },
    { id: 4, title: 'مسیرهای تازه', when: 'از هفتهۀ ۹',
      text: 'نقشهۀ راه امنیت هوش مصنوعی، با حداکثر دو ساعت در هفته و فقط اگر درخواست‌ها و نمونه‌کار اول راه افتاده باشند؛ نسخهۀ رزومه برای نقش‌های امنیت AI؛ نقش‌های Lead؛ و آلمانی در سطح A1 اگر انرژی ماند.' },
    { id: 5, title: 'پیشنهاد کاری', when: 'بعد از پیشنهاد کاری',
      text: 'تایید اسپانسر و آستانهۀ حقوق، هدف‌گذاری، بازبینی قرارداد، و برای کارفرمای آلمانی پیشنهاد قرارداد از طریق شرکت هلندی.' },
    { id: 6, title: 'ترک کار', when: '۲ تا ۳ ماه',
      text: 'دروازهۀ استعفا، تعیین تاریخ، نامه، تحویل کار، گواهی اشتغال و آرشیو شواهد کار. تا قرارداد امضا و مسیر ویزا روشن نشده، قدمی برداشته نمی‌شود.' },
    { id: 7, title: 'ویزا و جابه‌جایی', when: 'همراه خانواده',
      text: 'درخواست کارفرما به IND، MVV در سفارت هلند در تهران برای شما، همسر و فرزند، و در مسیر آلمانی لیست انتظار TLScontact. آخرین ایستگاه: پرواز.' }
  ],

  /* Tasks beyond the original backlog (workstreams O, R, V). `extra: true` marks an item that is
     not covered by the project documents. */
  extraTasks: [
    { code: 'O01', ws: 'O', title: 'پیشنهاد-۰۱', name: 'تایید مسیر ویزا قبل از پذیرش پیشنهاد',
      desc: 'برای کارفرمای هلندی بررسی کنید نام قانونی‌اش در فهرست اسپانسرهای شناخته‌شدهۀ IND باشد (جست‌وجو در تب «شرکت‌ها»). برای کارفرمای آلمانی بپرسید شرکت هلندی دارد یا رویهۀ تسریع‌شدهۀ بند 81a را می‌پذیرد',
      prio: 'P0', mins: 30, prereq: 'پیشنهاد کاری', deps: [], output: 'یادداشت در پروندهۀ درخواست', doneWhen: 'مسیر ویزا با نام قانونی کارفرما ثبت شده باشد', initial: 'todo', recurring: null, phase: 5, week: null, opp: null },
    { code: 'O02', ws: 'O', title: 'پیشنهاد-۰۲', name: 'سنجش حقوق پیشنهاد با آستانهۀ مجوز',
      desc: 'هلند: دست‌کم ۵٬۹۴۲ یورو در ماه (۷۱٬۳۰۴ یورو در سال بدون عیدی) برای گروه ۳۰ سال به بالا در ۲۰۲۶. آلمان: کارت آبی ۵۰٬۷۰۰ یورو، یا ۴۵٬۹۳۴ یورو برای مشاغل IT',
      prio: 'P0', mins: 20, prereq: 'پیشنهاد کاری', deps: [], output: 'عدد سنجیده‌شده در ماشین‌حساب تب «ویزا و بازار»', doneWhen: 'پیشنهاد از آستانه بالاتر باشد، یا دلیل پذیرشش نوشته شده باشد', initial: 'todo', recurring: null, phase: 5, week: null, opp: null },
    { code: 'O03', ws: 'O', title: 'پیشنهاد-۰۳', name: 'ثبت کف و هدف حقوق',
      desc: 'کف ۶۵٬۰۰۰ یورو در سال ثبت شده است؛ هدف پیشنهادی ۷۵ تا ۸۵ هزار یورو در آلمان. در هلند آستانهۀ مجوز خودش کف واقعی است',
      prio: 'P1', mins: 15, prereq: 'ندارد', deps: [], output: 'تنظیمات سایت', doneWhen: 'کف و هدف در تنظیمات نوشته شده باشد', initial: 'todo', recurring: null, phase: 5, week: null, opp: null },
    { code: 'O04', ws: 'O', title: 'پیشنهاد-۰۴', name: 'پیشنهاد قرارداد از طریق شرکت هلندی (برای کارفرمای آلمانی)',
      desc: 'Moss، SoSafe و 1GLOBAL نهاد اسپانسر در هلند دارند. اگر کار پیش رفت، پیشنهاد بدهید قرارداد از طریق شرکت هلندی بسته شود',
      prio: 'P2', mins: 15, prereq: 'پیشنهاد-۰۱', deps: ['O01'], output: 'پاسخ کارفرما', doneWhen: 'پاسخ کارفرما ثبت شده باشد', initial: 'todo', recurring: null, phase: 5, week: null, opp: null },
    { code: 'O05', ws: 'O', title: 'پیشنهاد-۰۵', name: 'بازبینی متن قرارداد',
      desc: 'عنوان شغلی، حقوق ناخالص، تاریخ شروع، دورهۀ آزمایشی، مهلت اطلاع برای فسخ، و موجودیت حقوقی کارفرما',
      prio: 'P0', mins: 60, prereq: 'پیشنهاد کاری', deps: [], output: 'قرارداد امضاشده', doneWhen: 'هر شش مورد بررسی و علامت خورده باشد', initial: 'todo', recurring: null, phase: 5, week: null, opp: null },

    { code: 'R01', ws: 'R', title: 'ترک‌کار-۰۱', name: 'همهۀ شرط‌های دروازهۀ استعفا برقرار است',
      desc: 'قرارداد امضاشده، مسیر ویزا تاییدشده، حقوق از آستانه بالاتر، زمان کافی (مهلت ترک کار به‌اضافهۀ زمان ویزا)، مدارک خانواده آماده',
      prio: 'P0', mins: 15, prereq: 'پیشنهاد-۰۵', deps: ['O05'], output: 'چک‌لیست تیک‌خورده در تب «ترک کار»', doneWhen: 'هر پنج شرط «بله»', initial: 'todo', recurring: 'rule', phase: 6, week: null, opp: null },
    { code: 'R02', ws: 'R', title: 'ترک‌کار-۰۲', name: 'تعیین تاریخ استعفا',
      desc: 'با ماشین‌حساب تب «ترک کار»؛ مهلت ترک کار ۲ تا ۳ ماه',
      prio: 'P0', mins: 15, prereq: 'ترک‌کار-۰۱', deps: ['R01'], output: 'تاریخ در تنظیمات', doneWhen: 'تاریخ استعفا و آخرین روز کاری ثبت شده باشد', initial: 'todo', recurring: null, phase: 6, week: null, opp: null },
    { code: 'R03', ws: 'R', title: 'ترک‌کار-۰۳', name: 'نامهۀ استعفا (انگلیسی)',
      desc: 'قالب تب «ترک کار» را با صدای خودتان بازنویسی و ارسال کنید',
      prio: 'P0', mins: 30, prereq: 'ترک‌کار-۰۲', deps: ['R02'], output: 'نامهۀ ارسال‌شده', doneWhen: 'تاییدیهۀ دریافت از مدیر', initial: 'todo', recurring: null, phase: 6, week: null, opp: null },
    { code: 'R04', ws: 'R', title: 'ترک‌کار-۰۴', name: 'برنامهۀ تحویل کار',
      desc: 'فهرست سیستم‌ها، دسترسی‌ها، مستندات و جایگزین‌ها. هیچ داده یا اطلاعات محرمانهۀ کارفرما از شرکت بیرون نمی‌رود',
      prio: 'P1', mins: 90, prereq: 'ترک‌کار-۰۳', deps: ['R03'], output: 'سند تحویل', doneWhen: 'سند به مدیر تحویل شده باشد', initial: 'todo', recurring: null, phase: 6, week: null, opp: null },
    { code: 'R05', ws: 'R', title: 'ترک‌کار-۰۵', name: 'گواهی اشتغال و توصیه‌نامه',
      desc: 'مدرک اشتغال با عنوان شغلی، تاریخ‌ها و سابقه؛ در فرایند ویزا سابقهۀ کار بررسی می‌شود',
      prio: 'P1', mins: 20, prereq: 'ترک‌کار-۰۳', deps: ['R03'], output: 'سند کاغذی', doneWhen: 'سند با مهر دریافت شده باشد', initial: 'todo', recurring: null, phase: 6, week: null, opp: null },
    { code: 'R06', ws: 'R', title: 'ترک‌کار-۰۶', name: 'آرشیو شخصی شواهد کار',
      desc: 'قراردادها، فیش حقوقی و گواهی بیمه؛ فقط سندهای خودتان، بدون اطلاعات کارفرما',
      prio: 'P1', mins: 30, prereq: 'ندارد', deps: [], output: 'یک پوشهۀ کامل', doneWhen: 'پوشه برای آخرین پنج سال کامل باشد', initial: 'todo', recurring: null, phase: 6, week: null, opp: null },

    { code: 'V01', ws: 'V', title: 'ویزا-۰۱', name: 'درخواست کارفرما به IND (هلند)',
      desc: 'کارفرما درخواست kennismigrant را برای شما و هم‌زمان برای همسر و فرزند می‌دهد؛ هدف IND دو هفته؛ هزینهۀ مجوز ۴۲۳ یورو (گزارش)',
      prio: 'P0', mins: 30, prereq: 'پیشنهاد-۰۵', deps: ['O05'], output: 'شمارهۀ پروندهۀ IND', doneWhen: 'رسید IND در ایمیل باشد', initial: 'todo', recurring: null, phase: 7, week: null, opp: null },
    { code: 'V02', ws: 'V', title: 'ویزا-۰۲', name: 'MVV در سفارت هلند در تهران',
      desc: 'بعد از تایید IND، درخواست در سفارت ثبت می‌شود؛ چسب ویزا تا ۱۰ روز کاری (تایید)',
      prio: 'P0', mins: 60, prereq: 'ویزا-۰۱', deps: ['V01'], output: 'ویزای MVV', doneWhen: 'چسب ویزا در گذرنامه‌ها باشد', initial: 'todo', recurring: null, phase: 7, week: null, opp: null },
    { code: 'V03', ws: 'V', title: 'ویزا-۰۳', name: 'مسیر آلمانی: لیست انتظار TLScontact و بند 81a',
      desc: 'اگر کارفرما آلمانی بود: ثبت‌نام در لیست انتظار TLScontact تهران، پرسش دربارهۀ رویهۀ تسریع‌شدهۀ بند 81a، و چک ماهانهۀ وضعیت صف',
      prio: 'P2', mins: 60, prereq: 'پیشنهاد-۰۵', deps: ['O05'], output: 'شمارهۀ ثبت‌نام', doneWhen: 'شماره و تاریخ ثبت‌نام ثبت شده باشد', initial: 'todo', recurring: null, phase: 7, week: null, opp: null },
    { code: 'V04', ws: 'V', title: 'ویزا-۰۴', name: 'پرسش از کارفرما دربارهۀ اعمال ۳۰٪ (از ۲۰۲۷: ۲۷٪)',
      desc: 'اعمال مالیات برای متقاضیان جدید از ۲۰۲۷ به ۲۷٪ کاهش می‌یابد؛ درخواست را کارفرما می‌دهد',
      prio: 'P2', mins: 15, prereq: 'پیشنهاد-۰۵', deps: ['O05'], output: 'پاسخ کارفرما', doneWhen: 'پاسخ ثبت شده باشد', initial: 'todo', recurring: null, phase: 7, week: null, opp: null },
    { code: 'V05', ws: 'V', title: 'ویزا-۰۵', name: 'ویزا صادر شد',
      desc: 'روزی که ویزا را در گذرنامه دیدید، این کار را انجام‌شده علامت بزنید',
      prio: 'P0', mins: 5, prereq: 'ویزا-۰۲ یا ویزا-۰۳', deps: [], output: 'مهر تاریخ', doneWhen: 'تاریخ ثبت شده باشد', initial: 'todo', recurring: null, phase: 7, week: null, opp: null },
    { code: 'V06', ws: 'V', title: 'ویزا-۰۶', name: 'پرواز و اسکان اولیه', extra: true,
      desc: 'بلیت برای سه نفر، اسکان موقت حداقل یک ماه و بیمهۀ سلامت. این موارد در اسناد پروژه نیست و تکمیلشان با شماست',
      prio: 'P1', mins: 120, prereq: 'ویزا-۰۵', deps: ['V05'], output: 'برنامهۀ پرواز', doneWhen: 'بلیت و اسکان رزرو شده باشد', initial: 'todo', recurring: null, phase: 7, week: null, opp: null }
  ],

  /* Stamps in the passport. `tasks` or `apps`/`stage` are evaluated by store.js. */
  milestones: [
    { id: 'groundwork', title: 'زمینه‌سازی', en: 'GROUNDWORK · DONE', ink: 'amber', always: true, date: '2026-12-23', phase: 0 },
    { id: 'resume', title: 'رزومهۀ نهایی', en: 'RESUME · FINAL', ink: 'teal', tasks: ['C02'], phase: 1 },
    { id: 'github', title: 'GitHub آماده', en: 'GITHUB · READY', ink: 'teal', tasks: ['G01'], phase: 1 },
    { id: 'linkedin', title: 'لینکدین به‌روز', en: 'LINKEDIN · LIVE', ink: 'teal', tasks: ['D01', 'D02'], phase: 1 },
    { id: 'first3', title: 'سه درخواست اول', en: 'FIRST 3 · SENT', ink: 'blue', apps: 3, phase: 1 },
    { id: 'w4', title: 'هدف هفتهۀ ۴', en: 'WEEK 4 · 12 SENT', ink: 'blue', apps: 12, phase: 2 },
    { id: 'call', title: 'اولین تماس', en: 'FIRST CALL', ink: 'rose', stage: 1, phase: 2 },
    { id: 'tech', title: 'اولین مصاحبهۀ فنی', en: 'TECH INTERVIEW', ink: 'rose', stage: 2, phase: 3 },
    { id: 'portfolio', title: 'نمونه‌کار عمومی', en: 'PORTFOLIO · PUBLIC', ink: 'teal', tasks: ['G03'], phase: 3 },
    { id: 'w8', title: 'هدف هفتهۀ ۸', en: 'WEEK 8 · 25 SENT', ink: 'blue', apps: 25, phase: 3 },
    { id: 'offer', title: 'پیشنهاد کاری', en: 'OFFER RECEIVED', ink: 'gold', stage: 3, phase: 5 },
    { id: 'signed', title: 'قرارداد امضاشده', en: 'CONTRACT SIGNED', ink: 'gold', tasks: ['O05'], phase: 5 },
    { id: 'resigned', title: 'استعفا', en: 'RESIGNED', ink: 'violet', tasks: ['R03'], phase: 6 },
    { id: 'visa', title: 'ویزا', en: 'VISA GRANTED', ink: 'violet', tasks: ['V05'], phase: 7 },
    { id: 'landed', title: 'فرود', en: 'LANDED', ink: 'gold', tasks: ['V06'], phase: 7 }
  ],

  /* Order of the first two weeks, from 04-backlog. رزومه-۰۸ is the blocker of رزومه-۰۲ and comes first. */
  twoWeeks: {
    1: ['A01', 'C08', 'C01', 'C02', 'G01', 'D01', 'D02', 'E01', 'E02', 'B01', 'I01', 'I03', 'C03', 'C05', 'F01', 'F02', 'F03', 'P01'],
    2: ['C04', 'D03', 'D04', 'D07', 'F04', 'F05', 'F06', 'F07', 'F12', 'A02', 'I02', 'H01', 'P01']
  },

  /* Measured indicators. `w4`/`w8` are the targets of week 4 and week 8 (05-weekly-plan). */
  metrics: [
    { id: 'apps', label: 'درخواست باکیفیت', hint: 'تنظیم‌شده برای آگهی مشخص، با یادداشت', w4: 12, w8: 25 },
    { id: 'reply', label: 'نرخ پاسخ', hint: 'پاسخ انسانی تقسیم بر درخواست‌های ۲۱ روز گذشته', w4: null, w8: 20, unit: '%' },
    { id: 'calls', label: 'تماس اول', hint: 'تماس یا پیام recruiter برای گفت‌وگو', w4: 2, w8: 5 },
    { id: 'tech', label: 'مصاحبهۀ فنی', hint: 'جلسهۀ فنی با تیم', w4: 1, w8: 3 },
    { id: 'dm', label: 'پیام مستقیم', hint: 'ارسال‌شده و پاسخ‌گرفته', w4: [10, 3], w8: [20, 6] },
    { id: 'ads', label: 'آگهی تازه مرورشده', hint: 'سنجش‌شده با چک‌لیست، در هفته', w4: 15, w8: 15, weekly: true },
    { id: 'mocks', label: 'مصاحبهۀ آزمایشی', hint: 'تمرین ضبط‌شده', w4: 2, w8: 4 }
  ],

  rules: [
    'درخواست‌ها از هفتهۀ اول شروع می‌شوند. رزومه و لینکدین در حین کار بهتر می‌شوند، نه قبل از شروع.',
    'هفته‌ای دو تا چهار درخواست تنظیم‌شده، نه بیست درخواست عمومی. برای هر درخواست ده دقیقه روی سه کلیدواژهۀ اصلی آگهی وقت بگذارید.',
    'حلقهۀ کار: درخواست، بازخورد، پیدا کردن شکاف، اصلاح، درخواست بعدی. هر رد شدن یک داده است؛ بنویسید در چه مرحله‌ای رد شد.',
    'اگر هفته‌ای مصاحبه داشتید، بلوک یادگیری را به آمادگی مصاحبه بدهید. مصاحبه همیشه از یادگیری جلوتر است.',
    'نقشهۀ راه امنیت هوش مصنوعی هشت هفتهۀ اول متوقف می‌ماند. از هفتهۀ ۹ حداکثر دو ساعت در هفته، و فقط اگر درخواست‌ها و نمونه‌کار اول راه افتاده باشند.',
    'در هفته‌های شلوغ درخواست را قطع نکنید؛ یادگیری را قطع کنید. نسخهۀ فشرده: غربالگری ۳۰ دقیقه، یک درخواست ۶۰ دقیقه، دارایی ۶۰ دقیقه، مرور ۱۵ دقیقه.'
  ],

  checklistNewAd: [
    'کشور آگهی را پیدا کنید و اگر هلند است نام قانونی کارفرما را در فهرست اسپانسرها جست‌وجو کنید.',
    'بگردید دنبال visa، sponsorship، relocation. اگر هیچ‌کدام نبود، فرض را بر «می‌شود ولی سخت» بگذارید و در تماس اول بپرسید.',
    'زبان: آگهی آلمانی یا هلندی است یا انگلیسی؟',
    'حقوق را با آستانهۀ مجوز مقایسه کنید (آلمان ۵۰٬۷۰۰ یورو، هلند ۷۱٬۳۰۴ یورو در سال بدون عیدی).',
    'سه کلیدواژهۀ اصلی آگهی را بنویسید و کنار هر کدام یک شاهد از کار خودتان بگذارید. اگر برای دو کلیدواژه شاهد ندارید، درخواست را رها کنید.'
  ],

  noBots: [
    'قواعد پلتفرم: توافق‌نامهۀ کاربر لینکدین روش‌های خودکار را ممنوع کرده و حساب را محدود می‌کند. برای شما لینکدین تنها کانال شبکه است.',
    'کیفیت: ربات به پرسش‌های فرم پاسخ عمومی می‌دهد. در حجم دو تا چهار درخواست در هفته اتوماسیون صرفه‌جویی ندارد.',
    'تله در آگهی: دست‌کم یک آگهی در نمونهۀ امروز متن پنهانی داشت که خطاب به ابزارهای هوش مصنوعی نوشته شده بود.',
    'پرداخت: بیشتر ابزارهای پولی با کارت ایرانی خریدنی نیستند.',
    'حریم خصوصی: رزومه و پاسخ‌های فرم به سرور ثالث می‌رود. هیچ اطلاعات محرمانه‌ای از کارفرمای فعلی یا قبلی در هیچ ابزاری نگذارید.'
  ],

  monthlyChecks: [
    'وضعیت لیست‌های TLScontact تهران.',
    'جدول ۲۰۲۷ IND و آستانهۀ Blaue Karte ۲۰۲۷.',
    'فهرست اسپانسرها: نسخهۀ جدید را در پوشهۀ data جایگزین کنید و اسکریپت ساخت دادهۀ سایت را اجرا کنید.',
    'آگهی‌های تازه با دستور discover_jobs.py و سپس بازسازی دادهۀ سایت.'
  ],

  visa: {
    nl: {
      name: 'هلند',
      thresholdMonthly2026: { senior: 5942, under30: 4357, reduced: 3122 },
      thresholdMonthly2027Reported: { senior: 6168, under30: 4523 },
      annual: function (m) { return m * 12; },
      permitFee: 423, indTargetWeeks: 2, mvvWorkingDays: 10, sponsors: 13121
    },
    de: {
      name: 'آلمان',
      blueCard2026: 50700, blueCardIt2026: 45934.2
    },
    salaryFloor: 65000, salaryTargetDe: [75000, 85000]
  },

  /* Leaving the current job. Gate, letter and the list of things to keep. */
  exit: {
    gate: [
      { id: 'signed', label: 'قرارداد امضاشده', text: 'پیشنهاد شفاهی کافی نیست؛ قرارداد نوشته‌شده و امضاشده از هر دو طرف.', tasks: ['O05'] },
      { id: 'route', label: 'مسیر ویزا تاییدشده', text: 'هلند: کارفرما در فهرست اسپانسرهای IND باشد. آلمان: کارفرما صبر می‌کند یا شرکت هلندی دارد.', tasks: ['O01'] },
      { id: 'salary', label: 'حقوق از آستانهۀ مجوز بالاتر', text: 'هلند ۷۱٬۳۰۴ یورو در سال بدون عیدی (۲۰۲۶، ۳۰ سال به بالا)؛ آلمان کارت آبی ۵۰٬۷۰۰ یورو یا ۴۵٬۹۳۴ یورو برای IT.', tasks: ['O02'] },
      { id: 'time', label: 'زمان کافی تا شروع', text: 'تاریخ شروع دست‌کم مهلت ترک کار (۲ تا ۳ ماه) به‌اضافهۀ زمان ویزا فاصله داشته باشد.', calc: true },
      { id: 'docs', label: 'مدارک خانواده آماده', text: 'گذرنامه‌ها حداقل ۱۸ ماه اعتبار؛ گواهی ازدواج و گواهی تولد فرزند با ترجمهۀ رسمی و تایید.', tasks: ['I02', 'I03'] }
    ],
    warnings: [
      'آلمان را از فهرست حذف نکنید، اما روی آن حساب باز نکنید: سفارت در تهران برای ویزای ملی کاری زمان‌بندی ندارد و صف TLScontact زمان اعلام‌شده ندارد.',
      'دورکاری از داخل ایران برای کارفرمای اروپایی مسیر اصلی نیست: تحریم‌های دوباره‌برگشتهۀ اتحادیهۀ اروپا و انتقال پول دو سد این مسیرند.',
      'هیچ چیز از کارفرمای فعلی یا قبلی (نام، آدرس، داده) در مطلب عمومی یا نمونه‌کار نمی‌آید. این قاعده بعد از استعفا هم پاینده است.'
    ],
    keep: [
      'قراردادها و الحاقیه‌های امضاشده',
      'فیش‌های حقوقی و گواهی بیمهۀ آخرین پنج سال',
      'گواهی اشتغال با عنوان شغلی و تاریخ‌ها',
      'توصیه‌نامهۀ کتبی از مدیر یا منابع انسانی',
      'گواهی‌ها و مدارک تحصیلی به‌همراه ترجمهۀ رسمی'
    ],
    letter: [
      'Subject: Resignation notice from [Your name]',
      '',
      'Dear [Manager],',
      '',
      'I am writing to formally resign from my position as [title] at [Company]. My last working day will be [date], in line with my notice period of [two / three] months.',
      '',
      'This was not an easy decision. I have valued [one specific thing: the team, the trust, what you built together], and I am grateful for the opportunities I have had here.',
      '',
      'Over the coming weeks I will make the handover as smooth as possible: [documentation, access transfer, introductions to the colleagues who take over my systems]. I am happy to help train my successor and to agree the handover plan with you this week.',
      '',
      'I will continue to treat all company information as confidential after my last day.',
      '',
      'Thank you for your support.',
      '',
      'Kind regards,',
      '[Name]'
    ].join('\n')
  },

  positioning: {
    en: 'Senior Security Engineer with 10 years in fintech: DevSecOps and application security, Splunk-based detection and response, and Kubernetes security. I build security into CI/CD and infrastructure, lead incident response, and run threat modelling and penetration test programmes.',
    fa: 'ده سال است در امنیت کار می‌کنم و پنج سال اخیر در fintech. امنیت را داخل CI/CD و زیرساخت ساخته‌ام، SIEM را تا مقیاس تولید رسانده‌ام و پاسخ به حادثه را رهبری کرده‌ام. دنبال نقش سینیور دست‌اندرکار در DevSecOps یا تشخیص و پاسخ هستم.',
    tip: 'این چهار جمله حدود ۳۰ ثانیه طول می‌کشد. بعد ساکت بمانید؛ بگذارید طرف مقابل بپرسد.'
  },

  portfolioLinks: { cloud: ['G05', 'G06'], scripting: ['G08'], portfolio: ['G02', 'G03'], terraform: ['G06'], edr: ['G07'], ai: ['G04'], german: [], cert: ['G09'] }
};
