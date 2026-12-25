import type { ContentBlock, Faq, Localized } from "./types";

/**
 * Copy for /redovisningsbyra: the digital service for all of Sweden, the two
 * offices, and a directory of every county and municipality
 * (content/municipalities.ts). Targets "redovisningsbyrå i hela Sverige /
 * digital redovisningsbyrå", "online accountant Sweden" and
 * "محاسب أونلاين في السويد", leaving "redovisningstjänster" to /tjanster
 * and the city searches to the office (and later city) pages. Editable in
 * the dashboard (lib/cms/pages/misc.ts, "redovisningsbyra").
 */

export const swedenHubSeo = {
  title: {
    sv: "Digital redovisningsbyrå i hela Sverige",
    en: "Online accountant for all of Sweden",
    ar: "مكتب محاسبة أونلاين في كل السويد",
  } satisfies Localized<string>,
  description: {
    sv: "Srf-auktoriserad redovisningsbyrå som arbetar digitalt med företag i alla 290 kommuner: bokföring, moms, lön och bokslut, med kontor i Trollhättan och Mellerud.",
    en: "Srf-authorized accounting firm working online with businesses in all 290 Swedish municipalities: bookkeeping, VAT, payroll and annual accounts, in English too.",
    ar: "مكتب محاسبة معتمد من Srf يعمل إلكترونيًا مع الشركات في كل البلديات السويدية الـ290: مسك الدفاتر وضريبة القيمة المضافة والرواتب، بالعربية.",
  } satisfies Localized<string>,
};

export const swedenHubText = {
  heading: {
    sv: "Redovisningsbyrå i hela Sverige",
    en: "An online accounting firm for all of Sweden",
    ar: "مكتب محاسبة أونلاين لكل السويد",
  } satisfies Localized<string>,
  /** Answer-first: what, for whom, where, and the Srf authorization. */
  intro: {
    sv: "Economy Codes AB är en Srf-auktoriserad redovisningsbyrå som arbetar digitalt med företag i alla Sveriges 290 kommuner. Du skickar underlagen elektroniskt och vi sköter bokföring, moms, lön, bokslut och deklaration. Du har samma kontaktperson på svenska, engelska eller arabiska, och vill du träffas finns vi i Trollhättan och Mellerud.",
    en: "Economy Codes AB is an Srf-authorized accounting firm that works online with businesses in all 290 Swedish municipalities. You send your documents electronically and we handle bookkeeping, VAT, payroll, annual accounts and tax returns. You keep the same contact person in Swedish, English or Arabic, and if you want to meet, we have offices in Trollhättan and Mellerud.",
    ar: "Economy Codes AB مكتب محاسبة معتمد من Srf يعمل إلكترونيًا مع الشركات في جميع البلديات السويدية الـ290. ترسل مستنداتك إلكترونيًا، ونتولى مسك الدفاتر وضريبة القيمة المضافة والرواتب والحسابات الختامية والإقرار الضريبي. يبقى معك الشخص نفسه بالعربية أو السويدية أو الإنجليزية، وإذا أردت اللقاء فلدينا مكتبان في ترولهتان وميلرود.",
  } satisfies Localized<string>,
  directoryTitle: {
    sv: "Län och kommuner vi hjälper företag i",
    en: "Counties and municipalities we serve",
    ar: "المقاطعات والبلديات التي نخدم الشركات فيها",
  } satisfies Localized<string>,
  directoryLead: {
    sv: "Vi arbetar med företag i alla 290 kommuner. Kommuner med ett eget kontor eller en egen sida är länkade.",
    en: "We work with businesses in all 290 municipalities. Municipalities with an office or a page of their own are linked.",
    ar: "نعمل مع الشركات في جميع البلديات الـ290. البلديات التي لدينا فيها مكتب أو صفحة خاصة بها مرتبطة بروابط. أسماء البلديات مكتوبة بالسويدية كما تظهر على الخرائط وفي السجلات الرسمية.",
  } satisfies Localized<string>,
  officeLabel: {
    sv: "kontor",
    en: "office",
    ar: "مكتب",
  } satisfies Localized<string>,
};

export const swedenHubBody: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "heading",
      level: 2,
      text: "Så fungerar en digital redovisningsbyrå",
    },
    {
      type: "paragraph",
      text: "Kvitton, fakturor och kontoutdrag skickar du elektroniskt, och vi bokför i Fortnox, i [bokföringsprogrammet Boknova](page:/bokforingsprogram) eller i det program du redan använder. Frågor tar vi per telefon, e-post, WhatsApp eller videomöte, och deklarationerna lämnar vi till Skatteverket digitalt. Därför spelar det ingen roll för arbetet om företaget ligger i Malmö, Göteborg eller Kiruna.",
    },
    {
      type: "list",
      items: [
        "[Löpande bokföring](service:bookkeeping) och avstämningar",
        "[Momsdeklaration](service:vat-reporting) per månad, kvartal eller år",
        "[Löneadministration](service:payroll) och arbetsgivardeklaration",
        "[Bokslut och årsredovisning](service:annual-closing)",
        "[Deklaration för företag](service:tax-reporting): NE-bilaga och INK2",
        "[Starta och registrera företag](service:business-registration)",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Samma regler i hela landet",
    },
    {
      type: "paragraph",
      text: "Bokföringslagen, momsreglerna och deklarationerna är desamma i hela Sverige, och Skatteverket och Bolagsverket är samma myndigheter var du än bor. Det som skiljer mellan kommunerna är främst kommunalskatten, som avgör skatteavdraget på lönerna och skatten på överskottet i en enskild firma. Den hanterar vi utifrån var du och dina anställda är folkbokförda.",
    },
    {
      type: "heading",
      level: 2,
      text: "Kontor i Trollhättan och Mellerud",
    },
    {
      type: "paragraph",
      text: "Vill du träffas på plats har vi [kontor i Trollhättan](office:trollhattan) för företag i Trollhättan, Vänersborg och Uddevalla, och [kontor i Mellerud](office:mellerud) för företag i Dalsland. Hadi Al Maani, auktoriserad redovisningskonsult och auktoriserad lönekonsult, är din kontaktperson oavsett var du finns. Berätta om ditt företag i [kontaktformuläret](contact:bookkeeping) så hör vi av oss.",
    },
  ],
  en: [
    {
      type: "heading",
      level: 2,
      text: "How an online accounting firm works",
    },
    {
      type: "paragraph",
      text: "You send receipts, invoices and bank statements electronically, and we keep the books in Fortnox, in the [Boknova accounting software](page:/bokforingsprogram) or in the program you already use. Questions are handled by phone, email, WhatsApp or video call, and we file the returns with Skatteverket digitally. So it makes no difference to the work whether your business is in Malmö, Gothenburg or Kiruna.",
    },
    {
      type: "list",
      items: [
        "[Ongoing bookkeeping](service:bookkeeping) and reconciliations",
        "[VAT returns](service:vat-reporting) monthly, quarterly or yearly",
        "[Payroll](service:payroll) and employer declarations",
        "[Annual accounts and annual reports](service:annual-closing)",
        "[Business tax returns](service:tax-reporting): NE-bilaga and INK2",
        "[Starting and registering a company](service:business-registration)",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "The same rules across the country",
    },
    {
      type: "paragraph",
      text: "The Bookkeeping Act, the VAT rules and the tax returns are the same throughout Sweden, and Skatteverket and Bolagsverket are the same authorities wherever you live. What differs between municipalities is mainly the municipal income tax, which sets the tax withheld from salaries and the tax on a sole trader's profit. We handle it based on where you and your employees are registered as living.",
    },
    {
      type: "heading",
      level: 2,
      text: "Offices in Trollhättan and Mellerud",
    },
    {
      type: "paragraph",
      text: "If you want to meet in person, we have [an office in Trollhättan](office:trollhattan) for businesses in Trollhättan, Vänersborg and Uddevalla, and [an office in Mellerud](office:mellerud) for businesses in Dalsland. Hadi Al Maani, authorized accounting consultant and authorized payroll consultant, is your contact person wherever you are. Tell us about your business through the [contact form](contact:bookkeeping) and we'll get back to you.",
    },
  ],
  ar: [
    {
      type: "heading",
      level: 2,
      text: "كيف يعمل مكتب المحاسبة الأونلاين",
    },
    {
      type: "paragraph",
      text: "ترسل الإيصالات والفواتير وكشوف الحساب إلكترونيًا، ونقوم بمسك الدفاتر (bokföring) في Fortnox، أو في [برنامج المحاسبة Boknova](page:/bokforingsprogram)، أو في البرنامج الذي تستخدمه حاليًا. ونجيب عن أسئلتك بالهاتف أو البريد الإلكتروني أو واتساب أو مكالمة فيديو، ونقدّم الإقرارات إلى مصلحة الضرائب (Skatteverket) إلكترونيًا. لذلك لا يهم إن كانت شركتك في مالمو أو يوتبوري أو كيرونا.",
    },
    {
      type: "list",
      items: [
        "[مسك الدفاتر](service:bookkeeping) والمطابقات المستمرة",
        "[إقرار ضريبة القيمة المضافة (momsdeklaration)](service:vat-reporting) شهريًا أو فصليًا أو سنويًا",
        "[إدارة الرواتب](service:payroll) وإقرار صاحب العمل (arbetsgivardeklaration)",
        "[الحسابات الختامية والتقرير السنوي](service:annual-closing)",
        "[الإقرار الضريبي للشركات](service:tax-reporting): ملحق NE وإقرار INK2",
        "[فتح شركة وتسجيلها](service:business-registration)",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "القواعد نفسها في كل السويد",
    },
    {
      type: "paragraph",
      text: "قانون المحاسبة وقواعد ضريبة القيمة المضافة والإقرارات الضريبية واحدة في كل السويد، ومصلحة الضرائب (Skatteverket) وهيئة تسجيل الشركات (Bolagsverket) هي الجهات نفسها أينما كنت. أما الفرق بين البلديات فهو أساسًا في ضريبة البلدية (kommunalskatt)، التي تحدد الضريبة المقتطعة من الرواتب والضريبة على أرباح الشركة الفردية. ونتعامل معها بحسب مكان تسجيل سكنك وسكن موظفيك.",
    },
    {
      type: "heading",
      level: 2,
      text: "مكتبان في ترولهتان وميلرود",
    },
    {
      type: "paragraph",
      text: "إذا أردت اللقاء شخصيًا، فلدينا [مكتب في ترولهتان](office:trollhattan) للشركات في ترولهتان وفينرسبوري وأوديفالا، و[مكتب في ميلرود](office:mellerud) للشركات في دالسلاند. هادي المعاني، مستشار المحاسبة المعتمد ومستشار الرواتب المعتمد، هو الشخص الذي تتواصل معه أينما كنت. أخبرنا عن شركتك عبر [نموذج التواصل](contact:bookkeeping) وسنعود إليك.",
    },
  ],
};

export const swedenHubFaqs: Pick<Faq, "question" | "answer">[] = [
  {
    question: {
      sv: "Kan en redovisningsbyrå i en annan stad sköta min bokföring?",
      en: "Can an accounting firm in another city keep my books?",
      ar: "هل يمكن لمكتب محاسبة في مدينة أخرى أن يتولى محاسبة شركتي؟",
    },
    answer: {
      sv: "Ja. Bokföringsregler, moms och deklarationer är desamma i hela Sverige och hanteras digitalt mot Skatteverket och Bolagsverket. Du skickar underlagen elektroniskt och har kontakt med oss per telefon, e-post, WhatsApp eller video. Vi arbetar därför med företag i alla 290 kommuner, inte bara nära kontoren i Trollhättan och Mellerud.",
      en: "Yes. Bookkeeping rules, VAT and tax returns are the same throughout Sweden and are handled digitally with Skatteverket and Bolagsverket. You send documents electronically and reach us by phone, email, WhatsApp or video. That is why we work with businesses in all 290 municipalities, not only near our offices in Trollhättan and Mellerud.",
      ar: "نعم. قواعد المحاسبة وضريبة القيمة المضافة والإقرارات واحدة في كل السويد، وتُقدَّم إلكترونيًا إلى مصلحة الضرائب (Skatteverket) وهيئة تسجيل الشركات (Bolagsverket). ترسل مستنداتك إلكترونيًا وتتواصل معنا بالهاتف أو البريد الإلكتروني أو واتساب أو الفيديو. لذلك نعمل مع الشركات في جميع البلديات الـ290، وليس فقط قرب مكتبينا في ترولهتان وميلرود.",
    },
  },
  {
    question: {
      sv: "Måste jag träffa redovisningskonsulten på plats?",
      en: "Do I need to meet the accountant in person?",
      ar: "هل يجب أن أقابل المحاسب شخصيًا؟",
    },
    answer: {
      sv: "Nej. De flesta kunder sköter allt digitalt, och vi går igenom bokslut och frågor per telefon eller videomöte. Vill du träffas kan du boka en tid på kontoret i Trollhättan eller Mellerud. Kontaktpersonen är densamma, Hadi Al Maani, oavsett om ni träffas eller inte.",
      en: "No. Most clients handle everything online, and we go through the annual accounts and any questions by phone or video call. If you want to meet, you can book a time at the office in Trollhättan or Mellerud. Your contact person is the same, Hadi Al Maani, whether you meet or not.",
      ar: "لا. معظم العملاء ينجزون كل شيء إلكترونيًا، ونراجع الحسابات الختامية والأسئلة بالهاتف أو مكالمة فيديو. وإذا أردت اللقاء، يمكنك حجز موعد في مكتب ترولهتان أو ميلرود. ويبقى الشخص الذي تتواصل معه هو نفسه، هادي المعاني، سواء التقيتما أم لا.",
    },
  },
  {
    question: {
      sv: "Hur byter jag till en digital redovisningsbyrå?",
      en: "How do I switch to an online accounting firm?",
      ar: "كيف أنتقل إلى مكتب محاسبة أونلاين؟",
    },
    answer: {
      sv: "Berätta om ditt företag i kontaktformuläret eller per telefon. Vi går igenom vad som redan är bokfört, vilket program du använder och vilka deklarationer som närmar sig. Därefter kommer vi överens om hur underlagen ska skickas och tar över det löpande arbetet. Har bokföringen hamnat efter kan vi rätta den först.",
      en: "Tell us about your business through the contact form or by phone. We go through what has already been booked, which program you use and which returns are coming up. Then we agree on how documents are sent and take over the ongoing work. If the bookkeeping has fallen behind, we can correct it first.",
      ar: "أخبرنا عن شركتك عبر نموذج التواصل أو بالهاتف. نراجع ما تم تسجيله، والبرنامج الذي تستخدمه، والإقرارات القادمة. ثم نتفق على طريقة إرسال المستندات ونتولى العمل المستمر. وإذا كانت المحاسبة متأخرة، يمكننا تصحيحها أولًا.",
    },
  },
];
