# فاز ۶ — Golden Gate، GoldenBraid و مونتاژ مدولار Type IIS

## هدف‌های یادگیری

- توضیح فرق آنزیم Type IIS با آنزیم محدودکننده‌ای که در خود جایگاه شناسایی می‌بُرد
- طراحی توالی مرز و overhang برای آرایش یکتا
- یافتن جایگاه داخلی Type IIS و برنامه حذف یا انتخاب روش جایگزین
- تشخیص تفاوت Golden Gate، MoClo و GoldenBraid
- ارزیابی قطعه، backbone، کنترل، کلونی و توالی نهایی

## درس ۶٫۱ — منطق Type IIS

**پیش‌نیاز** — مفهوم انتهای چسبنده از فاز ۴ و نقشهٔ قطعه از فاز ۳.

**هدف قابل سنجش** — توضیح رابطهٔ جهت جایگاه شناسایی و محل برش.

آنزیم‌های Type IIS جایگاه شناسایی را می‌شناسند و در فاصله‌ای بیرون از آن برش می‌دهند. این ویژگی اجازه می‌دهد توالی مرز اتصال را طراح تعیین کند. اگر چهار نوکلئوتیدهای overhang برای قطعه‌ها به‌صورت یکتا انتخاب شوند، ترتیب و جهت اسمبلی مشخص می‌شود و جایگاه شناسایی می‌تواند از محصول نهایی حذف شود.

توالی شناسایی و محل برش دو مفهوم جدا هستند. در نقشه، هر دو را نشان دهید و برای هر قطعه بنویسید پس از برش چه انتهایی باقی می‌ماند. یک باز اشتباه در مرز، می‌تواند قطعه را وارونه کند، اتصال را مختل کند یا توالی نهایی را تغییر دهد.

**خودسنجی درس.** آنزیم نوع IIS بیرون توالی شناسایی می‌برد. این ویژگی چه چیزی را در نقشه قابل طراحی می‌کند؟

**پاسخ تشریحی.** توالی محل اتصال را می‌توان از توالی شناسایی مجزا تعریف کرد. جهت جایگاه و بقای آن در محصول را روی نقشه بررسی کنید.

**منابع همین درس**

- [Engler و همکاران، A one pot, one step, precision cloning method](https://doi.org/10.1371/journal.pone.0003647) برای مبنای Golden Gate.
- [NEB، Golden Gate Assembly Tool Tutorial](https://www.neb.com/en-gb/tools-and-resources/video-library/golden-gate-assembly-tool-tutorial) برای بازبینی نقشه و جایگاه داخلی.
- [NEB، Golden Gate Assembly Domestication Tutorial](https://www.neb.com/en-au/tools-and-resources/video-library/golden-gate-assembly-domestication-tutorial) برای مسئلهٔ جایگاه داخلی.
- [Potapov و همکاران، Comprehensive Profiling of Four Base Overhang Ligation Fidelity](https://doi.org/10.1021/acssynbio.8b00333) برای اثر توالی اتصال بر خطای جفت‌شدن.
- [Green و Sambrook، Molecular Cloning، ویرایش ۴، فصل ۳](https://www.cshlpress.com/pdf/sample/2013/MC4/MC4FM.pdf?tosbq7=cKntadQ) برای ردهٔ آنزیم‌های محدودکننده و محل برش.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۴](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای ردهٔ آنزیم‌های محدودکننده و محل برش.

## درس ۶٫۲ — طراحی اسمبلی

**پیش‌نیاز** — مفهوم انتهای چسبنده از فاز ۴ و نقشهٔ قطعه از فاز ۳ و اصطلاحات درس‌های قبلی همین فاز.

**هدف قابل سنجش** — شناسایی تعارض میان برچسب‌های دو مرز.

1. ابتدا توالی نهایی را بدون آنزیم طراحی کنید؛ مرزهای زیستی و چارچوب خوانش باید درست باشند.
2. قطعه‌ها را بر اساس ترتیب نهایی نام‌گذاری کنید و هر انتهای چپ/راست را جدا تعریف کنید.
3. برای هر اتصال، overhang یکتا و سازگار با استاندارد انتخاب کنید.
4. همه قطعه‌ها، backbone و درج را برای جایگاه‌های داخلی Type IIS اسکن کنید.
5. اگر جایگاه داخلی در قطعه هست، بررسی کنید حذف خاموش مجاز است؛ تغییر کدون را در سطح پروتئین، کدون‌سازی و نواحی تنظیمی بازبینی کنید.
6. محل آنزیم در پرایمر/قطعه را طوری طراحی کنید که جایگاه شناسایی بیرون قطعه نهایی بیفتد و overhang دلخواه ساخته شود.
7. نقشه و توالی محصول را پس از اسمبلی دوباره بسازید؛ نبود اسکار یا باقی‌ماندن مرز را از روی توالی بسنجید.
8. کنترل‌های مثبت/منفی و راهبرد کاهش backbone پس‌زمینه را از پروتکل استاندارد همان سامانه بردارید.

### انتخاب overhang

overhangها باید هم مکمل اتصال درست باشند و هم از اتصال اشتباه میان قطعه‌ها دوری کنند. در طراحی چند اتصال، تنها بررسی دو به دو کافی نیست؛ کل ماتریس سازگاری و احتمال اتصال ناخواسته را ارزیابی کنید. استانداردهایی مانند MoClo مجموعه قواعد خود را دارند؛ قواعد دو سامانه را بی‌بررسی با هم ترکیب نکنید.

**تمرین تغییر قید.** یک شکل کاغذی برای دو آرایش ماژول دارد. در طرح الف هر مرز برچسب نمادین متمایز دارد و جهت اتصال مشخص است. طرح ب همان برچسب را در دو مرز مستقل به کار می‌برد. اگر ترتیب هر ماژول بخشی از معیار قبولی باشد، آیا باند هم‌اندازه برای تأیید یکی از طرح‌ها کافی است؟ اگر برچسب مشترک قابل تغییر نباشد، چه تصمیمی می‌گیرید؟

**پاسخ تمرین.** در طرح الف نقشه یک مسیر مورد انتظار را مشخص می‌کند. در طرح ب وجود مسیر رقیب باید بررسی شود و باند هم‌اندازه نمی‌تواند ترتیب را ثابت کند. اگر معماری سازگار دیگری ترتیب را یکتا کند، حفظ Golden Gate موجه است. در غیر این صورت، Gibson با مرزهای یکتا و Gateway برای انتقال کاست کامل در صورت سازگاری مقصد بررسی می‌شوند. برای پذیرش، دادهٔ مستقل مرزهایی لازم است که ترتیب رقیب را از ترتیب مطلوب جدا کنند.

**خودسنجی درس.** دو مرز متفاوت در یک طرح با یک برچسب اتصال مشخص شده‌اند. پیامد چیست؟

**پاسخ تشریحی.** دو همسایهٔ رقیب برای همان انتها محتمل می‌شوند. سازگاری همهٔ مرزها را با ماتریس جفت‌ها بسنجید.

**منابع همین درس**

- [Desmond Nicholl، An Introduction to Genetic Engineering، ویرایش ۴، فصل ۸، بخش ۸٫۴٫۵](https://assets.cambridge.org/97810091/80597/toc/9781009180597_toc.pdf#page=4) برای Golden Gate و معماری Type IIS، صفحهٔ ۱۸۰ در نسخهٔ چاپی.

- [Engler و همکاران، A one pot, one step, precision cloning method](https://doi.org/10.1371/journal.pone.0003647) برای مبنای Golden Gate.
- [NEB، Golden Gate Assembly Tool Tutorial](https://www.neb.com/en-gb/tools-and-resources/video-library/golden-gate-assembly-tool-tutorial) برای بازبینی نقشه و جایگاه داخلی.
- [NEB، Golden Gate Assembly Domestication Tutorial](https://www.neb.com/en-au/tools-and-resources/video-library/golden-gate-assembly-domestication-tutorial) برای مسئلهٔ جایگاه داخلی.
- [Potapov و همکاران، Comprehensive Profiling of Four Base Overhang Ligation Fidelity](https://doi.org/10.1021/acssynbio.8b00333) برای اثر توالی اتصال بر خطای جفت‌شدن.
- [Green و Sambrook، Molecular Cloning، ویرایش ۴، فصل ۳](https://www.cshlpress.com/pdf/sample/2013/MC4/MC4FM.pdf?tosbq7=cKntadQ) برای زمینهٔ طراحی برش و بازسازی مرز.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۴](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای زمینهٔ طراحی برش و بازسازی مرز.

## درس ۶٫۳ — واکنش یک‌مرحله‌ای برش-لیگیشن

**پیش‌نیاز** — مفهوم انتهای چسبنده از فاز ۴ و نقشهٔ قطعه از فاز ۳ و اصطلاحات درس‌های قبلی همین فاز.

**هدف قابل سنجش** — تفسیر پس‌زمینه با مقایسهٔ نمونه و کنترل بدون درج.

Golden Gate اغلب آنزیم Type IIS و لیگاز را در چرخه‌هایی به‌کار می‌گیرد که برش و اتصال را جابه‌جا می‌کنند. در هر چرخه، قطعه‌های درست کنار هم قرار می‌گیرند و محصول مطلوب می‌تواند دیگر جایگاه شناسایی را نداشته باشد. فرکانس/دما/مدت چرخه، غلظت و نسبت قطعه‌ها با آنزیم و کیت وابسته است؛ نسخه روش را از سازنده یا مقاله استاندارد همان سامانه بگیرید. مقدارهای یک کیت را به محصول دیگر منتقل نکنید.

### کنترل‌ها

- کنترل backbone بدون درج برای برآورد کلونی پس‌زمینه
- کنترل مثبت استاندارد برای بررسی کارکرد واکنش/سلول
- کنترل‌های جداگانه طبق استاندارد اسمبلی برای رد ورود قطعه نادرست
- آزمون هویت کلونی شامل ترتیب/اندازه و سپس توالی‌یابی اتصال‌ها

**خودسنجی درس.** کنترل بدون درج به اندازهٔ نمونه کلونی دارد. چه نتیجه می‌گیرید؟

**پاسخ تشریحی.** پس‌زمینه بالاست و تعداد کلونی معیار خوبی برای تفکیک نمونه از کنترل نیست. بررسی هویت نامزد و وضعیت کنترل‌ها لازم است.

**منابع همین درس**

- [Engler و همکاران، A one pot, one step, precision cloning method](https://doi.org/10.1371/journal.pone.0003647) برای مبنای Golden Gate.
- [Sarrion-Perdigones و همکاران، GoldenBraid](https://doi.org/10.1371/journal.pone.0021622) برای استانداردسازی ماژول.
- [NEB، Golden Gate Assembly Tool Tutorial](https://www.neb.com/en-gb/tools-and-resources/video-library/golden-gate-assembly-tool-tutorial) برای بازبینی نقشه و جایگاه داخلی.
- [Potapov و همکاران، Comprehensive Profiling of Four Base Overhang Ligation Fidelity](https://doi.org/10.1021/acssynbio.8b00333) برای اثر توالی اتصال بر خطای جفت‌شدن.
- [Green و Sambrook، Molecular Cloning، ویرایش ۴، فصل ۳](https://www.cshlpress.com/pdf/sample/2013/MC4/MC4FM.pdf?tosbq7=cKntadQ) برای برش، اتصال و نقش کنترل‌ها.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۴](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای برش، اتصال و نقش کنترل‌ها.
- [NEB، Golden Gate Assembly Workflow](https://www.youtube.com/watch?v=EpHeu44hitI) برای منطق مونتاژ جهت‌دار چندقطعه‌ای.

## درس ۶٫۴ — MoClo و GoldenBraid

**پیش‌نیاز** — مفهوم انتهای چسبنده از فاز ۴ و نقشهٔ قطعه از فاز ۳ و اصطلاحات درس‌های قبلی همین فاز.

**هدف قابل سنجش** — مقایسهٔ زبان طراحی و سطح قطعات در MoClo و GoldenBraid.

**MoClo** (modular cloning) اجزای استاندارد را در سطح‌های سلسله‌مراتبی مونتاژ می‌کند. قطعه‌ها در سطح پایه تعریف می‌شوند، سپس در واحدهای عملکردی و سازه‌های بزرگ‌تر کنار هم می‌آیند. مرزهای استاندارد اجازه می‌دهند توالی قطعه از یک سازه به سازه دیگر منتقل شود.

**GoldenBraid** نیز سامانه سلسله‌مراتبی برای مونتاژ قطعه‌های تنظیمی/کدکننده است و چرخه‌های مونتاژ را با استانداردهای مرزی مشخص سازمان می‌دهد. تفاوت معماری سطح‌ها، جهت درج و قطعه‌های قابل مبادله را باید از نسخه استاندارد و مقاله اصلی بگیرید. «مدولار» فقط به معنی کنار هم گذاشتن چند قطعه نیست؛ هر قطعه باید تعریف، مرز، توالی و کاربرد قابل ردیابی داشته باشد.

**خودسنجی درس.** دو قطعه هر دو «مدولار» نام دارند. آیا در یک سطح MoClo قابل استفاده‌اند؟

**پاسخ تشریحی.** سطح، جایگاه‌ها، نحو انتها و backbone را با استاندارد و نسخه تطبیق دهید؛ نام مشترک مدرک سازگاری نیست.

**منابع همین درس**

- [Sarrion-Perdigones و همکاران، GoldenBraid](https://doi.org/10.1371/journal.pone.0021622) برای استانداردسازی ماژول.
- [Sarrion-Perdigones و همکاران، GoldenBraid 2.0](https://doi.org/10.1104/pp.113.217661) برای نسخهٔ توسعه‌یافتهٔ استاندارد.
- [Green و Sambrook، Molecular Cloning، ویرایش ۴، فصل ۳](https://www.cshlpress.com/pdf/sample/2013/MC4/MC4FM.pdf?tosbq7=cKntadQ) برای زمینهٔ آنزیمی مونتاژ مدولار.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۴](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای زمینهٔ آنزیمی مونتاژ مدولار.
- [NEB، Golden Gate Assembly Workflow](https://www.youtube.com/watch?v=EpHeu44hitI) برای منطق مونتاژ جهت‌دار چندقطعه‌ای.
- [NEB، Golden Gate Assembly Tool Tutorial](https://www.neb.com/en-gb/tools-and-resources/video-library/golden-gate-assembly-tool-tutorial) برای بازبینی مرزها و جایگاه‌های داخلی در طراحی مدل.

## درس ۶٫۵ — عیب‌یابی

**پیش‌نیاز** — مفهوم انتهای چسبنده از فاز ۴ و نقشهٔ قطعه از فاز ۳ و اصطلاحات درس‌های قبلی همین فاز.

**هدف قابل سنجش** — تصمیم پذیرش یا رد یک نامزد از روی دادهٔ مرز.

| مشاهده | علت‌های محتمل | گام بعد |
|---|---|---|
| کلونی کم یا هیچ | کیفیت قطعه، جایگاه داخلی، طراحی overhang، آنزیم/لیگاز یا سلول | کنترل مثبت را بررسی کنید؛ توالی مرز و راهنمای محصول را بازبینی کنید |
| کلونی زیاد در کنترل backbone | backbone هضم‌نشده، خوداتصال یا کاهش ناکافی پس‌زمینه | نقشه برش، کنترل backbone و مرحله پاک‌سازی را بسنجید |
| درج اشتباه یا وارونه | overhang تکراری، نام‌گذاری قطعه نادرست یا مخلوط‌شدن قطعات | طراحی کل ماتریس overhang و برچسب نمونه را بازبینی کنید |
| باند درست ولی توالی نادرست | جهش PCR یا خطای اتصال با اندازه مشابه | توالی‌یابی همه مرزها و قطعه‌های تقویت‌شده |
| شکست پس از چند قطعه | پیچیدگی، قطعه نامتوازن یا ترتیب نامناسب | مونتاژ را به سطح‌های کوچک‌تر تقسیم و کنترل هر سطح را مستقل کنید |

**خودسنجی درس.** غربالگری اندازهٔ درست و خوانش مرز راست یک باز اضافه نشان می‌دهد. نتیجه چیست؟

**پاسخ تشریحی.** نامزد از معیار دقیق مرز رد می‌شود مگر دادهٔ خوانش در بررسی مستقل نامعتبر تشخیص داده شود. باند اندازهٔ درست اختلاف یک باز را حل نمی‌کند.

**منابع همین درس**

- [Engler و همکاران، A one pot, one step, precision cloning method](https://doi.org/10.1371/journal.pone.0003647) برای مبنای Golden Gate.
- [NEB، Golden Gate Assembly Domestication Tutorial](https://www.neb.com/en-au/tools-and-resources/video-library/golden-gate-assembly-domestication-tutorial) برای مسئلهٔ جایگاه داخلی.
- [Addgene، Diagnostic Restriction Digest](https://youtu.be/3esTzddSgX8) برای مشاهدهٔ مسیر غربالگری.
- [Potapov و همکاران، Comprehensive Profiling of Four Base Overhang Ligation Fidelity](https://doi.org/10.1021/acssynbio.8b00333) برای اثر توالی اتصال بر خطای جفت‌شدن.
- [Green و Sambrook، Molecular Cloning، ویرایش ۴، فصل ۳](https://www.cshlpress.com/pdf/sample/2013/MC4/MC4FM.pdf?tosbq7=cKntadQ) برای پیش‌بینی خطا و الگوی حاصل.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۴](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای پیش‌بینی خطا و الگوی حاصل.

## تمرین‌ها و پاسخ

### تمرین ۱
چرا جایگاه Type IIS باید در محصول نهایی بررسی شود، حتی اگر از نقشه والد حذف می‌شود؟

**پاسخ:** چون پرایمر ممکن است جایگاه و overhang را غلط قرار داده باشد یا توالی بعد از مونتاژ مرز ناخواسته داشته باشد. نقشه والد پاسخ نمی‌دهد؛ توالی محصول محاسبه و بعد نمونه واقعی تأیید می‌شود.

### تمرین ۲
دو قطعه در طراحی، overhang یکسانی برای اتصال دارند، اما باید در دو نقطه متفاوت وارد شوند. خطر چیست؟

**پاسخ:** اتصال جایگزین یا جابه‌جایی قطعه‌ها ممکن است. overhangها را بر اساس کل واکنش یکتا کنید یا اسمبلی را به مراحل استاندارد کوچک‌تر بخش کنید.

### تمرین ۳
پروتکل یک سامانه MoClo را یافته‌اید و قصد دارید آن را برای GoldenBraid به‌کار ببرید. چه چیزی را پیش از کار بررسی می‌کنید؟

**پاسخ:** قواعد قطعه، جایگاه‌های آنزیمی، overhangها، سطح مونتاژ، backbone و نرم‌افزار/استاندارد نسخه منتخب. نام مشابه روش‌ها دلیل سازگاری خودکار نیست.

## پرسش‌وپاسخ

**آیا همه آنزیم‌های Type IIS برای هر طراحی Golden Gate یکسان‌اند؟**  
خیر. جایگاه شناسایی، فاصله برش، برش‌پذیری، بافر و چرخه باید از آنزیم و استاندارد منتخب گرفته شود.

**آیا جهش خاموش همیشه بی‌اثر است؟**  
خیر. ممکن است کدون‌سازی، ساختار RNA، جایگاه تنظیمی یا کارکرد بیان را تغییر دهد؛ بازبینی فقط در سطح پروتئین کافی نیست.

### پیوند به انتخاب روش و پروندهٔ تمرین

[ماتریس و سه مثال فاز ۱](phase-01-design.md) را برای مقایسه با Gateway مرور کنید. در [پروندهٔ نرم‌افزاری آموزشی](../SOFTWARE.md) می‌توانید ترتیب قطعه‌ها و وضعیت تأیید هر مرز را روی دادهٔ شبیه‌سازی‌شده بررسی کنید.

## منابع و رسانه

- Engler C, Kandzia R, Marillonnet S. *PLoS ONE* (2008). [DOI: 10.1371/journal.pone.0003647](https://doi.org/10.1371/journal.pone.0003647)
- [Addgene: Golden Gate & MoClo overview](https://www.addgene.org/mol-bio-reference/cloning/)
- [NEB: DNA Assembly and Cloning](https://www.neb.com/en-us/tools-and-resources/feature-articles/dna-assembly-and-cloning)

- [NEB، Golden Gate Assembly Tool Tutorial](https://www.neb.com/en-gb/tools-and-resources/video-library/golden-gate-assembly-tool-tutorial) — بازبینی جایگاه داخلی و خروجی نقشه.
- [NEB، Golden Gate Assembly Domestication Tutorial](https://www.neb.com/en-au/tools-and-resources/video-library/golden-gate-assembly-domestication-tutorial) — اثر جایگاه داخلی بر انتخاب معماری.
