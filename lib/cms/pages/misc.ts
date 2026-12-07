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
  updated: "2026-12-07",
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
