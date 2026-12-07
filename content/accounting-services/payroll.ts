import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const payroll: Service = {
  key: "payroll",
  order: 9,
  slug: { sv: "loneadministration", en: "payroll", ar: "الرواتب" },
  name: { sv: "Löneadministration", en: "Payroll", ar: "إدارة الرواتب" },
  summary: {
    sv: "Löneadministration för företag i Sverige: vi hjälper dig med lönekörning, lönespecifikationer, skatteavdrag, arbetsgivaravgifter och den månatliga arbetsgivardeklarationen till Skatteverket. Hadi Al Maani är auktoriserad lönekonsult, och Economy Codes AB är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud. Som lönebyrå hjälper vi företag i hela Sverige digitalt, på svenska, engelska och arabiska.",
    en: "Payroll services in Sweden: we help with pay runs, payslips, tax withholding, employer contributions and the monthly employer declaration (arbetsgivardeklaration, AGI) to Skatteverket. Hadi Al Maani is an authorized payroll consultant (auktoriserad lönekonsult), and Economy Codes AB is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud, serving employers across Sweden digitally in English, Swedish and Arabic.",
    ar: "إدارة الرواتب (löneadministration) في السويد: نساعدك في تشغيل الرواتب وقسائمها واقتطاع الضريبة ورسوم صاحب العمل (arbetsgivaravgifter) وإقرار صاحب العمل الشهري (arbetsgivardeklaration / AGI) إلى مصلحة الضرائب (Skatteverket). هادي المعاني مستشار رواتب معتمد (Srf)، وEconomy Codes AB مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، له مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud)، ونخدم أصحاب العمل في كل السويد رقميًا بالعربية والسويدية والإنجليزية.",
  },
  teaser: {
    sv: "Lönekörning, lönespecifikationer och arbetsgivardeklaration för företag med anställda.",
    en: "Pay runs, payslips and the monthly employer declaration for businesses with staff.",
    ar: "تشغيل الرواتب وقسائمها وإقرار صاحب العمل الشهري للشركات التي لديها موظفون.",
  },
  whoItsFor: {
    sv: [
      "Företag som anställer sin första medarbetare och ska registrera sig som arbetsgivare",
      "Aktiebolag där ägaren tar ut lön",
      "Arbetsgivare med unga eller äldre anställda som ger nedsatta avgifter",
      "Företag som vill lämna över lönehanteringen till en lönebyrå",
    ],
    en: [
      "Businesses hiring their first employee and registering as an employer",
      "Limited companies where the owner draws a salary",
      "Employers with young or older staff who qualify for reduced contributions",
      "Businesses that want to hand payroll over to a payroll bureau",
    ],
    ar: [
      "الشركات التي توظّف أول موظف وتحتاج إلى التسجيل كصاحب عمل",
      "الشركات المحدودة (aktiebolag, AB) التي يتقاضى فيها المالك راتبًا",
      "أصحاب العمل الذين لديهم موظفون شباب أو كبار في السن تنطبق عليهم رسوم مخفّضة",
      "الشركات التي تريد تسليم إدارة الرواتب إلى مكتب متخصص",
    ],
  },
  whatsIncluded: {
    sv: [
      "Lönekörning och lönespecifikation till varje anställd",
      "Skatteavdrag enligt skattetabell, med 30 procent på sidoinkomst eller enligt beslut om jämkning",
      "Arbetsgivaravgifter med rätt nedsättning för unga och äldre anställda",
      "Arbetsgivardeklaration på individnivå varje månad, med frånvarouppgifter och nolldeklaration när ingen lön betalats",
      "Bokföring av lönerna i Fortnox, vårt eget program eller det du redan använder",
    ],
    en: [
      "Pay runs and a payslip for every employee",
      "Tax withholding by the tax table, 30% on secondary income, or according to an adjustment decision",
      "Employer contributions with the right reduction for young and older staff",
      "The employer declaration (AGI) at individual level every month, with absence data, and a zero return when no pay was made",
      "Posting payroll in Fortnox, our own program or the one you already use",
    ],
    ar: [
      "تشغيل الرواتب وقسيمة راتب لكل موظف",
      "اقتطاع الضريبة وفق جدول الضرائب، أو بنسبة 30% على الدخل الثانوي، أو وفق قرار تعديل من مصلحة الضرائب",
      "رسوم صاحب العمل مع التخفيض الصحيح للموظفين الشباب وكبار السن",
      "إقرار صاحب العمل لكل موظف شهريًا، مع بيانات الغياب، وإقرار صفري عند عدم صرف رواتب",
      "تسجيل الرواتب في Fortnox أو في برنامجنا الخاص أو في البرنامج الذي تستخدمه",
    ],
  },
  process: {
    sv: [
      "Vi går igenom anställda, avtal och hur lönen betalas ut i dag",
      "Vi lägger upp de anställda med skattetabell, födelseår och lönevillkor",
      "Du skickar tid, frånvaro och ändringar inför varje lönekörning",
      "Vi kör lönen och tar fram lönespecifikationer och betalningsunderlag",
      "Arbetsgivardeklarationen lämnas till Skatteverket och lönerna bokförs",
    ],
    en: [
      "We review your employees, contracts and how pay is handled today",
      "We set up each employee with tax table, year of birth and pay terms",
      "You send hours, absence and changes before each pay run",
      "We run payroll and produce payslips and payment files",
      "The employer declaration is filed with Skatteverket and payroll is posted",
    ],
    ar: [
      "نراجع الموظفين والعقود وطريقة صرف الرواتب حاليًا",
      "نسجّل كل موظف مع جدول الضرائب وسنة الميلاد وشروط الراتب",
      "ترسل ساعات العمل والغياب والتغييرات قبل كل دورة رواتب",
      "نشغّل الرواتب ونُعِدّ قسائم الرواتب ومستندات الدفع",
      "يُقدَّم إقرار صاحب العمل إلى مصلحة الضرائب وتُسجَّل الرواتب في الدفاتر",
    ],
  },
  whatToPrepare: {
    sv: [
      "Anställningsavtal och lönevillkor för varje anställd",
      "Personnummer och skattetabell eller jämkningsbeslut",
      "Tidrapporter, frånvaro och förmåner för perioden",
      "Tidigare lönespecifikationer och arbetsgivardeklarationer om du byter lönebyrå",
    ],
    en: [
      "Employment contracts and pay terms for each employee",
      "Personal identity numbers (personnummer) and tax tables or adjustment decisions",
      "Timesheets, absence and benefits for the period",
      "Previous payslips and employer declarations if you are switching payroll provider",
    ],
    ar: [
      "عقود العمل وشروط الراتب لكل موظف",
      "الرقم الشخصي (personnummer) وجدول الضرائب أو قرار التعديل",
      "سجلات ساعات العمل والغياب والمزايا للفترة",
      "قسائم الرواتب وإقرارات صاحب العمل السابقة إذا كنت تنتقل من مكتب رواتب آخر",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Löneadministration: vad arbetsgivaren ansvarar för",
      },
      {
        type: "paragraph",
        text: "Som arbetsgivare ska du göra skatteavdrag från lönen, betala arbetsgivaravgifter och varje månad lämna en arbetsgivardeklaration (AGI) till Skatteverket. Deklarationen innehåller uppgifter för varje anställd, och de uppgifterna blir sedan förifyllda i den anställdes egen inkomstdeklaration. Sedan januari 2025 ska även frånvaro, som föräldrapenning och vård av barn, redovisas i arbetsgivardeklarationen.",
      },
      {
        type: "paragraph",
        text: "Skatteavdraget görs enligt skattetabellen när lönen är huvudinkomst, med 30 procent när den är en sidoinkomst, eller enligt ett särskilt beslut från Skatteverket. Den anställde ska få veta vad du redovisar om hen, till exempel i en lönespecifikation, senast den dag arbetsgivardeklarationen ska lämnas. Är företaget registrerat som arbetsgivare ska det deklarera varje månad, även när ingen lön har betalats ut.",
      },
      {
        type: "heading",
        level: 2,
        text: "Arbetsgivaravgifter 2026 och 2027",
      },
      {
        type: "table",
        caption: "Arbetsgivaravgifter på lön och förmåner",
        head: ["Anställd", "2026", "2027"],
        rows: [
          ["Ordinarie arbetsgivaravgift", "31,42 %", "31,42 %"],
          [
            "Äldre: bara ålderspensionsavgift",
            "10,21 % för födda 1938–1958",
            "10,21 % för födda 1938–1959",
          ],
          [
            "Unga: tillfälligt sänkt avgift på lön upp till 25 000 kr i månaden",
            "20,81 % för födda 2003–2007, på lön som betalas ut från 1 april",
            "20,81 % för födda 2004–2008, på lön som betalas ut till och med 30 september",
          ],
          [
            "Födda 1937 eller tidigare",
            "Inga arbetsgivaravgifter",
            "Inga arbetsgivaravgifter",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Avgifter betalas när ersättningen till en person är 1 000 kronor eller mer under året. För en ung anställd med högre lön än 25 000 kronor i månaden betalas full avgift på den del som överstiger beloppet. Från 2026 gäller 10,21 procent för den som vid årets ingång har fyllt 67 år.",
      },
      {
        type: "heading",
        level: 2,
        text: "Sista dag för arbetsgivardeklarationen",
      },
      {
        type: "paragraph",
        text: "Har företaget en omsättning på högst 40 miljoner kronor ska arbetsgivardeklarationen lämnas, och avgifterna och skatten betalas, senast den 12:e i månaden efter löneutbetalningen. För lön som betalas ut i juli och december gäller den 17:e. Infaller dagen på en helg flyttas den till nästa vardag, så decemberlönen 2026 ska redovisas senast 18 januari 2027. Är omsättningen högre än 40 miljoner kronor lämnas deklarationen senast den 26:e, men betalningen ska vara inne den 12:e, i januari den 17:e.",
      },
      {
        type: "paragraph",
        text: "En sen arbetsgivardeklaration ger en förseningsavgift på 625 kronor, eller 1 250 kronor om den lämnas efter ett föreläggande. Skatteverket skickar först ett förslag till beslut som du kan svara på.",
      },
      {
        type: "heading",
        level: 2,
        text: "Räkneexempel: tre anställda i maj 2026",
      },
      {
        type: "paragraph",
        text: "Ett litet aktiebolag betalar ut lön i maj 2026 till tre anställda. Arbetsgivaravgifterna blir:",
      },
      {
        type: "list",
        items: [
          "Anna, född 1985, lön 32 000 kr: 32 000 × 31,42 % = 10 054,40 kr",
          "Omar, född 2005, lön 28 000 kr: 25 000 × 20,81 % = 5 202,50 kr plus 3 000 × 31,42 % = 942,60 kr, totalt 6 145,10 kr",
          "Birgitta, född 1957, lön 18 000 kr: 18 000 × 10,21 % = 1 837,80 kr",
          "Summa arbetsgivaravgifter: 10 054,40 + 6 145,10 + 1 837,80 = 18 037,30 kr",
        ],
      },
      {
        type: "paragraph",
        text: "Med full avgift för alla tre hade summan blivit 78 000 × 31,42 % = 24 507,60 kr. Avgifterna och den skatt som dragits från lönerna redovisas i arbetsgivardeklarationen och betalas senast 12 juni 2026.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vanliga misstag i lönehanteringen",
      },
      {
        type: "list",
        items: [
          "Att hoppa över en månad utan lön. Ett företag som är registrerat som arbetsgivare ska ändå lämna en nolldeklaration.",
          "Att räkna ungdomsnedsättningen på hela lönen. Den gäller bara upp till 25 000 kronor i månaden.",
          "Att använda fel födelseår vid årsskiftet. 2027 gäller 10,21 procent för födda 1938–1959 och 20,81 procent för födda 2004–2008.",
          "Att dra skatt efter fel tabell, eller att glömma 30 procent på en sidoinkomst.",
          "Att lämna lönespecifikationen för sent. Den anställde ska få uppgifterna senast samma dag som arbetsgivardeklarationen ska lämnas.",
        ],
      },
      { type: "heading", level: 2, text: "Så arbetar vi som lönebyrå" },
      {
        type: "paragraph",
        text: "Hadi Al Maani är auktoriserad lönekonsult hos Srf konsulterna och arbetar med lön på svenska, engelska och arabiska. Det gör det enklare att förklara lönespecifikationen för anställda som inte har svenska som förstaspråk. Vi kör lönerna i Fortnox, vårt eget program eller det program du redan använder. Vill du byta finns [lönemodulen i vårt bokföringsprogram](page:/bokforingsprogram/lon) som ett alternativ. Sköter vi också din [löpande bokföring](service:bookkeeping) bokförs lönerna direkt där.",
      },
      {
        type: "paragraph",
        text: "Underlag skickas digitalt, och vi har kontor i Trollhättan och Mellerud. Läs mer i vår artikel om [lön i Sverige för arbetsgivare](article:payroll-sweden-employers), eller [kontakta oss om löneadministration](contact:payroll).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Payroll services in Sweden: what the employer is responsible for",
      },
      {
        type: "paragraph",
        text: "As an employer you withhold tax from pay, pay employer contributions (arbetsgivaravgifter) and file an employer declaration (arbetsgivardeklaration, AGI) with Skatteverket every month. The declaration contains data for each employee, which is then pre-filled in the employee's own income tax return. Since January 2025, absence such as parental benefit and care of a sick child must also be reported in the employer declaration.",
      },
      {
        type: "paragraph",
        text: "Tax is withheld by the tax table when the pay is the employee's main income, at 30% when it is secondary income, or according to a special decision from Skatteverket. The employee must be told what you report about them, for example in a payslip, no later than the day the employer declaration is due. A business registered as an employer must declare every month, even when no pay was made.",
      },
      {
        type: "heading",
        level: 2,
        text: "Employer contributions in 2026 and 2027",
      },
      {
        type: "table",
        caption: "Employer contributions on pay and benefits",
        head: ["Employee", "2026", "2027"],
        rows: [
          ["Standard employer contribution", "31.42%", "31.42%"],
          [
            "Older staff: retirement pension contribution only",
            "10.21% for those born 1938–1958",
            "10.21% for those born 1938–1959",
          ],
          [
            "Young staff: temporary reduced rate on pay up to SEK 25,000 a month",
            "20.81% for those born 2003–2007, on pay paid from 1 April",
            "20.81% for those born 2004–2008, on pay paid up to 30 September",
          ],
          [
            "Born 1937 or earlier",
            "No employer contributions",
            "No employer contributions",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Contributions are due once pay to one person reaches SEK 1,000 or more in a year. For a young employee earning more than SEK 25,000 a month, the full rate applies to the part above that amount. From 2026 the 10.21% rate applies to people who had turned 67 at the start of the year.",
      },
      {
        type: "heading",
        level: 2,
        text: "Employer declaration deadlines",
      },
      {
        type: "paragraph",
        text: "If the company's turnover is at most SEK 40 million, the employer declaration must be filed, and the contributions and withheld tax paid, by the 12th of the month after the pay date. For pay paid in July and December the deadline is the 17th. If the day falls on a weekend or public holiday it moves to the next weekday, so December 2026 pay must be reported by 18 January 2027. With turnover above SEK 40 million the declaration is due on the 26th, but payment must still arrive by the 12th, or the 17th in January.",
      },
      {
        type: "paragraph",
        text: "A late employer declaration costs a late fee of SEK 625, or SEK 1,250 if it is filed after a formal order (föreläggande). Skatteverket first sends a proposed decision that you can respond to.",
      },
      {
        type: "heading",
        level: 2,
        text: "Worked example: three employees in May 2026",
      },
      {
        type: "paragraph",
        text: "A small limited company pays three employees in May 2026. The employer contributions are:",
      },
      {
        type: "list",
        items: [
          "Anna, born 1985, pay SEK 32,000: 32,000 × 31.42% = SEK 10,054.40",
          "Omar, born 2005, pay SEK 28,000: 25,000 × 20.81% = SEK 5,202.50 plus 3,000 × 31.42% = SEK 942.60, a total of SEK 6,145.10",
          "Birgitta, born 1957, pay SEK 18,000: 18,000 × 10.21% = SEK 1,837.80",
          "Total employer contributions: 10,054.40 + 6,145.10 + 1,837.80 = SEK 18,037.30",
        ],
      },
      {
        type: "paragraph",
        text: "At the full rate for all three, the total would have been 78,000 × 31.42% = SEK 24,507.60. The contributions and the tax withheld from pay are reported in the employer declaration and paid by 12 June 2026.",
      },
      { type: "heading", level: 2, text: "Common payroll mistakes" },
      {
        type: "list",
        items: [
          "Skipping a month with no pay. A business registered as an employer must still file a zero return.",
          "Applying the youth reduction to the whole salary. It only covers pay up to SEK 25,000 a month.",
          "Using the wrong birth years at the turn of the year. In 2027 the 10.21% rate applies to those born 1938–1959 and the 20.81% rate to those born 2004–2008.",
          "Withholding tax by the wrong table, or forgetting 30% on secondary income.",
          "Issuing the payslip too late. The employee must receive the information no later than the day the employer declaration is due.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How we work as your payroll bureau",
      },
      {
        type: "paragraph",
        text: "Hadi Al Maani is an authorized payroll consultant with Srf konsulterna and works on payroll in English, Swedish and Arabic. That makes it easier to explain payslips to employees whose first language is not Swedish. We run payroll in Fortnox, our own program or the one you already use. If you want to switch, the [payroll module in our accounting software](page:/bokforingsprogram/lon) is one option. If we also handle your [bookkeeping](service:bookkeeping), payroll is posted there directly.",
      },
      {
        type: "paragraph",
        text: "Documents are sent digitally, and we have offices in Trollhättan and Mellerud. Read more in our article on [payroll in Sweden for employers](article:payroll-sweden-employers), or [contact us about payroll](contact:payroll).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "إدارة الرواتب في السويد: مسؤوليات صاحب العمل",
      },
      {
        type: "paragraph",
        text: "بصفتك صاحب عمل، تقتطع الضريبة من الراتب، وتدفع رسوم صاحب العمل (arbetsgivaravgifter)، وتقدّم كل شهر إقرار صاحب العمل (arbetsgivardeklaration / AGI) إلى مصلحة الضرائب (Skatteverket). يتضمن الإقرار بيانات كل موظف على حدة، وتظهر هذه البيانات لاحقًا معبأة مسبقًا في الإقرار الضريبي (inkomstdeklaration) الخاص بالموظف. ومنذ يناير 2025 يجب أيضًا التصريح في الإقرار بالغياب، مثل إجازة الوالدين ورعاية الطفل المريض.",
      },
      {
        type: "paragraph",
        text: "تُقتطع الضريبة وفق جدول الضرائب إذا كان الراتب هو الدخل الرئيسي للموظف، وبنسبة 30% إذا كان دخلًا ثانويًا، أو وفق قرار خاص من مصلحة الضرائب. ويجب إبلاغ الموظف بما تصرّح به عنه، مثلًا في قسيمة الراتب، في موعد أقصاه يوم تقديم إقرار صاحب العمل. والشركة المسجلة كصاحب عمل تقدّم إقرارًا كل شهر، حتى لو لم تصرف أي رواتب.",
      },
      { type: "heading", level: 2, text: "رسوم صاحب العمل في 2026 و2027" },
      {
        type: "table",
        caption: "رسوم صاحب العمل على الرواتب والمزايا",
        head: ["الموظف", "2026", "2027"],
        rows: [
          ["الرسوم العادية", "31.42%", "31.42%"],
          [
            "كبار السن: رسوم معاش التقاعد فقط",
            "10.21% للمولودين 1938–1958",
            "10.21% للمولودين 1938–1959",
          ],
          [
            "الشباب: رسوم مخفّضة مؤقتًا على الراتب حتى 25,000 كرونة شهريًا",
            "20.81% للمولودين 2003–2007، على الرواتب المصروفة من 1 أبريل",
            "20.81% للمولودين 2004–2008، على الرواتب المصروفة حتى 30 سبتمبر",
          ],
          ["المولودون في 1937 أو قبلها", "لا رسوم", "لا رسوم"],
        ],
      },
      {
        type: "paragraph",
        text: "تُستحق الرسوم عندما تبلغ المبالغ المدفوعة لشخص واحد 1,000 كرونة أو أكثر خلال السنة. وإذا تجاوز راتب الموظف الشاب 25,000 كرونة شهريًا، تُطبَّق الرسوم الكاملة على الجزء الزائد. ومن 2026 تسري نسبة 10.21% على من أتمّ 67 عامًا في بداية السنة.",
      },
      { type: "heading", level: 2, text: "آخر موعد لإقرار صاحب العمل" },
      {
        type: "paragraph",
        text: "إذا كان رقم أعمال الشركة 40 مليون كرونة أو أقل، يجب تقديم إقرار صاحب العمل ودفع الرسوم والضريبة المقتطعة في موعد أقصاه يوم 12 من الشهر التالي لصرف الراتب. وللرواتب المصروفة في يوليو وديسمبر يكون الموعد يوم 17. وإذا صادف الموعد عطلة ينتقل إلى يوم العمل التالي، لذلك يجب التصريح برواتب ديسمبر 2026 حتى 18 يناير 2027. وإذا زاد رقم الأعمال على 40 مليون كرونة يُقدَّم الإقرار حتى يوم 26، لكن الدفع يجب أن يصل يوم 12، ويوم 17 في يناير.",
      },
      {
        type: "paragraph",
        text: "التأخر في تقديم إقرار صاحب العمل يكلّف رسوم تأخير (förseningsavgift) قدرها 625 كرونة، أو 1,250 كرونة إذا قُدِّم بعد أمر رسمي (föreläggande). وترسل مصلحة الضرائب أولًا مقترح قرار يمكنك الرد عليه.",
      },
      {
        type: "heading",
        level: 2,
        text: "مثال حسابي: ثلاثة موظفين في مايو 2026",
      },
      {
        type: "paragraph",
        text: "شركة محدودة صغيرة تصرف رواتب ثلاثة موظفين في مايو 2026. تكون رسوم صاحب العمل كالتالي:",
      },
      {
        type: "list",
        items: [
          "آنا، مولودة 1985، راتبها 32,000 كرونة: 32,000 × 31.42% = 10,054.40 كرونة",
          "عمر، مولود 2005، راتبه 28,000 كرونة: 25,000 × 20.81% = 5,202.50 كرونة، زائد 3,000 × 31.42% = 942.60 كرونة، والمجموع 6,145.10 كرونة",
          "بريجيتا، مولودة 1957، راتبها 18,000 كرونة: 18,000 × 10.21% = 1,837.80 كرونة",
          "مجموع رسوم صاحب العمل: 10,054.40 + 6,145.10 + 1,837.80 = 18,037.30 كرونة",
        ],
      },
      {
        type: "paragraph",
        text: "لو طُبِّقت الرسوم الكاملة على الثلاثة لكان المجموع 78,000 × 31.42% = 24,507.60 كرونة. وتُصرَّح الرسوم والضريبة المقتطعة من الرواتب في إقرار صاحب العمل وتُدفع حتى 12 يونيو 2026.",
      },
      { type: "heading", level: 2, text: "أخطاء شائعة في إدارة الرواتب" },
      {
        type: "list",
        items: [
          "تجاهل شهر لم تُصرف فيه رواتب. يجب على الشركة المسجلة كصاحب عمل تقديم إقرار صفري.",
          "تطبيق تخفيض الشباب على الراتب كله. التخفيض يشمل فقط الراتب حتى 25,000 كرونة شهريًا.",
          "استخدام سنوات الميلاد الخطأ عند بداية السنة. في 2027 تسري نسبة 10.21% على المولودين 1938–1959، ونسبة 20.81% على المولودين 2004–2008.",
          "اقتطاع الضريبة وفق جدول خاطئ، أو نسيان نسبة 30% على الدخل الثانوي.",
          "تسليم قسيمة الراتب متأخرًا. يجب أن تصل المعلومات إلى الموظف في موعد أقصاه يوم تقديم إقرار صاحب العمل.",
        ],
      },
      { type: "heading", level: 2, text: "كيف نعمل كمكتب رواتب" },
      {
        type: "paragraph",
        text: "هادي المعاني مستشار رواتب معتمد (Srf) لدى Srf konsulterna، ويعمل على الرواتب بالعربية والسويدية والإنجليزية. وهذا يسهّل شرح قسيمة الراتب للموظفين الذين ليست السويدية لغتهم الأولى. نشغّل الرواتب في Fortnox أو في برنامجنا الخاص أو في البرنامج الذي تستخدمه حاليًا. وإذا أردت التغيير فإن [وحدة الرواتب في برنامجنا المحاسبي](page:/bokforingsprogram/lon) خيار متاح. وإذا كنا نتولى أيضًا [مسك دفاترك](service:bookkeeping)، تُسجَّل الرواتب فيها مباشرة.",
      },
      {
        type: "paragraph",
        text: "تُرسَل المستندات رقميًا، ولدينا مكتبان في ترولهتان وميلرود. اقرأ المزيد في مقالنا عن [الرواتب في السويد لأصحاب العمل](article:payroll-sweden-employers)، أو [تواصل معنا بشأن إدارة الرواتب](contact:payroll).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-payroll-what",
    "faq-payroll-frequency",
    "faq-payroll-contributions",
    "faq-payroll-youth",
    "faq-payroll-late-fee",
    "faq-payroll-bureau",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Skatteverket: Arbetsgivaravgifter",
      url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/arbetsgivaravgifter.4.233f91f71260075abe8800020817.html",
    },
    {
      label: "Skatteverket: Lägre arbetsgivaravgifter för ungdomar",
      url: "https://www.skatteverket.se/omoss/pressochmedia/nyheter/2026/nyheter/lagrearbetsgivaravgifterforungdomar.5.70685bee19c85dd5dd02b10.html",
    },
    {
      label: "Skatteverket: När ska jag lämna arbetsgivardeklaration?",
      url: "https://www.skatteverket.se/foretag/arbetsgivare/lamnaarbetsgivardeklaration/narskajaglamnaarbetsgivardeklaration.4.361dc8c15312eff6fd13c11.html",
    },
    {
      label: "Skatteverket: Skatteavdrag",
      url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/skatteavdrag.4.233f91f71260075abe8800021121.html",
    },
    {
      label: "Skatteverket: Belopp och procent 2026",
      url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
    },
  ],
};

export const payrollFaqs: Faq[] = [
  {
    id: "faq-payroll-what",
    scope: { serviceKey: "payroll" },
    question: {
      sv: "Vad ingår i löneadministration?",
      en: "What does payroll administration include?",
      ar: "ما الذي تشمله إدارة الرواتب؟",
    },
    answer: {
      sv: "Löneadministration omfattar lönekörning, lönespecifikationer, skatteavdrag och arbetsgivaravgifter samt den månatliga arbetsgivardeklarationen till Skatteverket. Deklarationen lämnas på individnivå, med uppgifter för varje anställd och sedan 2025 även frånvaro som föräldrapenning och vård av barn. Vi hjälper också till med registrering som arbetsgivare, nedsatta avgifter för unga och äldre och bokföring av lönerna.",
      en: "Payroll administration covers pay runs, payslips, tax withholding, employer contributions and the monthly employer declaration (AGI) to Skatteverket. The declaration is made at individual level, with data for each employee and, since 2025, absence such as parental benefit and care of a sick child. We also help with registering as an employer, reduced contributions for young and older staff, and posting payroll in the books.",
      ar: "تشمل إدارة الرواتب (löneadministration) تشغيل الرواتب وقسائمها واقتطاع الضريبة ورسوم صاحب العمل (arbetsgivaravgifter)، إضافة إلى إقرار صاحب العمل الشهري (AGI) إلى مصلحة الضرائب (Skatteverket). ويُقدَّم الإقرار لكل موظف على حدة، ومنذ 2025 يشمل أيضًا الغياب مثل إجازة الوالدين ورعاية الطفل المريض. كما نساعد في التسجيل كصاحب عمل، والرسوم المخفّضة للشباب وكبار السن، وتسجيل الرواتب في الدفاتر.",
    },
  },
  {
    id: "faq-payroll-frequency",
    scope: { serviceKey: "payroll" },
    question: {
      sv: "Hur ofta ska arbetsgivardeklarationen lämnas?",
      en: "How often is the employer declaration filed?",
      ar: "كم مرة يجب تقديم إقرار صاحب العمل؟",
    },
    answer: {
      sv: "Varje månad. Har företaget en omsättning på högst 40 miljoner kronor ska deklarationen lämnas och betalningen vara inne senast den 12:e månaden efter löneutbetalningen, men den 17:e för lön som betalas ut i juli och december. Större företag deklarerar senast den 26:e men betalar den 12:e. Ett företag som är registrerat som arbetsgivare ska lämna en nolldeklaration även en månad utan lön.",
      en: "Every month. If the company's turnover is at most SEK 40 million, the declaration must be filed and payment received by the 12th of the month after the pay date, or the 17th for pay paid in July and December. Larger companies declare by the 26th but pay by the 12th. A business registered as an employer must file a zero return even in a month with no pay.",
      ar: "كل شهر. إذا كان رقم أعمال الشركة 40 مليون كرونة أو أقل، يجب تقديم الإقرار ووصول الدفعة في موعد أقصاه يوم 12 من الشهر التالي لصرف الراتب، ويوم 17 للرواتب المصروفة في يوليو وديسمبر. أما الشركات الأكبر فتقدّم الإقرار حتى يوم 26 وتدفع يوم 12. ويجب على الشركة المسجلة كصاحب عمل تقديم إقرار صفري حتى في الشهر الذي لا تُصرف فيه رواتب.",
    },
  },
  {
    id: "faq-payroll-contributions",
    scope: { serviceKey: "payroll" },
    question: {
      sv: "Hur hög är arbetsgivaravgiften 2026?",
      en: "What is the employer contribution rate in 2026?",
      ar: "كم تبلغ رسوم صاحب العمل في 2026؟",
    },
    answer: {
      sv: "Den ordinarie arbetsgivaravgiften är 31,42 procent av bruttolön och förmåner, både 2026 och 2027. För anställda som vid årets ingång har fyllt 67 betalas bara ålderspensionsavgiften på 10,21 procent: 2026 gäller det födda 1938–1958 och 2027 födda 1938–1959. För födda 1937 eller tidigare betalas inga avgifter. Unga mellan 19 och 23 år har en tillfälligt sänkt avgift på 20,81 procent.",
      en: "The standard employer contribution is 31.42% of gross pay and benefits, in both 2026 and 2027. For employees who had turned 67 at the start of the year, only the retirement pension contribution of 10.21% is paid: in 2026 that covers those born 1938–1958, and in 2027 those born 1938–1959. No contributions are paid for people born 1937 or earlier. Young people aged 19 to 23 have a temporary reduced rate of 20.81%.",
      ar: "تبلغ رسوم صاحب العمل العادية 31.42% من الراتب الإجمالي والمزايا، في 2026 و2027. وللموظفين الذين أتمّوا 67 عامًا في بداية السنة تُدفع رسوم معاش التقاعد فقط بنسبة 10.21%: في 2026 يشمل ذلك المولودين 1938–1958، وفي 2027 المولودين 1938–1959. ولا تُدفع رسوم عن المولودين في 1937 أو قبلها. وللشباب بين 19 و23 عامًا نسبة مخفّضة مؤقتًا قدرها 20.81%.",
    },
  },
  {
    id: "faq-payroll-youth",
    scope: { serviceKey: "payroll" },
    question: {
      sv: "Vad gäller för sänkta arbetsgivaravgifter för unga?",
      en: "How does the reduced employer contribution for young people work?",
      ar: "كيف يعمل تخفيض رسوم صاحب العمل للشباب؟",
    },
    answer: {
      sv: "För lön som betalas ut från 1 april 2026 till 30 september 2027 är arbetsgivaravgiften 20,81 procent för unga som vid årets ingång har fyllt 18 men inte 23 år. Under 2026 gäller det födda 2003–2007 och under 2027 födda 2004–2008. Nedsättningen gäller lön upp till 25 000 kronor per kalendermånad, och på det som överstiger betalas 31,42 procent. Efter 30 september 2027 upphör nedsättningen.",
      en: "For pay paid from 1 April 2026 to 30 September 2027, the employer contribution is 20.81% for young people who at the start of the year had turned 18 but not 23. In 2026 that covers those born 2003–2007, and in 2027 those born 2004–2008. The reduction applies to pay up to SEK 25,000 per calendar month, and anything above carries 31.42%. The reduction ends after 30 September 2027.",
      ar: "للرواتب المصروفة من 1 أبريل 2026 حتى 30 سبتمبر 2027، تبلغ رسوم صاحب العمل 20.81% للشباب الذين أتمّوا 18 عامًا ولم يتمّوا 23 عامًا في بداية السنة. في 2026 يشمل ذلك المولودين 2003–2007، وفي 2027 المولودين 2004–2008. ويسري التخفيض على الراتب حتى 25,000 كرونة في الشهر، وما يزيد على ذلك تُطبَّق عليه نسبة 31.42%. وينتهي التخفيض بعد 30 سبتمبر 2027.",
    },
  },
  {
    id: "faq-payroll-late-fee",
    scope: { serviceKey: "payroll" },
    question: {
      sv: "Vad händer om arbetsgivardeklarationen lämnas för sent?",
      en: "What happens if the employer declaration is filed late?",
      ar: "ماذا يحدث إذا تأخر تقديم إقرار صاحب العمل؟",
    },
    answer: {
      sv: "Skatteverket tar ut en förseningsavgift på 625 kronor, eller 1 250 kronor om deklarationen lämnas efter ett föreläggande. Är flera deklarationer sena vid samma tillfälle tas bara en avgift ut. Skatteverket skickar först ett förslag till beslut som du kan svara på. Lämna därför in i tid även när ingen lön har betalats ut, eftersom en nolldeklaration också är obligatorisk.",
      en: "Skatteverket charges a late fee of SEK 625, or SEK 1,250 if the declaration is filed after a formal order (föreläggande). If several declarations are late at the same time, only one fee is charged. Skatteverket first sends a proposed decision that you can respond to. File on time even in months without pay, because a zero return is also required.",
      ar: "تفرض مصلحة الضرائب رسوم تأخير (förseningsavgift) قدرها 625 كرونة، أو 1,250 كرونة إذا قُدِّم الإقرار بعد أمر رسمي (föreläggande). وإذا تأخرت عدة إقرارات في الوقت نفسه تُفرض رسوم واحدة فقط. وترسل مصلحة الضرائب أولًا مقترح قرار يمكنك الرد عليه. لذا قدّم الإقرار في موعده حتى في الأشهر التي لا تُصرف فيها رواتب، لأن الإقرار الصفري إلزامي أيضًا.",
    },
  },
  {
    id: "faq-payroll-bureau",
    scope: { serviceKey: "payroll" },
    question: {
      sv: "Behöver vi byta lönesystem om ni blir vår lönebyrå?",
      en: "Do we need to change payroll software if you become our payroll bureau?",
      ar: "هل يجب أن نغيّر برنامج الرواتب إذا أصبحتم مكتب الرواتب الخاص بنا؟",
    },
    answer: {
      sv: "Nej. Vi kör lönerna i Fortnox, i vårt eget program eller i det program ni redan använder, så länge vi kan få tillgång till det. Vill ni byta finns lönemodulen i vårt bokföringsprogram som ett alternativ, men det är inget krav. Det viktiga är att vi kommer överens om hur tid, frånvaro och ändringar skickas till oss inför varje lönekörning.",
      en: "No. We run payroll in Fortnox, our own program or the one you already use, as long as we can get access to it. If you want to switch, the payroll module in our accounting software is one option, but it is not a requirement. What matters is agreeing how hours, absence and changes reach us before each pay run.",
      ar: "لا. نشغّل الرواتب في Fortnox أو في برنامجنا الخاص أو في البرنامج الذي تستخدمونه حاليًا، ما دام بإمكاننا الوصول إليه. وإذا أردتم التغيير فإن وحدة الرواتب في برنامجنا المحاسبي خيار متاح، لكنه ليس شرطًا. المهم أن نتفق على طريقة إرسال ساعات العمل والغياب والتغييرات إلينا قبل كل دورة رواتب.",
    },
  },
];
