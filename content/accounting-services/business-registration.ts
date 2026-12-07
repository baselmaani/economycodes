import type { Faq, Service } from "../types";

export const businessRegistration: Service = {
  key: "business-registration",
  order: 3,
  slug: {
    sv: "foretagsregistrering",
    en: "company-registration",
    ar: "تسجيل-الشركات",
  },
  name: {
    sv: "Företagsregistrering",
    en: "Company registration",
    ar: "تسجيل الشركات",
  },
  summary: {
    sv: "Hjälp att starta och registrera företag i Sverige – aktiebolag eller enskild firma – från val av bolagsform till bolagsregistrering hos Bolagsverket och anmälan till Skatteverket. Tjänsten passar dig som redan bor eller verkar i Sverige — är du utländsk investerare som etablerar verksamhet från utlandet, se i stället vår tjänst för att etablera företag i Sverige.",
    en: "Help starting and registering a company in Sweden – a limited company (aktiebolag) or a sole trader business – from choosing a company type to registering with Bolagsverket and Skatteverket. This service is for people already living or working in Sweden — if you're a foreign investor establishing a business from abroad, see our dedicated service for establishing a company in Sweden instead.",
    ar: "مساعدة في تأسيس شركة في السويد، بدءًا من اختيار نوع الشركة وحتى الخطوات العملية لدى مكتب تسجيل الشركات (Bolagsverket) وهيئة الضرائب (Skatteverket). هذه الخدمة موجهة لمن يقيم أو يعمل بالفعل في السويد؛ أما المستثمرون الأجانب الراغبون في التأسيس من الخارج، فنوجههم إلى خدمتنا المخصصة لتأسيس شركة في السويد.",
  },
  teaser: {
    sv: "Från val av bolagsform till registrering hos Bolagsverket och Skatteverket.",
    en: "From choosing a company type to registering with Bolagsverket and Skatteverket.",
    ar: "من اختيار نوع الشركة إلى التسجيل لدى Bolagsverket وSkatteverket.",
  },
  whoItsFor: {
    sv: [
      "Personer som vill starta eget företag i Sverige",
      "Företagare som funderar på att byta bolagsform",
      "Internationella grundare som är nya i det svenska systemet",
    ],
    en: [
      "People who want to start their own business in Sweden",
      "Business owners considering changing company type",
      "International founders who are new to the Swedish system",
    ],
    ar: [
      "الأشخاص الراغبون في تأسيس أعمالهم الخاصة في السويد",
      "أصحاب الأعمال الذين يفكرون في تغيير نوع شركتهم",
      "المؤسسون الدوليون الجدد على النظام السويدي",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av olika bolagsformer och vad de innebär",
      "Hjälp att sammanställa underlag inför registrering",
      "Vägledning genom registreringsprocessen hos Bolagsverket och Skatteverket",
      "Praktisk rådgivning kring nästa steg efter registrering",
    ],
    en: [
      "A review of the different company types and what they involve",
      "Help compiling documentation ahead of registration",
      "Guidance through the registration process with Bolagsverket and Skatteverket",
      "Practical advice on next steps after registration",
    ],
    ar: [
      "مراجعة لأنواع الشركات المختلفة وما تتضمنه",
      "المساعدة في تجميع المستندات استعدادًا للتسجيل",
      "التوجيه خلال عملية التسجيل لدى مكتب تسجيل الشركات وهيئة الضرائب",
      "استشارة عملية حول الخطوات التالية بعد التسجيل",
    ],
  },
  process: {
    sv: [
      "Vi går igenom din affärsidé och dina förutsättningar",
      "Vi resonerar tillsammans kring lämplig bolagsform",
      "Vi hjälper dig att förbereda och lämna in underlag för registrering",
      "Vi går igenom vad som händer efter att företaget är registrerat",
    ],
    en: [
      "We go through your business idea and your circumstances",
      "We discuss the appropriate company type together",
      "We help you prepare and submit the registration documentation",
      "We go through what happens after your company is registered",
    ],
    ar: [
      "نراجع معك فكرة عملك وظروفك",
      "نناقش معًا نوع الشركة المناسب",
      "نساعدك على إعداد مستندات التسجيل وتقديمها",
      "نستعرض معك ما يحدث بعد تسجيل شركتك",
    ],
  },
  whatToPrepare: {
    sv: [
      "Beskrivning av din planerade verksamhet",
      "Legitimation och eventuella tidigare företagsuppgifter",
      "Uppgift om vilka som ska vara delägare eller styrelseledamöter, om aktuellt",
    ],
    en: [
      "A description of your planned business",
      "ID and any previous company details",
      "Names of who will be co-owners or board members, if applicable",
    ],
    ar: [
      "وصف لنشاطك التجاري المخطط له",
      "إثبات الهوية وأي بيانات لشركات سابقة",
      "أسماء من سيكونون شركاء أو أعضاء في مجلس الإدارة، إن وُجد",
    ],
  },
  body: {
    sv: [
      { type: "heading", level: 2, text: "Bolagsverket och Skatteverket" },
      {
        type: "paragraph",
        text: "Att registrera ett företag i Sverige sker i huvudsak via Bolagsverket och Skatteverket, bland annat för registrering, F-skatt och momsregistrering. Kraven skiljer sig åt beroende på om du väljer enskild firma, handelsbolag, aktiebolag eller en annan form.",
      },
      { type: "heading", level: 2, text: "Ett bra första steg" },
      {
        type: "paragraph",
        text: "Många av de beslut du fattar vid registreringen påverkar hur enkelt det blir att driva företaget senare. Därför är det värt att gå igenom din situation innan du lämnar in ansökan, snarare än att bara följa en generell checklista.",
      },
    ],
    en: [
      { type: "heading", level: 2, text: "Bolagsverket and Skatteverket" },
      {
        type: "paragraph",
        text: "Registering a company in Sweden mainly takes place through Bolagsverket and Skatteverket, covering things like registration, F-tax, and VAT registration. The requirements differ depending on whether you choose a sole trader business, a trading partnership, a limited company, or another form.",
      },
      { type: "heading", level: 2, text: "A good first step" },
      {
        type: "paragraph",
        text: "Many of the decisions you make when registering affect how easy it will be to run the company later on. It's worth going through your situation before submitting your application, rather than simply following a generic checklist.",
      },
    ],
    ar: [
      { type: "heading", level: 2, text: "مكتب تسجيل الشركات وهيئة الضرائب" },
      {
        type: "paragraph",
        text: "يتم تسجيل الشركة في السويد بشكل أساسي عبر مكتب تسجيل الشركات (Bolagsverket) وهيئة الضرائب (Skatteverket)، ويشمل ذلك التسجيل والضريبة من نوع F والتسجيل في ضريبة القيمة المضافة. وتختلف المتطلبات بحسب اختيارك بين المنشأة الفردية أو شركة التضامن أو الشركة المحدودة أو شكل آخر.",
      },
      { type: "heading", level: 2, text: "خطوة أولى جيدة" },
      {
        type: "paragraph",
        text: "تؤثر كثير من القرارات التي تتخذها عند التسجيل على مدى سهولة إدارة الشركة لاحقًا. لذا يستحق الأمر مراجعة وضعك قبل تقديم الطلب، بدلًا من اتباع قائمة عامة فقط.",
      },
    ],
  },
  faqIds: ["faq-registration-time", "faq-registration-form"],
  lastReviewed: "2026-09-06",
};

export const businessRegistrationFaqs: Faq[] = [
  {
    id: "faq-registration-time",
    scope: { serviceKey: "business-registration" },
    question: {
      sv: "Hur lång tid tar en företagsregistrering?",
      en: "How long does registering a company take?",
      ar: "كم يستغرق تسجيل شركة؟",
    },
    answer: {
      sv: "Handläggningstiden bestäms av Bolagsverket och Skatteverket och kan variera beroende på bolagsform och hur komplett ansökan är. Vi hjälper dig att få underlaget så komplett som möjligt inför inlämning.",
      en: "Processing time is set by Bolagsverket (the Swedish Companies Registration Office) and Skatteverket, and varies depending on the company type and how complete the application is. We help you get your documentation as complete as possible before submission.",
      ar: "تحدد مدة المعالجة كل من مكتب تسجيل الشركات السويدي (Bolagsverket) وهيئة الضرائب (Skatteverket)، وتختلف بحسب نوع الشركة ومدى اكتمال الطلب. نساعدك على جعل مستنداتك مكتملة قدر الإمكان قبل التقديم.",
    },
  },
  {
    id: "faq-registration-form",
    scope: { serviceKey: "business-registration" },
    question: {
      sv: "Vilken bolagsform ska jag välja?",
      en: "Which company type should I choose?",
      ar: "أي نوع شركة ينبغي أن أختار؟",
    },
    answer: {
      sv: "Valet mellan till exempel enskild firma, handelsbolag eller aktiebolag beror på din situation, verksamhet och riskbild. Vi går igenom dina förutsättningar tillsammans med dig innan du bestämmer dig.",
      en: "The choice between, for example, a sole trader business, a trading partnership, or a limited company depends on your situation, your business, and your risk profile. We go through your circumstances together with you before you decide.",
      ar: "يعتمد الاختيار بين أشكال مثل المنشأة الفردية أو شركة التضامن أو الشركة المحدودة على وضعك ونشاطك ومستوى المخاطرة الذي تقبله. نراجع معك ظروفك بالتفصيل قبل أن تقرر.",
    },
  },
];
