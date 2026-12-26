import { accountingHero } from "@/content/accounting";
import {
  swedenHubBody,
  swedenHubFaqs,
  swedenHubSeo,
  swedenHubText,
} from "@/content/sweden-hub";
import { definePage, message } from "./types";

export const servicesOverviewPage = definePage({
  key: "tjanster",
  label: "Redovisning (accounting hub)",
  group: "Pages",
  routeKey: "/tjanster",
  updated: "2026-12-25",
  seo: {
    title: {
      sv: "Redovisningstjänster för företag i Sverige",
      en: "Accounting services for businesses in Sweden",
      ar: "خدمات محاسبية للشركات في السويد",
    },
    description: {
      sv: "Srf-auktoriserad redovisningsbyrå för småföretag: bokföring, lön, moms, bokslut och deklaration. Digitalt i hela Sverige, kontor i Mellerud och Trollhättan.",
      en: "Bookkeeping, payroll, VAT, annual accounts and tax returns from an Srf-authorized accounting firm. Digital across Sweden, in English and Arabic too.",
      ar: "مكتب محاسبة معتمد من Srf للشركات الصغيرة: مسك الدفاتر والرواتب وضريبة القيمة المضافة والإغلاق السنوي والإقرارات الضريبية، رقميًا في كل السويد وبالعربية.",
    },
  },
  text: [
    {
      key: "heading",
      label: "Page heading (H1)",
      kind: "text",
      default: accountingHero.title,
    },
    {
      key: "intro",
      label: "Intro under the heading (answers what the firm does)",
      kind: "textarea",
      default: accountingHero.lead,
    },
  ],
});

export const contactPage = definePage({
  key: "kontakt",
  label: "Contact",
  group: "Pages",
  routeKey: "/kontakt",
  seo: {
    title: {
      sv: "Kontakt – Mellerud, Trollhättan & digitalt",
      en: "Contact us – Mellerud, Trollhättan & online",
      ar: "اتصل بنا – ميلرود وترولهتان وعن بُعد",
    },
    description: {
      sv: "Kontakta Economy Codes om redovisning, digital marknadsföring eller en demo av bokföringsprogrammet. Kontor i Mellerud och Trollhättan, digitalt i hela Sverige.",
      en: "Contact Economy Codes about accounting, digital marketing or a demo of the accounting software. Offices in Mellerud and Trollhättan, digital across Sweden.",
      ar: "تواصل مع Economy Codes بخصوص المحاسبة أو التسويق الرقمي أو عرض تجريبي لبرنامج المحاسبة. مكاتب في ميلرود وترولهتان وخدمة رقمية في جميع أنحاء السويد.",
    },
  },
  text: [
    {
      key: "intro",
      label: "Intro under the heading",
      kind: "textarea",
      default: message((m) => m.home.finalCtaSubtitle),
    },
    {
      key: "heading",
      label: "Page heading (H1)",
      kind: "text",
      default: {
        sv: "Kontakta Economy Codes",
        en: "Contact Economy Codes",
        ar: "تواصل مع Economy Codes",
      },
    },
    {
      key: "responseTime",
      label: "Response time note",
      kind: "text",
      default: message((m) => m.home.contactResponseTime),
    },
    {
      key: "formTitle",
      label: "Form title",
      kind: "text",
      default: message((m) => m.home.contactFormTitle),
    },
  ],
});

export const articlesPage = definePage({
  key: "artiklar",
  label: "Articles overview",
  group: "Pages",
  routeKey: "/artiklar",
  seo: {
    title: {
      sv: "Artiklar om redovisning och skatt i Sverige",
      en: "Accounting and tax guides for Sweden",
      ar: "مقالات عن المحاسبة والضرائب في السويد",
    },
    description: {
      sv: "Guider om redovisning, bokföring, skatt, att starta företag och digital marknadsföring i Sverige, skrivna av auktoriserade redovisningskonsulten Hadi Al Maani.",
      en: "Guides to accounting, bookkeeping, tax, starting a company and digital marketing in Sweden, written by authorized accounting consultant Hadi Al Maani.",
      ar: "أدلة حول المحاسبة ومسك الدفاتر والضرائب وتأسيس الشركات والتسويق الرقمي في السويد، بقلم مستشار المحاسبة المعتمد هادي المعاني.",
    },
  },
  text: [
    {
      key: "heading",
      label: "Page heading (H1)",
      kind: "text",
      default: {
        sv: "Artiklar om redovisning, skatt och marknadsföring i Sverige",
        en: "Guides to accounting, tax and marketing in Sweden",
        ar: "مقالات عن المحاسبة والضرائب والتسويق في السويد",
      },
    },
  ],
});

export const swedenHubPage = definePage({
  key: "redovisningsbyra",
  label: "Redovisningsbyrå i hela Sverige (hub)",
  group: "Pages",
  routeKey: "/redovisningsbyra",
  updated: "2026-12-25",
  seo: swedenHubSeo,
  sections: [
    { key: "hero", label: "Heading and intro" },
    { key: "body", label: "Body text" },
    { key: "directory", label: "Counties and municipalities" },
    { key: "faq", label: "FAQ" },
  ],
  text: [
    {
      key: "heading",
      label: "Page heading (H1)",
      kind: "text",
      section: "hero",
      default: swedenHubText.heading,
    },
    {
      key: "intro",
      label: "Intro under the heading (answers what the firm does)",
      kind: "textarea",
      section: "hero",
      default: swedenHubText.intro,
    },
    {
      key: "directoryTitle",
      label: "Heading",
      kind: "text",
      section: "directory",
      default: swedenHubText.directoryTitle,
    },
    {
      key: "directoryLead",
      label: "Text under the heading",
      kind: "textarea",
      section: "directory",
      hint: "The list itself comes from SCB (content/municipalities.ts).",
      default: swedenHubText.directoryLead,
    },
  ],
  collections: [
    {
      key: "faqs",
      label: "Questions",
      itemLabel: "Question",
      section: "faq",
      fields: [
        { key: "question", label: "Question", kind: "text" },
        { key: "answer", label: "Answer", kind: "textarea" },
      ],
      default: swedenHubFaqs,
    },
  ],
  blocks: [
    {
      key: "body",
      label: "Body text",
      section: "body",
      default: swedenHubBody,
    },
  ],
});

export const glossaryPage = definePage({
  key: "ordlista",
  label: "Ordlista (accounting glossary)",
  group: "Pages",
  routeKey: "/ordlista",
  updated: "2026-12-07",
  seo: {
    title: {
      sv: "Ordlista: redovisning svenska–arabiska",
      en: "Swedish accounting glossary",
      ar: "قاموس المصطلحات المحاسبية السويدية",
    },
    description: {
      sv: "Svenska redovisnings- och skatteord förklarade på svenska, engelska och arabiska: F-skatt, moms, NE-bilaga, K10, arbetsgivaravgifter och fler.",
      en: "Swedish accounting and tax terms explained in English and Arabic: F-skatt, moms, NE-bilaga, K10, employer contributions and more.",
      ar: "قاموس المصطلحات المحاسبية والضريبية السويدية مشروحة بالعربية: F-skatt وضريبة القيمة المضافة (moms) وملحق NE ونموذج K10 ورسوم صاحب العمل.",
    },
  },
  text: [
    {
      key: "heading",
      label: "Page heading (H1)",
      kind: "text",
      default: {
        sv: "Ordlista: svenska redovisningsord på engelska och arabiska",
        en: "Swedish accounting glossary in English and Arabic",
        ar: "قاموس المصطلحات المحاسبية السويدية بالعربية",
      },
    },
    {
      key: "intro",
      label: "Intro under the heading",
      kind: "textarea",
      hint: "The terms themselves are in content/glossary-terms.ts.",
      default: {
        sv: "Här förklarar vi de svenska ord du möter i bokföringen, i brev från Skatteverket och Bolagsverket och i e-tjänsterna. Varje ord står med sin engelska och arabiska motsvarighet och en kort förklaring av vad det betyder och vad du behöver göra. Ordlistan är skriven av Economy Codes AB, en Srf-auktoriserad redovisningsbyrå.",
        en: "This glossary explains the Swedish words you meet in your bookkeeping, in letters from Skatteverket and Bolagsverket and in the e-services. Each term is given with its English and Arabic equivalent and a short explanation of what it means and what you need to do. It is written by Economy Codes AB, an Srf-authorized accounting firm.",
        ar: "نشرح هنا الكلمات السويدية التي تقابلها في مسك الدفاتر، وفي رسائل مصلحة الضرائب (Skatteverket) وهيئة تسجيل الشركات (Bolagsverket)، وفي الخدمات الإلكترونية. كل مصطلح مكتوب بالسويدية مع مقابله بالإنجليزية والعربية، وشرح قصير لمعناه وما المطلوب منك. أعدّ هذا القاموس مكتب Economy Codes AB، وهو مكتب محاسبة معتمد من Srf.",
      },
    },
  ],
});
