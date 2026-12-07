import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const taxReporting: Service = {
  key: "tax-reporting",
  order: 2,
  slug: { sv: "skattedeklaration", en: "tax-return", ar: "الإقرار-الضريبي" },
  name: { sv: "Skattedeklaration", en: "Tax return", ar: "الإقرار الضريبي" },
  summary: {
    sv: "Hjälp med moms och deklaration för företag i Sverige, så att du lämnar in rätt underlag i tid till Skatteverket. Vi går igenom vad som gäller för just ditt företag och håller koll på viktiga datum tillsammans med dig.",
    en: "Help with VAT and tax returns for businesses in Sweden, so you submit the right documentation on time to Skatteverket. We go through what applies to your company and keep track of important dates together with you.",
    ar: "مساعدة في ضريبة القيمة المضافة والإقرارات الضريبية للشركات في السويد، بحيث تقدّم المستندات الصحيحة في الوقت المحدد إلى هيئة الضرائب (Skatteverket). نراجع معك ما ينطبق على شركتك ونتابع معك المواعيد المهمة.",
  },
  teaser: {
    sv: "Moms och deklaration med rätt underlag, i tid till Skatteverket.",
    en: "VAT and tax returns with the right documentation, on time to Skatteverket.",
    ar: "ضريبة القيمة المضافة والإقرارات الضريبية بمستندات صحيحة وفي موعدها.",
  },
  whoItsFor: {
    sv: [
      "Aktiebolag och enskilda firmor med löpande skatteskyldigheter",
      "Företagare som vill undvika förseningsavgifter",
      "Verksamheter som behöver hjälp att tolka underlag inför deklaration",
    ],
    en: [
      "Limited companies and sole traders with ongoing tax obligations",
      "Business owners who want to avoid late fees",
      "Businesses that need help interpreting documentation before filing",
    ],
    ar: [
      "الشركات المحدودة والمنشآت الفردية ذات الالتزامات الضريبية المستمرة",
      "أصحاب الأعمال الراغبين في تجنّب رسوم التأخير",
      "المنشآت التي تحتاج إلى مساعدة في تفسير المستندات قبل تقديم الإقرار",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av vilka deklarationer och rapporter som gäller för ditt företag",
      "Sammanställning av underlag inför inlämning",
      "Bevakning av viktiga datum tillsammans med dig",
      "Kontakt vid frågor från Skatteverket kopplade till inlämnat underlag",
    ],
    en: [
      "A review of which returns and reports apply to your company",
      "Compiling documentation ahead of submission",
      "Tracking important dates together with you",
      "Contact if Skatteverket has questions related to your submitted documentation",
    ],
    ar: [
      "مراجعة الإقرارات والتقارير المنطبقة على شركتك",
      "تجميع المستندات استعدادًا للتقديم",
      "متابعة المواعيد المهمة معك",
      "التواصل في حال وجود استفسارات من هيئة الضرائب متعلقة بالمستندات المقدَّمة",
    ],
  },
  process: {
    sv: [
      "Vi kartlägger vilka skatteskyldigheter som gäller för ditt företag",
      "Vi sätter en tidsplan utifrån relevanta deadlines hos Skatteverket",
      "Vi sammanställer och kvalitetssäkrar underlaget tillsammans med dig",
      "Deklarationen lämnas in och du får en kopia för dina egna register",
    ],
    en: [
      "We map out which tax obligations apply to your company",
      "We set a timeline based on the relevant Skatteverket deadlines",
      "We compile and quality-check the documentation together with you",
      "The return is filed and you receive a copy for your own records",
    ],
    ar: [
      "نحدد الالتزامات الضريبية المنطبقة على شركتك",
      "نضع جدولًا زمنيًا استنادًا إلى المواعيد النهائية المعنية لدى هيئة الضرائب",
      "نجمّع المستندات ونتحقق من جودتها معك",
      "يُقدَّم الإقرار وتحصل على نسخة منه لسجلاتك الخاصة",
    ],
  },
  whatToPrepare: {
    sv: [
      "Bokföring för aktuell period",
      "Eventuella tidigare beslut eller kommunikation från Skatteverket",
      "Uppgifter om löner, förmåner eller andra skattepliktiga poster om aktuellt",
    ],
    en: [
      "Bookkeeping for the relevant period",
      "Any previous decisions or correspondence from Skatteverket",
      "Information on salaries, benefits, or other taxable items, if applicable",
    ],
    ar: [
      "المحاسبة الخاصة بالفترة المعنية",
      "أي قرارات أو مراسلات سابقة من هيئة الضرائب",
      "بيانات الرواتب أو المزايا أو أي بنود خاضعة للضريبة، إن وجدت",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Vilka deklarationer kan bli aktuella",
      },
      {
        type: "paragraph",
        text: "Beroende på bolagsform och verksamhet kan det bland annat handla om momsdeklaration, arbetsgivardeklaration och inkomstdeklaration. Vi hjälper dig att förstå vad som gäller specifikt för ditt företag, snarare än att utgå från en generell mall.",
      },
      { type: "heading", level: 2, text: "Kontakt med Skatteverket" },
      {
        type: "paragraph",
        text: "Skatteverket är den myndighet som hanterar skattedeklarationer i Sverige. Vi hjälper dig att ta fram och kvalitetssäkra underlaget, men det är alltid du som företagare som ytterst ansvarar för att deklarationen är korrekt.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      { type: "heading", level: 2, text: "Which returns might apply" },
      {
        type: "paragraph",
        text: "Depending on your company type and business, this may include VAT returns, employer returns, and income tax returns, among others. We help you understand what specifically applies to your company, rather than working from a generic template.",
      },
      { type: "heading", level: 2, text: "Working with Skatteverket" },
      {
        type: "paragraph",
        text: "Skatteverket is the authority that handles tax returns in Sweden. We help you prepare and quality-check the documentation, but as the business owner you remain ultimately responsible for the return being correct.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      { type: "heading", level: 2, text: "الإقرارات التي قد تنطبق" },
      {
        type: "paragraph",
        text: "بحسب نوع شركتك ونشاطها، قد يشمل ذلك إقرار ضريبة القيمة المضافة وإقرار صاحب العمل وإقرار ضريبة الدخل، من بين أمور أخرى. نساعدك على فهم ما ينطبق تحديدًا على شركتك، بدلًا من الاعتماد على نموذج عام.",
      },
      { type: "heading", level: 2, text: "التواصل مع هيئة الضرائب" },
      {
        type: "paragraph",
        text: "هيئة الضرائب السويدية (Skatteverket) هي الجهة المسؤولة عن الإقرارات الضريبية في السويد. نساعدك في إعداد المستندات والتحقق من جودتها، لكن صاحب العمل يتحمل في النهاية مسؤولية صحة الإقرار.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: ["faq-tax-deadlines", "faq-tax-general"],
  lastReviewed: "2026-09-06",
};

export const taxReportingFaqs: Faq[] = [
  {
    id: "faq-tax-deadlines",
    scope: { serviceKey: "tax-reporting" },
    question: {
      sv: "Vad händer om jag missar en deklarationsdeadline?",
      en: "What happens if I miss a filing deadline?",
      ar: "ماذا يحدث إذا فاتني موعد تقديم الإقرار؟",
    },
    answer: {
      sv: "Skatteverket kan ta ut förseningsavgifter om en deklaration lämnas in för sent. Hör av dig i god tid innan en deadline så att vi tillsammans kan planera för att underlaget hinner bli klart.",
      en: "Skatteverket (the Swedish Tax Agency) can charge late fees if a return is filed after the deadline. Get in touch well ahead of a deadline so we can plan together and make sure your documentation is ready in time.",
      ar: "يمكن أن تفرض هيئة الضرائب السويدية (Skatteverket) رسوم تأخير إذا قُدّم الإقرار بعد الموعد المحدد. تواصل معنا قبل الموعد النهائي بوقت كافٍ حتى نخطط معًا لإنجاز المستندات في الوقت المناسب.",
    },
  },
  {
    id: "faq-tax-general",
    scope: { serviceKey: "tax-reporting" },
    question: {
      sv: "Ger ni skatterådgivning eller bara hjälp med deklarationen?",
      en: "Do you provide tax advice, or just help with filing?",
      ar: "هل تقدمون استشارات ضريبية أم مجرد مساعدة في تقديم الإقرار؟",
    },
    answer: {
      sv: "Vi hjälper dig i första hand att sammanställa och kvalitetssäkra underlaget till dina deklarationer — till exempel moms-, arbetsgivar- och inkomstdeklaration — snarare än att ge fristående skatterådgivning i enskilda frågor. Behöver du en bedömning som går utöver det, till exempel inför en större affärshändelse, berättar vi om det är något vi kan hjälpa till med eller om vi behöver hänvisa dig vidare.",
      en: "Our core focus is helping you compile and quality-check the documentation behind your returns — for example VAT, employer, and income tax returns — rather than providing standalone tax advice on individual questions. If you need an assessment that goes beyond that, for instance ahead of a major business decision, we'll tell you whether it's something we can help with or whether we need to refer you onward.",
      ar: "ينصب تركيزنا الأساسي على مساعدتك في تجميع مستندات إقراراتك والتحقق من جودتها — مثل إقرار ضريبة القيمة المضافة وإقرار صاحب العمل وإقرار ضريبة الدخل — بدلًا من تقديم استشارات ضريبية مستقلة في مسائل فردية. وإذا احتجت إلى تقييم يتجاوز ذلك، على سبيل المثال قبل قرار تجاري كبير، سنوضح لك ما إذا كان بإمكاننا المساعدة أو ما إذا كان يلزم إحالتك إلى جهة أخرى.",
    },
  },
];
