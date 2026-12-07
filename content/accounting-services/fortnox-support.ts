import type { Faq, Service } from "../types";

export const fortnoxSupport: Service = {
  key: "fortnox-support",
  order: 12,
  slug: { sv: "fortnox-hjalp", en: "fortnox-support", ar: "دعم-فورتنوكس" },
  name: { sv: "Fortnox-hjälp", en: "Fortnox support", ar: "دعم فورتنوكس" },
  summary: {
    sv: "Fortnox bokföringshjälp för dig som redan använder Fortnox eller funderar på att börja. Vi hjälper dig med löpande bokföring i systemet, avstämningar och praktiska frågor kring hur olika funktioner används.",
    en: "Fortnox bookkeeping support for businesses already using Fortnox, or considering getting started with it. We help with ongoing bookkeeping in the system, reconciliations, and practical questions about how different features work.",
    ar: "مساعدة في المحاسبة عبر برنامج Fortnox لمن يستخدمه بالفعل أو يفكر في البدء باستخدامه. نساعدك في المحاسبة المستمرة على النظام والمطابقات والمسائل العملية المتعلقة باستخدام مختلف الميزات.",
  },
  teaser: {
    sv: "Bokföring, avstämningar och praktisk hjälp i Fortnox.",
    en: "Bookkeeping, reconciliations and hands-on help in Fortnox.",
    ar: "محاسبة ومطابقات ومساعدة عملية في برنامج Fortnox.",
  },
  whoItsFor: {
    sv: [
      "Företag som redan bokför i Fortnox",
      "Verksamheter som funderar på att börja använda Fortnox",
      "Företagare som vill ha hjälp att komma igång med rätt inställningar",
    ],
    en: [
      "Businesses already doing their bookkeeping in Fortnox",
      "Companies considering starting to use Fortnox",
      "Business owners who want help getting set up correctly from the start",
    ],
    ar: [
      "الشركات التي تستخدم Fortnox بالفعل في محاسبتها",
      "المنشآت التي تفكر في بدء استخدام Fortnox",
      "أصحاب الأعمال الراغبون في مساعدة للبدء بالإعدادات الصحيحة",
    ],
  },
  whatsIncluded: {
    sv: [
      "Löpande bokföring och avstämning i Fortnox",
      "Hjälp att sätta upp konton och rutiner i systemet",
      "Praktiskt stöd kring fakturering, kvitton och integrationer",
      "Svar på frågor som uppstår i det dagliga arbetet",
    ],
    en: [
      "Ongoing bookkeeping and reconciliation in Fortnox",
      "Help setting up accounts and routines in the system",
      "Practical support with invoicing, receipts, and integrations",
      "Answers to questions that come up in day-to-day use",
    ],
    ar: [
      "محاسبة ومطابقة مستمرة عبر Fortnox",
      "المساعدة في إعداد الحسابات والإجراءات في النظام",
      "دعم عملي في الفوترة والإيصالات والتكاملات",
      "الإجابة عن الأسئلة التي تظهر في الاستخدام اليومي",
    ],
  },
  process: {
    sv: [
      "Vi går igenom hur du använder eller planerar att använda Fortnox",
      "Vi ställer in eller justerar konton och rutiner vid behov",
      "Vi sköter eller stöttar den löpande bokföringen i systemet",
      "Du får svar när frågor om Fortnox dyker upp",
    ],
    en: [
      "We review how you use, or plan to use, Fortnox",
      "We set up or adjust accounts and routines as needed",
      "We handle or support the ongoing bookkeeping in the system",
      "You get answers whenever questions about Fortnox come up",
    ],
    ar: [
      "نراجع كيفية استخدامك أو خطتك لاستخدام Fortnox",
      "نُعِدّ أو نعدّل الحسابات والإجراءات عند الحاجة",
      "نتولى أو ندعم المحاسبة المستمرة في النظام",
      "تحصل على إجابات كلما ظهرت أسئلة حول Fortnox",
    ],
  },
  whatToPrepare: {
    sv: [
      "Inloggningsuppgifter eller behörighet till ditt Fortnox-konto, om du redan har ett",
      "En beskrivning av hur du använder systemet idag",
      "Eventuella specifika frågor eller problem du stött på",
    ],
    en: [
      "Login details or access to your Fortnox account, if you already have one",
      "A description of how you currently use the system",
      "Any specific questions or issues you've run into",
    ],
    ar: [
      "بيانات الدخول أو صلاحية الوصول إلى حساب Fortnox الخاص بك، إن وُجد",
      "وصف لكيفية استخدامك الحالي للنظام",
      "أي أسئلة أو مشكلات محددة واجهتها",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Fortnox som verktyg för din bokföring",
      },
      {
        type: "paragraph",
        text: "Fortnox är ett molnbaserat system som många svenska företag använder för bokföring, fakturering och lön. Rätt inställningar och rutiner från början gör det enklare att hålla ordning löpande.",
      },
      {
        type: "heading",
        level: 2,
        text: "Stöd oavsett var du är i processen",
      },
      {
        type: "paragraph",
        text: "Oavsett om du precis ska börja använda Fortnox eller redan arbetar i systemet sedan tidigare, hjälper vi dig med det som är relevant för din situation.",
      },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Fortnox as a tool for your bookkeeping",
      },
      {
        type: "paragraph",
        text: "Fortnox is a cloud-based system many Swedish businesses use for bookkeeping, invoicing, and payroll. Getting the settings and routines right from the start makes it easier to stay organized going forward.",
      },
      {
        type: "heading",
        level: 2,
        text: "Support wherever you are in the process",
      },
      {
        type: "paragraph",
        text: "Whether you're just about to start using Fortnox or have already been working in the system for a while, we help you with whatever's relevant to your situation.",
      },
    ],
    ar: [
      { type: "heading", level: 2, text: "Fortnox كأداة لمحاسبتك" },
      {
        type: "paragraph",
        text: "برنامج Fortnox نظام سحابي تستخدمه العديد من الشركات السويدية للمحاسبة والفوترة والرواتب. ويؤدي ضبط الإعدادات والإجراءات بشكل صحيح منذ البداية إلى تسهيل الحفاظ على التنظيم لاحقًا.",
      },
      { type: "heading", level: 2, text: "دعم أينما كنت في العملية" },
      {
        type: "paragraph",
        text: "سواء كنت على وشك البدء باستخدام Fortnox أو تعمل عليه بالفعل منذ فترة، نساعدك فيما يناسب وضعك تحديدًا.",
      },
    ],
  },
  faqIds: ["faq-fortnox-existing", "faq-fortnox-help"],
  lastReviewed: "2026-09-06",
};

export const fortnoxSupportFaqs: Faq[] = [
  {
    id: "faq-fortnox-existing",
    scope: { serviceKey: "fortnox-support" },
    question: {
      sv: "Måste jag redan ha Fortnox för att få hjälp?",
      en: "Do I need to already have Fortnox to get help?",
      ar: "هل يجب أن أمتلك Fortnox بالفعل للحصول على المساعدة؟",
    },
    answer: {
      sv: "Nej. Vi hjälper både dig som redan använder Fortnox och dig som funderar på att börja använda det.",
      en: "No. We help both businesses already using Fortnox and those considering getting started with it.",
      ar: "لا. نساعد كلًا من الشركات التي تستخدم Fortnox بالفعل والراغبة في بدء استخدامه.",
    },
  },
  {
    id: "faq-fortnox-help",
    scope: { serviceKey: "fortnox-support" },
    question: {
      sv: "Vilken typ av hjälp kan jag få med Fortnox?",
      en: "What kind of help can I get with Fortnox?",
      ar: "ما نوع المساعدة التي يمكنني الحصول عليها في Fortnox؟",
    },
    answer: {
      sv: "Till exempel löpande bokföring i systemet, avstämningar och praktiska frågor om hur olika funktioner används.",
      en: "For example, ongoing bookkeeping in the system, reconciliations, and practical questions about how different features work.",
      ar: "على سبيل المثال المحاسبة المستمرة في النظام والمطابقات والمسائل العملية المتعلقة باستخدام مختلف الميزات.",
    },
  },
];
