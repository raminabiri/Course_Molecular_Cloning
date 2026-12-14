# فاز ۱۳ — ویرایش ژنوم، RNAi و جهش‌زایی

## مرز آموزشی

این فاز سازوکار و منطق طراحی/اعتبارسنجی را آموزش می‌دهد، نه دستور اجرای تغییر ژنتیکی در هدف بیماری‌زا یا کاربرد آسیب‌زا. تمرین‌ها باید روی سازه‌های آموزشی کم‌خطر و با تأیید مسئول ایمنی انجام شوند.

## درس ۱۳٫۱ — CRISPR/Cas9 و ترمیم DNA

**پیش‌نیاز** — مفهوم ژنوتیپ و فنوتیپ و حدود تأیید در فاز ۹.

**هدف قابل سنجش** — تفکیک تغییر ژنوتیپ و فنوتیپ در تفسیر دادهٔ فرضی.

Cas9 به راهنمای RNA و PAM سازگار نیاز دارد تا محل هدف را بشناسد و برش ایجاد کند. پاسخ سلول می‌تواند از NHEJ یا HDR بگذرد:

- **NHEJ:** ترمیم انتهای شکسته بدون الگوی donor؛ گاهی indel ایجاد می‌کند، اما حاصل دقیق و یکسان تضمین نمی‌شود.
- **HDR:** به‌کارگیری الگوی donor برای تغییر تعریف‌شده؛ بازده و نتیجه به سلول، چرخه و طراحی donor وابسته است.
- **Knockout:** از دست‌دادن کارکرد ژن باید با genotype و phenotype تایید شود.
- **Knock-in:** درج/تغییر هدفمند باید در دو سوی اتصال و در سطح کارکرد بررسی شود.

ویرایش DNA را با نمایش guide plasmid یا حضور marker یکی نگیرید. کنترل non-targeting، کنترل مثبت بی‌خطر، ارزیابی بقا، توالی‌یابی جایگاه و آزمون کارکرد لازم‌اند.

**تمرین و دادهٔ فرضی.** در پروندهٔ A، تغییر توالی در بازهٔ بررسی‌شده ثبت شده و سنجهٔ فنوتیپ هم‌سطح شاهد است. در B، سنجه از شاهد فاصله دارد و خوانش توالی نامعتبر است. ادعای مجاز هر پرونده چیست؟

**پاسخ تمرین.** در A تغییر ژنوتیپ در بازهٔ خوانده‌شده ثبت شده و تغییر فنوتیپ در این سنجه مشاهده نشده است. در B تفاوت فنوتیپ ثبت شده و هویت تغییر ژنتیکی نامعلوم است.

**خودسنجی درس.** در دادهٔ ساختگی فنوتیپ تغییر کرده ولی ژنوتیپ ثبت نشده است. کدام ادعا مجاز است؟

**پاسخ تشریحی.** تغییر فنوتیپ مشاهده شده است. نوع تغییر ژنتیکی برای نسبت‌دادن علت به دادهٔ مستقل نیاز دارد.

**منابع همین درس**

- [Addgene، CRISPR Guide](https://www.addgene.org/guides/crispr/) برای مقایسهٔ مفهومی سامانه‌ها.
- [iBiology، Jennifer Doudna: Genome Engineering with CRISPR-Cas9](https://www.ibiology.org/genetics-and-gene-regulation/crispr-cas9/) برای درک مفهومی منشأ و سازوکار.
- [iBiology و Science Communication Lab، Good Chemistry](https://www.ibiology.org/genetics-and-gene-regulation/doudna-charpentier-nobel-prize-crispr/) برای زمینهٔ کشف و خواندن روایت یک مطالعهٔ بنیادی. در پاسخ تمرین، روایت سازوکار را از شواهد تغییر ژنوتیپ و فنوتیپ در هر نمونه جدا کنید.
- [Desmond Nicholl، An Introduction to Genetic Engineering، ویرایش ۴، فصل ۱۲](https://www.cambridge.org/highereducation/books/an-introduction-to-genetic-engineering/2A7AAFE7AFAFD680E7CE19F1697CB29D/genome-editing/7F955056F14B9D8534BEB2A6E87CCB57) برای مقایسهٔ مفهومی نوکلئازهای هدفمند و نسل‌های ویرایش.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۱۶](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای معرفی ویرایش با نوکلئاز برنامه‌پذیر.
- [Jinek و همکاران، A Programmable Dual-RNA-Guided DNA Endonuclease](https://doi.org/10.1126/science.1225829) برای پیشینهٔ سازوکار Cas9.
- [Hsu، Lander و Zhang، Development and Applications of CRISPR-Cas9](https://doi.org/10.1016/j.cell.2014.05.010) برای رده‌بندی مفهومی مسیرهای نتیجه و محدودیت ادعا.

## درس ۱۳٫۲ — CRISPRi و CRISPRa

**پیش‌نیاز** — مفهوم ژنوتیپ و فنوتیپ و حدود تأیید در فاز ۹ و اصطلاحات درس‌های قبلی همین فاز.

**هدف قابل سنجش** — مقایسهٔ تنظیم افزایشی و کاهشی با تغییر توالی.

CRISPRi از سامانه غیربرشی یا مهارشده برای کاهش رونویسی هدف بهره می‌برد؛ CRISPRa فعال‌سازی رونویسی را با domainهای فعال‌کننده دنبال می‌کند. این سامانه‌ها بیان را تنظیم می‌کنند و هدف آن‌ها تغییر توالی DNA نیست. جایگاه guide نسبت به promoter/TSS، نوع سلول، سامانه fusion، کنترل بیان و سنجه RNA/protein باید ارزیابی شوند.

**تمرین و دادهٔ فرضی.** در دو پروندهٔ آموزشی، توالی خوانده‌شده با مرجع منطبق است. سیگنال شاهد ۱۰ واحد، A برابر ۴ و B برابر ۲۳ است. داده‌ها با چه نوع تغییر بیان سازگارند؟

**پاسخ تمرین.** A با تنظیم کاهشی و B با تنظیم افزایشی سازگارند. این الگو به‌تنهایی سازوکار را تعیین نمی‌کند. توالی فقط در بازهٔ خوانده‌شده ارزیابی شده است.

**خودسنجی درس.** سیگنال بیان کاهش یافته، اما توالی هدف تغییر نکرده است. این داده با چه توضیح مفهومی سازگار است؟

**پاسخ تشریحی.** با تنظیم کاهشی بیان سازگار است. نوع سازوکار به کنترل‌ها و دادهٔ مستقل بستگی دارد.

**منابع همین درس**

- [Addgene، CRISPR Guide](https://www.addgene.org/guides/crispr/) برای مقایسهٔ مفهومی سامانه‌ها.
- [Desmond Nicholl، An Introduction to Genetic Engineering، ویرایش ۴، فصل ۱۲](https://www.cambridge.org/highereducation/books/an-introduction-to-genetic-engineering/2A7AAFE7AFAFD680E7CE19F1697CB29D/genome-editing/7F955056F14B9D8534BEB2A6E87CCB57) برای مقایسهٔ مفهومی نوکلئازهای هدفمند و نسل‌های ویرایش.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۱۱](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای جداسازی سنجهٔ بیان از تغییر ژنوتیپ.
- [Qi و همکاران، Repurposing CRISPR for Sequence-Specific Control of Gene Expression](https://doi.org/10.1016/j.cell.2013.02.022) برای منطق سرکوب رونویسی با Cas9 غیربرشی.
- [Using CRISPR to Understand and Manipulate Gene Regulation](https://pubmed.ncbi.nlm.nih.gov/33913466/) برای مقایسهٔ مفهومی مهار و فعال‌سازی.
- [Jonathan Weissman، Turning Genes On and Off with CRISPRa and CRISPRi](https://vimeo.com/157663934) برای مقایسهٔ مفهومی افزایش و کاهش بیان. در مثال همین درس، کاهش یا افزایش بیان را جدا از نتیجهٔ خوانش توالی گزارش کنید.
- [صفحهٔ سخنرانی Weissman در IGI](https://innovativegenomics.org/multimedia-library/weissman-on-turning-genes-on-and-off-with-crispra-and-crispri-at-wme16/) برای معرفی رسمی و پیوند جایگزین پخش.
- [CRISPRi and CRISPRa](https://www.youtube.com/watch?v=bRlQcIAtThk) برای مرور تفاوت مهار و فعال‌سازی رونویسی.

## درس ۱۳٫۳ — Base editing و Prime editing

**پیش‌نیاز** — مفهوم ژنوتیپ و فنوتیپ و حدود تأیید در فاز ۹ و اصطلاحات درس‌های قبلی همین فاز.

**هدف قابل سنجش** — تفکیک خروجی‌های پیش‌بینی‌شدهٔ Base و Prime در سطح مفهومی.

- **Base editing:** تغییر شیمیایی نوع مشخصی از بازها در پنجره ویرایش؛ محدودیت دامنه تغییر، bystander edits و وابستگی به زمینه توالی دارد.
- **Prime editing:** سامانه راهنمایی‌شده با RNA و reverse transcriptase برای جایگزینی/درج/حذف‌های تعریف‌شده؛ طراحی pegRNA و کارایی به جایگاه و سلول وابسته است.

هر دو باید با توالی‌یابی هدف، بررسی تغییرهای جانبی و آزمون فنوتیپی ارزیابی شوند. ادعای «ویرایش دقیق» تنها بر پایه نوع سامانه کافی نیست.

**تمرین و دادهٔ فرضی.** در پروندهٔ X فقط یک جایگزینی دیده شده است. در Y یک درج کوتاه دقیق و یک جایگزینی همراه آن دیده شده‌اند. با تکیه بر نوع خروجی و بدون اطلاعات روش، چه می‌توان گفت؟

**پاسخ تمرین.** X نتیجهٔ یک جایگزینی را نشان می‌دهد و نام روش از شکل خروجی معلوم نمی‌شود. نتیجهٔ Y با دامنهٔ خروجی‌های مفهومی Prime editing سازگار است. تعیین روش اجراشده به رکورد روش و دادهٔ مستقل نیاز دارد.

**خودسنجی درس.** در یک سؤال نظری، یک باز تغییر کرده اما هیچ اطلاعاتی از روش ندارید. آیا Base یا Prime قابل تشخیص است؟

**پاسخ تشریحی.** خیر. نتیجهٔ نهایی بدون مشخصات روش و شواهد زمینه اجازهٔ استنباط سازوکار نمی‌دهد.

**منابع همین درس**

- [Addgene، CRISPR Guide](https://www.addgene.org/guides/crispr/) برای مقایسهٔ مفهومی سامانه‌ها.
- [Desmond Nicholl، An Introduction to Genetic Engineering، ویرایش ۴، فصل ۱۲](https://www.cambridge.org/highereducation/books/an-introduction-to-genetic-engineering/2A7AAFE7AFAFD680E7CE19F1697CB29D/genome-editing/7F955056F14B9D8534BEB2A6E87CCB57) برای مقایسهٔ مفهومی نوکلئازهای هدفمند و نسل‌های ویرایش.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۱۶](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای زمینهٔ تفاوت تغییر باز و برش.
- [Komor و همکاران، Programmable Editing of a Target Base](https://pubmed.ncbi.nlm.nih.gov/27096365/) برای تفاوت مفهومی تغییر باز و شکست دورشته‌ای.
- [Anzalone و همکاران، Search-and-Replace Genome Editing](https://pubmed.ncbi.nlm.nih.gov/31634902/) برای تمایز رونوشت الگو در Prime از تبدیل مستقیم باز.
- [Broad Institute، Base Editing and Prime Editing: Precise Chemistry](https://www.broadinstitute.org/videos/base-editing-and-prime-editing-precise-chemistry-genome-without-double-strand-dna-breaks) برای مقایسهٔ مفهومی دو روش. پس از مشاهده، سازگاری مفهومی یک خروجی با یک روش را از شناسایی قطعی روش اجراشده جدا توضیح دهید.
- [David Liu در TED، Can We Cure Genetic Diseases by Rewriting DNA?](https://www.youtube.com/watch?v=ONs9FCY74p0) برای زمینهٔ علمی و ترجمهٔ درمانی ویرایش باز.

## درس ۱۳٫۴ — TALEN و ZFN

**پیش‌نیاز** — مفهوم ژنوتیپ و فنوتیپ و حدود تأیید در فاز ۹ و اصطلاحات درس‌های قبلی همین فاز.

**هدف قابل سنجش** — برچسب‌گذاری دامنهٔ شناسایی و اثرگذار در نمودار.

TALEN و zinc finger nuclease پروتئین‌های اتصال‌دهنده DNA را با nuclease ترکیب می‌کنند. طراحی هر هدف به شناخت قواعد اتصال، dimerization و اختصاصیت نیاز دارد. آن‌ها در مقایسه با CRISPR پیچیدگی ساخت متفاوت دارند، اما اختصاصیت و off-target همچنان نیازمند بررسی است.

**تمرین و دادهٔ فرضی.** در دو نمودار مفهومی، یکی دامنهٔ تشخیص وابسته به تکرارهای TALE و دیگری دامنه‌های انگشت روی را نشان می‌دهد. هر دو یک بخش جدا با برچسب اثر بر DNA دارند. نام خانواده و وظیفهٔ دو بخش را بنویسید.

**پاسخ تمرین.** اولی TALEN و دومی ZFN است. بخش تشخیص با شناسایی هدف مرتبط است و بخش اثرگذار عمل روی DNA را در مدل نشان می‌دهد. نمودار برای استنباط نتیجهٔ واقعی کافی نیست.

**خودسنجی درس.** نام TALEN روی نمودار دیده می‌شود. کدام بخش مفهوم را توضیح می‌دهد؟

**پاسخ تشریحی.** تمایز دامنهٔ تشخیص هدف و دامنهٔ اثرگذار را روی نمودار مفهومی مشخص کنید.

**منابع همین درس**

- [Addgene، CRISPR Guide](https://www.addgene.org/guides/crispr/) برای مقایسهٔ مفهومی سامانه‌ها.
- [Desmond Nicholl، An Introduction to Genetic Engineering، ویرایش ۴، فصل ۱۲](https://www.cambridge.org/highereducation/books/an-introduction-to-genetic-engineering/2A7AAFE7AFAFD680E7CE19F1697CB29D/genome-editing/7F955056F14B9D8534BEB2A6E87CCB57) برای مقایسهٔ مفهومی نوکلئازهای هدفمند و نسل‌های ویرایش.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۱۶](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای زمینهٔ نوکلئاز برنامه‌پذیر.
- [Wood و همکاران، Targeted Genome Editing across Species Using ZFNs and TALENs](https://pubmed.ncbi.nlm.nih.gov/21700836/) برای مقایسهٔ دو خانواده در مطالعهٔ بنیادی.
- [Hsu، Lander و Zhang، Development and Applications of CRISPR-Cas9](https://doi.org/10.1016/j.cell.2014.05.010) برای رده‌بندی مفهومی مسیرهای نتیجه و محدودیت ادعا.
- [Harrison Ngue، But What Is CRISPR-Cas9?](https://www.youtube.com/watch?v=ANehpGhbuF4) برای نمایش مفهومی تاریخچهٔ ZFN، TALEN و Cas9. در مقایسهٔ تاریخی، بخش تشخیص و بخش اثرگذار را روی دو نمودار کاغذی درس نام‌گذاری کنید.
- [iBiology، Jennifer Doudna: Genome Engineering with CRISPR-Cas9](https://www.ibiology.org/genetics-and-gene-regulation/crispr-cas9/) برای مقایسهٔ تاریخی سامانه‌های هدف‌گیری.

## درس ۱۳٫۵ — RNA interference: siRNA و shRNA

**پیش‌نیاز** — مفهوم ژنوتیپ و فنوتیپ و حدود تأیید در فاز ۹ و اصطلاحات درس‌های قبلی همین فاز.

**هدف قابل سنجش** — تفسیر کاهش RNA همراه با محدودیت ادعا.

RNAi بیان RNA هدف را پس از رونویسی کاهش می‌دهد؛ توالی هدف به RNAهای کوتاه راهنما می‌رسد و با ماشین سلولی به mRNA مکمل هدایت می‌شود. **siRNA** اغلب به‌صورت RNA کوتاه وارد می‌شود؛ **shRNA** از سازه DNA رونویسی می‌شود و hairpin RNA می‌سازد. knockdown با knockout یکی نیست: ژن ممکن است باقی باشد و کاهش ناقص/موقت رخ دهد.

برای تفسیر، چند راهنمای مستقل، کنترل non-targeting، کنترل rescue و اندازه‌گیری RNA و پروتئین لازم‌اند. اثر خارج از هدف می‌تواند phenotype مشابه بسازد.

**تمرین و دادهٔ فرضی.** در دادهٔ فرضی، RNA نمونه کاهش یافته ولی سطح پروتئین در زمان اندازه‌گیری نزدیک شاهد است. دادهٔ توالی وجود ندارد. چه چیزی می‌توان گزارش کرد؟

**پاسخ تمرین.** کاهش RNA در همان سنجه گزارش می‌شود. کاهش پروتئین در زمان آزموده‌شده پشتیبانی نشده و وضعیت ژنوتیپ نامعلوم است.

**خودسنجی درس.** مقدار RNA کم شده است. آیا حذف ژن اثبات می‌شود؟

**پاسخ تشریحی.** خیر. کاهش RNA می‌تواند با تنظیم بیان سازگار باشد؛ ادعای حذف نیاز به دادهٔ ژنوتیپ دارد.

**منابع همین درس**

- [Addgene، CRISPR Guide](https://www.addgene.org/guides/crispr/) برای مقایسهٔ مفهومی سامانه‌ها.
- [Green و Sambrook، Molecular Cloning، ویرایش ۴، فصل ۱۸](https://www.cshlpress.com/pdf/sample/2013/MC4/MC4FM.pdf?tosbq7=cKntadQ) برای مبنای RNAi و تمایز دادهٔ RNA از ژنوتیپ.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۱۶](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای زمینهٔ مهار بیان با RNA.
- [Fire و همکاران، Potent and Specific Genetic Interference by Double-Stranded RNA](https://doi.org/10.1038/35888) برای پایهٔ تجربی تمایز خاموشی بیان از تغییر DNA.
- [Fire، Gene Silencing by Double-Stranded RNA](https://pubmed.ncbi.nlm.nih.gov/17722137/) برای تفسیر مفهومی داده‌های RNAi.
- [Silencing Genes: The Fascinating Mechanism of RNA Interference](https://www.youtube.com/watch?v=cL-IZnpY6Qg) برای نمایش مفهومی خاموشی ژن. در دادهٔ فرضی، کاهش RNA را از تغییر ژنوتیپ و تغییر پروتئین جدا گزارش کنید.
- [UMass Chan Medical School، What Is RNAi?](https://www.umassmed.edu/rti/biology/rna/how-rnai-works/) برای فیلم آموزشی نقش RNA در تنظیم بیان.

## درس ۱۳٫۶ — جهش‌زایی و تکامل هدایت‌شده

**پیش‌نیاز** — مفهوم ژنوتیپ و فنوتیپ و حدود تأیید در فاز ۹ و اصطلاحات درس‌های قبلی همین فاز.

**هدف قابل سنجش** — تشخیص فرق نامزد غربالگری و صفت تأییدشده.

- **Site-directed mutagenesis:** تغییر مشخص، با پرایمر/روش طراحی‌شده؛ توالی ناحیه باید تأیید شود.
- **Saturation mutagenesis:** بررسی دامنه‌ای از جایگزینی‌ها در یک یا چند جایگاه؛ اندازه نظری و پوشش تعیین‌کننده است.
- **Random mutagenesis:** تولید تغییرهای نامعین؛ توزیع تغییر و سوگیری روش باید اندازه‌گیری شود.
- **Directed evolution:** چرخه تنوع‌سازی، نمایش/آزمون و انتخاب برای بهبود ویژگی تعریف‌شده؛ معیار انتخاب و اندازه کتابخانه باید از پیش ثبت شود.
- **Gene replacement/silencing:** باید میان حذف، جایگزینی، مهار رونویسی و کاهش RNA تمایز گذاشت.

پس از هر دور انتخاب، توالی و فنوتیپ برگزیده را مستقل بررسی کنید؛ افزایش خروجی در یک آزمون ممکن است از رشد سریع‌تر یا سوگیری کتابخانه بیاید.

**تمرین و دادهٔ فرضی.** از هشت نامزد یک بازی رنگی، سه نامزد در دور اول آستانه را رد کردند. در سه تکرار مستقل، فقط یک نامزد هر سه بار معیار را پاس کرد. دو شمارش را جداگانه گزارش کنید.

**پاسخ تمرین.** سه نامزد غربالگری اولیه و یک نامزد تکرارپذیر در محدودهٔ همین آزمون گزارش می‌شوند. انتساب علت به تغییر ژنتیکی به شواهد مستقل نیاز دارد.

**خودسنجی درس.** صفت مطلوب پس از غربالگری مشاهده شد ولی در تکرار مستقل برگشت. گزارش چگونه اصلاح می‌شود؟

**پاسخ تشریحی.** آن را نامزد اولیه‌ای بنامید که تأیید مستقل نشده است و تفاوت شرایط و زمینه را ثبت کنید.

**منابع همین درس**

- [WHO، Laboratory Biosafety Manual، ویرایش ۴](https://www.who.int/publications/i/item/9789240011311) برای ارزیابی خطر و قواعد پایه.
- [Green و Sambrook، Molecular Cloning، ویرایش ۴، فصل ۱۴](https://www.cshlpress.com/pdf/sample/2013/MC4/MC4FM.pdf?tosbq7=cKntadQ) برای تمایز مفهومی تنوع و جهش‌زایی.
- [Brown، Gene Cloning and DNA Analysis، ویرایش ۸، فصل ۱۱](https://www.wiley.com/en-us/shop/general-introductory-life-sciences/gene-cloning-and-dna-analysis-an-introduction-8th-edition-p-9781119640677) برای تفکیک سنجهٔ عملکرد از تأیید تغییر.
- [Nobel Prize، Frances Arnold: Innovation by Evolution](https://www.youtube.com/watch?v=6hOZ5e0g9Uo) برای مقایسهٔ انتخاب و غربالگری با مثال آنزیم صنعتی. با استفاده از مثال تاریخی، سه نامزد اولیه را از نامزد تکرارپذیرِ تمرین جدا کنید و مخرج هر شمارش را بنویسید.
- [Chen و Arnold، Random Mutagenesis to Enhance the Activity of Subtilisin](https://pubmed.ncbi.nlm.nih.gov/18600995/) برای نمونهٔ تفسیر کارکرد آنزیم صنعتی پس از غربالگری.
- [Chen و همکاران، Enzyme Engineering for Nonaqueous Solvents](https://doi.org/10.1038/nbt1191-1073) برای مقایسهٔ انتخاب بر اساس معیار عملکرد تعریف‌شده.
- [Nobel Prize، Gregory Winter: Harnessing Evolution to Make Medicines](https://www.youtube.com/watch?v=kV8BXi3aRsI) برای تمایز تنوع اولیه، گزینش و تأیید کارکرد در یک مثال تاریخی.

## درس ۱۳٫۷ — Off-target و اعتبارسنجی

**پیش‌نیاز** — مفهوم ژنوتیپ و فنوتیپ و حدود تأیید در فاز ۹ و اصطلاحات درس‌های قبلی همین فاز.

**هدف قابل سنجش** — تعیین دامنهٔ ادعا برای دادهٔ خارج از هدف.

ارزیابی off-target چند لایه دارد: پیش‌بینی توالی‌محور، آزمون جایگاه‌های نامزد، توالی‌یابی هدفمند، کنترل‌های ژنتیکی و مقایسه فنوتیپی. هر روش محدودیت حساسیت دارد. راهنمای غیرهدف، کنترل بدون nuclease، کنترل rescue و تکرار زیستی به جداسازی اثر کمک می‌کنند. داده خام، reference genome و نسخه ابزار را ثبت کنید.

**تمرین و دادهٔ فرضی.** در جدول فرضی، ۲۰ جایگاه نامزد فهرست شده‌اند. ۱۵ جایگاه دادهٔ معتبر و بدون تغییر، دو جایگاه دادهٔ نامطمئن و سه جایگاه بدون داده‌اند. نتیجه را با مخرج درست بیان کنید.

**پاسخ تمرین.** در ۱۵ جایگاه معتبر از ۲۰ جایگاه فهرست‌شده، در حد تشخیص سنجه تغییری مشاهده نشد. دو جایگاه نامطمئن و سه جایگاه سنجیده‌نشده‌اند. دامنهٔ این نتیجه به همین جایگاه‌ها محدود است.

**خودسنجی درس.** گزارش می‌گوید «در سه جایگاه بررسی‌شده تغییری دیده نشد». ادعای مجاز چیست؟

**پاسخ تشریحی.** عدم مشاهده در همان سه جایگاه، با حد تشخیص همان سنجه. نتیجه به همهٔ ژنوم تعمیم ندارد.

**منابع همین درس**

- [Addgene، CRISPR Guide](https://www.addgene.org/guides/crispr/) برای مقایسهٔ مفهومی سامانه‌ها.
- [WHO، Laboratory Biosafety Manual، ویرایش ۴](https://www.who.int/publications/i/item/9789240011311) برای ارزیابی خطر و قواعد پایه.
- [Desmond Nicholl، An Introduction to Genetic Engineering، ویرایش ۴، فصل ۱۲](https://www.cambridge.org/highereducation/books/an-introduction-to-genetic-engineering/2A7AAFE7AFAFD680E7CE19F1697CB29D/genome-editing/7F955056F14B9D8534BEB2A6E87CCB57) برای مقایسهٔ مفهومی نوکلئازهای هدفمند و نسل‌های ویرایش.
- [Green و Sambrook، Molecular Cloning، ویرایش ۴، فصل ۱۱](https://www.cshlpress.com/pdf/sample/2013/MC4/MC4FM.pdf?tosbq7=cKntadQ) برای حدود مشاهده توسط سنجه‌های توالی‌یابی.
- [Hsu و همکاران، DNA Targeting Specificity of RNA-Guided Cas9 Nucleases](https://doi.org/10.1038/nbt.2647) برای خواندن شواهد تشخیص رخدادهای خارج از هدف.
- [Pattanayak و همکاران، High-Throughput Profiling of Off-Target DNA Cleavage](https://doi.org/10.1038/nbt.2673) برای مقایسهٔ پیش‌بینی با شاهد سنجش.
- [FDA، Safety Assessment of Genome Editing in Gene Therapy](https://www.youtube.com/watch?v=T4wLbpisyUA) برای درک محدودهٔ شواهد ایمنی و محدودیت فراخوان. این وبینار دربارهٔ پیش‌نویس راهنمای FDA است. در گزارش فرضی درس، جایگاه‌های معتبر، نامطمئن و سنجیده‌نشده را جدا بشمارید.
- [Harrison Ngue، But What Is CRISPR-Cas9?](https://www.youtube.com/watch?v=ANehpGhbuF4) برای نمایش مفهومی تاریخچهٔ ZFN، TALEN و Cas9.

## تمرین و پاسخ

### تمرین ۱
آزمون PCR نشان می‌دهد guide plasmid وارد سلول شده است. آیا knockout ثابت شده؟

**پاسخ:** خیر. ورود سازه با ویرایش ژنومی فرق دارد. جایگاه باید با توالی‌یابی یا آزمون معتبر بررسی و اثر آن در سطح RNA/protein/function سنجیده شود.

### تمرین ۲
در RNAi مقدار mRNA کاهش یافته ولی پروتئین تغییر نکرده است. توضیح‌ها چیست؟

**پاسخ:** نیمه‌عمر پروتئین طولانی، زمان سنجش نامناسب، حساسیت کم آزمون پروتئین، knockdown ناکامل یا تفاوت پردازش mRNA. زمان، کنترل مثبت و سنجش مستقل را بررسی کنید.

### تمرین ۳
در saturation mutagenesis کتابخانه شامل ۲۰ اسیدآمینه در هر یک از دو جایگاه است. اندازه نظری چیست؟

**پاسخ:** `20 × 20 = 400` ترکیب. پوشش واقعی باید با تعداد مولکول/کلونی، سوگیری ساخت و نمونه‌برداری سنجیده شود.

## پرسش‌وپاسخ

**آیا NHEJ همیشه knockout می‌سازد؟**  
خیر. indel ممکن است in-frame باشد یا ایزوفرم/کارکرد را کامل حذف نکند؛ genotype و عملکرد باید ارزیابی شوند.

**آیا guide با امتیاز محاسباتی خوب off-target ندارد؟**  
خیر. امتیاز فقط پیش‌بینی است؛ آزمون تجربی با حساسیت مناسب لازم است.

## منابع

- [Addgene CRISPR Guide](https://www.addgene.org/guides/crispr/)
- Hsu PD, Lander ES, Zhang F. Development and applications of CRISPR-Cas9 for genome engineering. *Cell* (2014). [DOI: 10.1016/j.cell.2014.05.010](https://doi.org/10.1016/j.cell.2014.05.010)
- [Addgene Genomic Deletions with CRISPR video](https://youtu.be/16g6fEup2pQ) — آموزشی و نیازمند تفسیر در چارچوب مجوز/ایمنی
- [WHO Laboratory Biosafety Manual](https://www.who.int/publications/i/item/9789240011311)
