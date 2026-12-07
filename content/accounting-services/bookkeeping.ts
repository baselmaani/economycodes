import type { Faq, Service } from "../types";

export const bookkeeping: Service = {
  key: "bookkeeping",
  order: 1,
  slug: { sv: "bokforing", en: "bookkeeping", ar: "المحاسبة" },
  // "مسك الدفاتر" (bookkeeping), not "المحاسبة": that is the accounting hub's name.
  name: { sv: "Bokföring", en: "Bookkeeping", ar: "مسك الدفاتر" },
  summary: {
    sv: "Bokföring för småföretag, aktiebolag och enskilda firmor i Sverige. Vi hjälper dig att hålla ordning på verifikationer, moms och rapportering så att din bokföring är aktuell och redo när den behövs — för dig själv, myndigheter eller banker.",
    en: "Bookkeeping for small businesses, limited companies, and sole traders in Sweden. We help you keep your vouchers, VAT, and reporting in order, so your bookkeeping is always current and ready when you need it — for yourself, the authorities, or your bank.",
    ar: "مسك الدفاتر للشركات الصغيرة والشركات المحدودة والمنشآت الفردية في السويد. نساعدك على تنظيم المستندات وضريبة القيمة المضافة والتقارير، بحيث تكون دفاترك دائمًا محدّثة وجاهزة عند الحاجة إليها — سواء لك أو للجهات الرسمية أو للبنوك.",
  },
  teaser: {
    sv: "Löpande bokföring, moms och rapportering för småföretag och aktiebolag.",
    en: "Ongoing bookkeeping, VAT and reporting for small businesses and limited companies.",
    ar: "مسك دفاتر مستمر وضريبة القيمة المضافة وتقارير للشركات الصغيرة والمحدودة.",
  },
  whoItsFor: {
    sv: [
      "Nystartade och etablerade små och medelstora företag",
      "Enskilda näringsidkare som vill lämna över det löpande arbetet",
      "Företagare som behöver kommunicera på svenska, engelska eller arabiska",
    ],
    en: [
      "New and established small and medium-sized businesses",
      "Sole traders who want to hand off the day-to-day work",
      "Business owners who need to communicate in Swedish, English, or Arabic",
    ],
    ar: [
      "الشركات الصغيرة والمتوسطة الناشئة والراسخة",
      "أصحاب المنشآت الفردية الراغبين في تسليم العمل اليومي لجهة متخصصة",
      "أصحاب الأعمال الذين يحتاجون إلى التواصل بالسويدية أو الإنجليزية أو العربية",
    ],
  },
  whatsIncluded: {
    sv: [
      "Löpande registrering av affärshändelser och underlag",
      "Avstämning av bokföring mot bank och kvitton",
      "Hjälp inför moms- och periodrapportering",
      "Kontakt och avstämning löpande under året",
    ],
    en: [
      "Ongoing recording of transactions and supporting documents",
      "Reconciling your bookkeeping against your bank and receipts",
      "Help preparing VAT and periodic reporting",
      "Ongoing contact and reconciliation throughout the year",
    ],
    ar: [
      "تسجيل مستمر للمعاملات والمستندات الداعمة",
      "مطابقة المحاسبة مع كشوف البنك والإيصالات",
      "المساعدة في إعداد تقارير ضريبة القيمة المضافة والتقارير الدورية",
      "تواصل ومطابقة مستمرَّين على مدار العام",
    ],
  },
  process: {
    sv: [
      "Vi går igenom ditt företag, din verksamhet och vilket underlag som finns",
      "Vi kommer överens om hur underlag ska skickas in och hur ofta",
      "Vi sköter den löpande registreringen och stämmer av med dig vid behov",
      "Du får löpande återkoppling så att du alltid vet var ditt företag står",
    ],
    en: [
      "We go through your company, your business, and what documentation exists",
      "We agree on how and how often documentation should be sent in",
      "We handle the ongoing recording and reconcile with you as needed",
      "You get ongoing feedback so you always know where your company stands",
    ],
    ar: [
      "نراجع معك شركتك ونشاطها والمستندات المتوفرة",
      "نتفق على طريقة إرسال المستندات وتكرارها",
      "نتولى التسجيل المستمر ونطابقه معك عند الحاجة",
      "تحصل على تحديثات مستمرة لتعرف دائمًا وضع شركتك",
    ],
  },
  whatToPrepare: {
    sv: [
      "Grundläggande företagsuppgifter (organisationsnummer, bolagsform)",
      "Tillgång till kvitton, fakturor och kontoutdrag",
      "Eventuell tidigare bokföring om du byter till oss",
    ],
    en: [
      "Basic company details (organisation number, company type)",
      "Access to receipts, invoices, and bank statements",
      "Any previous bookkeeping, if you're switching to us",
    ],
    ar: [
      "بيانات الشركة الأساسية (الرقم التنظيمي، نوع الشركة)",
      "إتاحة الإيصالات والفواتير وكشوف الحساب البنكي",
      "أي محاسبة سابقة، في حال انتقالك إلينا",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Varför löpande bokföring är viktigt",
      },
      {
        type: "paragraph",
        text: "Alla som driver näringsverksamhet i Sverige är enligt bokföringslagen skyldiga att bokföra sina affärshändelser. En löpande, korrekt bokföring gör det enklare att följa upp lönsamhet, planera skatt och moms, och ha rätt underlag redo inför bokslut eller om Skatteverket efterfrågar det.",
      },
      { type: "heading", level: 2, text: "Så arbetar vi med din bokföring" },
      {
        type: "paragraph",
        text: "Vi anpassar arbetssättet efter hur ditt företag redan hanterar underlag idag, snarare än att kräva att du byter system eller rutin i onödan. Målet är att bokföringen ska kännas begriplig för dig, inte bara vara en teknisk formalitet.",
      },
    ],
    en: [
      { type: "heading", level: 2, text: "Why ongoing bookkeeping matters" },
      {
        type: "paragraph",
        text: "Everyone running a business in Sweden is required under the Bookkeeping Act to record their transactions. Accurate, ongoing bookkeeping makes it easier to track profitability, plan for tax and VAT, and have the right documentation ready for your annual accounts or if Skatteverket asks for it.",
      },
      {
        type: "heading",
        level: 2,
        text: "How we work with your bookkeeping",
      },
      {
        type: "paragraph",
        text: "We adapt our way of working to how your company already handles its documentation today, rather than requiring you to switch systems or routines unnecessarily. The goal is for your bookkeeping to feel understandable to you, not just a technical formality.",
      },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "لماذا تُعد المحاسبة المستمرة مهمة",
      },
      {
        type: "paragraph",
        text: "يلتزم كل من يمارس نشاطًا تجاريًا في السويد بموجب قانون المحاسبة بتسجيل معاملاته التجارية. تجعل المحاسبة الدقيقة والمستمرة من السهل متابعة الربحية والتخطيط للضرائب وضريبة القيمة المضافة، وتوفر المستندات الصحيحة الجاهزة عند إعداد الحسابات الختامية أو إذا طلبتها هيئة الضرائب (Skatteverket).",
      },
      { type: "heading", level: 2, text: "كيف نعمل على محاسبتك" },
      {
        type: "paragraph",
        text: "نكيّف طريقة عملنا مع الطريقة التي تدير بها شركتك مستنداتها بالفعل اليوم، بدلاً من مطالبتك بتغيير الأنظمة أو الروتين دون داعٍ. الهدف أن تكون محاسبتك مفهومة بالنسبة لك، لا مجرد إجراء شكلي تقني.",
      },
    ],
  },
  faqIds: ["faq-bookkeeping-what", "faq-bookkeeping-software"],
  lastReviewed: "2026-09-06",
};

export const bookkeepingFaqs: Faq[] = [
  {
    id: "faq-bookkeeping-what",
    scope: { serviceKey: "bookkeeping" },
    question: {
      sv: "Vad innebär löpande bokföring i praktiken?",
      en: "What does ongoing bookkeeping actually involve?",
      ar: "ما الذي تعنيه المحاسبة المستمرة عمليًا؟",
    },
    answer: {
      sv: "Löpande bokföring innebär att företagets affärshändelser, till exempel fakturor, kvitton och betalningar, registreras och sorteras kontinuerligt så att du alltid har en aktuell bild av företagets ekonomi och kan uppfylla bokföringsskyldigheten enligt bokföringslagen.",
      en: "Ongoing bookkeeping means your company's transactions — invoices, receipts, and payments — are recorded and organised continuously, so you always have an up-to-date picture of your finances and meet the bookkeeping obligations set out in the Swedish Bookkeeping Act.",
      ar: "تعني المحاسبة المستمرة تسجيل وتنظيم معاملات شركتك — كالفواتير والإيصالات والمدفوعات — بشكل متواصل، بحيث تحصل دائمًا على صورة محدّثة لوضعك المالي وتفي بالتزامات المحاسبة المنصوص عليها في قانون المحاسبة السويدي.",
    },
  },
  {
    id: "faq-bookkeeping-software",
    scope: { serviceKey: "bookkeeping" },
    question: {
      sv: "Måste jag använda ett visst bokföringsprogram?",
      en: "Do I have to use a specific bookkeeping software?",
      ar: "هل يجب أن أستخدم برنامج محاسبة معينًا؟",
    },
    answer: {
      sv: "Nej. Vi arbetar löpande i Fortnox, men vi kan även hantera underlag från andra molnbaserade bokföringsprogram eller pappersunderlag, beroende på vad som redan finns hos dig. Vid uppstart går vi igenom vilket arbetssätt som passar ditt företag bäst.",
      en: "No. We work in Fortnox on an ongoing basis, but we can also work from other cloud-based bookkeeping platforms or paper documentation, depending on what you already use. When we get started, we'll go through which working method suits your company best.",
      ar: "لا. نعمل بشكل أساسي على Fortnox بشكل مستمر، لكن يمكننا أيضًا العمل مع برامج محاسبة سحابية أخرى أو مستندات ورقية، بحسب ما تستخدمه حاليًا. عند بدء التعاون، نراجع معًا طريقة العمل الأنسب لشركتك.",
    },
  },
];
