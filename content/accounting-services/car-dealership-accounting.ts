import type { Faq, Service } from "../types";

export const carDealershipAccounting: Service = {
  key: "car-dealership-accounting",
  order: 13,
  slug: {
    sv: "bokforing-bilhandel-vmb",
    en: "car-dealership-accounting",
    ar: "محاسبة-تجار-السيارات",
  },
  name: {
    sv: "Bokföring för bilhandel och VMB",
    en: "Accounting for car dealerships",
    ar: "محاسبة تجار السيارات",
  },
  summary: {
    sv: "Bokföring och VMB för bilhandel och andra som köper och säljer begagnade fordon i Sverige. Vi hjälper dig att hantera vinstmarginalbeskattning korrekt och hålla ordning på bokföringen kring varje fordonsaffär.",
    en: "Accounting and VMB (profit margin taxation) support for car dealerships and others buying and selling used vehicles in Sweden. We help you handle profit margin VAT correctly and keep the bookkeeping for each vehicle transaction in order.",
    ar: "محاسبة ودعم في نظام VMB (ضريبة هامش الربح) لتجار السيارات وغيرهم ممن يشترون ويبيعون مركبات مستعملة في السويد. نساعدك على التعامل الصحيح مع ضريبة هامش الربح والحفاظ على تنظيم المحاسبة لكل صفقة مركبة.",
  },
  teaser: {
    sv: "Bokföring och vinstmarginalbeskattning (VMB) för handel med begagnade fordon.",
    en: "Bookkeeping and margin scheme VAT (VMB) for used vehicle dealers.",
    ar: "محاسبة وضريبة هامش الربح (VMB) لتجارة المركبات المستعملة.",
  },
  whoItsFor: {
    sv: [
      "Bilhandlare som köper och säljer begagnade fordon",
      "Verksamheter som tillämpar eller överväger vinstmarginalbeskattning (VMB)",
      "Företag inom bilbranschen som vill ha branschanpassad bokföring",
    ],
    en: [
      "Car dealers who buy and sell used vehicles",
      "Businesses applying, or considering, profit margin taxation (VMB)",
      "Companies in the car trade who want industry-adapted bookkeeping",
    ],
    ar: [
      "تجار السيارات الذين يشترون ويبيعون مركبات مستعملة",
      "المنشآت التي تطبق أو تفكر في تطبيق ضريبة هامش الربح (VMB)",
      "الشركات في قطاع السيارات الراغبة في محاسبة متخصصة تناسب طبيعة نشاطها",
    ],
  },
  whatsIncluded: {
    sv: [
      "Löpande bokföring anpassad för fordonsaffärer",
      "Hjälp att tillämpa vinstmarginalbeskattning (VMB) korrekt per affär",
      "Avstämning av lager och genomförda affärer",
      "Stöd inför moms- och periodrapportering för verksamheten",
    ],
    en: [
      "Ongoing bookkeeping adapted for vehicle transactions",
      "Help applying profit margin taxation (VMB) correctly per deal",
      "Reconciling inventory and completed transactions",
      "Support ahead of VAT and periodic reporting for the business",
    ],
    ar: [
      "محاسبة مستمرة تناسب صفقات المركبات",
      "المساعدة في تطبيق ضريبة هامش الربح (VMB) بشكل صحيح لكل صفقة",
      "مطابقة المخزون والصفقات المنجزة",
      "الدعم في إعداد تقارير ضريبة القيمة المضافة والتقارير الدورية للنشاط",
    ],
  },
  process: {
    sv: [
      "Vi går igenom din verksamhet och hur du hanterar fordonsaffärer idag",
      "Vi går igenom vilka affärer som omfattas av VMB och hur de ska redovisas",
      "Vi sköter den löpande bokföringen och avstämningen mot ditt lager",
      "Vi hjälper dig inför moms- och periodrapportering",
    ],
    en: [
      "We review your business and how you currently handle vehicle deals",
      "We go through which transactions fall under VMB and how they should be recorded",
      "We handle the ongoing bookkeeping and reconciliation against your inventory",
      "We help you ahead of VAT and periodic reporting",
    ],
    ar: [
      "نراجع نشاطك وكيفية تعاملك حاليًا مع صفقات المركبات",
      "نحدد الصفقات الخاضعة لنظام VMB وكيفية تسجيلها",
      "نتولى المحاسبة المستمرة والمطابقة مع مخزونك",
      "نساعدك في إعداد تقارير ضريبة القيمة المضافة والتقارير الدورية",
    ],
  },
  whatToPrepare: {
    sv: [
      "Underlag för köpta och sålda fordon under perioden",
      "Uppgift om vilka affärer som ska VMB-redovisas",
      "Eventuell tidigare bokföring om du byter till oss",
    ],
    en: [
      "Documentation for vehicles bought and sold during the period",
      "Information on which transactions should be reported under VMB",
      "Any previous bookkeeping, if you're switching to us",
    ],
    ar: [
      "مستندات المركبات المشتراة والمباعة خلال الفترة",
      "بيانات الصفقات التي يجب تسجيلها ضمن نظام VMB",
      "أي محاسبة سابقة، في حال انتقالك إلينا",
    ],
  },
  body: {
    sv: [
      { type: "heading", level: 2, text: "Vad är VMB och när gäller det?" },
      {
        type: "paragraph",
        text: "Vinstmarginalbeskattning (VMB) är en särskild momsmetod som bland annat kan tillämpas vid handel med begagnade bilar, där moms beräknas på skillnaden mellan inköps- och försäljningspris i stället för hela försäljningsbeloppet. Reglerna ställer särskilda krav på hur varje affär dokumenteras och bokförs.",
      },
      {
        type: "heading",
        level: 2,
        text: "Branschanpassad bokföring för bilhandlare",
      },
      {
        type: "paragraph",
        text: "Vi hjälper dig att sätta upp rutiner som gör det enklare att hålla koll på VMB-affärer och vanlig momsredovisning parallellt, så att bokföringen speglar din verksamhet korrekt.",
      },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "What is VMB, and when does it apply?",
      },
      {
        type: "paragraph",
        text: "Profit margin taxation (VMB) is a special VAT method that can apply to, among other things, trade in used cars, where VAT is calculated on the difference between the purchase and sale price rather than the full sale amount. The rules place particular demands on how each deal is documented and recorded.",
      },
      {
        type: "heading",
        level: 2,
        text: "Industry-adapted bookkeeping for car dealers",
      },
      {
        type: "paragraph",
        text: "We help you set up routines that make it easier to keep track of VMB deals alongside regular VAT reporting, so your bookkeeping accurately reflects your business.",
      },
    ],
    ar: [
      { type: "heading", level: 2, text: "ما هو نظام VMB ومتى ينطبق؟" },
      {
        type: "paragraph",
        text: "ضريبة هامش الربح (VMB) هي طريقة خاصة لاحتساب ضريبة القيمة المضافة يمكن تطبيقها، من بين حالات أخرى، على تجارة السيارات المستعملة، حيث تُحتسب الضريبة على الفرق بين سعر الشراء والبيع بدلًا من كامل مبلغ البيع. وتفرض هذه القواعد متطلبات خاصة بشأن كيفية توثيق كل صفقة وتسجيلها محاسبيًا.",
      },
      { type: "heading", level: 2, text: "محاسبة متخصصة لتجار السيارات" },
      {
        type: "paragraph",
        text: "نساعدك على وضع إجراءات تسهّل متابعة صفقات VMB جنبًا إلى جنب مع تقارير ضريبة القيمة المضافة العادية، بحيث تعكس محاسبتك نشاطك بدقة.",
      },
    ],
  },
  faqIds: ["faq-cardealer-vmb", "faq-cardealer-who"],
  lastReviewed: "2026-09-06",
};

export const carDealershipAccountingFaqs: Faq[] = [
  {
    id: "faq-cardealer-vmb",
    scope: { serviceKey: "car-dealership-accounting" },
    question: {
      sv: "Vad är VMB och varför är det viktigt för bilhandlare?",
      en: "What is VMB, and why does it matter for car dealers?",
      ar: "ما هو نظام VMB ولماذا هو مهم لتجار السيارات؟",
    },
    answer: {
      sv: "VMB (vinstmarginalbeskattning) är en särskild momsmetod för handel med begagnade varor, bland annat bilar, där moms beräknas på vinstmarginalen i stället för hela försäljningspriset. Det ställer särskilda krav på bokföringen.",
      en: "VMB (profit margin taxation) is a special VAT method for trade in used goods, including cars, where VAT is calculated on the profit margin instead of the full sale price. It places particular demands on your bookkeeping.",
      ar: "نظام VMB (ضريبة هامش الربح) هو طريقة خاصة لاحتساب ضريبة القيمة المضافة على تجارة السلع المستعملة، بما فيها السيارات، حيث تُحتسب الضريبة على هامش الربح بدلًا من كامل سعر البيع. ويفرض ذلك متطلبات خاصة على المحاسبة.",
    },
  },
  {
    id: "faq-cardealer-who",
    scope: { serviceKey: "car-dealership-accounting" },
    question: {
      sv: "Vem passar tjänsten för?",
      en: "Who is this service for?",
      ar: "لمن تناسب هذه الخدمة؟",
    },
    answer: {
      sv: "Bilhandlare och andra som köper och säljer begagnade fordon och behöver bokföring som hanterar VMB korrekt.",
      en: "Car dealers and others buying and selling used vehicles who need bookkeeping that handles VMB correctly.",
      ar: "تجار السيارات وغيرهم ممن يشترون ويبيعون مركبات مستعملة ويحتاجون إلى محاسبة تتعامل مع نظام VMB بشكل صحيح.",
    },
  },
];
