import type { Faq, Service } from "../types";

export const bookkeepingCorrection: Service = {
  key: "bookkeeping-correction",
  order: 11,
  slug: {
    sv: "ratta-fel-i-bokforingen",
    en: "correcting-bookkeeping-errors",
    ar: "تصحيح-اخطاء-المحاسبة",
  },
  name: {
    sv: "Rätta fel i bokföringen",
    en: "Correcting bookkeeping errors",
    ar: "تصحيح أخطاء المحاسبة",
  },
  summary: {
    sv: "Hjälp att rätta fel i bokföringen för dig som upptäckt felaktiga poster, saknade verifikationer eller bokföring som inte stämmer mot bank och kvitton. Vi går igenom vad som behöver korrigeras och ser till att bokföringen blir korrekt igen.",
    en: "Help correcting bookkeeping errors for businesses that have found incorrect entries, missing vouchers, or bookkeeping that doesn't match the bank and receipts. We review what needs correcting and make sure your bookkeeping is accurate again.",
    ar: "مساعدة في تصحيح أخطاء المحاسبة لمن اكتشف قيودًا خاطئة أو مستندات مفقودة أو محاسبة لا تتطابق مع كشوف البنك والإيصالات. نراجع ما يحتاج إلى تصحيح ونضمن استعادة دقة محاسبتك.",
  },
  teaser: {
    sv: "Vi hittar och rättar fel så att bokföringen stämmer igen.",
    en: "We find and fix errors so your bookkeeping adds up again.",
    ar: "نكتشف الأخطاء ونصححها لتعود محاسبتك دقيقة.",
  },
  whoItsFor: {
    sv: [
      "Företag som upptäckt fel i sin bokföring",
      "Verksamheter som bytt bokföringssystem eller ansvarig utan tydlig överlämning",
      "Företagare som vill kvalitetssäkra bokföringen inför bokslut eller deklaration",
    ],
    en: [
      "Businesses that have discovered errors in their bookkeeping",
      "Companies that changed bookkeeping systems or staff without a clear handover",
      "Business owners who want their bookkeeping quality-checked before closing or filing",
    ],
    ar: [
      "الشركات التي اكتشفت أخطاء في محاسبتها",
      "المنشآت التي غيّرت نظام المحاسبة أو المسؤول عنها دون تسليم واضح",
      "أصحاب الأعمال الراغبون في التحقق من جودة محاسبتهم قبل الإغلاق أو تقديم الإقرار",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av bokföringen för att identifiera felaktigheter",
      "Avstämning mot bank, kvitton och tidigare rapportering",
      "Korrigering av felaktiga poster och saknade verifikationer",
      "Rekommendationer för att undvika liknande fel framöver",
    ],
    en: [
      "A review of your bookkeeping to identify errors",
      "Reconciliation against your bank, receipts, and previous reporting",
      "Correcting incorrect entries and missing vouchers",
      "Recommendations to avoid similar errors going forward",
    ],
    ar: [
      "مراجعة محاسبتك لتحديد الأخطاء",
      "المطابقة مع كشوف البنك والإيصالات والتقارير السابقة",
      "تصحيح القيود الخاطئة والمستندات المفقودة",
      "توصيات لتفادي أخطاء مشابهة مستقبلًا",
    ],
  },
  process: {
    sv: [
      "Vi går igenom din bokföring och identifierar avvikelser",
      "Vi kartlägger orsaken till felen tillsammans med dig",
      "Vi korrigerar bokföringen och stämmer av mot underlag",
      "Vi går igenom resultatet med dig och föreslår rutiner framöver",
    ],
    en: [
      "We go through your bookkeeping and identify discrepancies",
      "We map out the cause of the errors together with you",
      "We correct the bookkeeping and reconcile it against your documentation",
      "We go through the result with you and suggest routines going forward",
    ],
    ar: [
      "نراجع محاسبتك ونحدد التباينات",
      "نحدد سبب الأخطاء معك",
      "نصحح المحاسبة ونطابقها مع المستندات",
      "نراجع النتيجة معك ونقترح إجراءات للمستقبل",
    ],
  },
  whatToPrepare: {
    sv: [
      "Tillgång till bokföringen för den period felen gäller",
      "Kvitton, fakturor och kontoutdrag för samma period",
      "Beskrivning av vad du själv har upptäckt eller misstänker",
    ],
    en: [
      "Access to the bookkeeping for the period the errors relate to",
      "Receipts, invoices, and bank statements for the same period",
      "A description of what you've noticed or suspect yourself",
    ],
    ar: [
      "إتاحة المحاسبة للفترة المعنية بالأخطاء",
      "الإيصالات والفواتير وكشوف الحساب البنكي لنفس الفترة",
      "وصف لما لاحظته أو تشك فيه بنفسك",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Vanliga orsaker till fel i bokföringen",
      },
      {
        type: "paragraph",
        text: "Fel uppstår ofta vid systembyten, personalbyten eller när underlag hanterats manuellt under en period. Oavsett orsak är det viktigt att felen rättas så att bokföringen speglar verkligheten.",
      },
      {
        type: "heading",
        level: 2,
        text: "Så rättar vi bokföringen tillsammans",
      },
      {
        type: "paragraph",
        text: "Vi går systematiskt igenom perioden det gäller, jämför med bank och kvitton, och korrigerar de poster som behöver ändras — med tydlig dokumentation av vad som justerats och varför.",
      },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Common causes of bookkeeping errors",
      },
      {
        type: "paragraph",
        text: "Errors often arise when switching systems, changing staff, or when documentation has been handled manually for a period. Whatever the cause, it's important the errors are corrected so your bookkeeping reflects reality.",
      },
      {
        type: "heading",
        level: 2,
        text: "How we correct your bookkeeping together",
      },
      {
        type: "paragraph",
        text: "We systematically go through the relevant period, compare it against your bank and receipts, and correct the entries that need changing — with clear documentation of what was adjusted and why.",
      },
    ],
    ar: [
      { type: "heading", level: 2, text: "الأسباب الشائعة لأخطاء المحاسبة" },
      {
        type: "paragraph",
        text: "غالبًا ما تنشأ الأخطاء عند تغيير الأنظمة أو تغيير الموظفين أو عندما تُدار المستندات يدويًا لفترة من الزمن. وأيًا كان السبب، من المهم تصحيح الأخطاء بحيث تعكس المحاسبة الواقع الفعلي.",
      },
      { type: "heading", level: 2, text: "كيف نصحح محاسبتك معًا" },
      {
        type: "paragraph",
        text: "نراجع الفترة المعنية بشكل منهجي، ونقارنها بكشوف البنك والإيصالات، ونصحح القيود التي تحتاج إلى تعديل — مع توثيق واضح لما تم تعديله وسبب ذلك.",
      },
    ],
  },
  faqIds: ["faq-correction-when", "faq-correction-consequence"],
  lastReviewed: "2026-09-06",
};

export const bookkeepingCorrectionFaqs: Faq[] = [
  {
    id: "faq-correction-when",
    scope: { serviceKey: "bookkeeping-correction" },
    question: {
      sv: "När behöver jag rätta fel i bokföringen?",
      en: "When do I need to correct errors in my bookkeeping?",
      ar: "متى أحتاج إلى تصحيح أخطاء في محاسبتي؟",
    },
    answer: {
      sv: "Till exempel om du upptäcker felaktiga bokföringsposter, saknade verifikationer eller att bokföringen inte stämmer mot bank och kvitton. Vi går igenom vad som behöver korrigeras och hur.",
      en: "For example, if you discover incorrect bookkeeping entries, missing vouchers, or bookkeeping that doesn't match your bank and receipts. We review what needs correcting and how.",
      ar: "على سبيل المثال إذا اكتشفت قيودًا محاسبية خاطئة أو مستندات مفقودة أو محاسبة لا تتطابق مع كشوف البنك والإيصالات. نراجع ما يحتاج إلى تصحيح وكيفية ذلك.",
    },
  },
  {
    id: "faq-correction-consequence",
    scope: { serviceKey: "bookkeeping-correction" },
    question: {
      sv: "Kan felaktig bokföring få konsekvenser?",
      en: "Can incorrect bookkeeping have consequences?",
      ar: "هل يمكن أن يكون للمحاسبة الخاطئة عواقب؟",
    },
    answer: {
      sv: "Ja, det kan påverka både din egen överblick och underlag till Skatteverket. Ju tidigare fel upptäcks och rättas, desto enklare blir det vanligtvis.",
      en: "Yes, it can affect both your own overview and the documentation you submit to Skatteverket. The earlier errors are found and corrected, the easier it usually is.",
      ar: "نعم، يمكن أن يؤثر ذلك على رؤيتك الخاصة لوضعك وعلى المستندات المقدَّمة إلى هيئة الضرائب. وكلما اكتُشفت الأخطاء وصُححت مبكرًا، كان ذلك أسهل عادةً.",
    },
  },
];
