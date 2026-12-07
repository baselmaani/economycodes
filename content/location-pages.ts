import type { ContentBlock, Faq, Localized } from "./types";

/**
 * Landing pages for the two real offices (content/locations.ts). Local
 * searches ("redovisningsbyrå Trollhättan", "accountant Mellerud") need a page
 * per office; there are deliberately no pages for cities without an office.
 * Claims stay within what the rest of the site already says: in-person
 * meetings at both offices, digital service nationwide, sv/en/ar. Opening
 * hours and walk-in service are unconfirmed (CLIENT-TODO item 11) -- don't add
 * them here. The pages target accounting searches only; marketing and
 * development have their own offering pages.
 */
export interface LocationPage {
  /** Matches Location.id in content/locations.ts. */
  locationId: string;
  /** SCB code of the office's municipality (content/municipalities.ts). */
  municipalityCode: string;
  slug: Localized<string>;
  /** City as written in running text per locale. */
  cityName: Localized<string>;
  /** <title> without the " | Economy Codes" suffix; <= 44 characters. */
  metaTitle: Localized<string>;
  /** 70-160 characters. */
  metaDescription: Localized<string>;
  title: Localized<string>;
  /** Answer-first paragraph, quotable on its own by search and AI answers. */
  intro: Localized<string>;
  /** Towns and areas served from this office, for the page and areaServed. */
  nearbyAreas: string[];
  body: Localized<ContentBlock[]>;
  /** Services featured on the page, by service key. */
  serviceKeys: string[];
  faqs: Faq[];
}

/** The core accounting services, shown as cards under the body text. */
const SERVICE_KEYS = [
  "bookkeeping",
  "vat-reporting",
  "payroll",
  "annual-closing",
  "tax-reporting",
  "business-registration",
];

export const locationPages: LocationPage[] = [
  {
    locationId: "trollhattan",
    municipalityCode: "1488",
    slug: { sv: "trollhattan", en: "trollhattan", ar: "ترولهتان" },
    cityName: { sv: "Trollhättan", en: "Trollhättan", ar: "ترولهتان" },
    metaTitle: {
      sv: "Redovisningsbyrå i Trollhättan",
      en: "Accounting firm in Trollhättan",
      ar: "مكتب محاسبة في ترولهتان",
    },
    metaDescription: {
      sv: "Srf-auktoriserad redovisningsbyrå i Trollhättan: bokföring, moms, lön, bokslut och deklaration för företag i Trollhättan, Vänersborg och Uddevalla.",
      en: "Srf-authorized accounting firm in Trollhättan: bookkeeping, VAT, payroll, annual accounts and tax returns. Service in Swedish, English and Arabic.",
      ar: "مكتب محاسبة معتمد من Srf في ترولهتان: مسك الدفاتر وضريبة القيمة المضافة والرواتب والحسابات الختامية والإقرار الضريبي، بالعربية والسويدية والإنجليزية.",
    },
    title: {
      sv: "Redovisningsbyrå i Trollhättan",
      en: "Accounting firm in Trollhättan",
      ar: "مكتب محاسبة في ترولهتان",
    },
    intro: {
      sv: "Economy Codes AB är en Srf-auktoriserad redovisningsbyrå med kontor på Åkerssjövägen 10 i Trollhättan. Vi hjälper företag i Trollhättan, Vänersborg, Uddevalla och resten av Västra Götaland med bokföring, moms, lön, bokslut och deklaration, på svenska, engelska och arabiska.",
      en: "Economy Codes AB is an Srf-authorized accounting firm with an office at Åkerssjövägen 10 in Trollhättan. We help businesses in Trollhättan, Vänersborg, Uddevalla and the rest of Västra Götaland with bookkeeping, VAT, payroll, annual accounts and tax returns, in Swedish, English and Arabic.",
      ar: "Economy Codes AB مكتب محاسبة معتمد من Srf، ومكتبه في Åkerssjövägen 10 في ترولهتان. نساعد الشركات في ترولهتان وفينرسبوري وأوديفالا وبقية منطقة Västra Götaland في مسك الدفاتر وضريبة القيمة المضافة والرواتب والحسابات الختامية والإقرار الضريبي، بالعربية والسويدية والإنجليزية.",
    },
    nearbyAreas: [
      "Trollhättan",
      "Vänersborg",
      "Uddevalla",
      "Lilla Edet",
      "Grästorp",
      "Västra Götaland",
    ],
    body: {
      sv: [
        {
          type: "heading",
          level: 2,
          text: "Redovisningsbyrå i Trollhättan, på plats och digitalt",
        },
        {
          type: "paragraph",
          text: "På kontoret i Trollhättan träffar du oss när du vill gå igenom bokslutet, starta ett nytt företag eller få ordning på underlagen. Det löpande arbetet sköter vi digitalt: kvitton, fakturor och kontoutdrag skickar du in elektroniskt, och vi bokför i Fortnox, i vårt eget [bokföringsprogram](page:/bokforingsprogram) eller i det program du redan använder. Ligger företaget närmare Dalsland finns vi också på [kontoret i Mellerud](office:mellerud).",
        },
        {
          type: "heading",
          level: 2,
          text: "Vad som gäller för din företagsform",
        },
        {
          type: "paragraph",
          text: "Vi arbetar med aktiebolag, enskilda firmor, handelsbolag och föreningar, och kraven skiljer sig åt. Ett aktiebolag ska alltid upprätta en årsredovisning och skicka in den till Bolagsverket inom sju månader efter räkenskapsårets slut; det sköter vi i tjänsten [bokslut och årsredovisning](service:annual-closing). En enskild firma vars nettoomsättning normalt är högst 3 miljoner kronor får göra ett förenklat årsbokslut och redovisar resultatet på [NE-bilagan i sin deklaration](service:tax-reporting). När vi börjar arbeta tillsammans går vi igenom vad som gäller för just ditt företag.",
        },
        {
          type: "heading",
          level: 2,
          text: "Redovisningskonsult på arabiska i Trollhättan",
        },
        {
          type: "paragraph",
          text: "Hadi Al Maani är auktoriserad redovisningskonsult och auktoriserad lönekonsult genom Srf konsulterna, och han talar svenska, engelska och arabiska. Du har samma kontaktperson genom hela samarbetet och kan ställa frågorna på det språk du är tryggast i. Läs mer om vår [arabisktalande redovisningskonsult](service:arabic-speaking-accounting) eller [om Hadi](page:/om-hadi).",
        },
        {
          type: "heading",
          level: 2,
          text: "Har bokföringen hamnat efter?",
        },
        {
          type: "paragraph",
          text: "Saknade verifikationer, avstämningar som inte går ihop eller en momsdeklaration som blivit fel går att reda ut. Vi går igenom bokföringen, [rättar felen](service:bookkeeping-correction) och visar hur underlagen ska komma in framöver. Använder du redan Fortnox kan vi [hjälpa dig i programmet](service:fortnox-support) utan att du byter system.",
        },
        {
          type: "heading",
          level: 2,
          text: "Så kommer du igång",
        },
        {
          type: "list",
          items: [
            "Berätta om ditt företag i [kontaktformuläret](contact:bookkeeping), per telefon eller på WhatsApp.",
            "Vi går igenom företagsformen, programmet du använder och vad du behöver hjälp med.",
            "Vi kommer överens om hur underlagen ska skickas och vem som gör vad.",
            "Vi tar över det löpande arbetet, och du träffar oss i Trollhättan när det behövs.",
          ],
        },
      ],
      en: [
        {
          type: "heading",
          level: 2,
          text: "An accounting firm in Trollhättan, in person and online",
        },
        {
          type: "paragraph",
          text: "Meet us at the Trollhättan office when you want to go through your annual accounts, start a new company or get your paperwork in order. The day-to-day work happens online: you send receipts, invoices and bank statements electronically, and we keep the books in Fortnox, in our own [accounting software](page:/bokforingsprogram) or in the program you already use. If your business is closer to Dalsland, we also have [an office in Mellerud](office:mellerud).",
        },
        {
          type: "heading",
          level: 2,
          text: "What applies to your type of company",
        },
        {
          type: "paragraph",
          text: "We work with limited companies (aktiebolag), sole traders (enskild firma), trading partnerships (handelsbolag) and associations, and the requirements differ. A limited company must always prepare an annual report (årsredovisning) and file it with Bolagsverket within seven months of the end of its financial year; we handle that in our [annual accounts service](service:annual-closing). A sole trader whose net turnover is normally at most SEK 3 million may prepare simplified year-end accounts and reports the result on the [NE-bilaga of their tax return](service:tax-reporting). When we start working together, we go through what applies to your company.",
        },
        {
          type: "heading",
          level: 2,
          text: "An Arabic-speaking accountant in Trollhättan",
        },
        {
          type: "paragraph",
          text: "Hadi Al Maani is an authorized accounting consultant and authorized payroll consultant through Srf konsulterna, and he speaks Swedish, English and Arabic. You keep the same contact person throughout and can ask your questions in the language you are most comfortable with. Read more about our [Arabic-speaking accountant](service:arabic-speaking-accounting) or [about Hadi](page:/om-hadi).",
        },
        {
          type: "heading",
          level: 2,
          text: "Has your bookkeeping fallen behind?",
        },
        {
          type: "paragraph",
          text: "Missing vouchers, reconciliations that don't add up or a VAT return that went wrong can all be sorted out. We go through the books, [correct the errors](service:bookkeeping-correction) and show you how documents should come in from now on. If you already use Fortnox, we can [help you in the program](service:fortnox-support) without you switching systems.",
        },
        {
          type: "heading",
          level: 2,
          text: "How to get started",
        },
        {
          type: "list",
          items: [
            "Tell us about your business through the [contact form](contact:bookkeeping), by phone or on WhatsApp.",
            "We go through your type of company, the program you use and what you need help with.",
            "We agree on how documents are sent and who does what.",
            "We take over the ongoing work, and you meet us in Trollhättan whenever you need to.",
          ],
        },
      ],
      ar: [
        {
          type: "heading",
          level: 2,
          text: "مكتب محاسبة في ترولهتان، حضوريًا وعن بُعد",
        },
        {
          type: "paragraph",
          text: "تلتقي بنا في مكتب ترولهتان عندما تريد مراجعة الحسابات الختامية، أو فتح شركة جديدة، أو ترتيب مستنداتك. أما العمل اليومي فيتم إلكترونيًا: ترسل الإيصالات والفواتير وكشوف الحساب، ونقوم بمسك الدفاتر في Fortnox، أو في [برنامج المحاسبة الخاص بنا](page:/bokforingsprogram)، أو في البرنامج الذي تستخدمه حاليًا. وإذا كانت شركتك أقرب إلى دالسلاند، فلدينا أيضًا [مكتب في ميلرود](office:mellerud).",
        },
        {
          type: "heading",
          level: 2,
          text: "ما الذي ينطبق على نوع شركتك",
        },
        {
          type: "paragraph",
          text: "نعمل مع الشركات المحدودة (aktiebolag) والشركات الفردية (enskild firma) وشركات التضامن (handelsbolag) والجمعيات، والمتطلبات تختلف بينها. الشركة المحدودة ملزمة دائمًا بإعداد التقرير السنوي (årsredovisning) وتقديمه إلى هيئة تسجيل الشركات (Bolagsverket) خلال سبعة أشهر من نهاية السنة المالية، ونتولى ذلك في خدمة [الحسابات الختامية والتقرير السنوي](service:annual-closing). أما الشركة الفردية التي لا يتجاوز صافي مبيعاتها عادةً 3 ملايين كرونة، فيمكنها إعداد الحسابات الختامية المبسطة (förenklat årsbokslut)، وتصرّح بالنتيجة في [ملحق NE ضمن إقرارها الضريبي](service:tax-reporting). وعند بدء التعاون نراجع معك ما ينطبق على شركتك تحديدًا.",
        },
        {
          type: "heading",
          level: 2,
          text: "محاسب عربي في ترولهتان",
        },
        {
          type: "paragraph",
          text: "هادي المعاني مستشار محاسبة معتمد ومستشار رواتب معتمد من Srf konsulterna، ويتحدث العربية والسويدية والإنجليزية. يبقى معك الشخص نفسه طوال فترة التعاون، وتستطيع أن تسأل باللغة التي ترتاح لها. اقرأ المزيد عن [المحاسب العربي في السويد](service:arabic-speaking-accounting) أو [عن هادي](page:/om-hadi).",
        },
        {
          type: "heading",
          level: 2,
          text: "هل تأخرت محاسبتك؟",
        },
        {
          type: "paragraph",
          text: "المستندات الناقصة، والمطابقات التي لا تتوافق، وإقرار ضريبة القيمة المضافة الذي قُدّم بشكل خاطئ، كلها أمور يمكن معالجتها. نراجع الدفاتر، و[نصحح الأخطاء](service:bookkeeping-correction)، ونوضح لك كيف ترسل المستندات من الآن فصاعدًا. وإذا كنت تستخدم Fortnox، يمكننا [مساعدتك داخل البرنامج](service:fortnox-support) دون أن تغيّر نظامك.",
        },
        {
          type: "heading",
          level: 2,
          text: "كيف تبدأ معنا",
        },
        {
          type: "list",
          items: [
            "أخبرنا عن شركتك عبر [نموذج التواصل](contact:bookkeeping) أو بالهاتف أو على واتساب.",
            "نراجع معك نوع الشركة والبرنامج الذي تستخدمه وما تحتاج المساعدة فيه.",
            "نتفق على طريقة إرسال المستندات وعلى توزيع المهام.",
            "نتولى العمل المستمر، وتلتقي بنا في ترولهتان متى احتجت إلى ذلك.",
          ],
        },
      ],
    },
    serviceKeys: SERVICE_KEYS,
    faqs: [
      {
        id: "faq-location-trollhattan-meet",
        scope: { locationId: "trollhattan" },
        question: {
          sv: "Kan jag träffa en redovisningskonsult i Trollhättan?",
          en: "Can I meet an accountant in Trollhättan?",
          ar: "هل يمكنني مقابلة محاسب في ترولهتان؟",
        },
        answer: {
          sv: "Ja. Vi har kontor på Åkerssjövägen 10 i Trollhättan för dig som vill träffas på plats, till exempel inför bokslutet eller när du startar företag. Kontakta oss först så bokar vi en tid som passar. Det löpande arbetet med bokföring, moms och lön sköts digitalt, så du behöver inte komma in med underlag.",
          en: "Yes. We have an office at Åkerssjövägen 10 in Trollhättan for clients who want to meet in person, for example before the annual accounts or when starting a company. Contact us first and we'll book a time that suits you. The ongoing bookkeeping, VAT and payroll work is handled online, so you don't need to bring in documents.",
          ar: "نعم. لدينا مكتب في Åkerssjövägen 10 في ترولهتان لمن يريد اللقاء الشخصي، مثلًا قبل الحسابات الختامية أو عند فتح شركة. تواصل معنا أولًا وسنحدد موعدًا يناسبك. أما العمل المستمر في مسك الدفاتر وضريبة القيمة المضافة والرواتب فيتم إلكترونيًا، فلا حاجة لإحضار المستندات إلى المكتب.",
        },
      },
      {
        id: "faq-location-trollhattan-area",
        scope: { locationId: "trollhattan" },
        question: {
          sv: "Hjälper ni företag utanför Trollhättan?",
          en: "Do you help businesses outside Trollhättan?",
          ar: "هل تساعدون شركات خارج ترولهتان؟",
        },
        answer: {
          sv: "Ja. Från kontoret i Trollhättan hjälper vi företag i Vänersborg, Uddevalla, Lilla Edet, Grästorp och resten av Västra Götaland. Eftersom underlagen skickas digitalt arbetar vi också med kunder i hela Sverige, oavsett var företaget är registrerat.",
          en: "Yes. From the Trollhättan office we help businesses in Vänersborg, Uddevalla, Lilla Edet, Grästorp and the rest of Västra Götaland. Because documents are sent online, we also work with clients across Sweden, wherever the company is registered.",
          ar: "نعم. من مكتب ترولهتان نساعد الشركات في فينرسبوري وأوديفالا وليلا إيديت وغرستورب وبقية منطقة Västra Götaland. ولأن المستندات تُرسل إلكترونيًا، نعمل أيضًا مع عملاء في جميع أنحاء السويد، أينما كانت الشركة مسجلة.",
        },
      },
      {
        id: "faq-location-trollhattan-software",
        scope: { locationId: "trollhattan" },
        question: {
          sv: "Måste jag byta bokföringsprogram om jag anlitar er?",
          en: "Do I have to switch accounting software to work with you?",
          ar: "هل يجب أن أغيّر برنامج المحاسبة إذا تعاملت معكم؟",
        },
        answer: {
          sv: "Nej. Vi arbetar i Fortnox, i vårt eget bokföringsprogram eller i det program du redan använder. Har du inget program ännu går vi igenom vad som passar ditt företag. Det viktiga är att kvitton, fakturor och kontoutdrag kommer in digitalt och i tid, så att bokföringen och momsdeklarationen blir rätt.",
          en: "No. We work in Fortnox, in our own accounting software or in the program you already use. If you don't have one yet, we go through what suits your company. What matters is that receipts, invoices and bank statements come in digitally and on time, so the books and the VAT return are correct.",
          ar: "لا. نعمل في Fortnox، أو في برنامج المحاسبة الخاص بنا، أو في البرنامج الذي تستخدمه حاليًا. وإذا لم يكن لديك برنامج بعد، نراجع معك ما يناسب شركتك. المهم أن تصل الإيصالات والفواتير وكشوف الحساب إلكترونيًا وفي وقتها، حتى تكون الدفاتر وإقرار ضريبة القيمة المضافة صحيحة.",
        },
      },
      {
        id: "faq-location-trollhattan-arabic",
        scope: { locationId: "trollhattan" },
        question: {
          sv: "Finns det en arabisktalande redovisningskonsult i Trollhättan?",
          en: "Is there an Arabic-speaking accountant in Trollhättan?",
          ar: "هل يوجد محاسب يتحدث العربية في ترولهتان؟",
        },
        answer: {
          sv: "Ja. Hadi Al Maani, som driver Economy Codes, talar arabiska, svenska och engelska och är auktoriserad redovisningskonsult och auktoriserad lönekonsult genom Srf konsulterna. Du kan träffa honom på kontoret i Trollhättan eller ha kontakten digitalt, och han förklarar svenska regler för bokföring, moms och skatt på arabiska.",
          en: "Yes. Hadi Al Maani, who runs Economy Codes, speaks Arabic, Swedish and English and is an authorized accounting consultant and authorized payroll consultant through Srf konsulterna. You can meet him at the Trollhättan office or keep in touch online, and he explains Swedish bookkeeping, VAT and tax rules in Arabic.",
          ar: "نعم. هادي المعاني، الذي يدير Economy Codes، يتحدث العربية والسويدية والإنجليزية، وهو مستشار محاسبة معتمد ومستشار رواتب معتمد من Srf konsulterna. يمكنك مقابلته في مكتب ترولهتان أو التواصل معه إلكترونيًا، ويشرح لك القواعد السويدية لمسك الدفاتر وضريبة القيمة المضافة والضرائب بالعربية.",
        },
      },
    ],
  },
  {
    locationId: "mellerud",
    municipalityCode: "1461",
    slug: { sv: "mellerud", en: "mellerud", ar: "ميلرود" },
    cityName: { sv: "Mellerud", en: "Mellerud", ar: "ميلرود" },
    metaTitle: {
      sv: "Redovisningsbyrå i Mellerud och Dalsland",
      en: "Accounting firm in Mellerud and Dalsland",
      ar: "مكتب محاسبة في ميلرود ودالسلاند",
    },
    metaDescription: {
      sv: "Srf-auktoriserad redovisningsbyrå i Mellerud: bokföring, moms, lön, bokslut och deklaration för företag i Mellerud, Åmål, Bengtsfors och hela Dalsland.",
      en: "Srf-authorized accounting firm in Mellerud: bookkeeping, VAT, payroll, annual accounts and tax returns for businesses across Dalsland, in English and Arabic.",
      ar: "مكتب محاسبة معتمد من Srf في ميلرود: مسك الدفاتر وضريبة القيمة المضافة والرواتب والحسابات الختامية والإقرار الضريبي للشركات في دالسلاند، بالعربية.",
    },
    title: {
      sv: "Redovisningsbyrå i Mellerud och Dalsland",
      en: "Accounting firm in Mellerud and Dalsland",
      ar: "مكتب محاسبة في ميلرود ودالسلاند",
    },
    intro: {
      sv: "Economy Codes AB är en Srf-auktoriserad redovisningsbyrå med kontor på Backegatan 13C i Mellerud. Vi hjälper företag och föreningar i Mellerud, Åmål, Bengtsfors, Färgelanda, Dals-Ed och resten av Dalsland med bokföring, moms, lön, bokslut och deklaration, på svenska, engelska och arabiska.",
      en: "Economy Codes AB is an Srf-authorized accounting firm with an office at Backegatan 13C in Mellerud. We help businesses and associations in Mellerud, Åmål, Bengtsfors, Färgelanda, Dals-Ed and the rest of Dalsland with bookkeeping, VAT, payroll, annual accounts and tax returns, in Swedish, English and Arabic.",
      ar: "Economy Codes AB مكتب محاسبة معتمد من Srf، ومكتبه في Backegatan 13C في ميلرود. نساعد الشركات والجمعيات في ميلرود وأومول وبنغتسفورش وفيرغيلاندا وDals-Ed وبقية منطقة دالسلاند في مسك الدفاتر وضريبة القيمة المضافة والرواتب والحسابات الختامية والإقرار الضريبي، بالعربية والسويدية والإنجليزية.",
    },
    nearbyAreas: [
      "Mellerud",
      "Åmål",
      "Bengtsfors",
      "Färgelanda",
      "Dals-Ed",
      "Vänersborg",
      "Dalsland",
    ],
    body: {
      sv: [
        {
          type: "heading",
          level: 2,
          text: "Redovisningskonsult i Mellerud och hela Dalsland",
        },
        {
          type: "paragraph",
          text: "Från kontoret i Mellerud hjälper vi företag i hela Dalsland. Du träffar oss på plats när det behövs, till exempel inför bokslutet, och sköter resten digitalt. Underlagen skickar du elektroniskt, och vi bokför i Fortnox, i vårt eget [bokföringsprogram](page:/bokforingsprogram) eller i det program du redan använder. Avståndet till kontoret spelar alltså ingen roll för det löpande arbetet. Söderut finns vi också på [kontoret i Trollhättan](office:trollhattan).",
        },
        {
          type: "heading",
          level: 2,
          text: "Bokföring, moms och lön för småföretag",
        },
        {
          type: "paragraph",
          text: "De flesta vi hjälper är små företag: enskilda firmor, familjeägda aktiebolag och handelsbolag. Vi sköter den [löpande bokföringen](service:bookkeeping), [momsdeklarationen](service:vat-reporting) och [lönerna](service:payroll) med arbetsgivardeklaration. Ett företag med en nettoomsättning på normalt högst 3 miljoner kronor får använda kontantmetoden och bokföra fakturorna först när de betalas, men vid årets slut ska obetalda fakturor ändå tas med. Vi går igenom vilken metod som passar ditt företag.",
        },
        {
          type: "heading",
          level: 2,
          text: "Föreningar i Dalsland",
        },
        {
          type: "paragraph",
          text: "Vi hjälper också föreningar. För att [starta en ideell förening](service:association-formation) behöver ni vara minst tre personer, anta stadgar och välja en styrelse. Organisationsnummer söker ni hos Skatteverket på blankett SKV 8400, som skickas per post och är kostnadsfri. Därefter kan vi hjälpa till med bokföringen, så att kassören har ordning på underlagen inför årsmötet.",
        },
        {
          type: "heading",
          level: 2,
          text: "Svenska, engelska eller arabiska",
        },
        {
          type: "paragraph",
          text: "Hadi Al Maani är auktoriserad redovisningskonsult och auktoriserad lönekonsult genom Srf konsulterna. Du har samma kontaktperson genom hela samarbetet och kan kommunicera på svenska, engelska eller arabiska. Läs mer om vår [arabisktalande redovisningskonsult](service:arabic-speaking-accounting) eller [om Hadi](page:/om-hadi).",
        },
        {
          type: "heading",
          level: 2,
          text: "Så kommer du igång",
        },
        {
          type: "list",
          items: [
            "Berätta om ditt företag eller din förening i [kontaktformuläret](contact:bookkeeping), per telefon eller på WhatsApp.",
            "Vi går igenom vad som redan är gjort och vad du behöver hjälp med, till exempel om bokföringen behöver [rättas](service:bookkeeping-correction).",
            "Vi kommer överens om hur underlagen ska skickas och vem som gör vad.",
            "Vi tar över det löpande arbetet, och du träffar oss i Mellerud när det behövs.",
          ],
        },
      ],
      en: [
        {
          type: "heading",
          level: 2,
          text: "An accountant in Mellerud and across Dalsland",
        },
        {
          type: "paragraph",
          text: "From the office in Mellerud we help businesses across Dalsland. You meet us in person when you need to, for example before the annual accounts, and handle the rest online. You send documents electronically, and we keep the books in Fortnox, in our own [accounting software](page:/bokforingsprogram) or in the program you already use. The distance to the office makes no difference to the day-to-day work. Further south, we also have [an office in Trollhättan](office:trollhattan).",
        },
        {
          type: "heading",
          level: 2,
          text: "Bookkeeping, VAT and payroll for small businesses",
        },
        {
          type: "paragraph",
          text: "Most of the businesses we help are small: sole traders, family-owned limited companies and trading partnerships. We handle the [ongoing bookkeeping](service:bookkeeping), the [VAT return](service:vat-reporting) and [payroll](service:payroll) including the employer declaration. A business whose net turnover is normally at most SEK 3 million may use the cash method (kontantmetoden) and record invoices only when they are paid, but unpaid invoices must still be included at year-end. We go through which method suits your business.",
        },
        {
          type: "heading",
          level: 2,
          text: "Associations in Dalsland",
        },
        {
          type: "paragraph",
          text: "We also help associations. To [start a non-profit association](service:association-formation) (ideell förening) you need at least three people, adopted statutes and an elected board. You apply for an organization number from Skatteverket on form SKV 8400, which is sent by post and is free of charge. After that we can help with the bookkeeping, so the treasurer has the records in order before the annual meeting.",
        },
        {
          type: "heading",
          level: 2,
          text: "Swedish, English or Arabic",
        },
        {
          type: "paragraph",
          text: "Hadi Al Maani is an authorized accounting consultant and authorized payroll consultant through Srf konsulterna. You keep the same contact person throughout and can communicate in Swedish, English or Arabic. Read more about our [Arabic-speaking accountant](service:arabic-speaking-accounting) or [about Hadi](page:/om-hadi).",
        },
        {
          type: "heading",
          level: 2,
          text: "How to get started",
        },
        {
          type: "list",
          items: [
            "Tell us about your business or association through the [contact form](contact:bookkeeping), by phone or on WhatsApp.",
            "We go through what has already been done and what you need help with, for example whether the books need [correcting](service:bookkeeping-correction).",
            "We agree on how documents are sent and who does what.",
            "We take over the ongoing work, and you meet us in Mellerud whenever you need to.",
          ],
        },
      ],
      ar: [
        {
          type: "heading",
          level: 2,
          text: "محاسب في ميلرود وفي كل دالسلاند",
        },
        {
          type: "paragraph",
          text: "من مكتبنا في ميلرود نساعد الشركات في جميع أنحاء دالسلاند. تلتقي بنا شخصيًا عند الحاجة، مثلًا قبل الحسابات الختامية، وتنجز بقية الأمور إلكترونيًا. ترسل مستنداتك إلكترونيًا، ونقوم بمسك الدفاتر في Fortnox، أو في [برنامج المحاسبة الخاص بنا](page:/bokforingsprogram)، أو في البرنامج الذي تستخدمه حاليًا. لذلك لا تؤثر المسافة إلى المكتب على العمل اليومي. وجنوبًا لدينا أيضًا [مكتب في ترولهتان](office:trollhattan).",
        },
        {
          type: "heading",
          level: 2,
          text: "مسك الدفاتر وضريبة القيمة المضافة والرواتب للشركات الصغيرة",
        },
        {
          type: "paragraph",
          text: "معظم من نساعدهم شركات صغيرة: شركات فردية (enskild firma)، وشركات محدودة (aktiebolag) عائلية، وشركات تضامن (handelsbolag). نتولى [مسك الدفاتر (bokföring)](service:bookkeeping)، و[إقرار ضريبة القيمة المضافة (momsdeklaration)](service:vat-reporting)، و[الرواتب](service:payroll) مع إقرار صاحب العمل (arbetsgivardeklaration). الشركة التي لا يتجاوز صافي مبيعاتها عادةً 3 ملايين كرونة يمكنها استخدام الطريقة النقدية (kontantmetoden) وتسجيل الفواتير عند دفعها فقط، لكن الفواتير غير المدفوعة يجب أن تُسجَّل في نهاية السنة. نراجع معك الطريقة التي تناسب شركتك.",
        },
        {
          type: "heading",
          level: 2,
          text: "الجمعيات في دالسلاند",
        },
        {
          type: "paragraph",
          text: "نساعد الجمعيات أيضًا. [لتأسيس جمعية غير ربحية](service:association-formation) (ideell förening) تحتاجون إلى ثلاثة أشخاص على الأقل، ونظام أساسي (stadgar) معتمد، ومجلس إدارة منتخب. وتطلبون الرقم التنظيمي (organisationsnummer) من مصلحة الضرائب (Skatteverket) على النموذج SKV 8400، الذي يُرسل بالبريد ومجانًا. بعد ذلك يمكننا المساعدة في مسك الدفاتر، حتى تكون مستندات أمين الصندوق منظمة قبل الاجتماع السنوي.",
        },
        {
          type: "heading",
          level: 2,
          text: "بالعربية أو السويدية أو الإنجليزية",
        },
        {
          type: "paragraph",
          text: "هادي المعاني مستشار محاسبة معتمد ومستشار رواتب معتمد من Srf konsulterna. يبقى معك الشخص نفسه طوال فترة التعاون، ويمكنك التواصل بالعربية أو السويدية أو الإنجليزية. اقرأ المزيد عن [المحاسب العربي في السويد](service:arabic-speaking-accounting) أو [عن هادي](page:/om-hadi).",
        },
        {
          type: "heading",
          level: 2,
          text: "كيف تبدأ معنا",
        },
        {
          type: "list",
          items: [
            "أخبرنا عن شركتك أو جمعيتك عبر [نموذج التواصل](contact:bookkeeping) أو بالهاتف أو على واتساب.",
            "نراجع معك ما تم إنجازه وما تحتاج المساعدة فيه، مثلًا إن كانت الدفاتر تحتاج إلى [تصحيح](service:bookkeeping-correction).",
            "نتفق على طريقة إرسال المستندات وعلى توزيع المهام.",
            "نتولى العمل المستمر، وتلتقي بنا في ميلرود متى احتجت إلى ذلك.",
          ],
        },
      ],
    },
    serviceKeys: SERVICE_KEYS,
    faqs: [
      {
        id: "faq-location-mellerud-meet",
        scope: { locationId: "mellerud" },
        question: {
          sv: "Kan jag träffa en redovisningskonsult i Mellerud?",
          en: "Can I meet an accountant in Mellerud?",
          ar: "هل يمكنني مقابلة محاسب في ميلرود؟",
        },
        answer: {
          sv: "Ja. Vi har kontor på Backegatan 13C i Mellerud för dig som vill träffas på plats, till exempel inför bokslutet eller när du startar företag eller förening. Kontakta oss först så bokar vi en tid som passar. Det löpande arbetet sköts digitalt, så du behöver inte åka in med underlag.",
          en: "Yes. We have an office at Backegatan 13C in Mellerud for clients who want to meet in person, for example before the annual accounts or when starting a company or association. Contact us first and we'll book a time that suits you. The ongoing work is handled online, so you don't need to bring in documents.",
          ar: "نعم. لدينا مكتب في Backegatan 13C في ميلرود لمن يريد اللقاء الشخصي، مثلًا قبل الحسابات الختامية أو عند تأسيس شركة أو جمعية. تواصل معنا أولًا وسنحدد موعدًا يناسبك. أما العمل المستمر فيتم إلكترونيًا، فلا حاجة لإحضار المستندات إلى المكتب.",
        },
      },
      {
        id: "faq-location-mellerud-area",
        scope: { locationId: "mellerud" },
        question: {
          sv: "Hjälper ni företag i resten av Dalsland?",
          en: "Do you help businesses in the rest of Dalsland?",
          ar: "هل تساعدون الشركات في بقية دالسلاند؟",
        },
        answer: {
          sv: "Ja. Från kontoret i Mellerud hjälper vi företag i Åmål, Bengtsfors, Färgelanda, Dals-Ed och Vänersborg. Eftersom underlagen skickas digitalt arbetar vi också med kunder i hela Sverige, oavsett var företaget är registrerat.",
          en: "Yes. From the Mellerud office we help businesses in Åmål, Bengtsfors, Färgelanda, Dals-Ed and Vänersborg. Because documents are sent online, we also work with clients across Sweden, wherever the company is registered.",
          ar: "نعم. من مكتب ميلرود نساعد الشركات في أومول وبنغتسفورش وفيرغيلاندا وDals-Ed وفينرسبوري. ولأن المستندات تُرسل إلكترونيًا، نعمل أيضًا مع عملاء في جميع أنحاء السويد، أينما كانت الشركة مسجلة.",
        },
      },
      {
        id: "faq-location-mellerud-distance",
        scope: { locationId: "mellerud" },
        question: {
          sv: "Hur fungerar det om jag har långt till kontoret i Mellerud?",
          en: "How does it work if I live far from the Mellerud office?",
          ar: "كيف يتم العمل إذا كنت بعيدًا عن مكتب ميلرود؟",
        },
        answer: {
          sv: "Det löpande arbetet sköts digitalt. Du skickar kvitton, fakturor och kontoutdrag elektroniskt, och vi bokför i Fortnox, i vårt eget program eller i det du redan använder. Frågor tar vi per telefon, e-post, WhatsApp eller videomöte. Kontoret använder du när du vill träffas på plats, till exempel inför bokslutet.",
          en: "The ongoing work is handled online. You send receipts, invoices and bank statements electronically, and we keep the books in Fortnox, in our own software or in the program you already use. Questions are handled by phone, email, WhatsApp or video call. You use the office when you want to meet in person, for example before the annual accounts.",
          ar: "العمل المستمر يتم إلكترونيًا. ترسل الإيصالات والفواتير وكشوف الحساب إلكترونيًا، ونقوم بمسك الدفاتر في Fortnox أو في برنامجنا أو في البرنامج الذي تستخدمه. ونجيب عن أسئلتك بالهاتف أو البريد الإلكتروني أو واتساب أو مكالمة فيديو. أما المكتب فتستخدمه عندما تريد اللقاء شخصيًا، مثلًا قبل الحسابات الختامية.",
        },
      },
      {
        id: "faq-location-mellerud-association",
        scope: { locationId: "mellerud" },
        question: {
          sv: "Hjälper ni föreningar i Dalsland?",
          en: "Do you help associations in Dalsland?",
          ar: "هل تساعدون الجمعيات في دالسلاند؟",
        },
        answer: {
          sv: "Ja. Vi hjälper till att starta en ideell förening och med föreningens bokföring. En ideell förening behöver minst tre personer, stadgar och en styrelse. Organisationsnummer söks hos Skatteverket på blankett SKV 8400, som skickas per post och är kostnadsfri. Föreningen behöver inte registreras hos Bolagsverket; det går bara om den bedriver näringsverksamhet.",
          en: "Yes. We help you start a non-profit association (ideell förening) and with the association's bookkeeping. A non-profit association needs at least three people, statutes and a board. The organization number is applied for from Skatteverket on form SKV 8400, sent by post and free of charge. The association doesn't need to register with Bolagsverket; that is only possible if it runs a business activity.",
          ar: "نعم. نساعد في تأسيس الجمعية غير الربحية (ideell förening) وفي مسك دفاترها. تحتاج الجمعية غير الربحية إلى ثلاثة أشخاص على الأقل ونظام أساسي ومجلس إدارة. ويُطلب الرقم التنظيمي من مصلحة الضرائب (Skatteverket) على النموذج SKV 8400، الذي يُرسل بالبريد ومجانًا. ولا يلزم تسجيل الجمعية لدى هيئة تسجيل الشركات (Bolagsverket)، بل لا يكون ذلك ممكنًا إلا إذا كانت تمارس نشاطًا تجاريًا.",
        },
      },
    ],
  },
];
