import type { Faq, Service } from "../types";
import { INVESTMENT_DISCLAIMER } from "../disclaimers";

export const investmentEstablishment: Service = {
  key: "investment-establishment",
  order: 7,
  slug: {
    sv: "etablera-foretag-i-sverige",
    en: "start-a-company-in-sweden",
    ar: "تأسيس-شركة-في-السويد",
  },
  name: {
    sv: "Etablera företag i Sverige",
    en: "Establishing a business in Sweden from abroad",
    ar: "تأسيس شركة في السويد من الخارج",
  },
  summary: {
    sv: "Hjälp till dig som vill etablera verksamhet eller investera i Sverige, med praktisk vägledning genom de svenska stegen för företagsetablering. Det här är inte en migrationstjänst — frågor om uppehållstillstånd hanteras separat av Migrationsverket.",
    en: "Help for those who want to establish a business or invest in Sweden, with practical guidance through the Swedish steps of business establishment. This is not an immigration service — residence permit questions are handled separately by Migrationsverket.",
    ar: "مساعدة لمن يرغب في تأسيس نشاط تجاري أو الاستثمار في السويد، مع توجيه عملي خلال خطوات تأسيس الأعمال في السويد. هذه ليست خدمة هجرة — تتولى هيئة الهجرة السويدية (Migrationsverket) البتّ في مسائل تصاريح الإقامة بشكل منفصل.",
  },
  teaser: {
    sv: "Praktisk vägledning för dig som vill etablera eller investera i Sverige.",
    en: "Practical guidance for establishing a business or investing in Sweden.",
    ar: "توجيه عملي لتأسيس نشاط تجاري أو الاستثمار في السويد.",
  },
  whoItsFor: {
    sv: [
      "Utländska företagare och investerare som vill etablera verksamhet i Sverige",
      "Grundare som är nya i det svenska affärsklimatet",
      "Arabisktalande företagare som vill kunna kommunicera på sitt eget språk",
    ],
    en: [
      "Foreign business owners and investors who want to establish a business in Sweden",
      "Founders who are new to the Swedish business environment",
      "Arabic-speaking business owners who want to communicate in their own language",
    ],
    ar: [
      "أصحاب الأعمال والمستثمرون الأجانب الراغبون في تأسيس نشاط تجاري في السويد",
      "المؤسسون الجدد على بيئة الأعمال السويدية",
      "أصحاب الأعمال الناطقون بالعربية الراغبون في التواصل بلغتهم",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av vad som praktiskt krävs för att etablera verksamhet i Sverige",
      "Vägledning kring val av bolagsform utifrån din situation",
      "Praktisk hjälp genom registreringsprocessen",
      "Rådgivning kring nästa steg efter etablering",
    ],
    en: [
      "A review of what's practically required to establish a business in Sweden",
      "Guidance on choosing a company type based on your situation",
      "Practical help through the registration process",
      "Advice on next steps after establishment",
    ],
    ar: [
      "مراجعة لما هو مطلوب عمليًا لتأسيس نشاط تجاري في السويد",
      "توجيه حول اختيار نوع الشركة بناءً على وضعك",
      "مساعدة عملية خلال عملية التسجيل",
      "استشارة حول الخطوات التالية بعد التأسيس",
    ],
  },
  process: {
    sv: [
      "Vi går igenom din bakgrund, idé och mål med etableringen",
      "Vi kartlägger vilka praktiska steg som är relevanta för dig",
      "Vi hjälper dig genom registrering och uppstart",
      "Vi diskuterar vad som är rimliga nästa steg för din verksamhet",
    ],
    en: [
      "We go through your background, idea, and goals for the establishment",
      "We map out which practical steps are relevant for you",
      "We help you through registration and getting started",
      "We discuss what reasonable next steps look like for your business",
    ],
    ar: [
      "نراجع معك خلفيتك وفكرتك وأهدافك من التأسيس",
      "نحدد الخطوات العملية ذات الصلة بحالتك",
      "نساعدك خلال التسجيل والانطلاق في النشاط",
      "نناقش معك الخطوات التالية المعقولة لعملك",
    ],
  },
  whatToPrepare: {
    sv: [
      "Beskrivning av din affärsidé och bakgrund",
      "Eventuell dokumentation du redan har om ditt bolag eller din verksamhet",
      "Tydlighet kring vilka frågor som är viktigast för dig att få svar på",
    ],
    en: [
      "A description of your business idea and background",
      "Any documentation you already have about your company or business",
      "Clarity on which questions matter most for you to have answered",
    ],
    ar: [
      "وصف لفكرة عملك وخلفيتك",
      "أي مستندات لديك بالفعل عن شركتك أو نشاطك",
      "توضيح للأسئلة الأهم بالنسبة لك للحصول على إجابات عنها",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "En separat process från migrationsärenden",
      },
      {
        type: "paragraph",
        text: "Att bilda eller etablera företag i Sverige regleras av Bolagsverket och Skatteverket och är inte samma process som ansökan om uppehållstillstånd, som i stället hanteras av Migrationsverket. Vi rekommenderar att du tar reda på vad som gäller för din specifika situation innan du fattar beslut som rör din vistelse i Sverige.",
      },
      { type: "disclaimer", text: INVESTMENT_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "A separate process from immigration matters",
      },
      {
        type: "paragraph",
        text: "Forming or establishing a business in Sweden is regulated by Bolagsverket and Skatteverket and is not the same process as applying for a residence permit, which is instead handled by Migrationsverket. We recommend finding out what applies to your specific situation before making decisions related to your stay in Sweden.",
      },
      { type: "disclaimer", text: INVESTMENT_DISCLAIMER.en },
    ],
    ar: [
      { type: "heading", level: 2, text: "عملية منفصلة عن معاملات الهجرة" },
      {
        type: "paragraph",
        text: "يخضع تأسيس شركة أو إنشاؤها في السويد لتنظيم مكتب تسجيل الشركات (Bolagsverket) وهيئة الضرائب (Skatteverket)، وهو ليس العملية نفسها المتعلقة بطلب تصريح الإقامة، والتي تتولاها هيئة الهجرة السويدية (Migrationsverket) بدلًا من ذلك. نوصي بمعرفة ما ينطبق على وضعك الخاص قبل اتخاذ قرارات متعلقة بإقامتك في السويد.",
      },
      { type: "disclaimer", text: INVESTMENT_DISCLAIMER.ar },
    ],
  },
  faqIds: ["faq-investment-guarantee", "faq-investment-scope"],
  lastReviewed: "2026-09-06",
};

export const investmentEstablishmentFaqs: Faq[] = [
  {
    id: "faq-investment-guarantee",
    scope: { serviceKey: "investment-establishment" },
    question: {
      sv: "Innebär hjälp att etablera företag i Sverige att jag får uppehållstillstånd?",
      en: "Does help establishing a company in Sweden mean I'll get a residence permit?",
      ar: "هل تعني المساعدة في تأسيس شركة في السويد أنني سأحصل على تصريح إقامة؟",
    },
    answer: {
      sv: "Nej. Att bilda eller etablera ett företag i Sverige är en separat process från migrationsärenden och innebär inte i sig något löfte om uppehållstillstånd eller medborgarskap. Frågor som rör uppehållstillstånd hanteras av Migrationsverket.",
      en: "No. Forming or establishing a company in Sweden is a separate process from immigration matters and does not, on its own, imply any promise of a residence permit or citizenship. Residence permit questions are handled by Migrationsverket (the Swedish Migration Agency).",
      ar: "لا. تأسيس شركة أو إنشاؤها في السويد عملية منفصلة تمامًا عن معاملات الهجرة، ولا تعني في حد ذاتها أي وعد بالحصول على تصريح إقامة أو الجنسية. تتولى هيئة الهجرة السويدية (Migrationsverket) البتّ في مسائل تصاريح الإقامة.",
    },
  },
  {
    id: "faq-investment-scope",
    scope: { serviceKey: "investment-establishment" },
    question: {
      sv: "Vad ingår i hjälpen att etablera företag i Sverige?",
      en: "What's included in help establishing a company in Sweden?",
      ar: "ما الذي تتضمنه المساعدة في تأسيس شركة في السويد؟",
    },
    answer: {
      sv: "Hjälpen omfattar bland annat val av bolagsform utifrån din situation, praktisk vägledning genom registreringen hos Bolagsverket och Skatteverket samt rådgivning om rimliga nästa steg efter etablering. Exakt vilka delar som blir aktuella för dig beror på din bakgrund och dina mål, vilket vi går igenom vid ett första samtal.",
      en: "Our help typically covers choosing a company type based on your situation, practical guidance through registration with Bolagsverket and Skatteverket, and advice on reasonable next steps after establishment. Exactly which parts apply to you depends on your background and goals, which we go through in an initial conversation.",
      ar: "تشمل مساعدتنا عادةً اختيار نوع الشركة بناءً على وضعك، والتوجيه العملي خلال عملية التسجيل لدى مكتب تسجيل الشركات وهيئة الضرائب، والاستشارة حول الخطوات التالية المناسبة بعد التأسيس. أما الأجزاء التي تنطبق على حالتك تحديدًا فتعتمد على خلفيتك وأهدافك، وهو ما نراجعه معك في أول محادثة.",
    },
  },
];
