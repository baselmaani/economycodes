import type { Faq, Service } from "../types";

export const arabicSpeakingAccounting: Service = {
  key: "arabic-speaking-accounting",
  order: 14,
  slug: {
    sv: "arabisk-redovisningskonsult-i-sverige",
    en: "arabic-speaking-accountant-sweden",
    ar: "محاسب-عربي-في-السويد",
  },
  name: {
    sv: "Arabisk redovisningskonsult i Sverige",
    en: "Arabic-speaking accountant in Sweden",
    ar: "محاسب عربي في السويد",
  },
  summary: {
    sv: "Arabisk redovisningskonsult i Sverige för dig som vill kunna beskriva din ekonomiska situation på arabiska. Economy Codes AB erbjuder samma tjänster som på svenska och engelska — bokföring, lön, moms, bokslut och deklaration — med personlig service på arabiska genom hela processen.",
    en: "Arabic-speaking accountant in Sweden for business owners who want to communicate in Arabic. Economy Codes AB offers the same services as in Swedish and English — bookkeeping, payroll, VAT, annual accounts, and tax returns — with personal service in Arabic throughout the process.",
    ar: "محاسب عربي في السويد لأصحاب الأعمال الذين يفضّلون شرح وضعهم المالي بالعربية. تقدّم Economy Codes AB خدمات المحاسبة الرقمية للشركات الصغيرة والمتوسطة في جميع أنحاء السويد، بما يشمل مسك الدفاتر والرواتب وضريبة القيمة المضافة والإقرارات الضريبية والإغلاق السنوي والاستشارات المالية، مع خدمة شخصية باللغة العربية من مستشار محاسبة يتحدث العربية بطلاقة، إلى جانب السويدية والإنجليزية.",
  },
  teaser: {
    sv: "Samma redovisningstjänster — med personlig service på arabiska.",
    en: "The same accounting services — with personal service in Arabic.",
    ar: "خدمات المحاسبة نفسها مع خدمة شخصية باللغة العربية.",
  },
  whoItsFor: {
    sv: [
      "Arabisktalande företagare i Sverige",
      "Nya invånare som vill driva företag men är osäkra på det svenska systemet",
      "Företag som vill kunna kommunicera med sin redovisningskonsult på arabiska",
    ],
    en: [
      "Arabic-speaking business owners in Sweden",
      "New residents who want to run a business but are unfamiliar with the Swedish system",
      "Companies who want to communicate with their accounting consultant in Arabic",
    ],
    ar: [
      "أصحاب الأعمال الناطقون بالعربية في السويد",
      "المقيمون الجدد الراغبون في إدارة أعمالهم لكن غير المتمرسين بالنظام السويدي",
      "الشركات الراغبة في التواصل مع مستشار محاسبتها باللغة العربية",
    ],
  },
  whatsIncluded: {
    sv: [
      "Bokföring, lön, moms, bokslut och deklaration på arabiska, svenska eller engelska",
      "Praktisk vägledning genom svenska myndigheter som Skatteverket och Bolagsverket",
      "Möjlighet att beskriva din situation på det språk du är mest bekväm med",
      "Samma kvalitet och auktorisation som våra övriga tjänster",
    ],
    en: [
      "Bookkeeping, payroll, VAT, annual accounts, and tax returns available in Arabic, Swedish, or English",
      "Practical guidance through Swedish authorities such as Skatteverket and Bolagsverket",
      "The ability to describe your situation in the language you're most comfortable with",
      "The same quality and authorization as our other services",
    ],
    ar: [
      "مسك الدفاتر والرواتب وضريبة القيمة المضافة والإغلاق السنوي والإقرارات الضريبية باللغة العربية أو السويدية أو الإنجليزية",
      "توجيه عملي خلال التعامل مع الجهات السويدية مثل هيئة الضرائب (Skatteverket) ومكتب تسجيل الشركات (Bolagsverket)",
      "إمكانية شرح وضعك باللغة التي تشعر فيها بالراحة أكثر",
      "المستوى نفسه من الجودة والاعتماد المهني الذي يميز جميع خدماتنا",
    ],
  },
  process: {
    sv: [
      "Du berättar om ditt företag och dina behov på arabiska, svenska eller engelska",
      "Vi går igenom vilka tjänster som är relevanta för din situation",
      "Vi hjälper dig praktiskt med bokföring, lön, moms eller andra frågor",
      "Vi finns kvar för löpande kontakt på det språk du föredrar",
    ],
    en: [
      "You tell us about your business and your needs in Arabic, Swedish, or English",
      "We go through which services are relevant to your situation",
      "We help you practically with bookkeeping, payroll, VAT, or other matters",
      "We stay available for ongoing contact in the language you prefer",
    ],
    ar: [
      "تخبرنا عن شركتك واحتياجاتك بالعربية أو السويدية أو الإنجليزية",
      "نراجع الخدمات المناسبة لوضعك",
      "نساعدك عمليًا في المحاسبة أو الرواتب أو ضريبة القيمة المضافة أو أي مسائل أخرى",
      "نبقى على تواصل مستمر معك باللغة التي تفضلها",
    ],
  },
  whatToPrepare: {
    sv: [
      "En kort beskrivning av ditt företag och vad du behöver hjälp med",
      "Grundläggande företagsuppgifter, om du redan har ett registrerat företag",
      "Eventuella tidigare underlag eller frågor du vill ha svar på",
    ],
    en: [
      "A brief description of your business and what you need help with",
      "Basic company details, if you already have a registered company",
      "Any previous documentation or questions you'd like answered",
    ],
    ar: [
      "وصف موجز لشركتك وما تحتاج مساعدة فيه",
      "بيانات الشركة الأساسية، إن كان لديك شركة مسجلة بالفعل",
      "أي مستندات سابقة أو أسئلة تود الحصول على إجابات عنها",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Samma tjänster, på ditt eget språk",
      },
      {
        type: "paragraph",
        text: "Economy Codes AB erbjuder inte en separat tjänst för arabisktalande kunder, utan samma fullständiga redovisningstjänster som för alla våra kunder — med möjligheten att kommunicera på arabiska genom hela processen, från första kontakt till löpande samarbete.",
      },
      {
        type: "heading",
        level: 2,
        text: "Praktisk kunskap om det svenska systemet",
      },
      {
        type: "paragraph",
        text: "Många arabisktalande företagare är nya i det svenska systemet med myndigheter som Skatteverket och Bolagsverket. Vi hjälper dig att förstå vad som gäller, steg för steg och på det språk som känns tydligast för dig.",
      },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "The same services, in your own language",
      },
      {
        type: "paragraph",
        text: "Economy Codes AB doesn't offer a separate service for Arabic-speaking clients — you get the same full range of accounting services as all our clients, with the ability to communicate in Arabic throughout the process, from first contact to ongoing collaboration.",
      },
      {
        type: "heading",
        level: 2,
        text: "Practical knowledge of the Swedish system",
      },
      {
        type: "paragraph",
        text: "Many Arabic-speaking business owners are new to the Swedish system of authorities such as Skatteverket and Bolagsverket. We help you understand what applies, step by step, in whichever language is clearest for you.",
      },
    ],
    ar: [
      { type: "heading", level: 2, text: "الخدمات نفسها، بلغتك" },
      {
        type: "paragraph",
        text: "لا تقدّم Economy Codes AB خدمة منفصلة للعملاء الناطقين بالعربية، بل تقدّم مجموعة الخدمات المحاسبية الكاملة نفسها المتاحة لجميع عملائها، مع إمكانية التواصل باللغة العربية طوال العملية، من التواصل الأول وحتى التعاون المستمر.",
      },
      { type: "heading", level: 2, text: "معرفة عملية بالنظام السويدي" },
      {
        type: "paragraph",
        text: "كثير من أصحاب الأعمال الناطقين بالعربية جدد على النظام السويدي والجهات الرسمية مثل هيئة الضرائب (Skatteverket) ومكتب تسجيل الشركات (Bolagsverket). نساعدك على فهم ما ينطبق على وضعك خطوة بخطوة وباللغة الأوضح بالنسبة لك.",
      },
    ],
  },
  faqIds: ["faq-arabic-scope"],
  lastReviewed: "2026-09-06",
};

export const arabicSpeakingAccountingFaqs: Faq[] = [
  {
    id: "faq-arabic-scope",
    scope: { serviceKey: "arabic-speaking-accounting" },
    question: {
      sv: "Vilka tjänster kan jag få på arabiska?",
      en: "Which services can I get in Arabic?",
      ar: "ما الخدمات التي يمكنني الحصول عليها باللغة العربية؟",
    },
    answer: {
      sv: "Samma tjänster som vi erbjuder på svenska och engelska — bokföring, lön, moms, bokslut, deklaration och rådgivning — men med möjlighet att kommunicera på arabiska genom hela processen.",
      en: "The same services we offer in Swedish and English — bookkeeping, payroll, VAT, annual accounts, tax returns, and advisory — but with the ability to communicate in Arabic throughout the process.",
      ar: "الخدمات نفسها التي نقدّمها بالسويدية والإنجليزية — مسك الدفاتر والرواتب وضريبة القيمة المضافة والإغلاق السنوي والإقرارات الضريبية والاستشارات — مع إمكانية التواصل باللغة العربية طوال العملية.",
    },
  },
];
