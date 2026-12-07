import type { Faq, Service } from "../types";

export const annualClosing: Service = {
  key: "annual-closing",
  order: 9,
  slug: {
    sv: "bokslut-och-arsredovisning",
    en: "annual-accounts",
    ar: "الإغلاق-السنوي",
  },
  name: {
    sv: "Bokslut och årsredovisning",
    en: "Annual accounts",
    ar: "الإغلاق السنوي",
  },
  summary: {
    sv: "Hjälp med bokslut och årsredovisning för aktiebolag och andra företag i Sverige. Vi sammanställer räkenskapsåret, säkerställer att underlaget stämmer och hjälper dig att färdigställa och, där det krävs, lämna in årsredovisningen till Bolagsverket i tid.",
    en: "Help with annual accounts and annual reports for limited companies and other businesses in Sweden. We compile the financial year, make sure the figures add up, and help you finalize and, where required, submit the annual report to Bolagsverket on time.",
    ar: "مساعدة في إعداد الحسابات الختامية والقوائم المالية السنوية للشركات المحدودة وغيرها من الشركات في السويد. نجمّع بيانات السنة المالية، ونتأكد من صحة الأرقام، ونساعدك على استكمال القوائم المالية السنوية وتقديمها إلى مكتب تسجيل الشركات (Bolagsverket) في الوقت المحدد عند الاقتضاء.",
  },
  teaser: {
    sv: "Bokslut och årsredovisning, klara och inlämnade i tid.",
    en: "Annual accounts and annual reports, finalized and filed on time.",
    ar: "الحسابات الختامية والقوائم المالية السنوية، جاهزة ومقدَّمة في موعدها.",
  },
  whoItsFor: {
    sv: [
      "Aktiebolag som ska upprätta årsredovisning",
      "Enskilda firmor och handelsbolag som ska göra bokslut",
      "Företag som vill ha ett bokslut som är kvalitetssäkrat inför deklaration",
    ],
    en: [
      "Limited companies that need to prepare annual reports",
      "Sole traders and trading partnerships that need annual accounts",
      "Businesses that want a quality-checked closing before filing their tax return",
    ],
    ar: [
      "الشركات المحدودة التي يتعين عليها إعداد قوائم مالية سنوية",
      "المنشآت الفردية وشركات التضامن التي تحتاج إلى إغلاق حسابات سنوي",
      "الشركات الراغبة في إغلاق حسابات موثوق قبل تقديم الإقرار الضريبي",
    ],
  },
  whatsIncluded: {
    sv: [
      "Sammanställning och avstämning av räkenskapsårets bokföring",
      "Upprättande av bokslut enligt gällande regelverk",
      "Färdigställande av årsredovisning för aktiebolag där det krävs",
      "Genomgång av resultatet med dig innan inlämning",
    ],
    en: [
      "Compiling and reconciling the financial year's bookkeeping",
      "Preparing the closing in line with applicable rules",
      "Finalizing the annual report for limited companies where required",
      "Reviewing the result with you before submission",
    ],
    ar: [
      "تجميع محاسبة السنة المالية ومطابقتها",
      "إعداد الإغلاق الحسابي وفق الأنظمة المعمول بها",
      "استكمال القوائم المالية السنوية للشركات المحدودة عند الاقتضاء",
      "مراجعة النتيجة معك قبل التقديم",
    ],
  },
  process: {
    sv: [
      "Vi går igenom bokföringen för hela räkenskapsåret",
      "Vi stämmer av och rättar eventuella avvikelser tillsammans med dig",
      "Vi upprättar bokslut och, där det krävs, årsredovisning",
      "Du får underlaget för genomläsning innan det färdigställs och lämnas in",
    ],
    en: [
      "We go through the bookkeeping for the entire financial year",
      "We reconcile and correct any discrepancies together with you",
      "We prepare the closing and, where required, the annual report",
      "You get the documentation to review before it's finalized and submitted",
    ],
    ar: [
      "نراجع المحاسبة لكامل السنة المالية",
      "نطابق البيانات ونصحح أي تباينات معك",
      "نُعِدّ الإغلاق الحسابي والقوائم المالية السنوية عند الاقتضاء",
      "تحصل على المستندات لمراجعتها قبل استكمالها وتقديمها",
    ],
  },
  whatToPrepare: {
    sv: [
      "Fullständig bokföring för räkenskapsåret",
      "Kontoutdrag och avstämningsunderlag",
      "Uppgifter om eventuella särskilda händelser under året, till exempel investeringar eller ägarförändringar",
    ],
    en: [
      "Complete bookkeeping for the financial year",
      "Bank statements and reconciliation documentation",
      "Information on any special events during the year, such as investments or ownership changes",
    ],
    ar: [
      "محاسبة كاملة للسنة المالية",
      "كشوف حساب بنكية ومستندات مطابقة",
      "معلومات عن أي أحداث خاصة خلال العام، مثل الاستثمارات أو تغييرات الملكية",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Bokslut och årsredovisning – vad är skillnaden?",
      },
      {
        type: "paragraph",
        text: "Ett bokslut är sammanställningen av räkenskapsårets bokföring och ligger till grund för både den interna uppföljningen och deklarationen. En årsredovisning är den formella handling som alla aktiebolag ska upprätta enligt årsredovisningslagen och lämna in till Bolagsverket, senast sju månader efter räkenskapsårets slut.",
      },
      { type: "heading", level: 2, text: "Ett bra underlag för framtiden" },
      {
        type: "paragraph",
        text: "Ett tydligt bokslut gör det enklare att följa upp företagets utveckling år för år, och är ofta efterfrågat av banker och andra parter.",
      },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Annual accounts and annual reports – what's the difference?",
      },
      {
        type: "paragraph",
        text: "Annual accounts are the compilation of the financial year's bookkeeping, forming the basis for both internal follow-up and your tax return. An annual report is the formal document every Swedish limited company must prepare under the Annual Accounts Act and file with Bolagsverket, no later than seven months after the end of its financial year.",
      },
      { type: "heading", level: 2, text: "A solid basis for the future" },
      {
        type: "paragraph",
        text: "A clear closing makes it easier to track your company's development year by year, and is often requested by banks and other parties.",
      },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "الحسابات الختامية والقوائم المالية السنوية – ما الفرق؟",
      },
      {
        type: "paragraph",
        text: "الحسابات الختامية هي تجميع لمحاسبة السنة المالية، وتشكّل الأساس للمتابعة الداخلية والإقرار الضريبي. أما التقرير السنوي (årsredovisning) فهو المستند الرسمي الذي يجب على كل شركة محدودة (AB) إعداده وفق قانون التقارير السنوية وتقديمه إلى هيئة تسجيل الشركات (Bolagsverket) خلال سبعة أشهر من نهاية سنتها المالية.",
      },
      { type: "heading", level: 2, text: "أساس جيد للمستقبل" },
      {
        type: "paragraph",
        text: "يسهّل الإغلاق الحسابي الواضح متابعة تطور شركتك عامًا بعد عام، وغالبًا ما تطلبه البنوك وأطراف أخرى.",
      },
    ],
  },
  faqIds: ["faq-annual-closing-difference", "faq-annual-closing-timing"],
  lastReviewed: "2026-09-06",
};

export const annualClosingFaqs: Faq[] = [
  {
    id: "faq-annual-closing-difference",
    scope: { serviceKey: "annual-closing" },
    question: {
      sv: "Vad är skillnaden mellan bokslut och årsredovisning?",
      en: "What's the difference between annual accounts and an annual report?",
      ar: "ما الفرق بين الحسابات الختامية والقوائم المالية السنوية؟",
    },
    answer: {
      sv: "Bokslutet sammanställer räkenskapsårets bokföring och är underlaget för deklarationen. Årsredovisningen är den formella handling som alla aktiebolag ska upprätta och skicka in till Bolagsverket, senast sju månader efter räkenskapsårets slut.",
      en: "The annual accounts (bokslut) compile the financial year's bookkeeping and are the basis for the tax return. The annual report (årsredovisning) is the formal document every limited company must prepare and file with Bolagsverket, no later than seven months after the end of its financial year.",
      ar: "تجمع الحسابات الختامية (bokslut) محاسبة السنة المالية، وهي الأساس الذي يُبنى عليه الإقرار الضريبي. أما التقرير السنوي (årsredovisning) فهو المستند الرسمي الذي يجب على كل شركة محدودة (AB) إعداده وتقديمه إلى هيئة تسجيل الشركات (Bolagsverket) خلال سبعة أشهر من نهاية سنتها المالية.",
    },
  },
  {
    id: "faq-annual-closing-timing",
    scope: { serviceKey: "annual-closing" },
    question: {
      sv: "När ska bokslutet vara klart?",
      en: "When does the closing need to be ready?",
      ar: "متى يجب أن يكون الإغلاق الحسابي جاهزًا؟",
    },
    answer: {
      sv: "Det styrs av ditt räkenskapsår och gällande lagkrav. Vi hjälper dig att planera i god tid så att bokslut och eventuell årsredovisning blir klara inom rätt tidsram.",
      en: "That's determined by your financial year and applicable legal requirements. We help you plan well in advance so the closing and any annual report are ready within the right timeframe.",
      ar: "يتحدد ذلك وفق سنتك المالية والمتطلبات القانونية المعمول بها. نساعدك على التخطيط مسبقًا بوقت كافٍ حتى يكون الإغلاق الحسابي وأي قوائم مالية سنوية جاهزة ضمن الإطار الزمني الصحيح.",
    },
  },
];
