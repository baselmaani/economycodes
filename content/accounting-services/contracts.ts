import type { Faq, Service } from "../types";
import { CONTRACT_DISCLAIMER } from "../disclaimers";

export const contracts: Service = {
  key: "contracts",
  order: 7,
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
    sv: "Vi ger administrativt stöd med avtal för företag: vi går igenom de ekonomiska och praktiska villkoren, som pris, betalningsvillkor, avtalstid och fakturering, och strukturerar underlaget innan du skriver under. Det är inte juridisk rådgivning; behövs en juridisk bedömning hänvisar vi till jurist eller advokat. Economy Codes AB är en Srf-auktoriserad redovisningsbyrå i Trollhättan och Mellerud som arbetar digitalt i hela Sverige, på svenska, engelska och arabiska.",
    en: "We offer administrative support with business contracts in Sweden: we go through financial and practical terms, such as price, payment terms, contract period and invoicing, and organise the documents before you sign. This is not legal advice; where a legal assessment is needed, we refer you to a lawyer. Economy Codes AB is an Srf-authorized accounting firm in Trollhättan and Mellerud, working digitally across Sweden in English, Swedish and Arabic.",
    ar: "نقدّم دعمًا إداريًا في العقود التجارية: نراجع الشروط المالية والعملية مثل السعر وشروط الدفع ومدة العقد والفوترة، وننظّم المستندات قبل أن توقّع. هذه ليست استشارة قانونية، وعند الحاجة إلى تقييم قانوني نحيلك إلى محامٍ مختص. Economy Codes AB مكتب محاسبة معتمد من Srf في ترولهتان (Trollhättan) وميلرود (Mellerud)، يعمل رقميًا في كل السويد بالعربية والسويدية والإنجليزية.",
  },
  teaser: {
    sv: "Administrativt stöd med avtalets ekonomiska och praktiska villkor innan du skriver under.",
    en: "Administrative support with the financial and practical terms of a contract before you sign.",
    ar: "دعم إداري في الشروط المالية والعملية للعقد قبل أن توقّع.",
  },
  whoItsFor: {
    sv: [
      "Företagare som ska skriva avtal med kunder, leverantörer eller uppdragstagare",
      "Företag som hyr lokal eller tecknar längre serviceavtal",
      "Dig som vill förstå vad ett avtal betyder ekonomiskt innan du skriver under",
      "Företagare som är nya i Sverige och vill gå igenom avtalet på arabiska eller engelska",
    ],
    en: [
      "Business owners signing contracts with customers, suppliers or contractors",
      "Companies renting premises or signing longer service agreements",
      "Anyone who wants to understand a contract's financial effect before signing",
      "Business owners new to Sweden who want to go through the contract in English or Arabic",
    ],
    ar: [
      "أصحاب الأعمال الذين يوقّعون عقودًا مع عملاء أو موردين أو متعاقدين",
      "الشركات التي تستأجر مقرًا أو توقّع عقود خدمة طويلة",
      "من يريد فهم الأثر المالي للعقد قبل التوقيع",
      "أصحاب الأعمال الجدد في السويد الذين يريدون مراجعة العقد بالعربية أو الإنجليزية",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av pris, betalningsvillkor, avtalstid och uppsägning",
      "Kontroll av hur avtalet påverkar fakturering, bokföring och likviditet",
      "Kontroll av att en uppdragstagare är godkänd för F-skatt",
      "En lista med frågor att ta upp med motparten",
      "Hänvisning till jurist eller advokat när en juridisk bedömning behövs",
    ],
    en: [
      "A review of price, payment terms, contract period and termination",
      "A check of how the contract affects invoicing, bookkeeping and cash flow",
      "A check that a contractor is approved for F-skatt",
      "A list of questions to raise with the other party",
      "Referral to a lawyer when a legal assessment is needed",
    ],
    ar: [
      "مراجعة السعر وشروط الدفع ومدة العقد وإنهائه",
      "التحقق من أثر العقد على الفوترة ومسك الدفاتر والسيولة",
      "التحقق من حصول المتعاقد على شهادة الضريبة F",
      "قائمة بالأسئلة التي تطرحها على الطرف الآخر",
      "الإحالة إلى محامٍ مختص عند الحاجة إلى تقييم قانوني",
    ],
  },
  process: {
    sv: [
      "Du skickar avtalet eller utkastet och berättar vad det ska reglera",
      "Vi går igenom de ekonomiska och praktiska villkoren",
      "Vi sammanfattar frågor och oklarheter som du tar upp med motparten",
      "Behövs en juridisk bedömning hänvisar vi dig till jurist eller advokat",
    ],
    en: [
      "You send the contract or draft and tell us what it should cover",
      "We go through the financial and practical terms",
      "We summarise questions and unclear points for you to raise with the other party",
      "If a legal assessment is needed, we refer you to a lawyer",
    ],
    ar: [
      "ترسل العقد أو المسودة وتخبرنا بما يجب أن ينظّمه",
      "نراجع الشروط المالية والعملية",
      "نلخّص الأسئلة والنقاط غير الواضحة لتطرحها على الطرف الآخر",
      "وعند الحاجة إلى تقييم قانوني نحيلك إلى محامٍ مختص",
    ],
  },
  whatToPrepare: {
    sv: [
      "Avtalet eller utkastet, i den version du har fått",
      "Uppgifter om motparten, till exempel organisationsnummer",
      "Vad avtalet ska reglera och vad som är viktigast för dig",
      "Tidigare avtal med samma motpart, om sådana finns",
    ],
    en: [
      "The contract or draft, in the version you received",
      "Details of the other party, such as its organisation number",
      "What the contract should cover and what matters most to you",
      "Earlier contracts with the same party, if any",
    ],
    ar: [
      "العقد أو المسودة بالنسخة التي استلمتها",
      "بيانات الطرف الآخر، مثل رقمه التنظيمي (organisationsnummer)",
      "ما يجب أن ينظّمه العقد وما هو الأهم بالنسبة إليك",
      "العقود السابقة مع الطرف نفسه، إن وُجدت",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Avtal för företag: administrativt stöd före underskriften",
      },
      {
        type: "paragraph",
        text: "Ett avtal styr ofta hur mycket du får betalt, när pengarna kommer och vilka kostnader du binder dig till. Vi hjälper dig med den administrativa och ekonomiska sidan: att förstå villkoren, se hur de påverkar bokföring och likviditet och strukturera underlaget innan du skriver under. Vi ger inte juridisk rådgivning och företräder dig inte mot motparten. När ett avtal kräver en juridisk bedömning hänvisar vi dig till en jurist eller advokat.",
      },
      { type: "heading", level: 2, text: "Vad vi tittar på i avtalet" },
      {
        type: "list",
        items: [
          "Parter: att rätt företag, med rätt organisationsnummer, står som part.",
          "Pris och betalningsvillkor: när och hur du får betalt eller ska betala, och hur det syns i [bokföringen](service:bookkeeping).",
          "Avtalstid och uppsägning: hur länge du är bunden och vad avtalet kostar totalt över hela tiden.",
          "Fakturering: att avtalet går att fakturera och bokföra så som det är skrivet.",
          "Anställning: uppgifter om lön och förmåner till ett anställningsavtal tar vi fram tillsammans med [löneadministrationen](service:payroll).",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Uppdragstagare utan F-skatt",
      },
      {
        type: "paragraph",
        text: "Ett vanligt administrativt fel gäller köp av tjänster. Betalar du arbetsersättning till ett bolag som inte är godkänt för F-skatt ska du dra av 30 % i skatt. Därför kontrollerar vi motpartens F-skatt innan ni börjar samarbeta, och ser till att avtal och fakturor stämmer med det.",
      },
      {
        type: "paragraph",
        text: "Exempel: du anlitar ett konsultbolag för ett uppdrag där arbetsersättningen är 40 000 kr. Har bolaget F-skatt betalar du fakturan som vanligt. Saknar det F-skatt ska du dra av 40 000 × 30 % = 12 000 kr i skatt och betala 40 000 − 12 000 = 28 000 kr till bolaget. Avdraget redovisar du till Skatteverket.",
      },
      {
        type: "heading",
        level: 2,
        text: "Var gränsen går för vår hjälp",
      },
      {
        type: "table",
        caption: "Vem du vänder dig till med olika frågor i ett avtal",
        head: ["Fråga i avtalet", "Vem som hjälper dig"],
        rows: [
          [
            "Pris, betalningsvillkor och kostnad över avtalstiden",
            "Vi på Economy Codes",
          ],
          ["Fakturering och bokföring enligt avtalet", "Vi på Economy Codes"],
          ["Kontroll av motpartens F-skatt", "Vi på Economy Codes"],
          ["Ansvar, garantier, skadestånd och tvister", "Jurist eller advokat"],
          [
            "Att skriva eller ändra avtalets juridiska villkor",
            "Jurist eller advokat",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Vanliga misstag",
      },
      {
        type: "list",
        items: [
          "Att skriva under utan att räkna ut vad avtalet kostar över hela avtalstiden.",
          "Att anlita en uppdragstagare utan att kontrollera F-skatten.",
          "Betalningsvillkor som inte stämmer med hur du fakturerar eller när dina egna kostnader ska betalas.",
          "Att inte spara avtalet tillsammans med bokföringen, så att det är svårt att hitta när fakturor ska stämmas av.",
        ],
      },
      { type: "heading", level: 2, text: "Så arbetar vi med dig" },
      {
        type: "paragraph",
        text: "Du skickar avtalet digitalt och vi går igenom det med dig, på svenska, engelska eller arabiska. Du pratar med Hadi Al Maani, Srf-auktoriserad redovisningskonsult, och vi har kontor i Trollhättan och Mellerud. Vill du ha hjälp med ett avtal, [kontakta oss](contact:contracts).",
      },
      { type: "disclaimer", text: CONTRACT_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Business contracts: administrative support before you sign",
      },
      {
        type: "paragraph",
        text: "A contract often decides how much you are paid, when the money arrives and which costs you commit to. We help with the administrative and financial side: understanding the terms, seeing how they affect bookkeeping and cash flow, and organising the documents before you sign. We do not give legal advice and do not represent you towards the other party. When a contract needs a legal assessment, we refer you to a lawyer.",
      },
      { type: "heading", level: 2, text: "What we look at in the contract" },
      {
        type: "list",
        items: [
          "Parties: that the right company, with the right organisation number, is named.",
          "Price and payment terms: when and how you are paid or must pay, and how it shows in the [bookkeeping](service:bookkeeping).",
          "Term and termination: how long you are bound and what the contract costs over the whole period.",
          "Invoicing: that the contract can be invoiced and booked as written.",
          "Employment: we provide salary and benefit details for an employment contract together with [payroll](service:payroll).",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Contractors without F-skatt",
      },
      {
        type: "paragraph",
        text: "A common administrative mistake concerns buying services. If you pay for work to a company that is not approved for F-skatt, you must withhold 30% tax. So we check the other party's F-skatt before you start working together, and make sure the contract and invoices match.",
      },
      {
        type: "paragraph",
        text: "Example: you hire a consultancy for an assignment where the payment for work is SEK 40,000. If the company has F-skatt, you pay the invoice as usual. If it does not, you must withhold 40,000 × 30% = SEK 12,000 in tax and pay 40,000 − 12,000 = SEK 28,000 to the company. You report the withheld tax to Skatteverket.",
      },
      {
        type: "heading",
        level: 2,
        text: "Where our help ends",
      },
      {
        type: "table",
        caption: "Who to turn to with different questions in a contract",
        head: ["Question in the contract", "Who helps you"],
        rows: [
          [
            "Price, payment terms and cost over the contract period",
            "Us at Economy Codes",
          ],
          [
            "Invoicing and bookkeeping under the contract",
            "Us at Economy Codes",
          ],
          ["Checking the other party's F-skatt", "Us at Economy Codes"],
          ["Liability, warranties, damages and disputes", "A lawyer"],
          ["Drafting or changing the contract's legal terms", "A lawyer"],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes",
      },
      {
        type: "list",
        items: [
          "Signing without working out what the contract costs over its whole term.",
          "Hiring a contractor without checking F-skatt.",
          "Payment terms that do not match how you invoice or when your own costs fall due.",
          "Not keeping the contract with the bookkeeping, so it is hard to find when invoices need checking.",
        ],
      },
      { type: "heading", level: 2, text: "How we work with you" },
      {
        type: "paragraph",
        text: "You send the contract digitally and we go through it with you, in English, Swedish or Arabic. You talk to Hadi Al Maani, an Srf-authorized accounting consultant, and we have offices in Trollhättan and Mellerud. If you want help with a contract, [contact us](contact:contracts).",
      },
      { type: "disclaimer", text: CONTRACT_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "العقود التجارية: دعم إداري قبل التوقيع",
      },
      {
        type: "paragraph",
        text: "العقد يحدد غالبًا كم تتقاضى، ومتى يصلك المال، وما التكاليف التي تلتزم بها. نساعدك في الجانب الإداري والمالي: فهم الشروط، ومعرفة أثرها على مسك الدفاتر (bokföring) والسيولة، وتنظيم المستندات قبل أن توقّع. نحن لا نقدّم استشارة قانونية ولا نمثّلك أمام الطرف الآخر. وإذا احتاج العقد إلى تقييم قانوني نحيلك إلى محامٍ مختص.",
      },
      { type: "heading", level: 2, text: "ما الذي نراجعه في العقد" },
      {
        type: "list",
        items: [
          "الأطراف: أن تكون الشركة الصحيحة، برقمها التنظيمي الصحيح، هي الطرف في العقد.",
          "السعر وشروط الدفع: متى وكيف تتقاضى أو تدفع، وكيف يظهر ذلك في [الدفاتر](service:bookkeeping).",
          "مدة العقد وإنهاؤه: كم تبقى ملتزمًا، وكم يكلّفك العقد طوال مدته.",
          "الفوترة: أن يمكن إصدار الفواتير وتسجيلها في الدفاتر كما هو مكتوب في العقد.",
          "التوظيف: نجهّز بيانات الراتب والمزايا لعقد العمل بالتنسيق مع [إدارة الرواتب (löneadministration)](service:payroll).",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "المتعاقد الذي لا يملك شهادة الضريبة F",
      },
      {
        type: "paragraph",
        text: "خطأ إداري شائع يتعلق بشراء الخدمات. إذا دفعت أجر عمل لشركة غير حاصلة على شهادة الضريبة F (F-skatt)، فعليك أن تقتطع 30% ضريبة. لذلك نتحقق من شهادة الطرف الآخر قبل بدء التعاون، ونتأكد من أن العقد والفواتير متوافقان مع ذلك.",
      },
      {
        type: "paragraph",
        text: "مثال: تتعاقد مع شركة استشارات على مهمة أجر العمل فيها 40 000 كرونة. إذا كانت الشركة حاصلة على الشهادة تدفع الفاتورة كالمعتاد. وإذا لم تكن حاصلة عليها فتقتطع 40 000 × 30% = 12 000 كرونة ضريبة، وتدفع للشركة 40 000 − 12 000 = 28 000 كرونة. ثم تصرّح بالمبلغ المقتطع لمصلحة الضرائب (Skatteverket).",
      },
      {
        type: "heading",
        level: 2,
        text: "أين تنتهي مساعدتنا",
      },
      {
        type: "table",
        caption: "إلى من تتوجه بكل سؤال في العقد",
        head: ["السؤال في العقد", "من يساعدك"],
        rows: [
          ["السعر وشروط الدفع والتكلفة طوال مدة العقد", "نحن في Economy Codes"],
          ["الفوترة ومسك الدفاتر وفق العقد", "نحن في Economy Codes"],
          ["التحقق من شهادة الضريبة F للطرف الآخر", "نحن في Economy Codes"],
          ["المسؤولية والضمانات والتعويضات والنزاعات", "محامٍ مختص"],
          ["صياغة الشروط القانونية للعقد أو تعديلها", "محامٍ مختص"],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "أخطاء شائعة",
      },
      {
        type: "list",
        items: [
          "التوقيع دون حساب تكلفة العقد طوال مدته.",
          "التعاقد مع متعاقد دون التحقق من شهادة الضريبة F.",
          "شروط دفع لا تتوافق مع طريقة فوترتك أو مع مواعيد دفع تكاليفك.",
          "عدم حفظ العقد مع الدفاتر، فيصعب العثور عليه عند مطابقة الفواتير.",
        ],
      },
      { type: "heading", level: 2, text: "كيف نعمل معك" },
      {
        type: "paragraph",
        text: "ترسل العقد رقميًا ونراجعه معك بالعربية أو السويدية أو الإنجليزية. تتحدث مباشرة مع هادي المعاني، مستشار المحاسبة المعتمد من Srf، ولدينا مكتبان في ترولهتان وميلرود. إذا أردت مساعدة في عقد، [تواصل معنا](contact:contracts).",
      },
      { type: "disclaimer", text: CONTRACT_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-contracts-legal-advice",
    "faq-contracts-types",
    "faq-contracts-review",
    "faq-contracts-fskatt",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Skatteverket: Skatteavdrag med 30 procent",
      url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/skatteavdrag/skatteavdragmed30procent.4.5c1163881590be297b511bc9.html",
    },
    {
      label: "Skatteverket: Skatteavdrag",
      url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/skatteavdrag.4.233f91f71260075abe8800021121.html",
    },
  ],
};

export const contractsFaqs: Faq[] = [
  {
    id: "faq-contracts-legal-advice",
    scope: { serviceKey: "contracts" },
    question: {
      sv: "Ger ni juridisk rådgivning om avtal?",
      en: "Do you give legal advice on contracts?",
      ar: "هل تقدّمون استشارات قانونية في العقود؟",
    },
    answer: {
      sv: "Nej. Vi ger administrativt och ekonomiskt stöd: vi går igenom pris, betalningsvillkor, avtalstid och hur avtalet påverkar fakturering och bokföring, och vi sammanfattar frågor att ta upp med motparten. Vi skriver inte avtalens juridiska villkor och företräder dig inte i en tvist. Behövs en juridisk bedömning hänvisar vi dig till en jurist eller advokat.",
      en: "No. We give administrative and financial support: we go through price, payment terms, contract period and how the contract affects invoicing and bookkeeping, and we summarise questions to raise with the other party. We do not draft the legal terms of contracts or represent you in a dispute. If a legal assessment is needed, we refer you to a lawyer.",
      ar: "لا. نقدّم دعمًا إداريًا وماليًا: نراجع السعر وشروط الدفع ومدة العقد وأثره على الفوترة ومسك الدفاتر، ونلخّص الأسئلة التي تطرحها على الطرف الآخر. لا نصوغ الشروط القانونية للعقود، ولا نمثّلك في أي نزاع. وإذا احتجت إلى تقييم قانوني نحيلك إلى محامٍ مختص.",
    },
  },
  {
    id: "faq-contracts-types",
    scope: { serviceKey: "contracts" },
    question: {
      sv: "Vilka avtal för företag kan ni hjälpa till med?",
      en: "Which business contracts can you help with?",
      ar: "ما أنواع العقود التجارية التي تساعدون فيها؟",
    },
    answer: {
      sv: "Till exempel kundavtal och uppdragsavtal, leverantörsavtal, hyresavtal för lokal, samarbetsavtal och längre serviceavtal. Vi tittar på de ekonomiska och praktiska villkoren och på hur avtalet påverkar bokföring och likviditet. Gäller frågan ansvar, garantier, skadestånd eller en tvist hänvisar vi dig till en jurist eller advokat.",
      en: "For example customer and assignment contracts, supplier agreements, leases for premises, cooperation agreements and longer service agreements. We look at the financial and practical terms and at how the contract affects bookkeeping and cash flow. If the question concerns liability, warranties, damages or a dispute, we refer you to a lawyer.",
      ar: "مثل عقود العملاء والمهام، وعقود الموردين، وعقود إيجار المقار، واتفاقيات التعاون، وعقود الخدمة الطويلة. نراجع الشروط المالية والعملية وأثر العقد على مسك الدفاتر والسيولة. وإذا تعلّق السؤال بالمسؤولية أو الضمانات أو التعويضات أو نزاع، نحيلك إلى محامٍ مختص.",
    },
  },
  {
    id: "faq-contracts-review",
    scope: { serviceKey: "contracts" },
    question: {
      sv: "Kan ni gå igenom ett avtal innan jag skriver under?",
      en: "Can you go through a contract before I sign it?",
      ar: "هل يمكنكم مراجعة العقد قبل أن أوقّعه؟",
    },
    answer: {
      sv: "Ja. Skicka avtalet eller utkastet så går vi igenom parter, pris, betalningsvillkor, avtalstid, uppsägning och fakturering, och räknar ut vad avtalet kostar eller ger totalt över avtalstiden. Du får en lista med frågor att ta upp med motparten. Den juridiska innebörden av villkoren bedömer en jurist eller advokat, och dit hänvisar vi dig vid behov.",
      en: "Yes. Send the contract or draft and we go through the parties, price, payment terms, contract period, termination and invoicing, and work out what the contract costs or brings in over its whole term. You get a list of questions to raise with the other party. The legal meaning of the terms is for a lawyer to assess, and we refer you there when needed.",
      ar: "نعم. أرسل العقد أو المسودة، فنراجع الأطراف والسعر وشروط الدفع والمدة والإنهاء والفوترة، ونحسب ما يكلّفه العقد أو يدرّه طوال مدته. وتحصل على قائمة بالأسئلة التي تطرحها على الطرف الآخر. أما المعنى القانوني للشروط فيقيّمه محامٍ مختص، ونحيلك إليه عند الحاجة.",
    },
  },
  {
    id: "faq-contracts-fskatt",
    scope: { serviceKey: "contracts" },
    question: {
      sv: "Varför ska jag kontrollera att en uppdragstagare har F-skatt?",
      en: "Why should I check that a contractor has F-skatt?",
      ar: "لماذا أتحقق من حصول المتعاقد على شهادة الضريبة F؟",
    },
    answer: {
      sv: "Betalar du arbetsersättning till ett bolag som inte är godkänt för F-skatt ska du dra av 30 % i skatt och redovisa avdraget till Skatteverket. På en arbetsersättning på 40 000 kr blir det 12 000 kr, och bolaget får 28 000 kr. Därför kontrollerar vi motpartens F-skatt innan avtalet skrivs under och ser till att avtal och fakturor stämmer.",
      en: "If you pay for work to a company that is not approved for F-skatt, you must withhold 30% tax and report it to Skatteverket. On a payment for work of SEK 40,000 that is SEK 12,000, and the company receives SEK 28,000. So we check the other party's F-skatt before the contract is signed and make sure the contract and invoices match.",
      ar: "إذا دفعت أجر عمل لشركة غير حاصلة على شهادة الضريبة F، فعليك اقتطاع 30% ضريبة والتصريح بها لمصلحة الضرائب. فعلى أجر عمل قدره 40 000 كرونة يكون المقتطع 12 000 كرونة، وتتسلّم الشركة 28 000 كرونة. لذلك نتحقق من شهادة الطرف الآخر قبل توقيع العقد، ونتأكد من توافق العقد والفواتير.",
    },
  },
];
