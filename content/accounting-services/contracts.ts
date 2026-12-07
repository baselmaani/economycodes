import type { Faq, Service } from "../types";
import { CONTRACT_DISCLAIMER } from "../disclaimers";

export const contracts: Service = {
  key: "contracts",
  order: 6,
  slug: {
    sv: "avtal-och-kontrakt",
    en: "contracts-and-agreements",
    ar: "العقود-والاتفاقيات",
  },
  name: {
    sv: "Avtal och kontrakt",
    en: "Contracts and agreements",
    ar: "العقود والاتفاقيات",
  },
  summary: {
    sv: "Praktiskt stöd med avtal och kontrakt kopplade till din verksamhet, till exempel att strukturera och gå igenom underlag inför avtalstecknande. Vid behov av kvalificerad juridisk rådgivning hänvisar vi dig vidare.",
    en: "Practical support with contracts and agreements related to your business, such as structuring and reviewing documentation before signing. If qualified legal advice is needed, we'll refer you onward.",
    ar: "دعم عملي في العقود والاتفاقيات المتعلقة بنشاطك، مثل تنظيم المستندات ومراجعتها قبل التوقيع. وعند الحاجة إلى استشارة قانونية متخصصة، سنحيلك إلى الجهة المناسبة.",
  },
  teaser: {
    sv: "Praktiskt stöd att strukturera och gå igenom avtal inför signering.",
    en: "Practical support structuring and reviewing agreements before you sign.",
    ar: "دعم عملي في تنظيم العقود ومراجعتها قبل التوقيع.",
  },
  whoItsFor: {
    sv: [
      "Företagare som behöver strukturera avtal med kunder eller leverantörer",
      "Verksamheter som vill ha ett andra par ögon på ett avtalsunderlag",
      "Företag som är nya i det svenska affärsklimatet",
    ],
    en: [
      "Business owners who need to structure agreements with customers or suppliers",
      "Businesses who want a second pair of eyes on contract documentation",
      "Companies that are new to the Swedish business environment",
    ],
    ar: [
      "أصحاب الأعمال الذين يحتاجون إلى تنظيم اتفاقيات مع العملاء أو الموردين",
      "المنشآت الراغبة في مراجعة إضافية لمستندات العقود",
      "الشركات الجديدة على بيئة الأعمال السويدية",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av avtalets praktiska och administrativa delar",
      "Hjälp att strukturera underlag inför avtalstecknande",
      "Rådgivning kring vad som är rimligt att reglera i ett avtal",
      "Hänvisning vidare till jurist eller advokat vid behov av kvalificerad juridisk rådgivning",
    ],
    en: [
      "A review of the practical and administrative parts of the agreement",
      "Help structuring documentation ahead of signing",
      "Advice on what's reasonable to regulate in an agreement",
      "Referral to a lawyer or solicitor when qualified legal advice is needed",
    ],
    ar: [
      "مراجعة للجوانب العملية والإدارية للاتفاقية",
      "المساعدة في تنظيم المستندات قبل التوقيع",
      "استشارة حول ما هو معقول تنظيمه في الاتفاقية",
      "الإحالة إلى محامٍ مختص عند الحاجة إلى استشارة قانونية متخصصة",
    ],
  },
  process: {
    sv: [
      "Vi går igenom vilket avtal eller kontrakt det handlar om",
      "Vi kartlägger vilka frågor som behöver regleras",
      "Vi hjälper dig att strukturera och kvalitetssäkra underlaget",
      "Vid behov hänvisar vi dig vidare till kvalificerad juridisk rådgivning",
    ],
    en: [
      "We go through which agreement or contract is involved",
      "We map out which issues need to be regulated",
      "We help you structure and quality-check the documentation",
      "We refer you on for qualified legal advice when needed",
    ],
    ar: [
      "نراجع معك الاتفاقية أو العقد المعني",
      "نحدد المسائل التي تحتاج إلى تنظيم",
      "نساعدك في تنظيم المستندات والتحقق من جودتها",
      "نحيلك للحصول على استشارة قانونية متخصصة عند الحاجة",
    ],
  },
  whatToPrepare: {
    sv: [
      "Utkast till avtal, om ett sådant redan finns",
      "Information om motparten och vad avtalet ska reglera",
      "Eventuella tidigare avtal som är relevanta för jämförelse",
    ],
    en: [
      "A draft agreement, if one already exists",
      "Information about the other party and what the agreement should regulate",
      "Any previous agreements relevant for comparison",
    ],
    ar: [
      "مسودة الاتفاقية، إن وُجدت",
      "معلومات عن الطرف الآخر وما ينبغي أن تنظمه الاتفاقية",
      "أي اتفاقيات سابقة ذات صلة للمقارنة",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Administrativt stöd, inte juridisk representation",
      },
      {
        type: "paragraph",
        text: "Vi hjälper dig att strukturera och förbereda avtal och kontrakt på ett praktiskt plan. I ärenden som kräver kvalificerad juridisk bedömning eller representation hänvisar vi dig vidare till en jurist eller advokat.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vilka typer av avtal vi vanligtvis hjälper till med",
      },
      {
        type: "paragraph",
        text: "Det kan till exempel handla om samarbetsavtal, leverantörsavtal, hyresavtal för lokal eller andra löpande avtal kopplade till din verksamhet. Vi går igenom avtalet tillsammans med dig, punkt för punkt, så att du förstår vad du skriver under på innan du gör det.",
      },
      { type: "disclaimer", text: CONTRACT_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Administrative support, not legal representation",
      },
      {
        type: "paragraph",
        text: "We help you structure and prepare agreements and contracts on a practical level. For matters requiring qualified legal assessment or representation, we'll refer you on to a lawyer or solicitor.",
      },
      {
        type: "heading",
        level: 2,
        text: "The kinds of agreements we typically help with",
      },
      {
        type: "paragraph",
        text: "This can include, for example, partnership agreements, supplier agreements, premises leases, or other ongoing agreements related to your business. We go through the agreement together with you, point by point, so you understand what you're signing before you do.",
      },
      { type: "disclaimer", text: CONTRACT_DISCLAIMER.en },
    ],
    ar: [
      { type: "heading", level: 2, text: "دعم إداري، لا تمثيل قانوني" },
      {
        type: "paragraph",
        text: "نساعدك على تنظيم العقود والاتفاقيات وإعدادها على المستوى العملي. أما في المسائل التي تتطلب تقييمًا أو تمثيلًا قانونيًا متخصصًا، فسنحيلك إلى محامٍ مختص.",
      },
      {
        type: "heading",
        level: 2,
        text: "أنواع الاتفاقيات التي نساعد فيها عادةً",
      },
      {
        type: "paragraph",
        text: "قد يشمل ذلك على سبيل المثال اتفاقيات الشراكة واتفاقيات الموردين وعقود إيجار المقار أو غيرها من الاتفاقيات المستمرة المرتبطة بنشاطك. نراجع الاتفاقية معك بندًا بندًا، حتى تفهم ما توقّع عليه قبل أن تفعل ذلك.",
      },
      { type: "disclaimer", text: CONTRACT_DISCLAIMER.ar },
    ],
  },
  faqIds: ["faq-contracts-legal-advice", "faq-contracts-types"],
  lastReviewed: "2026-09-16",
};

export const contractsFaqs: Faq[] = [
  {
    id: "faq-contracts-legal-advice",
    scope: { serviceKey: "contracts" },
    question: {
      sv: "Ger ni juridisk rådgivning om avtal?",
      en: "Do you provide legal advice on contracts?",
      ar: "هل تقدمون استشارات قانونية بخصوص العقود؟",
    },
    answer: {
      sv: "Nej, inte kvalificerad juridisk rådgivning i egentlig mening. Vi hjälper dig med det praktiska och administrativa arbetet kring avtal — till exempel att strukturera underlag, gå igenom vad som ska regleras och kvalitetssäkra dokumentationen inför undertecknande. Kräver ärendet en juridisk bedömning eller representation, till exempel vid en tvist, hänvisar vi dig vidare till en jurist eller advokat.",
      en: "No, not qualified legal advice in the strict sense. We help with the practical and administrative work around contracts — for example structuring documentation, going through what needs to be regulated, and quality-checking the paperwork before signing. If your matter requires a legal assessment or representation, for instance in a dispute, we'll refer you on to a lawyer or solicitor.",
      ar: "لا، ليس استشارات قانونية متخصصة بالمعنى الدقيق. نساعدك في الجوانب العملية والإدارية المتعلقة بالعقود — مثل تنظيم المستندات ومراجعة ما ينبغي تنظيمه والتحقق من جودة الوثائق قبل التوقيع. وإذا تطلبت حالتك تقييمًا قانونيًا أو تمثيلًا، كما في حال وجود نزاع، فسنحيلك إلى محامٍ مختص.",
    },
  },
  {
    id: "faq-contracts-types",
    scope: { serviceKey: "contracts" },
    question: {
      sv: "Vilka typer av avtal kan ni hjälpa till med?",
      en: "What kinds of agreements can you help with?",
      ar: "ما أنواع الاتفاقيات التي يمكنكم المساعدة فيها؟",
    },
    answer: {
      sv: "Till exempel samarbetsavtal, leverantörsavtal, hyresavtal och andra löpande avtal kopplade till din verksamhet. Kräver ärendet kvalificerad juridisk bedömning hänvisar vi dig vidare till en jurist eller advokat.",
      en: "For example partnership agreements, supplier agreements, lease agreements, and other ongoing agreements related to your business. If your matter requires a qualified legal assessment, we'll refer you on to a lawyer or solicitor.",
      ar: "على سبيل المثال اتفاقيات الشراكة واتفاقيات الموردين وعقود الإيجار وغيرها من الاتفاقيات المستمرة المرتبطة بنشاطك. وإذا تطلبت حالتك تقييمًا قانونيًا متخصصًا، فسنحيلك إلى محامٍ مختص.",
    },
  },
];
