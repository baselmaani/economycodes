import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const arabicSpeakingAccounting: Service = {
  key: "arabic-speaking-accounting",
  order: 15,
  slug: {
    sv: "arabisk-redovisningskonsult-i-sverige",
    en: "arabic-speaking-accountant-sweden",
    ar: "محاسب-عربي-في-السويد",
  },
  name: {
    sv: "Arabisk redovisningskonsult i Sverige",
    en: "Arabic-speaking accountant in Sweden",
    ar: "محاسب عربي في السويد",
  },
  summary: {
    sv: "Economy Codes AB är en Srf Auktoriserad Redovisningsbyrå där du kan få all redovisning på arabiska. Hadi Al Maani är arabisktalande redovisningskonsult och lönekonsult, båda auktoriserade av Srf. Vi förklarar moms, F-skatt, bokslut och brev från Skatteverket på arabiska och hjälper dig med deklarationerna, som lämnas in på svenska. Vi arbetar digitalt i hela Sverige och har kontor i Trollhättan och Mellerud.",
    en: "Economy Codes AB is an Srf-authorized accounting firm where you can handle all your accounting in Arabic. Hadi Al Maani is an Arabic-speaking accountant in Sweden, authorized by Srf as both accounting consultant and payroll consultant. We explain VAT, F-skatt, year-end accounts and letters from Skatteverket in Arabic and help with the filings, which are made in Swedish. We work digitally across Sweden, with offices in Trollhättan and Mellerud.",
    ar: "تُعد Economy Codes AB مكتب محاسبة (redovisningsbyrå) معتمدًا من Srf konsulterna، وتتابع معنا كل أمور المحاسبة بالعربية. إذا كنت تبحث عن محاسب عربي في السويد، فهادي المعاني مستشار محاسبة معتمد ومستشار رواتب معتمد (Srf) ويتحدث العربية. نشرح لك بالعربية ضريبة القيمة المضافة (moms) وشهادة الضريبة F (F-skatt) والحسابات الختامية (bokslut) ورسائل مصلحة الضرائب (Skatteverket)، ونساعدك في الإقرارات التي تُقدَّم بالسويدية. نعمل رقميًا في كل السويد، ولدينا مكتبان في ترولهتان وميلرود.",
  },
  teaser: {
    sv: "All redovisning på arabiska, med en auktoriserad redovisningskonsult som förklarar varje steg.",
    en: "All your accounting in Arabic, with an authorized accounting consultant who explains every step.",
    ar: "كل أمور المحاسبة باللغة العربية، مع مستشار محاسبة معتمد يشرح لك كل خطوة.",
  },
  whoItsFor: {
    sv: [
      "Arabisktalande företagare med enskild firma, aktiebolag eller handelsbolag i Sverige",
      "Dig som får brev från Skatteverket eller Bolagsverket och vill förstå exakt vad de betyder",
      "Nya företagare som vill förstå moms, F-skatt och bokslut innan de skriver under något",
      "Familjeföretag där delägarna vill kunna följa ekonomin på arabiska",
    ],
    en: [
      "Arabic-speaking business owners in Sweden with a sole trader business, limited company or partnership",
      "Owners who receive letters from Skatteverket or Bolagsverket and want to know exactly what they mean",
      "New business owners who want to understand VAT, F-skatt and year-end accounts before they sign anything",
      "Family businesses where the co-owners want to follow the finances in Arabic",
    ],
    ar: [
      "أصحاب الأعمال الناطقون بالعربية في السويد، سواء كانت لديهم شركة فردية (enskild firma) أو شركة محدودة (aktiebolag, AB) أو شركة تضامن (handelsbolag, HB)",
      "من تصله رسائل من مصلحة الضرائب أو هيئة تسجيل الشركات (Bolagsverket) ويريد أن يفهم معناها بدقة",
      "أصحاب المشاريع الجدد الذين يريدون فهم ضريبة القيمة المضافة وشهادة الضريبة F والحسابات الختامية قبل أن يوقّعوا على أي شيء",
      "الشركات العائلية التي يريد الشركاء فيها متابعة الوضع المالي بالعربية",
    ],
  },
  whatsIncluded: {
    sv: [
      "Löpande bokföring, moms, lön, bokslut och deklaration med all kontakt på arabiska",
      "Genomgång på arabiska av brev och beslut från Skatteverket och Bolagsverket",
      "Förklaring av skattekontot: vad som har dragits, vad som ska betalas och när",
      "Deklarationer och blanketter som upprättas på svenska av en auktoriserad redovisningskonsult",
      "Hjälp att svara Skatteverket när du får ett förslag till beslut",
    ],
    en: [
      "Ongoing bookkeeping, VAT, payroll, year-end accounts and tax returns, with all contact in Arabic",
      "A walk-through in Arabic of letters and decisions from Skatteverket and Bolagsverket",
      "An explanation of your tax account (skattekonto): what has been charged, what is due and when",
      "Returns and forms prepared in Swedish by an authorized accounting consultant",
      "Help replying to Skatteverket when you receive a proposed decision (förslag till beslut)",
    ],
    ar: [
      "مسك الدفاتر (bokföring) وضريبة القيمة المضافة والرواتب والحسابات الختامية والإقرار الضريبي، مع تواصل كامل بالعربية",
      "شرح بالعربية للرسائل والقرارات الصادرة عن مصلحة الضرائب وهيئة تسجيل الشركات",
      "شرح الحساب الضريبي (skattekonto): ما الذي خُصم منه، وما المستحق، ومتى",
      "إقرارات ونماذج يُعدّها بالسويدية مستشار محاسبة معتمد",
      "المساعدة في الرد على مصلحة الضرائب عندما يصلك مقترح قرار (förslag till beslut)",
    ],
  },
  process: {
    sv: [
      "Du berättar på arabiska om företaget och vad du behöver hjälp med",
      "Vi går igenom dina papper och förklarar vilka skyldigheter företaget har och vilka datum som gäller",
      "Vi kommer överens om vad vi sköter och vad du gör själv, och hur underlagen når oss",
      "Vi tar fram deklarationerna på svenska och går igenom dem med dig på arabiska innan de lämnas in",
    ],
    en: [
      "You tell us about your business, in Arabic, and what you need help with",
      "We go through your papers and explain the company's obligations and the dates that apply",
      "We agree on what we handle and what you do yourself, and how documents reach us",
      "We prepare the returns in Swedish and go through them with you in Arabic before they are filed",
    ],
    ar: [
      "تحدّثنا بالعربية عن شركتك وعمّا تحتاج إليه",
      "نراجع أوراقك ونشرح لك التزامات شركتك والمواعيد التي تنطبق عليها",
      "نتفق على ما نتولاه نحن وما تقوم به أنت، وعلى طريقة إرسال المستندات إلينا",
      "نُعدّ الإقرارات بالسويدية ونراجعها معك بالعربية قبل تقديمها",
    ],
  },
  whatToPrepare: {
    sv: [
      "Organisationsnummer, eller personnummer om du har enskild firma",
      "De senaste breven från Skatteverket och Bolagsverket, som foto eller PDF",
      "Utdrag från skattekontot och företagets bankkonto",
      "Dina frågor, gärna skrivna på arabiska",
    ],
    en: [
      "Your organisationsnummer, or your personnummer if you run a sole trader business",
      "The latest letters from Skatteverket and Bolagsverket, as a photo or PDF",
      "Statements from your tax account and the business bank account",
      "Your questions, written in Arabic if that is easiest",
    ],
    ar: [
      "الرقم التنظيمي (organisationsnummer)، أو الرقم الشخصي (personnummer) إذا كانت لديك شركة فردية",
      "آخر الرسائل من مصلحة الضرائب وهيئة تسجيل الشركات، صورةً أو ملف PDF",
      "كشف من الحساب الضريبي وكشف حساب الشركة البنكي",
      "أسئلتك، مكتوبة بالعربية إن كان ذلك أسهل لك",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Arabisktalande redovisningskonsult: därför spelar språket roll",
      },
      {
        type: "paragraph",
        text: "Svenska skatteregler är detaljerade, och myndigheterna skriver på svenska. Den som inte läser svenska obehindrat kan lätt missa ett datum, betala fel belopp eller svara för sent på ett brev, och det kostar pengar i förseningsavgifter och ränta. Hos oss kan du ställa alla frågor på arabiska. Hadi Al Maani, auktoriserad redovisningskonsult och auktoriserad lönekonsult (Srf), talar arabiska och går igenom företagets ekonomi med dig på det språk du förstår bäst. Själva deklarationerna lämnas till Skatteverket och Bolagsverket på svenska, och dem hjälper vi dig med. Du vet vad som lämnas in i ditt namn innan det skickas.",
      },
      {
        type: "heading",
        level: 2,
        text: "Svenska brev och beslut som vi förklarar på arabiska",
      },
      {
        type: "paragraph",
        text: "Som företagare får du ett antal dokument som är lätta att missförstå. Det här är de vanligaste:",
      },
      {
        type: "list",
        items: [
          "Beslut om F-skatt och debiterad preliminärskatt: godkännandet för F-skatt är kostnadsfritt, och beslutet anger hur mycket preliminärskatt du ska betala varje månad.",
          "Skattekontot: ditt konto hos Skatteverket, där moms, preliminärskatt och arbetsgivaravgifter dras. Ett underskott som finns kvar efter förfallodagen ger hög kostnadsränta, som är basräntan plus 15 procentenheter.",
          "Förslag till beslut: innan Skatteverket beslutar om till exempel en förseningsavgift får du ett förslag som du kan svara på.",
          "Föreläggande: ett formellt krav att lämna en deklaration. Lämnas en moms- eller arbetsgivardeklaration efter föreläggande är förseningsavgiften 1 250 kronor i stället för 625 kronor (belopp för 2026).",
          "Brev från Bolagsverket: till exempel om förseningsavgift för årsredovisningen, eller om att aktiebolaget kan behöva en revisor.",
        ],
      },
      {
        type: "paragraph",
        text: "Skicka en bild eller PDF av brevet till oss. Vi förklarar på arabiska vad det är, vad du behöver göra och vilket datum som gäller, och vi hjälper dig att svara på svenska när ett svar behövs.",
      },
      {
        type: "heading",
        level: 2,
        text: "Regler och datum som ofta missförstås",
      },
      {
        type: "table",
        caption: "Regler och datum för små företag, 2026 och 2027",
        head: ["Vad", "Regel", "Gäller"],
        rows: [
          [
            "Kontanta in- och utbetalningar",
            "Bokförs senast påföljande arbetsdag",
            "2026 och 2027",
          ],
          [
            "Momsdeklaration per kvartal",
            "Deklarera och betala senast den 12:e i andra månaden efter kvartalet; för april–juni den 17 augusti",
            "2026 och 2027",
          ],
          [
            "Årsmoms, enskild firma utan EU-handel",
            "Senast 12 maj året efter beskattningsåret (för 2026: 12 maj 2027)",
            "2026 och 2027",
          ],
          [
            "Preliminärskatt med F-skatt",
            "Betalas varje månad, senast den 12:e (den 17:e i januari och augusti)",
            "2026 och 2027",
          ],
          [
            "Arbetsgivardeklaration",
            "Senast den 12:e månaden efter löneutbetalningen (17 augusti för juli, 17 januari för december), vid omsättning upp till 40 miljoner kronor",
            "2026 och 2027",
          ],
          [
            "För sen momsdeklaration",
            "Förseningsavgift 625 kronor, 1 250 kronor efter föreläggande",
            "2026",
          ],
          [
            "Arkivering",
            "Bokföringen sparas till och med sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades",
            "2026 och 2027",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Infaller ett datum för moms eller arbetsgivaravgifter på en lördag, söndag eller helgdag flyttas det till nästa vardag. Momsen ska finnas på Skatteverkets konto på förfallodagen, som är samma dag som deklarationen ska vara inlämnad.",
      },
      {
        type: "heading",
        level: 2,
        text: "Fyra vanliga missförstånd",
      },
      {
        type: "list",
        items: [
          "Privata kostnader blir inte företagets kostnader för att du betalar dem med företagets kort. I ett aktiebolag tillhör pengarna bolaget, och ägaren tar ut dem till exempel som lön eller utdelning. I en enskild firma är privata uttag inga kostnader.",
          "Kontant försäljning ska bokföras senast påföljande arbetsdag, även när beloppen är små. Det som saknas i bokföringen saknas också i momsdeklarationen.",
          "Momsen är inte företagets inkomst. Det du tar ut av kunderna ska betalas till Skatteverket, och pengarna ska finnas på skattekontot på förfallodagen. Det räcker inte att deklarationen är inlämnad.",
          "Preliminärskatten är en uppskattning. Blir vinsten mycket högre än beräknat ska du lämna en ny preliminär inkomstdeklaration; det krävs när skillnaden är omkring 30 procent, lägst ett prisbasbelopp (59 200 kronor för 2026).",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Exempel: momsen för ett kvartal",
      },
      {
        type: "paragraph",
        text: "Ett räkneexempel med påhittade siffror: en frisör har enskild firma och redovisar moms per kvartal. Under oktober–december 2026 säljer hon tjänster för 280 000 kronor exklusive moms. Med 25 procents moms betalar kunderna 350 000 kronor, varav 70 000 kronor är utgående moms. Inköpen under kvartalet innehåller 12 500 kronor i ingående moms. Att betala: 70 000 − 12 500 = 57 500 kronor, och både deklaration och betalning ska vara hos Skatteverket senast den 12 februari 2027. Av de 350 000 kronor som kom in på kontot är alltså 57 500 kronor inte hennes. Den som räknar dem som vinst har inte pengarna kvar när momsen ska betalas, och kommer deklarationen in för sent tillkommer förseningsavgift och ränta.",
      },
      {
        type: "heading",
        level: 2,
        text: "Alla våra tjänster på arabiska",
      },
      {
        type: "paragraph",
        text: "Vi är en svensk, auktoriserad redovisningsbyrå på arabiska, svenska och engelska, och det finns ingen särskild arabisk version av våra tjänster. Du får samma tjänster som alla kunder, med kontakten på arabiska. Det gäller [löpande bokföring](service:bookkeeping), [momsdeklaration](service:vat-reporting), [lön och arbetsgivardeklaration](service:payroll), [bokslut och årsredovisning](service:annual-closing), deklaration och hjälp att starta företag.",
      },
      {
        type: "heading",
        level: 2,
        text: "Så arbetar vi med dig",
      },
      {
        type: "paragraph",
        text: "Underlagen skickar du digitalt, och vi arbetar i Fortnox, vårt systerbolags program [Boknova](boknova:arabic) eller det program du redan använder. Du har kontakt med Hadi Al Maani på arabiska, svenska eller engelska, via telefon, video eller e-post, eller på kontoret i Trollhättan eller Mellerud. Vi tar emot kunder från hela Sverige. [Skriv till oss på arabiska](contact:arabic-speaking-accounting) och berätta vad du behöver hjälp med.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Arabic-speaking accountant in Sweden: why language matters",
      },
      {
        type: "paragraph",
        text: "Swedish tax rules are detailed, and the authorities write in Swedish. If you don't read Swedish with ease, it is easy to miss a date, pay the wrong amount or answer a letter too late, and that costs money in late-filing fees and interest. With us, you can ask every question in Arabic. Hadi Al Maani, an authorized accounting consultant and authorized payroll consultant (Srf), speaks Arabic and goes through your company's finances with you in the language you understand best. The returns themselves are filed with Skatteverket and Bolagsverket in Swedish, and we help you with them. You know what is being filed in your name before it is sent.",
      },
      {
        type: "heading",
        level: 2,
        text: "Swedish letters and decisions we explain in Arabic",
      },
      {
        type: "paragraph",
        text: "As a business owner you receive a number of documents that are easy to misread. These are the most common:",
      },
      {
        type: "list",
        items: [
          "The F-skatt decision and preliminary tax (debiterad preliminärskatt): approval for F-skatt is free, and the decision sets how much preliminary tax you pay each month.",
          "The tax account (skattekonto): your account with Skatteverket, where VAT, preliminary tax and employer contributions are charged. A deficit left after the due date carries high cost interest, which is the base rate (basränta) plus 15 percentage points.",
          "A proposed decision (förslag till beslut): before Skatteverket decides on, for example, a late-filing fee, it sends you a proposal that you can respond to.",
          "An order to file (föreläggande): a formal demand to submit a return. If a VAT or employer return is filed after such an order, the late-filing fee is 1,250 kronor instead of 625 kronor (2026 amounts).",
          "Letters from Bolagsverket: for example about a late fee for the annual report (årsredovisning), or because the limited company may need an auditor (revisor).",
        ],
      },
      {
        type: "paragraph",
        text: "Send us a photo or PDF of the letter. We explain in Arabic what it is, what you need to do and which date applies, and we help you reply in Swedish when a reply is needed.",
      },
      {
        type: "heading",
        level: 2,
        text: "Rules and dates that are often misunderstood",
      },
      {
        type: "table",
        caption: "Rules and dates for small businesses, 2026 and 2027",
        head: ["What", "Rule", "Applies"],
        rows: [
          [
            "Cash receipts and payments",
            "Booked by the next working day at the latest",
            "2026 and 2027",
          ],
          [
            "Quarterly VAT return (momsdeklaration)",
            "Filed and paid by the 12th of the second month after the quarter; 17 August for April–June",
            "2026 and 2027",
          ],
          [
            "Yearly VAT, sole trader without EU trade",
            "By 12 May the year after the tax year (for 2026: 12 May 2027)",
            "2026 and 2027",
          ],
          [
            "Preliminary tax with F-skatt",
            "Paid every month by the 12th (the 17th in January and August)",
            "2026 and 2027",
          ],
          [
            "Employer declaration (AGI)",
            "By the 12th of the month after the salary payment (17 August for July, 17 January for December), for turnover up to 40 million kronor",
            "2026 and 2027",
          ],
          [
            "Late VAT return",
            "Late-filing fee of 625 kronor, 1,250 kronor after an order to file",
            "2026",
          ],
          [
            "Keeping records",
            "Until the end of the seventh year after the calendar year in which the financial year ended",
            "2026 and 2027",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "If a VAT or employer contribution date falls on a Saturday, Sunday or public holiday, it moves to the next weekday. The VAT must be in Skatteverket's account on the due date, which is the same day the return is due.",
      },
      {
        type: "heading",
        level: 2,
        text: "Four common misunderstandings",
      },
      {
        type: "list",
        items: [
          "Private costs don't become business costs because you pay with the company card. In a limited company the money belongs to the company, and the owner takes it out as, for example, salary or dividends. In a sole trader business, private withdrawals are not costs.",
          "Cash sales must be booked by the next working day, even small amounts. Whatever is missing from the books is also missing from the VAT return.",
          "VAT is not the company's income. What you charge customers is paid to Skatteverket, and the money must be in the tax account on the due date. Filing the return is not enough.",
          "Preliminary tax is an estimate. If your profit is much higher than expected you must file a new preliminary income return; this is required when the difference is around 30 percent and at least one price base amount (prisbasbelopp), which is 59,200 kronor for 2026.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Example: one quarter's VAT",
      },
      {
        type: "paragraph",
        text: "An example with made-up figures: a hairdresser runs a sole trader business and reports VAT quarterly. In October–December 2026 she sells services for 280,000 kronor excluding VAT. At 25 percent, her customers pay 350,000 kronor, of which 70,000 kronor is output VAT (utgående moms). Her purchases in the quarter include 12,500 kronor of input VAT (ingående moms). Amount due: 70,000 − 12,500 = 57,500 kronor, and both the return and the payment must reach Skatteverket by 12 February 2027. So 57,500 kronor of the 350,000 kronor that came into her account is not hers. Anyone who counts it as profit won't have the money when the VAT is due, and a late return adds a late-filing fee and interest.",
      },
      {
        type: "heading",
        level: 2,
        text: "All our services are available in Arabic",
      },
      {
        type: "paragraph",
        text: "We are a Swedish, authorized accounting firm working in Arabic, Swedish and English, and there is no separate Arabic version of our services. You get the same services as every client, with the conversation in Arabic. That covers [bookkeeping](service:bookkeeping), [VAT returns](service:vat-reporting), [payroll and employer declarations](service:payroll), [year-end and annual accounts](service:annual-closing), income tax returns and help starting a company.",
      },
      {
        type: "heading",
        level: 2,
        text: "How we work with you",
      },
      {
        type: "paragraph",
        text: "You send documents digitally, and we work in Fortnox, our sister company's software [Boknova](boknova:arabic) or the program you already use. You talk to Hadi Al Maani in Arabic, Swedish or English, by phone, video or email, or at our office in Trollhättan or Mellerud. We take on clients from all over Sweden. [Write to us in Arabic](contact:arabic-speaking-accounting) and tell us what you need help with.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "محاسب عربي في السويد: لماذا تهمّ اللغة؟",
      },
      {
        type: "paragraph",
        text: "قوانين الضرائب في السويد مفصّلة، والجهات الرسمية تكتب بالسويدية. ومن لا يقرأ السويدية بسهولة قد يفوته موعد، أو يدفع مبلغًا خاطئًا، أو يتأخر في الرد على رسالة، وهذا يكلّفه رسوم تأخير (förseningsavgift) وفوائد. معنا تستطيع أن تسأل عن كل شيء بالعربية. هادي المعاني مستشار محاسبة معتمد ومستشار رواتب معتمد (Srf)، يتحدث العربية، ويراجع معك الوضع المالي لشركتك باللغة التي تفهمها أفضل. أما الإقرارات نفسها فتُقدَّم إلى مصلحة الضرائب (Skatteverket) وهيئة تسجيل الشركات (Bolagsverket) باللغة السويدية، ونحن نساعدك في إعدادها، فتعرف ما يُقدَّم باسمك قبل إرساله.",
      },
      {
        type: "heading",
        level: 2,
        text: "رسائل وقرارات سويدية نشرحها لك بالعربية",
      },
      {
        type: "paragraph",
        text: "تصل إلى صاحب الشركة مستندات كثيرة يسهل أن يُساء فهمها. وهذه أكثرها شيوعًا:",
      },
      {
        type: "list",
        items: [
          "قرار شهادة الضريبة F (F-skatt) والضريبة المسبقة (debiterad preliminärskatt): الحصول على شهادة F مجاني، ويحدد القرار مبلغ الضريبة المسبقة الذي تدفعه كل شهر.",
          "الحساب الضريبي (skattekonto): حسابك لدى مصلحة الضرائب، تُخصم منه ضريبة القيمة المضافة (moms) والضريبة المسبقة ورسوم صاحب العمل (arbetsgivaravgifter). وأي عجز يبقى بعد تاريخ الاستحقاق تُحسب عليه فائدة مرتفعة تساوي سعر الفائدة الأساسي (basränta) مضافًا إليه 15 نقطة مئوية.",
          "مقترح قرار (förslag till beslut): قبل أن تقرر مصلحة الضرائب فرض رسوم تأخير مثلًا، ترسل إليك مقترحًا يمكنك الرد عليه.",
          "أمر رسمي بتقديم الإقرار (föreläggande): إذا قُدِّم إقرار ضريبة القيمة المضافة أو إقرار صاحب العمل بعد هذا الأمر، تصبح رسوم التأخير 1 250 كرونة بدلًا من 625 كرونة (مبالغ 2026).",
          "رسائل هيئة تسجيل الشركات: مثلًا بشأن رسوم التأخير في تقديم التقرير السنوي (årsredovisning)، أو لأن الشركة المحدودة قد تحتاج إلى مدقق حسابات (revisor).",
        ],
      },
      {
        type: "paragraph",
        text: "أرسل لنا صورة الرسالة أو نسخة PDF منها. نشرح لك بالعربية ما هي، وما المطلوب منك، وما الموعد الذي يجب الالتزام به، ونساعدك في الرد بالسويدية عندما يلزم الرد.",
      },
      {
        type: "heading",
        level: 2,
        text: "قواعد ومواعيد يكثر فيها سوء الفهم",
      },
      {
        type: "table",
        caption: "قواعد ومواعيد للشركات الصغيرة، 2026 و2027",
        head: ["الموضوع", "القاعدة", "السنة"],
        rows: [
          [
            "المقبوضات والمدفوعات النقدية",
            "تُسجَّل في الدفاتر في موعد أقصاه يوم العمل التالي",
            "2026 و2027",
          ],
          [
            "إقرار ضريبة القيمة المضافة (momsdeklaration) كل ربع سنة",
            "التقديم والدفع في موعد أقصاه يوم 12 من الشهر الثاني بعد نهاية الربع، و17 أغسطس عن الربع أبريل–يونيو",
            "2026 و2027",
          ],
          [
            "ضريبة القيمة المضافة السنوية لشركة فردية دون تجارة مع الاتحاد الأوروبي",
            "في موعد أقصاه 12 مايو من السنة التالية (عن سنة 2026: 12 مايو 2027)",
            "2026 و2027",
          ],
          [
            "الضريبة المسبقة مع شهادة F",
            "تُدفع كل شهر في موعد أقصاه يوم 12 (يوم 17 في يناير وأغسطس)",
            "2026 و2027",
          ],
          [
            "إقرار صاحب العمل (arbetsgivardeklaration / AGI)",
            "في موعد أقصاه يوم 12 من الشهر التالي لصرف الرواتب (17 أغسطس عن يوليو، و17 يناير عن ديسمبر)، إذا كانت المبيعات لا تتجاوز 40 مليون كرونة",
            "2026 و2027",
          ],
          [
            "التأخر في إقرار ضريبة القيمة المضافة",
            "رسوم تأخير 625 كرونة، و1 250 كرونة بعد الأمر الرسمي بالتقديم",
            "2026",
          ],
          [
            "حفظ السجلات المحاسبية",
            "حتى نهاية السنة السابعة بعد انتهاء السنة الميلادية التي انتهت فيها السنة المالية (räkenskapsår)",
            "2026 و2027",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "إذا وقع موعد ضريبة القيمة المضافة أو رسوم صاحب العمل في يوم سبت أو أحد أو عطلة رسمية، ينتقل إلى يوم العمل التالي. ويجب أن يكون مبلغ الضريبة في حساب مصلحة الضرائب في تاريخ الاستحقاق، وهو اليوم نفسه الذي يجب أن يُقدَّم فيه الإقرار.",
      },
      {
        type: "heading",
        level: 2,
        text: "أربعة أخطاء شائعة في الفهم",
      },
      {
        type: "list",
        items: [
          "المصاريف الشخصية لا تصبح مصاريف للشركة لمجرد دفعها ببطاقة الشركة. في الشركة المحدودة المال ملك للشركة، ويسحبه المالك مثلًا في صورة راتب أو توزيع أرباح (utdelning). وفي الشركة الفردية لا تُعد المسحوبات الشخصية مصروفات.",
          "المبيعات النقدية تُسجَّل في الدفاتر في موعد أقصاه يوم العمل التالي، حتى لو كانت المبالغ صغيرة. وما يغيب عن الدفاتر يغيب أيضًا عن إقرار ضريبة القيمة المضافة.",
          "ضريبة القيمة المضافة ليست دخلًا للشركة. ما تأخذه من الزبائن يُدفع لمصلحة الضرائب، ويجب أن يكون المال في الحساب الضريبي في تاريخ الاستحقاق. ولا يكفي تقديم الإقرار وحده.",
          "الضريبة المسبقة تقدير فقط. إذا جاء الربح أعلى بكثير من المتوقع فعليك تقديم إقرار مسبق جديد، وهذا واجب عندما يبلغ الفرق نحو 30 في المئة، وبحد أدنى مبلغ أساس الأسعار (prisbasbelopp)، أي 59 200 كرونة لعام 2026.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "مثال: ضريبة القيمة المضافة عن ربع سنة",
      },
      {
        type: "paragraph",
        text: "مثال بأرقام افتراضية: حلّاقة لديها شركة فردية وتقدّم إقرار ضريبة القيمة المضافة كل ربع سنة. في الفترة من أكتوبر إلى ديسمبر 2026 باعت خدمات بمبلغ 280 000 كرونة دون الضريبة. وبنسبة 25 في المئة يدفع زبائنها 350 000 كرونة، منها 70 000 كرونة ضريبة مبيعات (utgående moms). وفي مشترياتها خلال الربع نفسه 12 500 كرونة ضريبة مشتريات (ingående moms). المبلغ المستحق: 70 000 − 12 500 = 57 500 كرونة، ويجب أن يصل الإقرار والدفع إلى مصلحة الضرائب في موعد أقصاه 12 فبراير 2027. أي أن 57 500 كرونة من أصل 350 000 كرونة دخلت حسابها ليست مالها. ومن يحسبها ربحًا لا يجدها عند موعد الدفع، وإذا تأخر الإقرار أُضيفت رسوم التأخير والفوائد.",
      },
      {
        type: "heading",
        level: 2,
        text: "كل خدماتنا متاحة بالعربية",
      },
      {
        type: "paragraph",
        text: "يبحث كثيرون عن مكتب محاسبة عربي في السويد، ونحن مكتب سويدي معتمد يعمل بالعربية والسويدية والإنجليزية. ولا توجد نسخة عربية خاصة من خدماتنا، بل تحصل على الخدمات نفسها التي يحصل عليها كل عملائنا، والتواصل بالعربية. ويشمل ذلك [مسك الدفاتر](service:bookkeeping)، و[إقرار ضريبة القيمة المضافة](service:vat-reporting)، و[الرواتب وإقرار صاحب العمل](service:payroll)، و[الحسابات الختامية والتقرير السنوي](service:annual-closing)، والإقرار الضريبي (deklaration)، والمساعدة في تأسيس شركة.",
      },
      {
        type: "heading",
        level: 2,
        text: "كيف نعمل معك",
      },
      {
        type: "paragraph",
        text: "ترسل مستنداتك إلكترونيًا، ونعمل على Fortnox أو على برنامج [Boknova](boknova:arabic) من شركتنا الشقيقة أو على البرنامج الذي تستخدمه حاليًا. تتواصل مع هادي المعاني بالعربية أو السويدية أو الإنجليزية، عبر الهاتف أو الفيديو أو البريد الإلكتروني، أو في مكتبنا في ترولهتان أو ميلرود. ونستقبل العملاء من كل أنحاء السويد. [راسلنا بالعربية](contact:arabic-speaking-accounting) وأخبرنا بما تحتاج إليه.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-arabic-scope",
    "faq-arabic-accountant",
    "faq-arabic-filings",
    "faq-arabic-letter",
    "faq-arabic-fskatt",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Skatteverket: Deklarera moms",
      url: "https://www.skatteverket.se/foretag/moms/deklareramoms.4.7459477810df5bccdd480006935.html",
    },
    {
      label: "Skatteverket: När ska jag deklarera moms?",
      url: "https://www.skatteverket.se/foretag/moms/deklareramoms/narskajagdeklareramoms.4.6d02084411db6e252fe80008988.html",
    },
    {
      label: "Skatteverket: Preliminärskatt för företag och föreningar",
      url: "https://www.skatteverket.se/foretag/skatterochavdrag/skattekontobetalaochfatillbaka/preliminarskattforforetagochforeningar.4.233f91f71260075abe8800010616.html",
    },
    {
      label: "Skatteverket: När ska jag lämna arbetsgivardeklaration?",
      url: "https://www.skatteverket.se/foretag/arbetsgivare/lamnaarbetsgivardeklaration/narskajaglamnaarbetsgivardeklaration.4.361dc8c15312eff6fd13c11.html",
    },
    {
      label: "Riksdagen: Bokföringslag (1999:1078)",
      url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/",
    },
  ],
};

export const arabicSpeakingAccountingFaqs: Faq[] = [
  {
    id: "faq-arabic-scope",
    scope: { serviceKey: "arabic-speaking-accounting" },
    question: {
      sv: "Vilka tjänster kan jag få på arabiska?",
      en: "Which services can I get in Arabic?",
      ar: "ما الخدمات التي يمكنني الحصول عليها باللغة العربية؟",
    },
    answer: {
      sv: "Alla våra redovisningstjänster går att få på arabiska: löpande bokföring, momsdeklaration, lön och arbetsgivardeklaration, bokslut och årsredovisning, deklaration, hjälp att starta företag och ekonomisk rådgivning. Du pratar med oss på arabiska, och vi förklarar varje steg. Deklarationer och blanketter till Skatteverket och Bolagsverket lämnas på svenska, och dem tar en auktoriserad redovisningskonsult fram.",
      en: "All our accounting services are available in Arabic: bookkeeping, VAT returns, payroll and employer declarations, year-end and annual accounts, income tax returns, help starting a company and financial advice. You talk to us in Arabic, and we explain every step. Returns and forms for Skatteverket and Bolagsverket are filed in Swedish, and an authorized accounting consultant prepares them.",
      ar: "كل خدماتنا المحاسبية متاحة بالعربية: مسك الدفاتر (bokföring)، وإقرار ضريبة القيمة المضافة (momsdeklaration)، والرواتب وإقرار صاحب العمل، والحسابات الختامية (bokslut) والتقرير السنوي (årsredovisning)، والإقرار الضريبي (deklaration)، والمساعدة في تأسيس شركة، والاستشارات المالية. نتحدث معك بالعربية ونشرح كل خطوة. أما الإقرارات والنماذج المقدَّمة إلى مصلحة الضرائب (Skatteverket) وهيئة تسجيل الشركات (Bolagsverket) فتكون بالسويدية، ويتولى إعدادها مستشار محاسبة معتمد.",
    },
  },
  {
    id: "faq-arabic-accountant",
    scope: { serviceKey: "arabic-speaking-accounting" },
    question: {
      sv: "Var hittar jag en arabisktalande redovisningskonsult i Sverige?",
      en: "Where can I find an Arabic-speaking accountant in Sweden?",
      ar: "أين أجد محاسبًا عربيًا في السويد؟",
    },
    answer: {
      sv: "Hos Economy Codes AB, som är en Srf Auktoriserad Redovisningsbyrå. Hadi Al Maani talar arabiska och är auktoriserad redovisningskonsult och auktoriserad lönekonsult (Srf). Vi har kontor i Trollhättan och Mellerud och arbetar digitalt med företag i hela Sverige, så du behöver inte bo nära oss. Underlagen skickar du digitalt, och vi ses via telefon eller video.",
      en: "At Economy Codes AB, an Srf-authorized accounting firm. Hadi Al Maani speaks Arabic and is an authorized accounting consultant and authorized payroll consultant (Srf). We have offices in Trollhättan and Mellerud and work digitally with businesses all over Sweden, so you don't need to live nearby. You send documents digitally, and we meet by phone or video.",
      ar: "لدى Economy Codes AB، وهو مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna. هادي المعاني يتحدث العربية، وهو مستشار محاسبة معتمد ومستشار رواتب معتمد (Srf). لدينا مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud)، ونعمل رقميًا مع الشركات في كل أنحاء السويد، فلا يلزم أن تسكن قريبًا منا. ترسل مستنداتك إلكترونيًا، ونلتقي عبر الهاتف أو الفيديو.",
    },
  },
  {
    id: "faq-arabic-filings",
    scope: { serviceKey: "arabic-speaking-accounting" },
    question: {
      sv: "Lämnas mina deklarationer in på arabiska?",
      en: "Are my tax returns filed in Arabic?",
      ar: "هل تُقدَّم إقراراتي الضريبية باللغة العربية؟",
    },
    answer: {
      sv: "Nej. Momsdeklaration, arbetsgivardeklaration, inkomstdeklaration och årsredovisning lämnas till Skatteverket och Bolagsverket på svenska. Det vi gör på arabiska är allt runt omkring: vi går igenom underlagen med dig, förklarar vad siffrorna och datumen betyder och visar vad som lämnas in i ditt namn innan det skickas. Du skriver under först när du förstår innehållet.",
      en: "No. VAT returns, employer declarations, income tax returns and annual reports are filed with Skatteverket and Bolagsverket in Swedish. What we do in Arabic is everything around them: we go through the documents with you, explain what the figures and dates mean, and show you what will be filed in your name before it is sent. You sign only once you understand the content.",
      ar: "لا. إقرار ضريبة القيمة المضافة وإقرار صاحب العمل والإقرار الضريبي السنوي والتقرير السنوي تُقدَّم كلها إلى مصلحة الضرائب وهيئة تسجيل الشركات باللغة السويدية. أما ما نقوم به بالعربية فهو كل ما حول ذلك: نراجع المستندات معك، ونشرح معنى الأرقام والمواعيد، ونريك ما سيُقدَّم باسمك قبل إرساله، فلا توقّع إلا بعد أن تفهم المحتوى.",
    },
  },
  {
    id: "faq-arabic-letter",
    scope: { serviceKey: "arabic-speaking-accounting" },
    question: {
      sv: "Jag har fått ett brev från Skatteverket som jag inte förstår. Vad ska jag göra?",
      en: "I got a letter from Skatteverket that I don't understand. What should I do?",
      ar: "وصلتني رسالة من مصلحة الضرائب ولا أفهمها. ماذا أفعل؟",
    },
    answer: {
      sv: "Lägg inte brevet åt sidan, eftersom många brev har ett datum att svara inom. Skicka en bild eller PDF till oss, så förklarar vi på arabiska vad det gäller. Ofta är det ett förslag till beslut, som du kan svara på innan Skatteverket beslutar. En för sent inlämnad momsdeklaration ger normalt en förseningsavgift på 625 kronor (2026), och 1 250 kronor om den lämnas efter ett föreläggande.",
      en: "Don't put the letter aside, because many letters set a date to reply by. Send us a photo or PDF and we will explain in Arabic what it is about. Often it is a proposed decision (förslag till beslut) that you can respond to before Skatteverket decides. A late VAT return normally means a late-filing fee of 625 kronor (2026), or 1,250 kronor if it is filed after an order to file (föreläggande).",
      ar: "لا تضع الرسالة جانبًا، فكثير من الرسائل يحدد موعدًا للرد. أرسل لنا صورة أو ملف PDF، ونشرح لك بالعربية مضمونها. وكثيرًا ما تكون مقترح قرار (förslag till beslut) يمكنك الرد عليه قبل أن تتخذ مصلحة الضرائب قرارها. والتأخر في تقديم إقرار ضريبة القيمة المضافة يؤدي عادةً إلى رسوم تأخير (förseningsavgift) قدرها 625 كرونة (2026)، و1 250 كرونة إذا قُدِّم الإقرار بعد أمر رسمي بالتقديم (föreläggande).",
    },
  },
  {
    id: "faq-arabic-fskatt",
    scope: { serviceKey: "arabic-speaking-accounting" },
    question: {
      sv: "Vad är F-skatt och vad kostar det?",
      en: "What is F-skatt and what does it cost?",
      ar: "ما هي شهادة الضريبة F وكم تكلّف؟",
    },
    answer: {
      sv: "F-skatt är ett godkännande från Skatteverket som visar att du som företagare själv betalar din skatt. Ansökan är kostnadsfri och görs i tjänsten för företagsregistrering på verksamt.se, och Skatteverket kan behöva upp till sex veckor. Med F-skatt betalar du preliminärskatt varje månad, senast den 12:e och den 17:e i januari och augusti, utifrån en preliminär inkomstdeklaration där du uppskattar resultatet.",
      en: "F-skatt is an approval from Skatteverket showing that you, as a business owner, pay your own tax. The application is free and is made in the company registration service on verksamt.se; Skatteverket can take up to six weeks. With F-skatt you pay preliminary tax every month, by the 12th and by the 17th in January and August, based on a preliminary income return in which you estimate your profit.",
      ar: "شهادة الضريبة F (F-skatt) موافقة من مصلحة الضرائب تعني أنك تدفع ضريبتك بنفسك بصفتك صاحب عمل. الطلب نفسه مجاني، ويُقدَّم عبر خدمة تسجيل الشركات على موقع verksamt.se، وقد تستغرق معالجته لدى مصلحة الضرائب حتى ستة أسابيع. ومع شهادة F تدفع ضريبة مسبقة (preliminärskatt) كل شهر في موعد أقصاه يوم 12، ويوم 17 في يناير وأغسطس، بناءً على إقرار مسبق تقدّر فيه أرباحك.",
    },
  },
];
