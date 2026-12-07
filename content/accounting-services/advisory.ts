import type { Faq, Service } from "../types";

export const advisory: Service = {
  key: "advisory",
  order: 10,
  slug: {
    sv: "ekonomisk-radgivning",
    en: "financial-advisory",
    ar: "الاستشارات-المالية",
  },
  name: {
    sv: "Ekonomisk rådgivning",
    en: "Business advisory",
    ar: "الاستشارات المالية",
  },
  summary: {
    sv: "Ekonomisk rådgivning för företag som redan är igång och vill få bättre koll på lönsamhet, likviditet och ekonomisk utveckling. Vi går igenom din situation tillsammans med dig och ger konkreta, praktiska råd utifrån ditt företags faktiska siffror.",
    en: "Business advisory for companies that are already up and running and want a clearer picture of profitability, cash flow, and financial development. We go through your situation together with you and give concrete, practical advice based on your company's actual numbers.",
    ar: "استشارات مالية للشركات القائمة الراغبة في فهم أفضل لربحيتها وسيولتها وتطورها المالي. نراجع وضعك معك ونقدّم نصائح عملية وملموسة استنادًا إلى الأرقام الفعلية لشركتك.",
  },
  teaser: {
    sv: "Konkreta råd om lönsamhet och likviditet utifrån dina faktiska siffror.",
    en: "Concrete advice on profitability and cash flow, based on your actual numbers.",
    ar: "نصائح عملية حول الربحية والسيولة استنادًا إلى أرقامك الفعلية.",
  },
  whoItsFor: {
    sv: [
      "Företag som vill följa upp lönsamhet och likviditet löpande",
      "Företagare som funderar på prissättning eller nya investeringar",
      "Verksamheter som vill ha ett bollplank kring ekonomiska beslut",
    ],
    en: [
      "Businesses that want to track profitability and cash flow on an ongoing basis",
      "Business owners considering pricing or new investments",
      "Companies that want a sounding board for financial decisions",
    ],
    ar: [
      "الشركات الراغبة في متابعة الربحية والسيولة بشكل مستمر",
      "أصحاب الأعمال الذين يفكرون في التسعير أو استثمارات جديدة",
      "الشركات الراغبة في استشاري تثق به لاتخاذ قراراتها المالية",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av företagets ekonomiska nyckeltal",
      "Rådgivning kring lönsamhet, prissättning och kostnader",
      "Uppföljning av likviditet och betalningsförmåga",
      "Praktiska rekommendationer utifrån ditt företags situation",
    ],
    en: [
      "A review of your company's key financial figures",
      "Advice on profitability, pricing, and costs",
      "Cash flow and payment capacity follow-up",
      "Practical recommendations based on your company's situation",
    ],
    ar: [
      "مراجعة المؤشرات المالية الرئيسية لشركتك",
      "استشارة حول الربحية والتسعير والتكاليف",
      "متابعة السيولة والقدرة على السداد",
      "توصيات عملية تناسب وضع شركتك",
    ],
  },
  process: {
    sv: [
      "Vi går igenom din ekonomi och dina mål",
      "Vi identifierar vilka nyckeltal som är viktigast att följa",
      "Vi ger konkreta rekommendationer utifrån din situation",
      "Vi följer upp löpande så att rådgivningen hänger ihop med din bokföring",
    ],
    en: [
      "We go through your finances and your goals",
      "We identify which key figures matter most to track",
      "We give concrete recommendations based on your situation",
      "We follow up on an ongoing basis so the advice stays connected to your bookkeeping",
    ],
    ar: [
      "نراجع وضعك المالي وأهدافك",
      "نحدد أهم المؤشرات التي ينبغي متابعتها",
      "نقدّم توصيات ملموسة تناسب وضعك",
      "نتابع بشكل مستمر لضمان ارتباط الاستشارة بمحاسبتك",
    ],
  },
  whatToPrepare: {
    sv: [
      "Aktuell bokföring eller senaste bokslut",
      "En beskrivning av vilka frågor du vill ha hjälp med",
      "Eventuella tidigare budgetar eller prognoser",
    ],
    en: [
      "Current bookkeeping or your most recent annual accounts",
      "A description of what questions you want help with",
      "Any previous budgets or forecasts",
    ],
    ar: [
      "محاسبة حالية أو آخر إغلاق حسابي",
      "وصف للأسئلة التي تحتاج مساعدة بشأنها",
      "أي ميزانيات أو توقعات سابقة",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Löpande rådgivning, inte en engångsinsats",
      },
      {
        type: "paragraph",
        text: "Till skillnad från en affärsplan eller budget inför en start eller enskild investering, är ekonomisk rådgivning ett löpande stöd för dig som redan driver verksamhet och vill fatta bättre beslut utifrån aktuella siffror.",
      },
      {
        type: "heading",
        level: 2,
        text: "Rådgivning kopplad till din bokföring",
      },
      {
        type: "paragraph",
        text: "Vi utgår från din faktiska bokföring, inte generella branschsiffror, vilket gör rådgivningen konkret och relevant för just ditt företag.",
      },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Ongoing advisory, not a one-off effort",
      },
      {
        type: "paragraph",
        text: "Unlike a business plan or budget for a launch or a single investment, business advisory is ongoing support for a company that's already running and wants to make better decisions based on current numbers.",
      },
      {
        type: "heading",
        level: 2,
        text: "Advisory grounded in your bookkeeping",
      },
      {
        type: "paragraph",
        text: "We work from your actual bookkeeping, not generic industry figures, which makes the advice concrete and relevant to your specific company.",
      },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "استشارة مستمرة، وليست جهدًا لمرة واحدة",
      },
      {
        type: "paragraph",
        text: "على عكس خطة العمل أو الميزانية اللازمتين قبل الانطلاق أو لاستثمار واحد، تُعد الاستشارات المالية دعمًا مستمرًا لمن يدير عملاً قائمًا بالفعل ويريد اتخاذ قرارات أفضل بناءً على الأرقام الحالية.",
      },
      { type: "heading", level: 2, text: "استشارة مرتبطة بمحاسبتك" },
      {
        type: "paragraph",
        text: "نستند إلى محاسبتك الفعلية وليس إلى أرقام عامة للقطاع، ما يجعل الاستشارة ملموسة وملائمة لشركتك تحديدًا.",
      },
    ],
  },
  faqIds: ["faq-advisory-scope", "faq-advisory-difference"],
  lastReviewed: "2026-09-06",
};

export const advisoryFaqs: Faq[] = [
  {
    id: "faq-advisory-scope",
    scope: { serviceKey: "advisory" },
    question: {
      sv: "Vad kan jag få rådgivning om?",
      en: "What can I get advice on?",
      ar: "ما الذي يمكنني الحصول على استشارة بشأنه؟",
    },
    answer: {
      sv: "Till exempel lönsamhet, likviditet, prissättning och ekonomisk uppföljning av ditt företag. Vi utgår från din specifika situation snarare än generella råd.",
      en: "For example, profitability, cash flow, pricing, and ongoing financial follow-up of your business. We work from your specific situation rather than generic advice.",
      ar: "على سبيل المثال الربحية والسيولة والتسعير والمتابعة المالية لشركتك. ننطلق من وضعك الخاص وليس من نصائح عامة.",
    },
  },
  {
    id: "faq-advisory-difference",
    scope: { serviceKey: "advisory" },
    question: {
      sv: "Skiljer sig rådgivning från affärsplan och budget?",
      en: "Is advisory different from a business plan and budget?",
      ar: "هل تختلف الاستشارات المالية عن خطة العمل والميزانية؟",
    },
    answer: {
      sv: "Ja. Affärsplan och budget handlar om att lägga grunden inför start eller en enskild investering, medan ekonomisk rådgivning är löpande stöd för ett företag som redan är igång.",
      en: "Yes. A business plan and budget are about laying the groundwork before a launch or a single investment, while business advisory is ongoing support for a company that's already up and running.",
      ar: "نعم. تتعلق خطة العمل والميزانية بوضع الأساس قبل الانطلاق أو لاستثمار واحد، بينما تُعد الاستشارات المالية دعمًا مستمرًا لشركة قائمة بالفعل.",
    },
  },
];
