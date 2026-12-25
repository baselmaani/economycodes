import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const associationFormation: Service = {
  key: "association-formation",
  order: 5,
  slug: {
    sv: "starta-forening",
    en: "start-an-association-in-sweden",
    ar: "تأسيس-جمعية-في-السويد",
  },
  name: {
    sv: "Bildande av föreningar",
    en: "Forming associations",
    ar: "تأسيس الجمعيات",
  },
  summary: {
    sv: "Vi hjälper er att starta förening i Sverige: bilda ideell förening med stadgar, konstituerande möte och organisationsnummer från Skatteverket, eller starta ekonomisk förening med registrering hos Bolagsverket. Economy Codes AB är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud. Vi hjälper föreningar i hela Sverige digitalt, på svenska, engelska och arabiska, även med bokföring och årsredovisning.",
    en: "We help you start an association in Sweden: forming a non-profit association (ideell förening) with statutes, a founding meeting and an organisation number from Skatteverket, or starting an economic association (ekonomisk förening) registered with Bolagsverket. Economy Codes AB is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud, helping associations across Sweden digitally in English, Swedish and Arabic.",
    ar: "نساعدكم على تأسيس جمعية في السويد: جمعية غير ربحية (ideell förening) بنظام أساسي واجتماع تأسيسي ورقم تنظيمي (organisationsnummer) من مصلحة الضرائب (Skatteverket)، أو جمعية اقتصادية (ekonomisk förening) مسجّلة لدى هيئة تسجيل الشركات (Bolagsverket). Economy Codes AB مكتب محاسبة معتمد من Srf، له مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud)، ويخدم الجمعيات في كل السويد رقميًا بالعربية والسويدية والإنجليزية.",
  },
  teaser: {
    sv: "Bilda ideell eller ekonomisk förening: stadgar, protokoll, organisationsnummer och registrering.",
    en: "Form a non-profit or economic association: statutes, minutes, organisation number and registration.",
    ar: "أسّسوا جمعيتكم غير الربحية أو الاقتصادية: النظام الأساسي والمحضر والرقم التنظيمي والتسجيل.",
  },
  whoItsFor: {
    sv: [
      "Grupper som vill bilda en ideell förening, till exempel inom kultur, idrott eller ett bostadsområde",
      "Medlemmar som vill driva verksamhet tillsammans i en ekonomisk förening",
      "Föreningar som behöver organisationsnummer, F-skatt eller momsregistrering",
      "Styrelser som vill ha hjälp med bokföring och årsredovisning",
      "Föreningar där medlemmarna hellre arbetar på arabiska eller engelska",
    ],
    en: [
      "Groups forming a non-profit association, for example for culture, sport or a neighbourhood",
      "Members who want to run a business together in an economic association",
      "Associations that need an organisation number, F-skatt or VAT registration",
      "Boards that want help with bookkeeping and annual reports",
      "Associations whose members prefer to work in English or Arabic",
    ],
    ar: [
      "مجموعات تريد تأسيس جمعية غير ربحية، مثلًا في الثقافة أو الرياضة أو الحي السكني",
      "أعضاء يريدون إدارة نشاط مشترك في جمعية اقتصادية",
      "جمعيات تحتاج إلى رقم تنظيمي أو شهادة الضريبة F أو تسجيل في ضريبة القيمة المضافة",
      "مجالس إدارة تريد مساعدة في مسك الدفاتر والتقرير السنوي",
      "جمعيات يفضّل أعضاؤها التعامل بالعربية أو الإنجليزية",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av vilken föreningsform som passar er verksamhet",
      "Hjälp med stadgar som anger namn, ändamål och hur beslut fattas",
      "Underlag till det konstituerande mötet och ett protokoll som visar vald styrelse",
      "Ansökan om organisationsnummer (SKV 8400) och vid behov F-skatt och moms (SKV 4620)",
      "Anmälan till Bolagsverket för ekonomisk förening eller näringsdrivande ideell förening",
      "Bokföring och årsredovisning när föreningen är igång",
    ],
    en: [
      "A review of which association form suits your activities",
      "Help with statutes that set out the name, purpose and how decisions are made",
      "Documents for the founding meeting and minutes showing the elected board",
      "The application for an organisation number (SKV 8400) and, if needed, F-skatt and VAT (SKV 4620)",
      "Registration with Bolagsverket for an economic association or a non-profit that runs a business",
      "Bookkeeping and annual reports once the association is running",
    ],
    ar: [
      "مراجعة شكل الجمعية الأنسب لنشاطكم",
      "المساعدة في نظام أساسي يحدد الاسم والغرض وطريقة اتخاذ القرارات",
      "مستندات الاجتماع التأسيسي ومحضر يبيّن مجلس الإدارة المنتخب",
      "طلب الرقم التنظيمي (SKV 8400)، وعند الحاجة شهادة الضريبة F وضريبة القيمة المضافة (SKV 4620)",
      "التسجيل لدى هيئة تسجيل الشركات للجمعية الاقتصادية أو للجمعية غير الربحية التي تمارس نشاطًا تجاريًا",
      "مسك الدفاتر والتقرير السنوي بعد بدء نشاط الجمعية",
    ],
  },
  process: {
    sv: [
      "Vi går igenom föreningens syfte, medlemmar och planerade verksamhet",
      "Vi väljer föreningsform och tar fram förslag till stadgar",
      "Ni håller det konstituerande mötet, antar stadgarna och väljer styrelse",
      "Vi skickar ansökan till Skatteverket och vid behov anmälan till Bolagsverket",
      "Vi lägger upp bokföringen och planerar för årsmöte och bokslut",
    ],
    en: [
      "We go through the association's purpose, members and planned activities",
      "We choose the association form and draft the statutes",
      "You hold the founding meeting, adopt the statutes and elect the board",
      "We send the application to Skatteverket and, where needed, register with Bolagsverket",
      "We set up the bookkeeping and plan for the annual meeting and year-end accounts",
    ],
    ar: [
      "نراجع غرض الجمعية وأعضاءها ونشاطها المخطط",
      "نختار شكل الجمعية ونعدّ مسودة النظام الأساسي",
      "تعقدون الاجتماع التأسيسي، وتعتمدون النظام الأساسي، وتنتخبون مجلس الإدارة",
      "نرسل الطلب إلى مصلحة الضرائب، ونسجّل لدى هيئة تسجيل الشركات عند الحاجة",
      "نجهّز مسك الدفاتر ونخطط للاجتماع السنوي والحسابات الختامية",
    ],
  },
  whatToPrepare: {
    sv: [
      "Namn på minst tre personer som bildar föreningen",
      "Föreningens tänkta namn och ändamål",
      "Vilka som ska sitta i styrelsen",
      "En beskrivning av verksamheten, och om den innehåller näringsverksamhet",
      "Befintliga stadgar och protokoll, om föreningen redan finns",
    ],
    en: [
      "The names of at least three founders",
      "The association's intended name and purpose",
      "Who will sit on the board",
      "A description of the activities, including any business activity",
      "Existing statutes and minutes, if the association already exists",
    ],
    ar: [
      "أسماء ثلاثة مؤسسين على الأقل",
      "الاسم المقترح للجمعية وغرضها",
      "أسماء أعضاء مجلس الإدارة",
      "وصف للنشاط، وهل يتضمن نشاطًا تجاريًا",
      "النظام الأساسي والمحاضر الحالية، إن كانت الجمعية قائمة",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Starta förening: ideell eller ekonomisk",
      },
      {
        type: "paragraph",
        text: "Den första frågan är vilken föreningsform ni behöver. En ideell förening samlar människor kring ett gemensamt intresse, som kultur, idrott eller ett bostadsområde, och behöver inte registreras hos någon myndighet. En ekonomisk förening driver verksamhet tillsammans med sina medlemmar och ska registreras hos Bolagsverket. Vi hjälper er att bilda föreningen rätt från början, med stadgar, protokoll och de ansökningar som behövs.",
      },
      {
        type: "heading",
        level: 2,
        text: "Så bildar ni en ideell förening",
      },
      {
        type: "paragraph",
        text: "Ni måste vara minst tre personer. På det första mötet, det konstituerande mötet, antar ni stadgar och väljer en styrelse. Protokollet från mötet skrivs under av minst två personer. Stadgarna ska åtminstone ange föreningens namn, ändamål och hur beslut fattas, bland annat hur styrelsen är sammansatt och väljs.",
      },
      {
        type: "paragraph",
        text: "Vill föreningen ha ett organisationsnummer ansöker ni hos Skatteverket på blankett SKV 8400. Ansökan skickas per post tillsammans med kopior av stadgarna och protokollet som visar den aktuella styrelsen. Numret är kostnadsfritt, och ett organisationsnummerbevis kan beställas för 255 kr. F-skatt, moms och arbetsgivarregistrering söks på blankett SKV 4620 först när numret är tilldelat. Bolagsverket registrerar en ideell förening bara om den driver näringsverksamhet och vill skydda sitt namn i länet. Avgiften är då 2 100 kr.",
      },
      { type: "heading", level: 2, text: "Krav och avgifter 2026" },
      {
        type: "table",
        caption:
          "Ideell och ekonomisk förening: krav och avgifter som gäller 2026",
        head: ["Fråga", "Ideell förening", "Ekonomisk förening"],
        rows: [
          [
            "Minsta antal",
            "3 personer",
            "3 medlemmar som inte är investerande medlemmar",
          ],
          [
            "Styrelse och revisor",
            "Styrelsen väljs på det konstituerande mötet",
            "Styrelse på minst 3 personer och en revisor",
          ],
          [
            "Registrering",
            "Organisationsnummer hos Skatteverket (SKV 8400); Bolagsverket bara vid näringsverksamhet",
            "Bolagsverket, senast sex månader efter beslutet att bilda föreningen",
          ],
          [
            "Avgift",
            "Organisationsnumret är kostnadsfritt; 2 100 kr hos Bolagsverket vid näringsverksamhet",
            "1 900 kr i e-tjänsten, 2 200 kr på blankett",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Ekonomisk förening: årsredovisning till Bolagsverket",
      },
      {
        type: "paragraph",
        text: "För räkenskapsår som börjar 1 januari 2025 eller senare ska en ekonomisk förening skicka in sin årsredovisning och revisionsberättelse till Bolagsverket. Inlämningen görs på papper, även för räkenskapsåret 2026, alltså de årsredovisningar som lämnas in under 2027. Kommer handlingarna in för sent tar Bolagsverket ut förseningsavgifter på samma nivå som för privata aktiebolag.",
      },
      {
        type: "heading",
        level: 2,
        text: "Exempel: två föreningar startar",
      },
      {
        type: "paragraph",
        text: "Fem grannar bildar en ideell kulturförening. På det konstituerande mötet antar de stadgar och väljer en styrelse på tre personer, och två av dem skriver under protokollet. De skickar SKV 8400 med stadgar och protokoll till Skatteverket och får organisationsnumret utan kostnad. När föreningen senare öppnar ett kafé och vill skydda namnet i länet registrerar den sig hos Bolagsverket. Kostnaden till myndigheterna blir 0 + 2 100 = 2 100 kr.",
      },
      {
        type: "paragraph",
        text: "Fyra hantverkare bildar en ekonomisk förening för att sälja sina produkter tillsammans. De väljer en styrelse på tre personer och en revisor och registrerar föreningen i e-tjänsten för 1 900 kr, 300 kr mindre än på blankett. Lämnas årsredovisningen in en dag för sent blir avgiften 7 500 kr. Dröjer den ännu längre kan ytterligare 7 500 kr och 15 000 kr tas ut, totalt 7 500 + 7 500 + 15 000 = 30 000 kr.",
      },
      { type: "heading", level: 2, text: "Vanliga misstag" },
      {
        type: "list",
        items: [
          "Att vara färre än tre personer när föreningen bildas.",
          "Stadgar som saknar regler om hur beslut fattas och hur styrelsen väljs.",
          "Att skicka SKV 8400 utan stadgar och protokoll, eller med ett protokoll som inte visar den nuvarande styrelsen.",
          "Att söka F-skatt eller momsregistrering innan organisationsnumret är tilldelat.",
          "Att missa fristen på sex månader för att anmäla en ekonomisk förening till Bolagsverket.",
        ],
      },
      { type: "heading", level: 2, text: "Så arbetar vi med er" },
      {
        type: "paragraph",
        text: "Vi tar emot underlag digitalt från föreningar i hela Sverige och har kontor i Trollhättan och Mellerud. Ni pratar med Hadi Al Maani, Srf-auktoriserad redovisningskonsult och lönekonsult, på svenska, engelska eller arabiska. När föreningen är igång kan vi sköta [bokföringen](service:bookkeeping), [lönerna](service:payroll) om ni anställer och [bokslut och årsredovisning](service:annual-closing), i Fortnox, vårt systerbolags program [Boknova](boknova:software) eller det ni redan använder. [Kontakta oss om att starta förening](contact:association-formation).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Starting an association in Sweden: non-profit or economic",
      },
      {
        type: "paragraph",
        text: "The first question is which form you need. A non-profit association (ideell förening) brings people together around a shared interest, such as culture, sport or a neighbourhood, and does not have to register with any authority. An economic association (ekonomisk förening) runs a business together with its members and must register with Bolagsverket. We help you form the association correctly from the start, with statutes, minutes and the applications you need.",
      },
      {
        type: "heading",
        level: 2,
        text: "How to form a non-profit association",
      },
      {
        type: "paragraph",
        text: "You need at least three people. At the first meeting, the founding meeting, you adopt statutes and elect a board. The minutes are signed by at least two people. The statutes must at least state the association's name, its purpose and how decisions are made, including how the board is composed and elected.",
      },
      {
        type: "paragraph",
        text: "If the association wants an organisation number, you apply to Skatteverket on form SKV 8400. The application goes by post with copies of the statutes and the minutes showing the current board. The number is free, and a certificate of the number can be ordered for SEK 255. F-skatt, VAT and employer registration are applied for on form SKV 4620 once the number has been assigned. Bolagsverket only registers a non-profit association that runs a business and wants to protect its name in the county. The fee is then SEK 2,100.",
      },
      { type: "heading", level: 2, text: "Requirements and fees in 2026" },
      {
        type: "table",
        caption:
          "Non-profit and economic associations: requirements and fees in 2026",
        head: ["Question", "Non-profit association", "Economic association"],
        rows: [
          [
            "Minimum number",
            "3 people",
            "3 members who are not investing members",
          ],
          [
            "Board and auditor",
            "The board is elected at the founding meeting",
            "A board of at least 3 people and an auditor",
          ],
          [
            "Registration",
            "Organisation number from Skatteverket (SKV 8400); Bolagsverket only if it runs a business",
            "Bolagsverket, within six months of the decision to form the association",
          ],
          [
            "Fee",
            "The organisation number is free; SEK 2,100 at Bolagsverket if it runs a business",
            "SEK 1,900 via the e-service, SEK 2,200 on paper",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Economic associations: annual reports to Bolagsverket",
      },
      {
        type: "paragraph",
        text: "For financial years beginning on or after 1 January 2025, an economic association must send its annual report and audit report to Bolagsverket. Filing is on paper, including for the 2026 financial year, meaning reports filed during 2027. If the documents arrive late, Bolagsverket charges late filing fees at the same level as for private limited companies.",
      },
      {
        type: "heading",
        level: 2,
        text: "Example: two associations get started",
      },
      {
        type: "paragraph",
        text: "Five neighbours form a non-profit cultural association. At the founding meeting they adopt statutes and elect a board of three, and two of them sign the minutes. They send SKV 8400 with the statutes and minutes to Skatteverket and receive the organisation number free of charge. When the association later opens a café and wants to protect its name in the county, it registers with Bolagsverket. The cost to the authorities is 0 + 2,100 = SEK 2,100.",
      },
      {
        type: "paragraph",
        text: "Four craftspeople form an economic association to sell their products together. They elect a board of three and an auditor and register the association through the e-service for SEK 1,900, SEK 300 less than on paper. If the annual report arrives one day late, the fee is SEK 7,500. If the delay continues, a further SEK 7,500 and SEK 15,000 can be charged, in total 7,500 + 7,500 + 15,000 = SEK 30,000.",
      },
      { type: "heading", level: 2, text: "Common mistakes" },
      {
        type: "list",
        items: [
          "Being fewer than three people when the association is formed.",
          "Statutes that say nothing about how decisions are made and how the board is elected.",
          "Sending SKV 8400 without statutes and minutes, or with minutes that do not show the current board.",
          "Applying for F-skatt or VAT registration before the organisation number has been assigned.",
          "Missing the six-month deadline for registering an economic association with Bolagsverket.",
        ],
      },
      { type: "heading", level: 2, text: "How we work with you" },
      {
        type: "paragraph",
        text: "We receive documents digitally from associations all over Sweden and have offices in Trollhättan and Mellerud. You talk to Hadi Al Maani, an Srf-authorized accounting and payroll consultant, in English, Swedish or Arabic. Once the association is running, we can handle the [bookkeeping](service:bookkeeping), [payroll](service:payroll) if you hire staff and the [year-end accounts and annual report](service:annual-closing), in Fortnox, our sister company's software [Boknova](boknova:software) or the one you already use. [Contact us about starting an association](contact:association-formation).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "تأسيس جمعية في السويد: غير ربحية أم اقتصادية",
      },
      {
        type: "paragraph",
        text: "السؤال الأول هو: أي شكل تحتاجون؟ الجمعية غير الربحية تجمع الناس حول اهتمام مشترك، كالثقافة أو الرياضة أو الحي السكني، ولا يلزم تسجيلها لدى أي جهة رسمية. أما الجمعية الاقتصادية فتدير نشاطًا مع أعضائها، ويجب تسجيلها لدى هيئة تسجيل الشركات. نساعدكم على تأسيس الجمعية بشكل صحيح من البداية، بالنظام الأساسي والمحضر والطلبات اللازمة.",
      },
      {
        type: "heading",
        level: 2,
        text: "خطوات تأسيس جمعية غير ربحية",
      },
      {
        type: "paragraph",
        text: "تحتاجون إلى ثلاثة أشخاص على الأقل. في الاجتماع الأول، أي الاجتماع التأسيسي، تعتمدون النظام الأساسي (stadgar) وتنتخبون مجلس الإدارة. ويوقّع على محضر الاجتماع (protokoll) شخصان على الأقل. ويجب أن يحدد النظام الأساسي على الأقل اسم الجمعية وغرضها وطريقة اتخاذ القرارات، ومنها تشكيل مجلس الإدارة وانتخابه.",
      },
      {
        type: "paragraph",
        text: "إذا أرادت الجمعية رقمًا تنظيميًا فتطلبه من مصلحة الضرائب بالنموذج SKV 8400. يُرسل الطلب بالبريد مع نسخة من النظام الأساسي والمحضر الذي يبيّن مجلس الإدارة الحالي. الرقم مجاني، ويمكن طلب شهادة به مقابل 255 كرونة. أما شهادة الضريبة F (F-skatt) وضريبة القيمة المضافة (moms) وتسجيل صاحب العمل فتُطلب بالنموذج SKV 4620 بعد صدور الرقم. ولا تسجّل هيئة تسجيل الشركات الجمعية غير الربحية إلا إذا مارست نشاطًا تجاريًا وأرادت حماية اسمها في المقاطعة، والرسوم حينها 2 100 كرونة.",
      },
      { type: "heading", level: 2, text: "الشروط والرسوم في 2026" },
      {
        type: "table",
        caption:
          "الجمعية غير الربحية والجمعية الاقتصادية: الشروط والرسوم في 2026",
        head: ["المسألة", "جمعية غير ربحية", "جمعية اقتصادية"],
        rows: [
          ["الحد الأدنى للعدد", "3 أشخاص", "3 أعضاء من غير الأعضاء المستثمرين"],
          [
            "مجلس الإدارة والمدقق",
            "يُنتخب المجلس في الاجتماع التأسيسي",
            "مجلس من 3 أشخاص على الأقل ومدقق حسابات (revisor)",
          ],
          [
            "التسجيل",
            "رقم تنظيمي من مصلحة الضرائب (SKV 8400)؛ وهيئة تسجيل الشركات فقط عند ممارسة نشاط تجاري",
            "هيئة تسجيل الشركات، خلال ستة أشهر من قرار التأسيس",
          ],
          [
            "الرسوم",
            "الرقم التنظيمي مجاني؛ 2 100 كرونة لدى الهيئة عند ممارسة نشاط تجاري",
            "1 900 كرونة إلكترونيًا، 2 200 كرونة ورقيًا",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "الجمعية الاقتصادية: التقرير السنوي إلى هيئة تسجيل الشركات",
      },
      {
        type: "paragraph",
        text: "في كل سنة مالية (räkenskapsår) تبدأ في 1 يناير 2025 أو بعده، يجب على الجمعية الاقتصادية إرسال التقرير السنوي (årsredovisning) وتقرير المدقق إلى هيئة تسجيل الشركات. ويتم التقديم ورقيًا، بما في ذلك السنة المالية 2026، أي التقارير التي تُقدَّم خلال 2027. وإذا تأخرت المستندات تفرض الهيئة رسوم التأخير (förseningsavgift) بالمستوى نفسه المطبّق على الشركات المحدودة الخاصة.",
      },
      {
        type: "heading",
        level: 2,
        text: "مثال: جمعيتان تبدآن",
      },
      {
        type: "paragraph",
        text: "خمسة جيران يؤسسون جمعية ثقافية غير ربحية. في الاجتماع التأسيسي يعتمدون النظام الأساسي، وينتخبون مجلسًا من ثلاثة أشخاص، ويوقّع اثنان منهم على المحضر. يرسلون النموذج SKV 8400 مع النظام الأساسي والمحضر إلى مصلحة الضرائب، فيحصلون على الرقم التنظيمي مجانًا. وحين تفتح الجمعية مقهى لاحقًا وتريد حماية اسمها في المقاطعة، تسجّل لدى هيئة تسجيل الشركات. التكلفة لدى الجهات الرسمية: 0 + 2 100 = 2 100 كرونة.",
      },
      {
        type: "paragraph",
        text: "أربعة حرفيين يؤسسون جمعية اقتصادية لبيع منتجاتهم معًا. ينتخبون مجلسًا من ثلاثة أشخاص ومدقق حسابات، ويسجّلون الجمعية إلكترونيًا بـ1 900 كرونة، أي أقل بـ300 كرونة من النموذج الورقي. وإذا تأخر التقرير السنوي يومًا واحدًا فالرسوم 7 500 كرونة. وإذا استمر التأخير يمكن فرض 7 500 كرونة ثم 15 000 كرونة إضافية، والمجموع 7 500 + 7 500 + 15 000 = 30 000 كرونة.",
      },
      { type: "heading", level: 2, text: "أخطاء شائعة" },
      {
        type: "list",
        items: [
          "أن يكون المؤسسون أقل من ثلاثة أشخاص.",
          "نظام أساسي لا يحدد طريقة اتخاذ القرارات وانتخاب مجلس الإدارة.",
          "إرسال النموذج SKV 8400 دون النظام الأساسي والمحضر، أو بمحضر لا يبيّن المجلس الحالي.",
          "طلب شهادة الضريبة F أو التسجيل في ضريبة القيمة المضافة قبل صدور الرقم التنظيمي.",
          "تفويت مهلة الأشهر الستة لتسجيل الجمعية الاقتصادية لدى هيئة تسجيل الشركات.",
        ],
      },
      { type: "heading", level: 2, text: "كيف نعمل معكم" },
      {
        type: "paragraph",
        text: "نستلم المستندات رقميًا من الجمعيات في كل السويد، ولدينا مكتبان في ترولهتان وميلرود. تتحدثون مباشرة مع هادي المعاني، مستشار المحاسبة المعتمد ومستشار الرواتب المعتمد من Srf، بالعربية أو السويدية أو الإنجليزية. وبعد انطلاق الجمعية يمكننا تولّي [مسك الدفاتر (bokföring)](service:bookkeeping)، و[إدارة الرواتب (löneadministration)](service:payroll) إذا وظّفتم أحدًا، و[الحسابات الختامية (bokslut) والتقرير السنوي](service:annual-closing)، في Fortnox أو برنامج [Boknova](boknova:software) من شركتنا الشقيقة أو البرنامج الذي تستخدمونه. [تواصلوا معنا بشأن تأسيس جمعيتكم](contact:association-formation).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-association-difference",
    "faq-association-orgnr",
    "faq-association-bolagsverket",
    "faq-association-economic",
    "faq-association-administration",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Skatteverket: Starta en ideell förening",
      url: "https://www.skatteverket.se/foreningar/driva/ideellforening/startaenideellforening.4.70ac421612e2a997f85800028338.html",
    },
    {
      label: "Bolagsverket: Ideell förening",
      url: "https://bolagsverket.se/forening/ideellforening.1479.html",
    },
    {
      label: "Bolagsverket: Starta ekonomisk förening",
      url: "https://bolagsverket.se/forening/ekonomiskforening/startaekonomiskforening.1335.html",
    },
    {
      label: "Bolagsverket: Vad är en ekonomisk förening",
      url: "https://bolagsverket.se/forening/ekonomiskforening/vadarenekonomiskforening.1333.html",
    },
    {
      label: "Bolagsverket: Avgifter för ekonomisk förening",
      url: "https://bolagsverket.se/sjalvservice/avgifter/avgifterforekonomiskforening.4366.html",
    },
  ],
};

export const associationFormationFaqs: Faq[] = [
  {
    id: "faq-association-difference",
    scope: { serviceKey: "association-formation" },
    question: {
      sv: "Hur bildar man en ideell förening?",
      en: "How do you start a non-profit association in Sweden?",
      ar: "ما خطوات تأسيس جمعية غير ربحية في السويد؟",
    },
    answer: {
      sv: "Ni behöver vara minst tre personer. På ett konstituerande möte antar ni stadgar och väljer styrelse, och protokollet skrivs under av minst två personer. Stadgarna ska ange namn, ändamål och hur beslut fattas, bland annat hur styrelsen väljs. Därefter kan ni ansöka om organisationsnummer hos Skatteverket på blankett SKV 8400, vilket är kostnadsfritt.",
      en: "You need at least three people. At a founding meeting you adopt statutes and elect a board, and the minutes are signed by at least two people. The statutes must state the name, the purpose and how decisions are made, including how the board is elected. You can then apply to Skatteverket for an organisation number on form SKV 8400, free of charge.",
      ar: "تحتاجون إلى ثلاثة أشخاص على الأقل. في الاجتماع التأسيسي تعتمدون النظام الأساسي وتنتخبون مجلس الإدارة، ويوقّع على المحضر شخصان على الأقل. ويجب أن يحدد النظام الأساسي الاسم والغرض وطريقة اتخاذ القرارات، ومنها انتخاب المجلس. بعد ذلك يمكنكم طلب رقم تنظيمي من مصلحة الضرائب بالنموذج SKV 8400، وهو مجاني.",
    },
  },
  {
    id: "faq-association-orgnr",
    scope: { serviceKey: "association-formation" },
    question: {
      sv: "Hur får en ideell förening organisationsnummer?",
      en: "How does a non-profit association get an organisation number?",
      ar: "كيف تحصل الجمعية غير الربحية على رقم تنظيمي؟",
    },
    answer: {
      sv: "Ni ansöker hos Skatteverket på blanketten Ansökan om organisationsnummer för ideell förening (SKV 8400) och skickar den per post. Bifoga kopior av stadgarna och protokollet som visar föreningens aktuella styrelse. Det kostar ingenting att få numret, men ett organisationsnummerbevis kostar 255 kr om ni vill ha ett. F-skatt och moms söks därefter på blankett SKV 4620.",
      en: "You apply to Skatteverket on the form for an organisation number for a non-profit association (SKV 8400) and send it by post. Attach copies of the statutes and the minutes showing the current board. Getting the number is free, but a certificate of the number costs SEK 255 if you want one. F-skatt and VAT are then applied for on form SKV 4620.",
      ar: "تقدّمون الطلب إلى مصلحة الضرائب بنموذج طلب الرقم التنظيمي للجمعية غير الربحية (SKV 8400)، وترسلونه بالبريد. وترفقون نسخة من النظام الأساسي والمحضر الذي يبيّن مجلس الإدارة الحالي. الحصول على الرقم مجاني، أما شهادة الرقم فتكلف 255 كرونة لمن يريدها. وبعد ذلك تُطلب شهادة الضريبة F وضريبة القيمة المضافة بالنموذج SKV 4620.",
    },
  },
  {
    id: "faq-association-bolagsverket",
    scope: { serviceKey: "association-formation" },
    question: {
      sv: "Måste en förening registreras hos Bolagsverket?",
      en: "Does an association have to register with Bolagsverket?",
      ar: "هل يجب تسجيل الجمعية لدى هيئة تسجيل الشركات؟",
    },
    answer: {
      sv: "Det beror på föreningsformen. En ideell förening behöver inte registreras hos någon myndighet, men kan registrera sig hos Bolagsverket för 2 100 kr om den driver näringsverksamhet och vill skydda namnet i länet. En ekonomisk förening ska anmälas till Bolagsverket senast sex månader efter beslutet att bilda den. Avgiften är 1 900 kr i e-tjänsten och 2 200 kr på blankett.",
      en: "It depends on the form. A non-profit association does not have to register with any authority, but can register with Bolagsverket for SEK 2,100 if it runs a business and wants to protect its name in the county. An economic association must be registered with Bolagsverket within six months of the decision to form it. The fee is SEK 1,900 via the e-service and SEK 2,200 on paper.",
      ar: "يعتمد ذلك على شكل الجمعية. الجمعية غير الربحية لا يلزم تسجيلها لدى أي جهة، لكن يمكنها التسجيل لدى هيئة تسجيل الشركات مقابل 2 100 كرونة إذا مارست نشاطًا تجاريًا وأرادت حماية اسمها في المقاطعة. أما الجمعية الاقتصادية فيجب تسجيلها لدى الهيئة خلال ستة أشهر من قرار تأسيسها، والرسوم 1 900 كرونة إلكترونيًا و2 200 كرونة ورقيًا.",
    },
  },
  {
    id: "faq-association-economic",
    scope: { serviceKey: "association-formation" },
    question: {
      sv: "Vad krävs för att starta en ekonomisk förening?",
      en: "What does it take to start an economic association?",
      ar: "ما المطلوب لتأسيس جمعية اقتصادية؟",
    },
    answer: {
      sv: "Minst tre medlemmar som inte är investerande medlemmar, en styrelse på minst tre personer och en revisor. Föreningen anmäls till Bolagsverket inom sex månader. För räkenskapsår som börjar 1 januari 2025 eller senare ska årsredovisning och revisionsberättelse skickas in till Bolagsverket, på papper även för 2026. Redan en dags försening ger en förseningsavgift på 7 500 kr.",
      en: "At least three members who are not investing members, a board of at least three people and an auditor. The association is registered with Bolagsverket within six months. For financial years beginning on or after 1 January 2025, the annual report and audit report must be sent to Bolagsverket, on paper also for 2026. Even one day's delay means a late filing fee of SEK 7,500.",
      ar: "ثلاثة أعضاء على الأقل من غير الأعضاء المستثمرين، ومجلس إدارة من ثلاثة أشخاص على الأقل، ومدقق حسابات. وتُسجَّل الجمعية لدى هيئة تسجيل الشركات خلال ستة أشهر. وفي السنوات المالية التي تبدأ في 1 يناير 2025 أو بعده يُرسل التقرير السنوي وتقرير المدقق إلى الهيئة، ورقيًا حتى في 2026. وتأخير يوم واحد فقط يعني رسوم تأخير قدرها 7 500 كرونة.",
    },
  },
  {
    id: "faq-association-administration",
    scope: { serviceKey: "association-formation" },
    question: {
      sv: "Kan ni sköta föreningens bokföring och administration efter bildandet?",
      en: "Can you handle the association's bookkeeping and administration after it is formed?",
      ar: "هل يمكنكم تولّي مسك دفاتر الجمعية وإدارتها بعد التأسيس؟",
    },
    answer: {
      sv: "Ja. När föreningen är igång kan vi sköta bokföring, löner om ni har anställda och bokslut, och ta fram underlag till årsmötet. För en ekonomisk förening tar vi fram årsredovisningen som ska skickas till Bolagsverket. Ni pratar med Hadi Al Maani på svenska, engelska eller arabiska, och vi arbetar i Fortnox, Boknova eller det ni redan använder.",
      en: "Yes. Once the association is running, we can handle bookkeeping, payroll if you have employees and the year-end accounts, and prepare documents for the annual meeting. For an economic association we prepare the annual report that goes to Bolagsverket. You talk to Hadi Al Maani in English, Swedish or Arabic, and we work in Fortnox, Boknova or the one you already use.",
      ar: "نعم. بعد انطلاق الجمعية يمكننا تولّي مسك الدفاتر، والرواتب إن كان لديكم موظفون، والحسابات الختامية، وتجهيز مستندات الاجتماع السنوي. وللجمعية الاقتصادية نعدّ التقرير السنوي الذي يُرسل إلى هيئة تسجيل الشركات. تتحدثون مع هادي المعاني بالعربية أو السويدية أو الإنجليزية، ونعمل في Fortnox أو برنامج Boknova أو البرنامج الذي تستخدمونه.",
    },
  },
];
