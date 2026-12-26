import type { Localized } from "./types";

/**
 * Copy for the Redovisning hub (/tjanster). Built only from facts already
 * published elsewhere on the site (service pages, global FAQs, the Srf
 * authorization); see CLIENT-TODO.md items 7-9 before widening the scope.
 * The H1, lead and SEO fields are editable in the dashboard
 * (lib/cms/pages/misc.ts, "tjanster").
 */

export const accountingHero = {
  eyebrow: {
    sv: "Srf-auktoriserad redovisningsbyrå",
    en: "Srf-authorized accounting firm",
    ar: "مكتب محاسبة معتمد من Srf",
  } satisfies Localized<string>,
  title: {
    sv: "Redovisningstjänster för företag i hela Sverige",
    en: "Accounting services in Sweden",
    ar: "خدمات محاسبية للشركات في السويد",
  } satisfies Localized<string>,
  /** Direct answer near the top of the page, for readers and answer engines. */
  lead: {
    sv: "Economy Codes AB är en Srf-auktoriserad redovisningsbyrå som hjälper små och medelstora företag med bokföring, momsdeklaration, lön, bokslut och deklaration. Du skickar underlagen digitalt och vi sköter redovisningen, för kunder i hela Sverige och med kontor i Trollhättan och Mellerud. Vi arbetar på svenska, engelska och arabiska.",
    en: "Economy Codes AB is an Srf-authorized accounting firm that helps small and medium-sized businesses with bookkeeping, VAT returns, payroll, annual accounts and tax returns. You send your documents digitally and we keep the accounts, for clients across Sweden and with offices in Trollhättan and Mellerud. We work in Swedish, English and Arabic.",
    ar: "Economy Codes AB مكتب محاسبة معتمد من Srf، يساعد الشركات الصغيرة والمتوسطة في مسك الدفاتر (bokföring) وإقرار ضريبة القيمة المضافة (momsdeklaration) والرواتب والحسابات الختامية (bokslut) والإقرار الضريبي. ترسل مستنداتك إلكترونيًا ونتولى نحن المحاسبة، لعملاء في جميع أنحاء السويد، ولدينا مكتبان في ترولهتان وميلرود. نعمل بالعربية والسويدية والإنجليزية.",
  } satisfies Localized<string>,
};

/** "Who is it for" and the accounting-vs-software comparison. */
export const accountingFit = {
  title: {
    sv: "Redovisningsbyrå eller bokföringsprogram?",
    en: "Accounting firm or accounting software?",
    ar: "مكتب محاسبة أم برنامج محاسبة؟",
  } satisfies Localized<string>,
  lead: {
    sv: "Vi hjälper enskilda näringsidkare, aktiebolag, handelsbolag och ideella föreningar, samt utländska grundare som vill etablera verksamhet i Sverige. Välj hur mycket du vill göra själv.",
    en: "We help sole traders, limited companies, trading partnerships and non-profit associations, as well as foreign founders setting up a business in Sweden. Choose how much you want to do yourself.",
    ar: "نساعد الشركات الفردية (enskild firma) والشركات المحدودة (aktiebolag) وشركات التضامن (handelsbolag) والجمعيات غير الربحية، وكذلك المؤسسين الأجانب الذين يرغبون في تأسيس نشاط في السويد. اختر مقدار ما تريد القيام به بنفسك.",
  } satisfies Localized<string>,
  firm: {
    title: {
      sv: "Redovisning – vi sköter det åt dig",
      en: "Accounting – we handle it for you",
      ar: "المحاسبة – نتولاها نيابةً عنك",
    } satisfies Localized<string>,
    points: {
      sv: [
        "Du skickar kvitton, fakturor och kontoutdrag digitalt",
        "Vi bokför och stämmer av löpande",
        "Vi tar hand om lön, moms, bokslut och deklaration",
        "Du har en auktoriserad konsult att fråga",
      ],
      en: [
        "You send receipts, invoices and bank statements digitally",
        "We book and reconcile on an ongoing basis",
        "We take care of payroll, VAT, annual accounts and tax returns",
        "You have an authorized consultant to ask",
      ],
      ar: [
        "ترسل الإيصالات والفواتير وكشوف الحساب رقميًا",
        "نسجّل القيود ونطابقها بشكل مستمر",
        "نتولى الرواتب وضريبة القيمة المضافة والحسابات الختامية والإقرار الضريبي",
        "لديك مستشار معتمد يمكنك سؤاله",
      ],
    } satisfies Localized<string[]>,
  },
  software: {
    title: {
      sv: "Bokföringsprogram – du gör det själv",
      en: "Accounting software – you do it yourself",
      ar: "برنامج المحاسبة – تتولاه بنفسك",
    } satisfies Localized<string>,
    points: {
      sv: [
        "Du skapar fakturor och följer betalningarna",
        "Du bokför med kvitton och fakturor som underlag",
        "Moms, SIE-filer och lönebesked i samma program",
      ],
      en: [
        "You create invoices and follow the payments",
        "You book with receipts and invoices attached",
        "VAT, SIE files and payslips in the same software",
      ],
      ar: [
        "تنشئ الفواتير وتتابع المدفوعات",
        "تسجّل القيود مع إرفاق الإيصالات والفواتير",
        "ضريبة القيمة المضافة وملفات SIE وقسائم الرواتب في البرنامج نفسه",
      ],
    } satisfies Localized<string[]>,
    link: {
      sv: "Se bokföringsprogrammet",
      en: "See the accounting software",
      ar: "اطّلع على برنامج المحاسبة",
    } satisfies Localized<string>,
  },
};

export const accountingSections = {
  servicesTitle: {
    sv: "Det här ingår i våra redovisningstjänster",
    en: "What our accounting services include",
    ar: "ما تشمله خدمات المحاسبة لدينا",
  } satisfies Localized<string>,
  servicesLead: {
    sv: "Välj en tjänst för att se vad som ingår, vem den passar och hur det går till.",
    en: "Choose a service to see what is included, who it suits and how it works.",
    ar: "اختر خدمة لترى ما تشمله ولمن تناسب وكيف تتم.",
  } satisfies Localized<string>,
  /** One line per service group, on the shortcut cards under the hero. */
  groupLeads: {
    core: {
      sv: "Bokföring, moms, lön, bokslut och deklaration",
      en: "Bookkeeping, VAT, payroll, annual accounts and tax returns",
      ar: "مسك الدفاتر وضريبة القيمة المضافة والرواتب والحسابات الختامية والإقرارات",
    },
    advisory: {
      sv: "Starta företag eller förening, budget, avtal och råd",
      en: "Starting a company or association, budgets, contracts and advice",
      ar: "تأسيس الشركات والجمعيات والميزانية والعقود والاستشارات",
    },
    specialist: {
      sv: "Fortnox, bilhandel, rättelser och redovisning på arabiska",
      en: "Fortnox, car dealers, corrections and accounting in Arabic",
      ar: "Fortnox وتجارة السيارات وتصحيح الأخطاء والمحاسبة بالعربية",
    },
  } satisfies Record<string, Localized<string>>,
  processTitle: {
    sv: "Så kommer du igång",
    en: "How to get started",
    ar: "كيف تبدأ",
  } satisfies Localized<string>,
  ctaTitle: {
    sv: "Vill du lämna över bokföringen?",
    en: "Want to hand over your bookkeeping?",
    ar: "هل تريد تسليم مسك الدفاتر؟",
  } satisfies Localized<string>,
  ctaBody: {
    sv: "Berätta om ditt företag och vad du behöver hjälp med, så går vi igenom din situation och föreslår nästa steg.",
    en: "Tell us about your company and what you need help with, and we will go through your situation and suggest the next step.",
    ar: "أخبرنا عن شركتك وما تحتاج إليه، وسنراجع وضعك ونقترح الخطوة التالية.",
  } satisfies Localized<string>,
};

/** Global FAQs shown on the hub, in this order (content/faqs.ts). */
export const ACCOUNTING_HUB_FAQ_IDS = [
  "faq-global-what-is-authorized-firm",
  "faq-global-consultant-vs-auditor",
  "faq-global-company-types",
  "faq-global-digital-bookkeeping",
  "faq-global-switch-firm",
  "faq-global-nationwide",
  "faq-global-getting-started",
];
