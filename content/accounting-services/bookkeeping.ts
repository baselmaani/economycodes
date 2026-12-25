import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const bookkeeping: Service = {
  key: "bookkeeping",
  order: 1,
  slug: { sv: "bokforing", en: "bookkeeping", ar: "المحاسبة" },
  // "مسك الدفاتر" (bookkeeping), not "المحاسبة": that is the accounting hub's name.
  name: { sv: "Bokföring", en: "Bookkeeping", ar: "مسك الدفاتر" },
  summary: {
    sv: "Löpande bokföring för aktiebolag, enskilda firmor, handelsbolag och föreningar i hela Sverige. Economy Codes är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud, och vi arbetar digitalt med kunder i hela landet. Vi hjälper dig att bokföra affärshändelserna inom lagens tidsramar, stämma av mot banken och hålla underlagen i ordning för moms, lön, bokslut och deklaration. Service på svenska, engelska och arabiska.",
    en: "Bookkeeping services in Sweden for limited companies, sole traders, trading partnerships and associations. Economy Codes is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud, working digitally with clients all over Sweden. We help you record transactions within the legal time limits, reconcile your bank and keep your records ready for VAT, payroll, annual accounts and tax returns. Service in Swedish, English and Arabic.",
    ar: "مسك الدفاتر (bokföring) في السويد للشركات المحدودة والشركات الفردية وشركات التضامن والجمعيات. Economy Codes مكتب محاسبة (redovisningsbyrå) معتمد من Srf، له مكتبان في ترولهتان وميلرود، ويعمل رقميًا مع العملاء في كل أنحاء السويد. نساعدك على تسجيل المعاملات ضمن المهل التي يحددها القانون، ومطابقة حسابك البنكي، وتجهيز المستندات لضريبة القيمة المضافة والرواتب والحسابات الختامية والإقرار الضريبي. نقدم الخدمة بالعربية والسويدية والإنجليزية.",
  },
  teaser: {
    sv: "Löpande bokföring enligt bokföringslagen, avstämd och klar som underlag för moms och bokslut.",
    en: "Ongoing bookkeeping under the Swedish Bookkeeping Act, reconciled and ready for VAT and year-end.",
    ar: "مسك دفاتر مستمر وفق قانون المحاسبة السويدي، مطابَق وجاهز لضريبة القيمة المضافة والحسابات الختامية.",
  },
  whoItsFor: {
    sv: [
      "Aktiebolag och enskilda firmor som vill lämna över den löpande bokföringen",
      "Handelsbolag och föreningar som behöver ordning på verifikationer och avstämningar",
      "Nystartade företag som vill göra rätt från första verifikationen",
      "Företagare som vill ha kontakt på svenska, engelska eller arabiska",
    ],
    en: [
      "Limited companies and sole traders who want to hand over their day-to-day bookkeeping",
      "Trading partnerships and associations that need order in vouchers and reconciliations",
      "New businesses that want to get it right from the first voucher",
      "Business owners who prefer to work in Swedish, English or Arabic",
    ],
    ar: [
      "الشركات المحدودة والشركات الفردية التي تريد تسليم مسك الدفاتر اليومي لجهة مختصة",
      "شركات التضامن والجمعيات التي تحتاج إلى تنظيم المستندات المحاسبية والمطابقات",
      "الشركات الناشئة التي تريد العمل بشكل صحيح من أول مستند",
      "أصحاب الأعمال الذين يفضلون التواصل بالعربية أو السويدية أو الإنجليزية",
    ],
  },
  whatsIncluded: {
    sv: [
      "Bokföring av kund- och leverantörsfakturor, kvitton och bankhändelser",
      "Avstämning av bankkonto, skattekonto och momskonton",
      "Underlag för momsdeklaration, lön och bokslut",
      "Digital arkivering av underlagen enligt bokföringslagen",
      "Periodrapporter som visar resultat och likviditet",
    ],
    en: [
      "Recording customer and supplier invoices, receipts and bank transactions",
      "Reconciling the bank account, tax account and VAT accounts",
      "Figures ready for the VAT return, payroll and year-end",
      "Digital archiving of records under the Bookkeeping Act",
      "Period reports showing profit and liquidity",
    ],
    ar: [
      "تسجيل فواتير العملاء والموردين والإيصالات والحركات البنكية",
      "مطابقة الحساب البنكي والحساب الضريبي وحسابات ضريبة القيمة المضافة",
      "تجهيز الأرقام لإقرار ضريبة القيمة المضافة والرواتب والحسابات الختامية",
      "أرشفة المستندات رقميًا وفق قانون المحاسبة",
      "تقارير دورية توضح النتيجة والسيولة",
    ],
  },
  process: {
    sv: [
      "Vi går igenom företaget, bolagsformen, momsperioden och hur du hanterar underlag i dag",
      "Vi bestämmer program: Boknova, Fortnox eller det du redan använder",
      "Du skickar kvitton och fakturor digitalt, och vi kopplar dem till bankens transaktioner",
      "Vi bokför, stämmer av och hör av oss när ett underlag saknas",
      "Vi tar fram underlagen för moms, lön och bokslut ur bokföringen",
    ],
    en: [
      "We go through your company, legal form, VAT period and how you handle records today",
      "We agree on the program: Boknova, Fortnox or the one you already use",
      "You send receipts and invoices digitally, and we match them to your bank transactions",
      "We book, reconcile and get in touch when a record is missing",
      "We prepare the figures for VAT, payroll and year-end from the books",
    ],
    ar: [
      "نراجع معك الشركة وشكلها القانوني وفترة ضريبة القيمة المضافة وطريقة تعاملك مع المستندات اليوم",
      "نتفق على البرنامج: Boknova أو Fortnox أو البرنامج الذي تستخدمه حاليًا",
      "ترسل الإيصالات والفواتير رقميًا، ونربطها بحركات حسابك البنكي",
      "نسجل القيود ونطابقها، ونتواصل معك عندما ينقص مستند",
      "نجهز من الدفاتر الأرقام اللازمة لضريبة القيمة المضافة والرواتب والحسابات الختامية",
    ],
  },
  whatToPrepare: {
    sv: [
      "Organisationsnummer, bolagsform och räkenskapsår",
      "Tillgång till eller export från banken och tidigare bokföringsprogram",
      "Fakturor, kvitton och avtal för perioden som ska bokföras",
      "Tidigare bokföring, till exempel en SIE-fil, och senaste bokslutet om du byter byrå",
    ],
    en: [
      "Organisation number, legal form and financial year",
      "Access to, or exports from, your bank and previous bookkeeping program",
      "Invoices, receipts and contracts for the period to be booked",
      "Previous bookkeeping, for example an SIE file, and the latest annual accounts if you are switching firms",
    ],
    ar: [
      "الرقم التنظيمي (organisationsnummer) وشكل الشركة والسنة المالية (räkenskapsår)",
      "إمكانية الوصول إلى البنك وبرنامج المحاسبة السابق أو ملفات مصدَّرة منهما",
      "الفواتير والإيصالات والعقود الخاصة بالفترة المطلوب تسجيلها",
      "المحاسبة السابقة، مثل ملف SIE، وآخر حسابات ختامية إذا كنت تنتقل من مكتب آخر",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Löpande bokföring: vad bokföringslagen kräver",
      },
      {
        type: "paragraph",
        text: "Bokföringslagen (1999:1078) bestämmer när ett företags affärshändelser ska bokföras och hur länge underlagen ska sparas. Kontanta in- och utbetalningar ska bokföras senast påföljande arbetsdag. Andra affärshändelser ska bokföras så snart det kan ske. De får bokföras senare om det finns skäl för det och det är förenligt med god redovisningssed.",
      },
      {
        type: "paragraph",
        text: "Bokföringsnämndens allmänna råd (BFNAR 2013:2) anger hur länge det går att vänta. Normalt får bokföringen ske senast 50 dagar efter utgången av den månad då affärshändelsen inträffade. Är nettoomsättningen normalt högst 3 miljoner kronor räcker det att bokföra inom 50 dagar efter kvartalets slut. Löpande bokföring är alltså ett arbete som pågår hela året, inte något som görs först vid bokslutet.",
      },
      {
        type: "paragraph",
        text: "Som bokföringsbyrå hjälper vi dig med hela kedjan: vi bokför fakturor, kvitton och bankhändelser, stämmer av bank-, skatte- och momskonton och ser till att varje post har en verifikation. Målet är en bokföring som du själv kan följa och som går att visa upp för Skatteverket, banken eller en revisor.",
      },
      {
        type: "heading",
        level: 2,
        text: "Regler för bokföring och arkivering 2026–2027",
      },
      {
        type: "table",
        caption:
          "Tidsgränser och arkiveringsregler enligt bokföringslagen och BFN:s allmänna råd",
        head: ["Regel", "Vad som gäller", "Gäller"],
        rows: [
          [
            "Kontanta in- och utbetalningar",
            "Bokförs senast påföljande arbetsdag",
            "2026 och 2027",
          ],
          [
            "Övriga affärshändelser",
            "Så snart det kan ske, normalt senast 50 dagar efter månadens slut",
            "2026 och 2027",
          ],
          [
            "Nettoomsättning normalt högst 3 miljoner kr",
            "Bokföringen får vänta till 50 dagar efter kvartalets slut",
            "2026 och 2027",
          ],
          [
            "Kontantmetoden",
            "Tillåten vid nettoomsättning normalt högst 3 miljoner kr; obetalda fordringar och skulder bokförs vid räkenskapsårets slut",
            "2026 och 2027",
          ],
          [
            "Arkivering",
            "Till och med sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades",
            "2026 och 2027",
          ],
          [
            "Pappersoriginal som har digitaliserats",
            "Får förstöras när överföringen inte innebär risk att uppgifter ändras eller försvinner; det tidigare kravet på tre år är borttaget",
            "Sedan 1 juli 2024",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Exempel: en enskild firma med kontantmetoden",
      },
      {
        type: "paragraph",
        text: "Amira driver en enskild firma inom grafisk design och har en nettoomsättning på cirka 900 000 kronor om året. Det är under 3 miljoner kronor, så hon kan använda kontantmetoden och bokföra per kvartal enligt BFN:s allmänna råd. Så här blir det för en faktura:",
      },
      {
        type: "list",
        items: [
          "I maj fakturerar hon en kund 20 000 kr plus 25 procent moms: 20 000 × 0,25 = 5 000 kr. Fakturan blir på 25 000 kr.",
          "Kunden betalar den 10 juni. Med kontantmetoden bokförs försäljningen när betalningen kommer in, alltså i juni.",
          "Juni hör till andra kvartalet, som slutar 30 juni. 50 dagar senare är det 19 augusti (31 dagar i juli plus 19 i augusti), och senast då ska betalningen vara bokförd.",
          "En faktura på 25 000 kr som skickas i december och är obetald vid årsskiftet ska ändå bokföras som fordran per 31 december, och momsen på 5 000 kr tas med i årets sista momsdeklaration.",
          "Underlagen för räkenskapsåret 2026 ska sparas till och med 31 december 2033.",
        ],
      },
      {
        type: "paragraph",
        text: "Exemplet visar varför vi vill ha underlagen löpande: det som inte är bokfört i augusti saknas också i momsen och i den bild du har av året.",
      },
      {
        type: "heading",
        level: 2,
        text: "Bokföringen är grunden för moms, lön, bokslut och deklaration",
      },
      {
        type: "paragraph",
        text: "Allt som rapporteras till myndigheterna hämtas ur bokföringen. Momsen i [momsdeklarationen](service:vat-reporting) räknas fram ur de bokförda försäljningarna och inköpen. Lönerna i [löneadministrationen](service:payroll) bokförs med skatteavdrag och arbetsgivaravgifter och ska stämma mot arbetsgivardeklarationen. Vid årets slut blir bokföringen [bokslut och årsredovisning](service:annual-closing), och resultatet går vidare till [deklarationen](service:tax-reporting). Ett fel tidigt i kedjan följer med hela vägen, och därför stämmer vi av löpande i stället för att rätta i efterhand.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vad som skiljer mellan bolagsformerna",
      },
      {
        type: "list",
        items: [
          "Aktiebolag: alla aktiebolag ska upprätta en årsredovisning och skicka in den till Bolagsverket, så bokföringen måste vara komplett och avstämd per balansdagen.",
          "Enskild firma: med en nettoomsättning som normalt är högst 3 miljoner kronor får årsbokslutet göras i förenklad form. Mycket små firmor (högst 50 verifikationer och 250 affärshändelser om året, högst 1 miljon kronor i omsättning och inga EU-affärer) får enligt BFN vänta med bokföringen till dagen för inkomstdeklarationen.",
          "Handelsbolag: samma tidsregler för den löpande bokföringen gäller som för andra företag.",
          "Föreningar: en ekonomisk förening ska skicka in årsredovisningen till Bolagsverket för räkenskapsår som börjar 2025 eller senare. För en ideell förening beror kraven på verksamheten, och det går vi igenom när vi börjar.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Vanliga misstag och hur du undviker dem",
      },
      {
        type: "list",
        items: [
          "Kontantköp sparas till kvartalets slut. Kontanta betalningar ska bokföras senast nästa arbetsdag, även när resten bokförs per kvartal.",
          "Papperskvitton slängs utan kontroll. Innan ett original förstörs ska du se att alla uppgifter kom med, att kopian är läsbar och att alla sidor finns.",
          "Privata utgifter betalas från företagskontot och bokförs som kostnad. Håll isär privat och företag från början.",
          "Banken stäms inte av. Avvikelser som ligger kvar i månader är svåra att spåra och leder ofta till rättelser senare.",
          "Obetalda fakturor glöms vid årsskiftet när kontantmetoden används.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Så arbetar vi med din bokföring",
      },
      {
        type: "paragraph",
        text: "Du skickar underlagen digitalt, och vi arbetar i vårt systerbolags program [Boknova](boknova:bokforing), i Fortnox eller i det program du redan använder. Kvitton och fakturor kopplas till rätt transaktion på banken. Ansvarig är Hadi Al Maani, auktoriserad redovisningskonsult och auktoriserad lönekonsult (Srf). Vi har kontor i Trollhättan och Mellerud och arbetar digitalt med företag i hela Sverige, på svenska, engelska och arabiska.",
      },
      {
        type: "paragraph",
        text: "[Kontakta oss om löpande bokföring](contact:bookkeeping) så går vi igenom ditt företag och hur underlagen kan komma till oss.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Bookkeeping in Sweden: what the law requires",
      },
      {
        type: "paragraph",
        text: "The Swedish Bookkeeping Act (bokföringslagen, 1999:1078) sets when a company's transactions must be recorded and how long the records must be kept. Cash receipts and payments must be booked no later than the next working day. Other transactions must be booked as soon as possible. Later booking is allowed if there is a reason for it and it is consistent with good accounting practice.",
      },
      {
        type: "paragraph",
        text: "The general guidance of the Swedish Accounting Standards Board (BFN, BFNAR 2013:2) sets the outer limit. Normally, a transaction may be booked up to 50 days after the end of the month in which it took place. If net turnover is normally no more than SEK 3 million, 50 days after the end of the quarter is enough. Bookkeeping is therefore a year-round task, not something done only at year-end.",
      },
      {
        type: "paragraph",
        text: "As your bookkeeping firm we handle the whole chain: we record invoices, receipts and bank transactions, reconcile the bank, tax and VAT accounts, and make sure every entry has a voucher. The aim is books that you can follow yourself and that you can show to Skatteverket, your bank or an auditor.",
      },
      {
        type: "heading",
        level: 2,
        text: "Bookkeeping and archiving rules for 2026–2027",
      },
      {
        type: "table",
        caption:
          "Time limits and archiving rules under the Bookkeeping Act and BFN guidance",
        head: ["Rule", "What applies", "Applies"],
        rows: [
          [
            "Cash receipts and payments",
            "Booked no later than the next working day",
            "2026 and 2027",
          ],
          [
            "Other transactions",
            "As soon as possible, normally within 50 days after the end of the month",
            "2026 and 2027",
          ],
          [
            "Net turnover normally up to SEK 3 million",
            "Booking may wait until 50 days after the end of the quarter",
            "2026 and 2027",
          ],
          [
            "Cash method (kontantmetoden)",
            "Allowed with net turnover normally up to SEK 3 million; unpaid receivables and liabilities are booked at year-end",
            "2026 and 2027",
          ],
          [
            "Archiving",
            "Through the seventh year after the end of the calendar year in which the financial year ended",
            "2026 and 2027",
          ],
          [
            "Paper originals that have been digitised",
            "May be destroyed once the transfer carries no risk of the information being changed or lost; the old three-year requirement is gone",
            "Since 1 July 2024",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Example: a sole trader using the cash method",
      },
      {
        type: "paragraph",
        text: "Amira runs a sole trader business (enskild firma) in graphic design with net turnover of about SEK 900,000 a year. That is below SEK 3 million, so she can use the cash method and book quarterly under BFN's guidance. This is how one invoice works:",
      },
      {
        type: "list",
        items: [
          "In May she invoices a client SEK 20,000 plus 25% VAT: 20,000 × 0.25 = SEK 5,000. The invoice total is SEK 25,000.",
          "The client pays on 10 June. Under the cash method the sale is booked when the payment arrives, so in June.",
          "June belongs to the second quarter, which ends on 30 June. Fifty days later is 19 August (31 days in July plus 19 in August), the last day to have the payment booked.",
          "An invoice of SEK 25,000 sent in December and still unpaid at year-end must still be booked as a receivable on 31 December, and its SEK 5,000 of VAT goes into the last VAT return of the year.",
          "Records for the 2026 financial year must be kept until 31 December 2033.",
        ],
      },
      {
        type: "paragraph",
        text: "The example shows why we want your records throughout the year: anything not booked by August is also missing from your VAT and from your picture of the year.",
      },
      {
        type: "heading",
        level: 2,
        text: "Bookkeeping feeds VAT, payroll, year-end and tax returns",
      },
      {
        type: "paragraph",
        text: "Everything you report to the authorities comes from the books. The VAT in your [VAT return](service:vat-reporting) is calculated from booked sales and purchases. Salaries in [payroll](service:payroll) are booked with tax deductions and employer contributions and must match the employer declaration (AGI). At year-end the books become the [annual accounts and annual report](service:annual-closing), and the result goes into the [tax return](service:tax-reporting). An error early in the chain follows it all the way, which is why we reconcile as we go instead of correcting afterwards.",
      },
      {
        type: "heading",
        level: 2,
        text: "What differs between company forms",
      },
      {
        type: "list",
        items: [
          "Limited company (aktiebolag, AB): every AB must prepare an annual report and file it with Bolagsverket, so the books must be complete and reconciled at the balance sheet date.",
          "Sole trader (enskild firma): with net turnover normally up to SEK 3 million, the year-end accounts may be simplified (förenklat årsbokslut). Very small businesses (up to 50 vouchers and 250 transactions a year, turnover up to SEK 1 million and no EU transactions) may, under BFN's guidance, wait to book until the income tax return is due.",
          "Trading partnership (handelsbolag, HB): the same time limits for ongoing bookkeeping apply as for other companies.",
          "Associations: an economic association (ekonomisk förening) must file its annual report with Bolagsverket for financial years starting in 2025 or later. For a non-profit association (ideell förening) the requirements depend on its activities, which we go through at the start.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes and how to avoid them",
      },
      {
        type: "list",
        items: [
          "Saving cash purchases until the end of the quarter. Cash payments must be booked by the next working day, even when everything else is booked quarterly.",
          "Throwing away paper receipts without checking. Before an original is destroyed, check that every detail was captured, that the copy is readable and that all pages are there.",
          "Paying private expenses from the business account and booking them as costs. Keep private and business money apart from the start.",
          "Not reconciling the bank. Differences left for months are hard to trace and often lead to corrections later.",
          "Forgetting unpaid invoices at year-end when using the cash method.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How we work with your bookkeeping",
      },
      {
        type: "paragraph",
        text: "You send your records digitally, and we work in our sister company's software [Boknova](boknova:bokforing), in Fortnox or in the program you already use. Receipts and invoices are matched to the right bank transaction. The person responsible is Hadi Al Maani, authorized accounting consultant and authorized payroll consultant (Srf). We have offices in Trollhättan and Mellerud and work digitally with businesses all over Sweden, in Swedish, English and Arabic.",
      },
      {
        type: "paragraph",
        text: "[Contact us about bookkeeping](contact:bookkeeping) and we will go through your business and how your records can reach us.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "مسك الدفاتر في السويد: ماذا يشترط القانون",
      },
      {
        type: "paragraph",
        text: "يحدد قانون المحاسبة السويدي (bokföringslagen، رقم 1999:1078) متى يجب تسجيل معاملات الشركة في مسك الدفاتر (bokföring)، وكم سنة يجب حفظ المستندات. المدفوعات والمقبوضات النقدية تُسجَّل في موعد أقصاه يوم العمل التالي. أما المعاملات الأخرى فتُسجَّل في أقرب وقت ممكن. ويجوز التسجيل في وقت لاحق إذا وُجد سبب لذلك وكان متوافقًا مع العرف المحاسبي السليم.",
      },
      {
        type: "paragraph",
        text: "وتحدد التوصيات العامة لمجلس المعايير المحاسبية (BFN، المعيار BFNAR 2013:2) أقصى مدة للانتظار. في العادة يجوز التسجيل حتى 50 يومًا بعد نهاية الشهر الذي وقعت فيه المعاملة. وإذا كان صافي المبيعات عادةً لا يتجاوز 3 ملايين كرونة، يكفي التسجيل خلال 50 يومًا بعد نهاية الربع. لذلك فمسك الدفاتر عمل مستمر طوال السنة، وليس مهمة تُنجز عند الحسابات الختامية (bokslut) فقط.",
      },
      {
        type: "paragraph",
        text: "بصفتنا محاسبًا للشركات نتولى السلسلة كاملة: نسجل الفواتير والإيصالات والحركات البنكية، ونطابق الحساب البنكي والحساب الضريبي وحسابات ضريبة القيمة المضافة (moms)، ونتأكد من أن لكل قيد مستندًا محاسبيًا (verifikation). الهدف دفاتر تستطيع أنت متابعتها، ويمكن عرضها على مصلحة الضرائب (Skatteverket) أو البنك أو مدقق الحسابات (revisor).",
      },
      {
        type: "heading",
        level: 2,
        text: "قواعد التسجيل والأرشفة في 2026 و2027",
      },
      {
        type: "table",
        caption:
          "المهل وقواعد الأرشفة وفق قانون المحاسبة وتوصيات مجلس المعايير المحاسبية",
        head: ["القاعدة", "ما الذي ينطبق", "السريان"],
        rows: [
          [
            "المقبوضات والمدفوعات النقدية",
            "تُسجَّل في موعد أقصاه يوم العمل التالي",
            "2026 و2027",
          ],
          [
            "المعاملات الأخرى",
            "في أقرب وقت ممكن، وعادةً خلال 50 يومًا بعد نهاية الشهر",
            "2026 و2027",
          ],
          [
            "صافي مبيعات لا يتجاوز عادةً 3 ملايين كرونة",
            "يجوز تأجيل التسجيل حتى 50 يومًا بعد نهاية الربع",
            "2026 و2027",
          ],
          [
            "الطريقة النقدية (kontantmetoden)",
            "مسموحة إذا كان صافي المبيعات عادةً لا يتجاوز 3 ملايين كرونة، وتُسجَّل المستحقات والديون غير المدفوعة في نهاية السنة المالية",
            "2026 و2027",
          ],
          [
            "الأرشفة",
            "حتى نهاية السنة السابعة بعد انتهاء السنة الميلادية التي انتهت فيها السنة المالية",
            "2026 و2027",
          ],
          [
            "الأصول الورقية بعد رقمنتها",
            "يجوز إتلافها عندما لا يشكل النقل خطرًا على تغيّر المعلومات أو ضياعها، وأُلغي شرط الحفظ ثلاث سنوات",
            "منذ 1 يوليو 2024",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "مثال: شركة فردية تستخدم الطريقة النقدية",
      },
      {
        type: "paragraph",
        text: "تدير أميرة شركة فردية (enskild firma) في التصميم الجرافيكي، وصافي مبيعاتها نحو 900,000 كرونة سنويًا. هذا أقل من 3 ملايين كرونة، لذا يمكنها استخدام الطريقة النقدية والتسجيل كل ربع سنة وفق توصيات مجلس المعايير المحاسبية. هكذا تسير فاتورة واحدة:",
      },
      {
        type: "list",
        items: [
          "في مايو تصدر فاتورة لعميل بمبلغ 20,000 كرونة مضافًا إليه 25% ضريبة قيمة مضافة: 20,000 × 0.25 = 5,000 كرونة. إجمالي الفاتورة 25,000 كرونة.",
          "يدفع العميل في 10 يونيو. بالطريقة النقدية تُسجَّل المبيعات عند وصول الدفعة، أي في يونيو.",
          "يونيو جزء من الربع الثاني الذي ينتهي في 30 يونيو. بعد 50 يومًا يكون التاريخ 19 أغسطس (31 يومًا في يوليو و19 في أغسطس)، وهو آخر موعد لتسجيل الدفعة.",
          "فاتورة بمبلغ 25,000 كرونة أُرسلت في ديسمبر ولم تُدفع حتى نهاية السنة يجب مع ذلك تسجيلها كمستحقات في 31 ديسمبر، وتُدرج ضريبتها البالغة 5,000 كرونة في آخر إقرار لضريبة القيمة المضافة (momsdeklaration) في السنة.",
          "مستندات السنة المالية 2026 يجب حفظها حتى 31 ديسمبر 2033.",
        ],
      },
      {
        type: "paragraph",
        text: "يوضح المثال لماذا نطلب المستندات بشكل مستمر: ما لم يُسجَّل حتى أغسطس يغيب أيضًا عن أرقام ضريبة القيمة المضافة وعن الصورة التي لديك عن سنتك.",
      },
      {
        type: "heading",
        level: 2,
        text: "مسك الدفاتر أساس الضريبة والرواتب والحسابات الختامية والإقرار",
      },
      {
        type: "paragraph",
        text: "كل ما يُرفع إلى الجهات الرسمية يُستخرج من الدفاتر. تُحسب الضريبة في [إقرار ضريبة القيمة المضافة](service:vat-reporting) من المبيعات والمشتريات المسجلة. وتُسجَّل الرواتب في [إدارة الرواتب](service:payroll) مع الضريبة المقتطعة ورسوم صاحب العمل (arbetsgivaravgifter)، ويجب أن تتطابق مع إقرار صاحب العمل (arbetsgivardeklaration). وفي نهاية السنة تتحول الدفاتر إلى [الحسابات الختامية والتقرير السنوي](service:annual-closing)، وتنتقل النتيجة إلى [الإقرار الضريبي](service:tax-reporting) (deklaration). الخطأ في بداية السلسلة ينتقل معها حتى النهاية، ولهذا نطابق الحسابات أولًا بأول بدل التصحيح لاحقًا.",
      },
      {
        type: "heading",
        level: 2,
        text: "ما الذي يختلف بين أشكال الشركات",
      },
      {
        type: "list",
        items: [
          "الشركة المحدودة (aktiebolag، AB): كل شركة محدودة ملزمة بإعداد تقرير سنوي (årsredovisning) وتقديمه إلى هيئة تسجيل الشركات (Bolagsverket)، لذا يجب أن تكون الدفاتر كاملة ومطابَقة في تاريخ الميزانية.",
          "الشركة الفردية (enskild firma): إذا كان صافي المبيعات عادةً لا يتجاوز 3 ملايين كرونة، يجوز إعداد الحسابات الختامية المبسطة (förenklat årsbokslut). والشركات الصغيرة جدًا (50 مستندًا و250 معاملة كحد أقصى في السنة، ومبيعات لا تتجاوز مليون كرونة، ودون معاملات مع دول الاتحاد الأوروبي) يجوز لها وفق توصيات مجلس المعايير المحاسبية تأجيل التسجيل حتى موعد الإقرار الضريبي.",
          "شركة التضامن (handelsbolag، HB): تنطبق عليها مهل التسجيل نفسها التي تنطبق على الشركات الأخرى.",
          "الجمعيات: الجمعية الاقتصادية (ekonomisk förening) ملزمة بتقديم تقريرها السنوي إلى هيئة تسجيل الشركات عن السنوات المالية التي تبدأ في 2025 أو بعدها. أما الجمعية غير الربحية (ideell förening) فتتوقف متطلباتها على نشاطها، ونراجع ذلك معك في البداية.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "أخطاء شائعة وكيف تتجنبها",
      },
      {
        type: "list",
        items: [
          "تأجيل المشتريات النقدية حتى نهاية الربع. المدفوعات النقدية تُسجَّل في موعد أقصاه يوم العمل التالي، حتى لو كان باقي التسجيل ربع سنوي.",
          "التخلص من الإيصالات الورقية دون تحقق. قبل إتلاف الأصل تأكد من نقل كل البيانات، ومن أن النسخة مقروءة، ومن وجود كل الصفحات.",
          "دفع مصاريف شخصية من حساب الشركة وتسجيلها كتكاليف. افصل بين المال الشخصي ومال الشركة من البداية.",
          "عدم مطابقة الحساب البنكي. الفروقات التي تبقى شهورًا يصعب تتبعها، وغالبًا ما تؤدي إلى تصحيحات لاحقة.",
          "نسيان الفواتير غير المدفوعة في نهاية السنة عند استخدام الطريقة النقدية.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "كيف نعمل على دفاترك",
      },
      {
        type: "paragraph",
        text: "ترسل المستندات رقميًا، ونعمل في برنامج [Boknova](boknova:bokforing) من شركتنا الشقيقة أو في Fortnox أو في البرنامج الذي تستخدمه حاليًا. نربط الإيصالات والفواتير بالحركة الصحيحة في البنك. المسؤول هو هادي المعاني (Hadi Al Maani)، مستشار محاسبة معتمد ومستشار رواتب معتمد (Srf). لدينا مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud)، ونعمل رقميًا مع الشركات في كل أنحاء السويد، بالعربية والسويدية والإنجليزية.",
      },
      {
        type: "paragraph",
        text: "[تواصل معنا بخصوص مسك الدفاتر](contact:bookkeeping) لنراجع معك شركتك وطريقة وصول مستنداتك إلينا.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-bookkeeping-what",
    "faq-bookkeeping-software",
    "faq-bookkeeping-quarterly",
    "faq-bookkeeping-cash-method",
    "faq-bookkeeping-archive",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Sveriges riksdag: Bokföringslag (1999:1078)",
      url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/",
    },
    {
      label: "Bokföringsnämnden: Vägledning Bokföring (BFNAR 2013:2)",
      url: "https://www.bfn.se/wp-content/uploads/vl13-2-bokforing.pdf",
    },
    {
      label:
        "Bokföringsnämnden: Ändringar i bokföringslagens arkiveringsregler",
      url: "https://www.bfn.se/andringar-i-bokforingslagens-arkiveringsregler/",
    },
    {
      label: "Skatteverket: Bokföring – vad kräver lagen?",
      url: "https://www.skatteverket.se/foretag/drivaforetag/bokforingochbokslut/bokforingvadkraverlagen.4.18e1b10334ebe8bc80005195.html",
    },
  ],
};

export const bookkeepingFaqs: Faq[] = [
  {
    id: "faq-bookkeeping-what",
    scope: { serviceKey: "bookkeeping" },
    question: {
      sv: "Vad innebär löpande bokföring?",
      en: "What does ongoing bookkeeping involve?",
      ar: "ماذا يعني مسك الدفاتر المستمر؟",
    },
    answer: {
      sv: "Löpande bokföring betyder att företagets affärshändelser bokförs under hela året, inte bara vid bokslutet. Kontanta in- och utbetalningar ska bokföras senast påföljande arbetsdag och andra affärshändelser så snart det kan ske, enligt Bokföringsnämndens allmänna råd normalt inom 50 dagar efter månadens slut. Varje post ska ha en verifikation, och bank, moms och skattekonto stäms av så att bokföringen kan användas för moms, lön och bokslut.",
      en: "Ongoing bookkeeping means the company's transactions are recorded throughout the year, not just at year-end. Cash receipts and payments must be booked by the next working day and other transactions as soon as possible, which under BFN's general guidance normally means within 50 days after the end of the month. Every entry needs a voucher, and the bank, VAT and tax accounts are reconciled so the books can be used for VAT, payroll and year-end.",
      ar: "مسك الدفاتر المستمر يعني تسجيل معاملات الشركة طوال السنة، لا عند الحسابات الختامية فقط. المقبوضات والمدفوعات النقدية تُسجَّل في موعد أقصاه يوم العمل التالي، والمعاملات الأخرى في أقرب وقت ممكن، أي عادةً خلال 50 يومًا بعد نهاية الشهر وفق توصيات مجلس المعايير المحاسبية (BFN). يجب أن يكون لكل قيد مستند محاسبي (verifikation)، وتُطابَق حسابات البنك وضريبة القيمة المضافة والضرائب حتى تصلح الدفاتر أساسًا للضريبة والرواتب والحسابات الختامية.",
    },
  },
  {
    id: "faq-bookkeeping-software",
    scope: { serviceKey: "bookkeeping" },
    question: {
      sv: "Måste jag använda ett visst bokföringsprogram?",
      en: "Do I have to use a specific bookkeeping program?",
      ar: "هل يجب أن أستخدم برنامج محاسبة معينًا؟",
    },
    answer: {
      sv: "Nej. Vi arbetar i Boknova, i Fortnox eller i det program du redan använder. Byter du till oss behöver du alltså inte byta system. Vill du ändå byta program går vi igenom hur tidigare bokföring och öppna fakturor flyttas över, så att ingenting tappas bort på vägen. Underlagen kan du skicka digitalt oavsett vilket program vi arbetar i.",
      en: "No. We work in Boknova, in Fortnox or in the program you already use, so switching to us does not mean switching systems. If you do want to change program, we go through how previous bookkeeping and open invoices are moved across so that nothing gets lost on the way. You can send your records digitally whichever program we work in.",
      ar: "لا. نعمل في برنامج Boknova أو في Fortnox أو في البرنامج الذي تستخدمه حاليًا، فانتقالك إلينا لا يعني تغيير النظام. وإذا أردت تغيير البرنامج، نراجع معك طريقة نقل المحاسبة السابقة والفواتير المفتوحة حتى لا يضيع شيء أثناء الانتقال. ويمكنك إرسال المستندات رقميًا أيًا كان البرنامج الذي نعمل فيه.",
    },
  },
  {
    id: "faq-bookkeeping-quarterly",
    scope: { serviceKey: "bookkeeping" },
    question: {
      sv: "Får jag bokföra en gång i kvartalet?",
      en: "Can I do my bookkeeping once a quarter?",
      ar: "هل يجوز لي مسك الدفاتر مرة كل ربع سنة؟",
    },
    answer: {
      sv: "Ja, om nettoomsättningen normalt är högst 3 miljoner kronor. Då får bokföringen enligt Bokföringsnämndens allmänna råd vänta till 50 dagar efter kvartalets slut. Vid högre omsättning gäller normalt 50 dagar efter månadens slut. Kontanta in- och utbetalningar ska ändå alltid bokföras senast påföljande arbetsdag. Redovisar du moms per månad behöver bokföringen dessutom vara klar innan momsdeklarationen ska lämnas.",
      en: "Yes, if net turnover is normally no more than SEK 3 million. Under BFN's general guidance, booking may then wait until 50 days after the end of the quarter. With higher turnover the limit is normally 50 days after the end of the month. Cash receipts and payments must still always be booked by the next working day. If you report VAT monthly, the books also need to be done before the VAT return is due.",
      ar: "نعم، إذا كان صافي المبيعات عادةً لا يتجاوز 3 ملايين كرونة. عندها يجوز وفق توصيات مجلس المعايير المحاسبية (BFN) تأجيل التسجيل حتى 50 يومًا بعد نهاية الربع. ومع مبيعات أعلى تكون المهلة عادةً 50 يومًا بعد نهاية الشهر. لكن المقبوضات والمدفوعات النقدية تُسجَّل دائمًا في موعد أقصاه يوم العمل التالي. وإذا كنت تقدم إقرار ضريبة القيمة المضافة (momsdeklaration) شهريًا، فيجب أن تكون الدفاتر جاهزة قبل موعده.",
    },
  },
  {
    id: "faq-bookkeeping-cash-method",
    scope: { serviceKey: "bookkeeping" },
    question: {
      sv: "Vad är kontantmetoden och vem får använda den?",
      en: "What is the cash method and who can use it?",
      ar: "ما الطريقة النقدية (kontantmetoden) ومن يحق له استخدامها؟",
    },
    answer: {
      sv: "Med kontantmetoden bokförs fakturor först när de betalas. Den får användas av företag vars nettoomsättning normalt är högst 3 miljoner kronor om året. Vid räkenskapsårets slut ska alla obetalda kund- och leverantörsfakturor ändå bokföras, och i årets sista momsdeklaration ska momsen på obetalda fakturor tas med. Metoden passar företag med få fakturor; med många öppna fakturor ger fakturametoden ofta bättre överblick.",
      en: "Under the cash method, invoices are booked only when they are paid. It may be used by companies whose net turnover is normally no more than SEK 3 million a year. At the end of the financial year all unpaid customer and supplier invoices must still be booked, and the last VAT return of the year must include VAT on unpaid invoices. The method suits businesses with few invoices; with many open invoices the invoice method often gives a clearer overview.",
      ar: "في الطريقة النقدية لا تُسجَّل الفواتير إلا عند دفعها. ويحق استخدامها للشركات التي لا يتجاوز صافي مبيعاتها عادةً 3 ملايين كرونة سنويًا. وفي نهاية السنة المالية يجب مع ذلك تسجيل كل فواتير العملاء والموردين غير المدفوعة، كما يجب أن يشمل آخر إقرار لضريبة القيمة المضافة في السنة الضريبة على الفواتير غير المدفوعة. تناسب هذه الطريقة الشركات ذات الفواتير القليلة، أما مع كثرة الفواتير المفتوحة فطريقة الفواتير تعطي غالبًا صورة أوضح.",
    },
  },
  {
    id: "faq-bookkeeping-archive",
    scope: { serviceKey: "bookkeeping" },
    question: {
      sv: "Hur länge måste jag spara kvitton och verifikationer?",
      en: "How long must I keep receipts and vouchers in Sweden?",
      ar: "كم سنة يجب أن أحفظ الإيصالات والمستندات المحاسبية؟",
    },
    answer: {
      sv: "Räkenskapsinformationen ska sparas till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades. Slutar räkenskapsåret 31 december 2026 ska underlagen alltså sparas till och med 31 december 2033. Sedan 1 juli 2024 får papperskvitton förstöras när de har förts över digitalt på ett sätt som inte riskerar att uppgifter ändras eller försvinner. Det tidigare kravet att spara originalet i tre år är borttaget.",
      en: "Accounting records must be kept through the seventh year after the end of the calendar year in which the financial year ended. If the financial year ends on 31 December 2026, the records must be kept until 31 December 2033. Since 1 July 2024, paper receipts may be destroyed once they have been transferred digitally in a way that carries no risk of the information being changed or lost. The old rule requiring originals to be kept for three years is gone.",
      ar: "يجب حفظ المعلومات المحاسبية حتى نهاية السنة السابعة بعد انتهاء السنة الميلادية التي انتهت فيها السنة المالية. فإذا انتهت السنة المالية في 31 ديسمبر 2026، تُحفظ المستندات حتى 31 ديسمبر 2033. ومنذ 1 يوليو 2024 يجوز إتلاف الإيصالات الورقية بعد نقلها رقميًا بطريقة لا تعرّض المعلومات لخطر التغيير أو الضياع. وقد أُلغي الشرط القديم بحفظ الأصل ثلاث سنوات.",
    },
  },
];
