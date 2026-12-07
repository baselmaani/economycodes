import type { Faq, Service } from "../types";

export const feasibilityBudget: Service = {
  key: "feasibility-budget",
  order: 5,
  slug: {
    sv: "affarsplan-och-budget",
    en: "business-plan-and-budget",
    ar: "خطة-العمل-والميزانية",
  },
  name: {
    sv: "Affärsplan och budget",
    en: "Business plan and budget",
    ar: "خطة العمل والميزانية",
  },
  summary: {
    sv: "Genomförbarhetsstudier, affärsplaner och budgetar som hjälper dig att se om din idé bär sig ekonomiskt innan du satsar tid och kapital. Ett tydligt underlag som du kan använda själv eller visa för banker och andra parter.",
    en: "Feasibility studies, business plans, and budgets that help you see whether your idea is financially viable before you commit time and capital. A clear document you can use yourself or show to banks and other parties.",
    ar: "دراسات جدوى وخطط عمل وميزانيات تساعدك على معرفة ما إذا كانت فكرتك مجدية ماليًا قبل الالتزام بالوقت ورأس المال. مستند واضح يمكنك استخدامه بنفسك أو عرضه على البنوك وجهات أخرى.",
  },
  teaser: {
    sv: "Affärsplan, budget och kalkyl som visar om din idé bär sig.",
    en: "Business plans, budgets and feasibility studies that test whether your idea works.",
    ar: "خطط عمل وميزانيات ودراسات جدوى توضح إن كانت فكرتك مجدية.",
  },
  whoItsFor: {
    sv: [
      "Personer som planerar att starta ett nytt företag",
      "Befintliga företag som planerar en investering eller expansion",
      "Företagare som behöver underlag inför kontakt med bank eller finansiär",
    ],
    en: [
      "People planning to start a new business",
      "Existing businesses planning an investment or expansion",
      "Business owners who need documentation for a bank or financier",
    ],
    ar: [
      "الأشخاص الذين يخططون لتأسيس عمل جديد",
      "الأعمال القائمة التي تخطط لاستثمار أو توسع",
      "أصحاب الأعمال المحتاجون إلى مستندات للتعامل مع بنك أو ممول",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av affärsidén och dess grundläggande förutsättningar",
      "Sammanställning av en realistisk budget",
      "En strukturerad genomförbarhetsstudie som underlag för beslut",
      "Ett dokument du kan använda internt eller gentemot externa parter",
    ],
    en: [
      "A review of the business idea and its basic assumptions",
      "Compiling a realistic budget",
      "A structured feasibility study as a basis for decisions",
      "A document you can use internally or with external parties",
    ],
    ar: [
      "مراجعة لفكرة العمل وافتراضاتها الأساسية",
      "إعداد ميزانية واقعية",
      "دراسة جدوى منظمة كأساس لاتخاذ القرار",
      "مستند يمكنك استخدامه داخليًا أو مع أطراف خارجية",
    ],
  },
  process: {
    sv: [
      "Vi går igenom din affärsidé och dina mål",
      "Vi samlar in relevanta antaganden och siffror tillsammans med dig",
      "Vi sammanställer budget och genomförbarhetsstudie",
      "Vi går igenom resultatet med dig och diskuterar eventuella justeringar",
    ],
    en: [
      "We go through your business idea and your goals",
      "We gather the relevant assumptions and figures together with you",
      "We compile the budget and feasibility study",
      "We go through the results with you and discuss any adjustments",
    ],
    ar: [
      "نراجع معك فكرة عملك وأهدافك",
      "نجمع الافتراضات والأرقام ذات الصلة معك",
      "نُعِدّ الميزانية ودراسة الجدوى",
      "نراجع النتائج معك ونناقش أي تعديلات",
    ],
  },
  whatToPrepare: {
    sv: [
      "En kort beskrivning av affärsidén",
      "Uppskattade kostnader och intäkter, om sådana redan finns",
      "Eventuellt underlag från tidigare verksamhet, om relevant",
    ],
    en: [
      "A brief description of the business idea",
      "Estimated costs and revenue, if already available",
      "Any documentation from previous business activity, if relevant",
    ],
    ar: [
      "وصف موجز لفكرة العمل",
      "تقديرات التكاليف والإيرادات، إن توفرت",
      "أي مستندات من نشاط تجاري سابق، إن كانت ذات صلة",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Varför en budget innan du startar",
      },
      {
        type: "paragraph",
        text: "En budget och en genomförbarhetsstudie hjälper dig att se om siffrorna går ihop innan du binder upp tid, pengar och andra resurser. Det gör det också enklare att förklara din idé för till exempel en bank eller annan finansiär.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vad en genomförbarhetsstudie brukar innehålla",
      },
      {
        type: "paragraph",
        text: "En genomförbarhetsstudie väger vanligtvis samman marknad, kostnader, intäkter och risker för att ge en samlad bild av om idén är rimlig att gå vidare med. Vi anpassar omfattningen efter hur långt du kommit i din idé, snarare än att leverera en standardmall som inte speglar din verklighet.",
      },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Why you need a budget before you start",
      },
      {
        type: "paragraph",
        text: "A budget and a feasibility study help you see whether the numbers add up before you commit time, money, and other resources. It also makes it easier to explain your idea to, for example, a bank or other financier.",
      },
      {
        type: "heading",
        level: 2,
        text: "What a feasibility study usually covers",
      },
      {
        type: "paragraph",
        text: "A feasibility study typically weighs up market, costs, revenue, and risk to give an overall picture of whether it makes sense to move forward with the idea. We adjust the scope to how far along your idea already is, rather than delivering a standard template that doesn't reflect your reality.",
      },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "لماذا تحتاج إلى ميزانية قبل البدء",
      },
      {
        type: "paragraph",
        text: "تساعدك الميزانية ودراسة الجدوى على معرفة ما إذا كانت الأرقام متوازنة قبل الالتزام بالوقت والمال والموارد الأخرى. كما تسهّل شرح فكرتك لجهة مثل بنك أو ممول آخر.",
      },
      {
        type: "heading",
        level: 2,
        text: "ما الذي تتضمنه دراسة الجدوى عادةً",
      },
      {
        type: "paragraph",
        text: "تُقيّم دراسة الجدوى عادةً السوق والتكاليف والإيرادات والمخاطر معًا لإعطاء صورة شاملة عمّا إذا كان من المنطقي المضي في الفكرة. نُكيّف نطاق الدراسة بحسب المرحلة التي وصلت إليها فكرتك، بدلًا من تقديم نموذج قياسي لا يعكس واقعك.",
      },
    ],
  },
  faqIds: ["faq-budget-purpose", "faq-budget-bank"],
  lastReviewed: "2026-09-16",
};

export const feasibilityBudgetFaqs: Faq[] = [
  {
    id: "faq-budget-purpose",
    scope: { serviceKey: "feasibility-budget" },
    question: {
      sv: "Varför behöver jag en budget innan jag startar?",
      en: "Why do I need a budget before I start?",
      ar: "لماذا أحتاج إلى ميزانية قبل البدء؟",
    },
    answer: {
      sv: "En realistisk budget och en genomförbarhetsstudie hjälper dig att se om idén bär sig ekonomiskt innan du binder upp tid och kapital, och är ofta ett underlag som efterfrågas av banker, långivare eller andra parter.",
      en: "A realistic budget and feasibility study help you see whether the idea is financially viable before you commit time and capital, and is often the kind of documentation banks, lenders, or other parties will ask for.",
      ar: "تساعدك الميزانية الواقعية ودراسة الجدوى على معرفة ما إذا كانت الفكرة مجدية ماليًا قبل أن تلتزم بالوقت ورأس المال، وغالبًا ما تكون هذه المستندات مما تطلبه البنوك أو الجهات المُقرِضة أو أطراف أخرى.",
    },
  },
  {
    id: "faq-budget-bank",
    scope: { serviceKey: "feasibility-budget" },
    question: {
      sv: "Kan jag använda budgeten och genomförbarhetsstudien i kontakt med en bank?",
      en: "Can I use the budget and feasibility study when talking to a bank?",
      ar: "هل يمكنني استخدام الميزانية ودراسة الجدوى عند التواصل مع بنك؟",
    },
    answer: {
      sv: "Ja, det är ett vanligt syfte. Vi strukturerar dokumentet så att det går att använda som underlag i kontakt med bank, långivare eller andra externa parter, utöver din egen planering.",
      en: "Yes, that's a common purpose. We structure the document so it can be used as documentation when talking to a bank, lender, or other external party, in addition to your own planning.",
      ar: "نعم، هذا غرض شائع. نُنظّم المستند بحيث يمكن استخدامه كوثيقة عند التواصل مع بنك أو جهة تمويل أو طرف خارجي آخر، إضافة إلى استخدامه في تخطيطك الخاص.",
    },
  },
];
