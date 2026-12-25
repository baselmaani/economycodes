import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const annualClosing: Service = {
  key: "annual-closing",
  order: 10,
  slug: {
    sv: "bokslut-och-arsredovisning",
    en: "annual-accounts",
    ar: "الإغلاق-السنوي",
  },
  name: {
    sv: "Bokslut och årsredovisning",
    en: "Annual accounts",
    ar: "الحسابات الختامية والتقرير السنوي",
  },
  summary: {
    sv: "Vi hjälper till med bokslut och årsredovisning för aktiebolag och med årsbokslut för enskild firma, från avstämning av bokföringen till en färdig årsredovisning med fastställelseintyg som lämnas in till Bolagsverket. Economy Codes AB är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud. Vi hjälper företag i hela Sverige digitalt, på svenska, engelska och arabiska.",
    en: "We help with annual accounts in Sweden: the bokslut and annual report (årsredovisning) for limited companies, and year-end accounts (årsbokslut) for sole traders, from reconciling the books to a finished annual report with its certificate of adoption, filed with Bolagsverket. Economy Codes AB is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud, serving businesses across Sweden digitally in English, Swedish and Arabic.",
    ar: "نساعد في إعداد الحسابات الختامية (bokslut) والتقرير السنوي (årsredovisning) للشركة المحدودة (aktiebolag, AB)، والحسابات الختامية السنوية للشركة الفردية (enskild firma)، من مطابقة الدفاتر حتى تقرير سنوي جاهز مع شهادة الاعتماد يُقدَّم إلى هيئة تسجيل الشركات (Bolagsverket). Economy Codes AB مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، له مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud)، ونخدم الشركات في كل السويد رقميًا بالعربية والسويدية والإنجليزية.",
  },
  teaser: {
    sv: "Bokslut och årsredovisning för aktiebolag, årsbokslut för enskild firma.",
    en: "Annual accounts and annual reports for limited companies, year-end accounts for sole traders.",
    ar: "الحسابات الختامية والتقرير السنوي للشركات المحدودة، والحسابات السنوية للشركة الفردية.",
  },
  whoItsFor: {
    sv: [
      "Aktiebolag som ska upprätta årsredovisning och lämna in den till Bolagsverket",
      "Enskilda näringsidkare som ska göra årsbokslut eller förenklat årsbokslut",
      "Ekonomiska föreningar som numera ska skicka in sin årsredovisning",
      "Företag som har fått en förseningsavgift eller vill komma ikapp med ett sent bokslut",
    ],
    en: [
      "Limited companies that must prepare an annual report and file it with Bolagsverket",
      "Sole traders who need year-end accounts or simplified year-end accounts",
      "Economic associations that now have to file their annual report",
      "Businesses that have received a late fee or want to catch up on an overdue closing",
    ],
    ar: [
      "الشركات المحدودة التي يجب أن تُعِدّ تقريرًا سنويًا وتقدّمه إلى هيئة تسجيل الشركات",
      "أصحاب الشركات الفردية الذين يحتاجون إلى حسابات ختامية سنوية أو الحسابات الختامية المبسطة (förenklat årsbokslut)",
      "الجمعيات الاقتصادية (ekonomisk förening) التي أصبح عليها تقديم تقريرها السنوي",
      "الشركات التي وصلتها رسوم تأخير (förseningsavgift) أو تريد اللحاق بإغلاق سنوي متأخر",
    ],
  },
  whatsIncluded: {
    sv: [
      "Avstämning av bank, kundfordringar, leverantörsskulder och skattekonto",
      "Periodiseringar, avskrivningar och övriga bokslutsposter",
      "Årsredovisning för aktiebolag enligt K2 eller K3",
      "Förberedelse av fastställelseintyg och digital inlämning till Bolagsverket",
      "Årsbokslut eller förenklat årsbokslut för enskild firma, som underlag för NE-bilagan",
    ],
    en: [
      "Reconciling the bank, receivables, payables and the tax account",
      "Accruals, depreciation and other closing entries",
      "An annual report for limited companies under K2 or K3",
      "Preparing the certificate of adoption and digital filing with Bolagsverket",
      "Year-end or simplified year-end accounts for sole traders, as the basis for the NE-bilaga",
    ],
    ar: [
      "مطابقة البنك وحسابات العملاء والموردين والحساب الضريبي",
      "قيود الاستحقاق والإهلاك وقيود الإغلاق الأخرى",
      "تقرير سنوي للشركات المحدودة وفق K2 أو K3",
      "تجهيز شهادة الاعتماد (fastställelseintyg) والتقديم الإلكتروني إلى هيئة تسجيل الشركات",
      "حسابات ختامية سنوية أو مبسطة للشركة الفردية، أساسًا لملحق NE (NE-bilaga)",
    ],
  },
  process: {
    sv: [
      "Vi går igenom räkenskapsårets bokföring och stämmer av kontona",
      "Vi bokar bokslutsposter och tar fram resultat- och balansräkning",
      "Vi upprättar årsredovisning eller årsbokslut och går igenom det med dig",
      "Styrelsen skriver under och årsstämman fastställer resultat- och balansräkningen",
      "Årsredovisningen med fastställelseintyg lämnas in till Bolagsverket",
    ],
    en: [
      "We go through the year's bookkeeping and reconcile the accounts",
      "We post closing entries and produce the income statement and balance sheet",
      "We prepare the annual report or year-end accounts and go through them with you",
      "The board signs, and the annual general meeting adopts the income statement and balance sheet",
      "The annual report with its certificate of adoption is filed with Bolagsverket",
    ],
    ar: [
      "نراجع دفاتر السنة المالية (räkenskapsår) ونطابق الحسابات",
      "نسجّل قيود الإغلاق ونُعِدّ قائمة الدخل والميزانية",
      "نُعِدّ التقرير السنوي أو الحسابات الختامية ونراجعها معك",
      "يوقّع مجلس الإدارة، وتعتمد الجمعية العامة السنوية قائمة الدخل والميزانية",
      "يُقدَّم التقرير السنوي مع شهادة الاعتماد إلى هيئة تسجيل الشركات",
    ],
  },
  whatToPrepare: {
    sv: [
      "Kontoutdrag per sista dagen i räkenskapsåret för alla bankkonton",
      "Obetalda kund- och leverantörsfakturor vid årets slut",
      "Uppgifter om lager, inventarier och större inköp under året",
      "Förra årets årsredovisning eller bokslut och eventuella stämmoprotokoll",
    ],
    en: [
      "Bank statements for all accounts as of the last day of the financial year",
      "Unpaid customer and supplier invoices at year end",
      "Details of stock, equipment and larger purchases during the year",
      "Last year's annual report or accounts and any meeting minutes",
    ],
    ar: [
      "كشوف جميع الحسابات البنكية في آخر يوم من السنة المالية",
      "فواتير العملاء والموردين غير المدفوعة في نهاية السنة",
      "بيانات المخزون والمعدات والمشتريات الكبيرة خلال السنة",
      "التقرير السنوي أو الحسابات الختامية للسنة السابقة وأي محاضر اجتماعات",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Bokslut och årsredovisning: vad lagen kräver",
      },
      {
        type: "paragraph",
        text: "Ett bokslut avslutar räkenskapsårets bokföring. Kontona stäms av, intäkter och kostnader förs till rätt år och resultatet räknas fram. Varje aktiebolag ska sedan upprätta en årsredovisning och skicka in den till Bolagsverket. Till årsredovisningen hör ett fastställelseintyg i original, där en styrelseledamot eller vd intygar att årsstämman har fastställt resultat- och balansräkningen och anger stämmans datum och beslutet om vinst eller förlust. Intyget skrivs under på papper eller med e-legitimation i Bolagsverkets e-tjänst.",
      },
      {
        type: "paragraph",
        text: "Aktiebolag följer regelverket K2 eller K3 beroende på storlek och verksamhet. K3 är huvudregelverket, och mindre företag kan i vissa fall välja det förenklade K2. Vissa mindre företag, till exempel vissa fastighetsförvaltande företag, får dock inte använda K2.",
      },
      {
        type: "heading",
        level: 2,
        text: "Tidsgränser och förseningsavgifter för aktiebolag",
      },
      {
        type: "table",
        caption:
          "Aktiebolag, räkenskapsår som börjar 1 januari 2025 eller senare",
        head: ["Vad", "Tidsgräns eller belopp", "Kommentar"],
        rows: [
          [
            "Årsstämma",
            "Senast 6 månader efter räkenskapsårets slut",
            "Kalenderår 2026: senast 30 juni 2027",
          ],
          [
            "Inlämning till Bolagsverket",
            "Senast 7 månader efter räkenskapsårets slut",
            "Kalenderår 2026: senast 31 juli 2027",
          ],
          [
            "Förseningsavgift 1",
            "7 500 kronor (publikt aktiebolag 15 000)",
            "Redan vid en dags försening",
          ],
          [
            "Förseningsavgift 2",
            "7 500 kronor (publikt aktiebolag 15 000)",
            "Försening mer än två månader",
          ],
          [
            "Förseningsavgift 3",
            "15 000 kronor (publikt aktiebolag 30 000)",
            "Försening mer än fyra månader",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Kopian av årsredovisningen ska komma in inom en månad efter att stämman fastställt räkningarna, och Bolagsverket har ingen laglig möjlighet att förlänga tiden. För räkenskapsår som började före 1 januari 2025 gäller de tidigare avgifterna 5 000, 5 000 och 10 000 kronor. Saknas en fullständig årsredovisning efter 11 månader riskerar bolaget tvångslikvidation, och efter 15 månader blir styrelsen personligt betalningsansvarig för bolagets skulder. Att inte upprätta årsredovisningen inom sex månader kan dessutom vara bokföringsbrott.",
      },
      { type: "heading", level: 2, text: "Behöver bolaget en revisor?" },
      {
        type: "paragraph",
        text: "Ett privat aktiebolag behöver inte ha revisor så länge det inte har överskridit mer än ett av följande villkor under vart och ett av de två senaste räkenskapsåren: fler än 3 anställda i medeltal, mer än 1,5 miljoner kronor i balansomslutning och mer än 3 miljoner kronor i nettoomsättning. Inga ändrade gränser är beslutade för 2026 eller 2027. Har bolaget revisor lämnas revisionsberättelsen in tillsammans med årsredovisningen.",
      },
      {
        type: "heading",
        level: 2,
        text: "Räkneexempel: aktiebolag med kalenderår",
      },
      {
        type: "paragraph",
        text: "Ett privat aktiebolag har räkenskapsår 1 januari–31 december 2026. Årsstämman ska hållas senast 30 juni 2027, och årsredovisningen ska vara hos Bolagsverket senast 31 juli 2027. Både 2025 och 2026 hade bolaget 2 anställda, 1,2 miljoner kronor i balansomslutning och 3,4 miljoner kronor i nettoomsättning. Bara ett villkor, omsättningen, är överskridet, så bolaget behöver inte ha revisor.",
      },
      {
        type: "paragraph",
        text: "Kommer årsredovisningen in först i mitten av augusti 2027 blir förseningsavgiften 7 500 kronor. Saknas den fortfarande efter mer än två månaders försening tillkommer 7 500 kronor, och efter mer än fyra månader ytterligare 15 000 kronor. Det blir som mest 7 500 + 7 500 + 15 000 = 30 000 kronor.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vad gäller för olika företagsformer",
      },
      {
        type: "list",
        items: [
          "Aktiebolag: bokslut och årsredovisning enligt K2 eller K3, årsstämma inom sex månader och inlämning till Bolagsverket. Aktiebolag kan lämna in digitalt, och kompletta digitala inlämningar registreras direkt.",
          "Enskild firma: ett årsbokslut, i många fall ett förenklat årsbokslut, som blir underlaget för NE-bilagan i [deklarationen](service:tax-reporting).",
          "Handelsbolag: vi går igenom vilken form av bokslut som gäller för just ert bolag och era delägare.",
          "Ekonomisk förening: från räkenskapsår som börjar 1 januari 2025 eller senare ska årsredovisningen skickas in till Bolagsverket, med samma förseningsavgifter som för privata aktiebolag. Inlämningen sker på papper, även för räkenskapsår 2026.",
        ],
      },
      { type: "heading", level: 2, text: "Vanliga misstag" },
      {
        type: "list",
        items: [
          "Att börja med bokslutet för sent. Stämman ska hållas inom sex månader, och årsredovisningen behöver vara klar före den.",
          "Att skicka in utan fastställelseintyg eller utan datum. Årsredovisningen ska dateras när räkenskapsåret börjar 1 juli 2024 eller senare.",
          "Att missa revisionsplikten när bolaget växer. Bolagsverket skickar brev till aktiebolag som kan behöva revisor men saknar en.",
          "Att låta fel ligga kvar i bokföringen. Avvikelser som hittas vid avstämningen är enklare att [rätta](service:bookkeeping-correction) före bokslutet än efter.",
        ],
      },
      { type: "heading", level: 2, text: "Så arbetar vi med ditt bokslut" },
      {
        type: "paragraph",
        text: "Vi arbetar i Fortnox, vårt systerbolags program [Boknova](boknova:bokslut) eller det program du redan använder, och tar emot underlag digitalt. Sköter vi din [löpande bokföring](service:bookkeeping) under året blir bokslutet en fortsättning på samma arbete. Du har kontakt med Hadi Al Maani, auktoriserad redovisningskonsult, på svenska, engelska eller arabiska. Vi har kontor i Trollhättan och Mellerud och hjälper företag i hela Sverige digitalt. [Kontakta oss om ditt bokslut](contact:annual-closing).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Annual accounts in Sweden: what the law requires",
      },
      {
        type: "paragraph",
        text: "The annual accounts (bokslut) close the financial year's bookkeeping. The accounts are reconciled, income and costs are assigned to the right year, and the result is calculated. Every limited company must then prepare an annual report (årsredovisning) and file it with Bolagsverket. The report needs an original certificate of adoption (fastställelseintyg), in which a board member or the managing director certifies that the annual general meeting adopted the income statement and balance sheet, and states the meeting date and the decision on the profit or loss. It is signed on paper or with e-ID in Bolagsverket's e-service.",
      },
      {
        type: "paragraph",
        text: "Limited companies follow the K2 or K3 framework depending on their size and business. K3 is the main framework, and smaller companies can in some cases choose the simplified K2. Some smaller companies, such as certain property management companies, may not use K2.",
      },
      {
        type: "heading",
        level: 2,
        text: "Deadlines and late fees for limited companies",
      },
      {
        type: "table",
        caption:
          "Limited companies, financial years starting on or after 1 January 2025",
        head: ["What", "Deadline or amount", "Note"],
        rows: [
          [
            "Annual general meeting (årsstämma)",
            "Within 6 months of the financial year end",
            "Calendar year 2026: by 30 June 2027",
          ],
          [
            "Filing with Bolagsverket",
            "Within 7 months of the financial year end",
            "Calendar year 2026: by 31 July 2027",
          ],
          [
            "Late fee 1",
            "SEK 7,500 (public company SEK 15,000)",
            "From one day late",
          ],
          [
            "Late fee 2",
            "SEK 7,500 (public company SEK 15,000)",
            "More than two months late",
          ],
          [
            "Late fee 3",
            "SEK 15,000 (public company SEK 30,000)",
            "More than four months late",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "The copy must arrive within one month after the meeting adopts the accounts, and Bolagsverket has no legal way to extend the deadline. For financial years that started before 1 January 2025, the old fees of SEK 5,000, 5,000 and 10,000 apply. If no complete annual report has arrived within 11 months, the company risks compulsory liquidation, and after 15 months the board becomes personally liable for the company's debts. Failing to prepare the annual report within six months can also be an accounting offence (bokföringsbrott).",
      },
      {
        type: "heading",
        level: 2,
        text: "Does the company need an auditor?",
      },
      {
        type: "paragraph",
        text: "A private limited company does not need an auditor (revisor) unless it has exceeded more than one of these thresholds in each of the last two financial years: more than 3 employees on average, a balance sheet total above SEK 1.5 million, and net turnover above SEK 3 million. No change to these thresholds has been decided for 2026 or 2027. If the company has an auditor, the audit report is filed together with the annual report.",
      },
      {
        type: "heading",
        level: 2,
        text: "Worked example: a calendar-year limited company",
      },
      {
        type: "paragraph",
        text: "A private limited company has the financial year 1 January–31 December 2026. The annual general meeting must be held by 30 June 2027, and the annual report must reach Bolagsverket by 31 July 2027. In both 2025 and 2026 the company had 2 employees, a balance sheet total of SEK 1.2 million and net turnover of SEK 3.4 million. Only one threshold, turnover, is exceeded, so the company does not need an auditor.",
      },
      {
        type: "paragraph",
        text: "If the annual report only arrives in mid-August 2027, the late fee is SEK 7,500. If it is still missing more than two months late, another SEK 7,500 is added, and after more than four months a further SEK 15,000. The maximum is 7,500 + 7,500 + 15,000 = SEK 30,000.",
      },
      {
        type: "heading",
        level: 2,
        text: "What applies to each company type",
      },
      {
        type: "list",
        items: [
          "Limited company (aktiebolag): annual accounts and an annual report under K2 or K3, an annual general meeting within six months, and filing with Bolagsverket. Limited companies can file digitally, and complete digital filings are registered immediately.",
          "Sole trader (enskild firma): year-end accounts (årsbokslut), in many cases simplified year-end accounts (förenklat årsbokslut), which form the basis for the NE-bilaga in your [tax return](service:tax-reporting).",
          "Trading partnership (handelsbolag): we go through which kind of year-end closing applies to your partnership and its partners.",
          "Economic association (ekonomisk förening): from financial years starting on or after 1 January 2025, the annual report must be filed with Bolagsverket, with the same late fees as a private limited company. Filing is on paper, including for financial year 2026.",
        ],
      },
      { type: "heading", level: 2, text: "Common mistakes" },
      {
        type: "list",
        items: [
          "Starting the closing too late. The meeting must be held within six months, and the annual report has to be ready before it.",
          "Filing without a certificate of adoption or without a date. The annual report must be dated when the financial year starts on or after 1 July 2024.",
          "Missing the audit requirement as the company grows. Bolagsverket sends letters to limited companies that may need an auditor but have none.",
          "Leaving errors in the books. Discrepancies found during reconciliation are easier to [correct](service:bookkeeping-correction) before the closing than after.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How we work on your annual accounts",
      },
      {
        type: "paragraph",
        text: "We work in Fortnox, our sister company's software [Boknova](boknova:bokslut) or the one you already use, and receive documents digitally. If we handle your [bookkeeping](service:bookkeeping) during the year, the closing continues the same work. You deal directly with Hadi Al Maani, an authorized accounting consultant, in English, Swedish or Arabic. We have offices in Trollhättan and Mellerud and help businesses all over Sweden digitally. [Contact us about your annual accounts](contact:annual-closing).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "الحسابات الختامية والتقرير السنوي: ماذا يتطلب القانون؟",
      },
      {
        type: "paragraph",
        text: "الحسابات الختامية (bokslut) تُغلق مسك الدفاتر (bokföring) للسنة المالية (räkenskapsår). تُطابَق الحسابات، وتُنسب الإيرادات والتكاليف إلى السنة الصحيحة، وتُحسب النتيجة. ثم يجب على كل شركة محدودة (aktiebolag, AB) أن تُعِدّ التقرير السنوي (årsredovisning) وترسله إلى هيئة تسجيل الشركات (Bolagsverket). ويُرفق بالتقرير شهادة اعتماد أصلية (fastställelseintyg)، يؤكد فيها عضو في مجلس الإدارة أو المدير التنفيذي أن الجمعية العامة السنوية اعتمدت قائمة الدخل والميزانية، مع ذكر تاريخ الاجتماع والقرار بشأن الربح أو الخسارة. وتُوقَّع ورقيًا أو بالهوية الإلكترونية في الخدمة الإلكترونية للهيئة.",
      },
      {
        type: "paragraph",
        text: "تتبع الشركة المحدودة إطار K2 أو K3 بحسب حجمها ونشاطها. K3 هو الإطار الرئيسي، ويمكن للشركات الأصغر في بعض الحالات اختيار إطار K2 المبسط. لكن بعض الشركات الصغيرة، مثل بعض شركات إدارة العقارات، لا يحق لها استخدام K2.",
      },
      {
        type: "heading",
        level: 2,
        text: "المواعيد ورسوم التأخير للشركات المحدودة",
      },
      {
        type: "table",
        caption:
          "الشركات المحدودة، السنوات المالية التي تبدأ في 1 يناير 2025 أو بعده",
        head: ["البند", "الموعد أو المبلغ", "ملاحظة"],
        rows: [
          [
            "الجمعية العامة السنوية (årsstämma)",
            "خلال 6 أشهر من نهاية السنة المالية",
            "السنة الميلادية 2026: حتى 30 يونيو 2027",
          ],
          [
            "التقديم إلى هيئة تسجيل الشركات",
            "خلال 7 أشهر من نهاية السنة المالية",
            "السنة الميلادية 2026: حتى 31 يوليو 2027",
          ],
          [
            "رسوم التأخير 1",
            "7,500 كرونة (الشركة العامة 15,000)",
            "من أول يوم تأخير",
          ],
          [
            "رسوم التأخير 2",
            "7,500 كرونة (الشركة العامة 15,000)",
            "تأخير أكثر من شهرين",
          ],
          [
            "رسوم التأخير 3",
            "15,000 كرونة (الشركة العامة 30,000)",
            "تأخير أكثر من أربعة أشهر",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "يجب أن تصل النسخة خلال شهر من اعتماد الجمعية العامة للحسابات، ولا تملك هيئة تسجيل الشركات أي إمكانية قانونية لتمديد المهلة. وللسنوات المالية التي بدأت قبل 1 يناير 2025 تسري الرسوم السابقة: 5,000 و5,000 و10,000 كرونة. وإذا لم يصل تقرير سنوي كامل خلال 11 شهرًا، تتعرض الشركة لخطر التصفية الإجبارية، وبعد 15 شهرًا يصبح مجلس الإدارة مسؤولًا شخصيًا عن ديون الشركة. كما أن عدم إعداد التقرير السنوي خلال ستة أشهر قد يُعدّ جريمة محاسبية (bokföringsbrott).",
      },
      {
        type: "heading",
        level: 2,
        text: "هل تحتاج الشركة إلى مدقق حسابات؟",
      },
      {
        type: "paragraph",
        text: "لا تحتاج الشركة المحدودة الخاصة إلى مدقق حسابات (revisor) ما لم تتجاوز أكثر من شرط واحد من الشروط التالية في كل سنة من السنتين الماليتين الأخيرتين: أكثر من 3 موظفين في المتوسط، ومجموع ميزانية يزيد على 1.5 مليون كرونة، وصافي مبيعات يزيد على 3 ملايين كرونة. ولم يُقرَّر أي تغيير في هذه الحدود لعامي 2026 و2027. وإذا كان للشركة مدقق، يُقدَّم تقرير التدقيق مع التقرير السنوي.",
      },
      {
        type: "heading",
        level: 2,
        text: "مثال حسابي: شركة محدودة سنتها المالية ميلادية",
      },
      {
        type: "paragraph",
        text: "شركة محدودة خاصة سنتها المالية من 1 يناير إلى 31 ديسمبر 2026. يجب عقد الجمعية العامة السنوية حتى 30 يونيو 2027، ويجب أن يصل التقرير السنوي إلى هيئة تسجيل الشركات حتى 31 يوليو 2027. في 2025 و2026 كان لدى الشركة موظفان، ومجموع ميزانية 1.2 مليون كرونة، وصافي مبيعات 3.4 ملايين كرونة. تجاوزت الشركة شرطًا واحدًا فقط، وهو المبيعات، فلا تحتاج إلى مدقق حسابات.",
      },
      {
        type: "paragraph",
        text: "إذا وصل التقرير السنوي في منتصف أغسطس 2027، تبلغ رسوم التأخير 7,500 كرونة. وإذا بقي غائبًا بعد تأخير يزيد على شهرين تُضاف 7,500 كرونة، وبعد أكثر من أربعة أشهر تُضاف 15,000 كرونة أخرى. والحد الأقصى هو 7,500 + 7,500 + 15,000 = 30,000 كرونة.",
      },
      {
        type: "heading",
        level: 2,
        text: "ما الذي ينطبق على كل شكل من أشكال الشركات",
      },
      {
        type: "list",
        items: [
          "الشركة المحدودة: حسابات ختامية وتقرير سنوي وفق K2 أو K3، وجمعية عامة خلال ستة أشهر، وتقديم إلى هيئة تسجيل الشركات. ويمكن للشركة المحدودة التقديم إلكترونيًا، ويُسجَّل التقديم الإلكتروني الكامل فورًا.",
          "الشركة الفردية (enskild firma): حسابات ختامية سنوية (årsbokslut)، وفي حالات كثيرة الحسابات الختامية المبسطة (förenklat årsbokslut)، وهي أساس ملحق NE في [الإقرار الضريبي](service:tax-reporting).",
          "شركة التضامن (handelsbolag, HB): نراجع معكم نوع الإغلاق السنوي الذي ينطبق على شركتكم وشركائها.",
          "الجمعية الاقتصادية (ekonomisk förening): من السنوات المالية التي تبدأ في 1 يناير 2025 أو بعده، يجب تقديم التقرير السنوي إلى هيئة تسجيل الشركات، مع رسوم التأخير نفسها المطبقة على الشركة المحدودة الخاصة. ويكون التقديم ورقيًا، بما في ذلك السنة المالية 2026.",
        ],
      },
      { type: "heading", level: 2, text: "أخطاء شائعة" },
      {
        type: "list",
        items: [
          "البدء بالحسابات الختامية متأخرًا. يجب عقد الجمعية العامة خلال ستة أشهر، ويجب أن يكون التقرير السنوي جاهزًا قبلها.",
          "التقديم دون شهادة اعتماد أو دون تاريخ. يجب تأريخ التقرير السنوي إذا بدأت السنة المالية في 1 يوليو 2024 أو بعده.",
          "عدم الانتباه لإلزامية التدقيق عندما تكبر الشركة. ترسل هيئة تسجيل الشركات رسائل إلى الشركات المحدودة التي قد تحتاج إلى مدقق وليس لديها مدقق.",
          "ترك الأخطاء في الدفاتر. الفروقات التي تظهر عند المطابقة أسهل في [التصحيح](service:bookkeeping-correction) قبل الحسابات الختامية منها بعدها.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "كيف نعمل على حساباتك الختامية",
      },
      {
        type: "paragraph",
        text: "نعمل في Fortnox أو في برنامج [Boknova](boknova:bokslut) من شركتنا الشقيقة أو في البرنامج الذي تستخدمه حاليًا، ونستلم المستندات رقميًا. وإذا كنا نتولى [مسك دفاترك](service:bookkeeping) خلال السنة، تكون الحسابات الختامية امتدادًا للعمل نفسه. تتواصل مباشرة مع هادي المعاني، مستشار المحاسبة المعتمد (Srf)، بالعربية أو السويدية أو الإنجليزية. لدينا مكتبان في ترولهتان وميلرود، ونخدم الشركات في كل السويد رقميًا. [تواصل معنا بشأن حساباتك الختامية](contact:annual-closing).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-annual-closing-difference",
    "faq-annual-closing-timing",
    "faq-annual-closing-late-fee",
    "faq-annual-closing-auditor",
    "faq-annual-closing-certificate",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Bolagsverket: Årsredovisning för aktiebolag",
      url: "https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag.759.html",
    },
    {
      label: "Bolagsverket: Förseningsavgifter för aktiebolag",
      url: "https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag/forseningsavgifteraktiebolag.797.html",
    },
    {
      label: "Bolagsverket: Fastställelseintyg",
      url: "https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag/delarochbilagoriarsredovisningen/faststallelseintyg.763.html",
    },
    {
      label: "Bolagsverket: Revisor i aktiebolag",
      url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag/revisoriaktiebolag.521.html",
    },
    {
      label: "Sveriges riksdag: Årsredovisningslag (1995:1554)",
      url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/arsredovisningslag-19951554_sfs-1995-1554/",
    },
  ],
};

export const annualClosingFaqs: Faq[] = [
  {
    id: "faq-annual-closing-difference",
    scope: { serviceKey: "annual-closing" },
    question: {
      sv: "Vad är skillnaden mellan bokslut och årsredovisning?",
      en: "What is the difference between annual accounts and an annual report?",
      ar: "ما الفرق بين الحسابات الختامية والتقرير السنوي؟",
    },
    answer: {
      sv: "Bokslutet avslutar räkenskapsårets bokföring: kontona stäms av och resultatet räknas fram, och det blir underlaget för deklarationen. Årsredovisningen är den formella handling som varje aktiebolag ska upprätta, få fastställd på årsstämman och skicka in till Bolagsverket senast sju månader efter räkenskapsårets slut. En enskild firma gör i stället ett årsbokslut, ofta ett förenklat årsbokslut, som blir underlaget för NE-bilagan.",
      en: "The annual accounts (bokslut) close the financial year's bookkeeping: the accounts are reconciled and the result calculated, forming the basis for the tax return. The annual report (årsredovisning) is the formal document every limited company must prepare, have adopted at the annual general meeting and file with Bolagsverket within seven months of the year end. A sole trader instead prepares year-end accounts (årsbokslut), often simplified, which feed into the NE-bilaga.",
      ar: "الحسابات الختامية (bokslut) تُغلق دفاتر السنة المالية: تُطابَق الحسابات وتُحسب النتيجة، وتكون أساس الإقرار الضريبي. أما التقرير السنوي (årsredovisning) فهو المستند الرسمي الذي يجب على كل شركة محدودة (AB) إعداده واعتماده في الجمعية العامة السنوية وتقديمه إلى هيئة تسجيل الشركات (Bolagsverket) خلال سبعة أشهر من نهاية السنة المالية. أما الشركة الفردية فتُعِدّ حسابات ختامية سنوية، وغالبًا الحسابات الختامية المبسطة (förenklat årsbokslut)، وهي أساس ملحق NE.",
    },
  },
  {
    id: "faq-annual-closing-timing",
    scope: { serviceKey: "annual-closing" },
    question: {
      sv: "När ska bokslutet och årsredovisningen vara klara?",
      en: "When do the annual accounts and annual report need to be ready?",
      ar: "متى يجب أن تكون الحسابات الختامية والتقرير السنوي جاهزة؟",
    },
    answer: {
      sv: "För ett aktiebolag ska årsstämman hållas senast sex månader efter räkenskapsårets slut, och årsredovisningen ska vara hos Bolagsverket senast sju månader efter. Med kalenderår 2026 betyder det stämma senast 30 juni 2027 och inlämning senast 31 juli 2027. Bokslutet behöver alltså vara klart i god tid före stämman. Bolagsverket kan inte förlänga tiden.",
      en: "For a limited company, the annual general meeting must be held within six months of the financial year end, and the annual report must reach Bolagsverket within seven months. For calendar year 2026 that means a meeting by 30 June 2027 and filing by 31 July 2027. The accounts therefore need to be ready well before the meeting. Bolagsverket cannot extend the deadline.",
      ar: "بالنسبة للشركة المحدودة، يجب عقد الجمعية العامة السنوية خلال ستة أشهر من نهاية السنة المالية، ويجب أن يصل التقرير السنوي إلى هيئة تسجيل الشركات خلال سبعة أشهر. وللسنة الميلادية 2026 يعني ذلك عقد الجمعية حتى 30 يونيو 2027 والتقديم حتى 31 يوليو 2027. لذا يجب أن تكون الحسابات الختامية جاهزة قبل الجمعية بوقت كافٍ. ولا تستطيع الهيئة تمديد المهلة.",
    },
  },
  {
    id: "faq-annual-closing-late-fee",
    scope: { serviceKey: "annual-closing" },
    question: {
      sv: "Vad blir förseningsavgiften för en sen årsredovisning?",
      en: "What is the late fee for filing the annual report late?",
      ar: "كم تبلغ رسوم التأخير عند تقديم التقرير السنوي متأخرًا؟",
    },
    answer: {
      sv: "För privata aktiebolag med räkenskapsår som börjar 1 januari 2025 eller senare är förseningsavgiften 7 500 kronor redan vid en dags försening. Vid mer än två månaders försening tillkommer 7 500 kronor och vid mer än fyra månader 15 000 kronor, totalt 30 000 kronor. För publika aktiebolag är beloppen dubbla. Ekonomiska föreningar betalar samma avgifter som privata aktiebolag.",
      en: "For private limited companies with financial years starting on or after 1 January 2025, the late fee is SEK 7,500 from the first day. More than two months late adds SEK 7,500, and more than four months adds SEK 15,000, a total of SEK 30,000. Public limited companies pay double. Economic associations pay the same fees as private limited companies.",
      ar: "للشركات المحدودة الخاصة التي تبدأ سنتها المالية في 1 يناير 2025 أو بعده، تبلغ رسوم التأخير (förseningsavgift) 7,500 كرونة من أول يوم تأخير. وإذا تجاوز التأخير شهرين تُضاف 7,500 كرونة، وإذا تجاوز أربعة أشهر تُضاف 15,000 كرونة، ليصل المجموع إلى 30,000 كرونة. وتدفع الشركات المحدودة العامة ضعف هذه المبالغ، وتدفع الجمعيات الاقتصادية الرسوم نفسها التي تدفعها الشركات الخاصة.",
    },
  },
  {
    id: "faq-annual-closing-auditor",
    scope: { serviceKey: "annual-closing" },
    question: {
      sv: "Behöver mitt aktiebolag en revisor?",
      en: "Does my limited company need an auditor?",
      ar: "هل تحتاج شركتي المحدودة إلى مدقق حسابات؟",
    },
    answer: {
      sv: "Bara om bolaget har överskridit mer än ett av tre gränsvärden under vart och ett av de två senaste räkenskapsåren: fler än 3 anställda i medeltal, mer än 1,5 miljoner kronor i balansomslutning och mer än 3 miljoner kronor i nettoomsättning. Revisionsplikt på grund av storlek gäller därför tidigast från det tredje räkenskapsåret. Publika aktiebolag ska alltid ha revisor. Inga ändrade gränser är beslutade för 2027.",
      en: "Only if the company has exceeded more than one of three thresholds in each of the last two financial years: more than 3 employees on average, a balance sheet total above SEK 1.5 million, and net turnover above SEK 3 million. A size-based audit requirement therefore applies from the third financial year at the earliest. Public limited companies always need an auditor. No change to the thresholds has been decided for 2027.",
      ar: "فقط إذا تجاوزت الشركة أكثر من حد واحد من ثلاثة حدود في كل سنة من السنتين الماليتين الأخيرتين: أكثر من 3 موظفين في المتوسط، ومجموع ميزانية يزيد على 1.5 مليون كرونة، وصافي مبيعات يزيد على 3 ملايين كرونة. لذلك لا تبدأ إلزامية التدقيق بسبب الحجم قبل السنة المالية الثالثة. والشركة المحدودة العامة تحتاج دائمًا إلى مدقق حسابات (revisor). ولم يُقرَّر أي تغيير في هذه الحدود لعام 2027.",
    },
  },
  {
    id: "faq-annual-closing-certificate",
    scope: { serviceKey: "annual-closing" },
    question: {
      sv: "Vad är ett fastställelseintyg, och kan årsredovisningen lämnas in digitalt?",
      en: "What is a fastställelseintyg, and can the annual report be filed digitally?",
      ar: "ما هي شهادة الاعتماد (fastställelseintyg)، وهل يمكن تقديم التقرير السنوي إلكترونيًا؟",
    },
    answer: {
      sv: "Fastställelseintyget är ett intyg på årsredovisningen om att årsstämman har fastställt resultat- och balansräkningen. Det ska vara i original, undertecknat av en styrelseledamot eller vd, och ange stämmans datum och beslutet om vinst eller förlust. Aktiebolag kan lämna in årsredovisningen digitalt och skriva under intyget med e-legitimation. Ekonomiska föreningar och andra företagsformer lämnar fortfarande in på papper.",
      en: "The fastställelseintyg (certificate of adoption) confirms on the annual report that the annual general meeting adopted the income statement and balance sheet. It must be an original, signed by a board member or the managing director, and state the meeting date and the decision on the profit or loss. Limited companies can file digitally and sign the certificate with e-ID. Economic associations and other company types still file on paper.",
      ar: "شهادة الاعتماد تؤكد على التقرير السنوي أن الجمعية العامة السنوية اعتمدت قائمة الدخل والميزانية. ويجب أن تكون أصلية، يوقّعها عضو في مجلس الإدارة أو المدير التنفيذي، وأن تذكر تاريخ الاجتماع والقرار بشأن الربح أو الخسارة. ويمكن للشركة المحدودة تقديم التقرير إلكترونيًا وتوقيع الشهادة بالهوية الإلكترونية، أما الجمعيات الاقتصادية وأشكال الشركات الأخرى فما زالت تقدّمه ورقيًا.",
    },
  },
];
