import type { GlossaryTerm } from "./glossary";
import type { SourceLink } from "./types";

/**
 * Official pages the definitions rest on. Every rule, rate, amount and
 * deadline below was checked against these on 2026-12-07.
 */
const S = {
  bfl: {
    label: "Riksdagen: Bokföringslag (1999:1078)",
    url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/",
  },
  abl: {
    label: "Riksdagen: Aktiebolagslag (2005:551)",
    url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/aktiebolagslag-2005551_sfs-2005-551/",
  },
  momssatser: {
    label: "Skatteverket: Momssatser och undantag från moms",
    url: "https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/momssatserochundantagfranmoms.4.58d555751259e4d66168000409.html",
  },
  deklareraMoms: {
    label: "Skatteverket: Deklarera moms",
    url: "https://www.skatteverket.se/foretag/moms/deklareramoms.4.7459477810df5bccdd480006935.html",
  },
  narMoms: {
    label: "Skatteverket: När ska jag deklarera moms?",
    url: "https://www.skatteverket.se/foretag/moms/deklareramoms/narskajagdeklareramoms.4.6d02084411db6e252fe80008988.html",
  },
  periodisk: {
    label: "Skatteverket: Periodisk sammanställning",
    url: "https://www.skatteverket.se/foretag/moms/deklareramoms/periodisksammanstallningforvarorochtjanster.4.58d555751259e4d661680001093.html",
  },
  omvand: {
    label: "Skatteverket: Omvänd betalningsskyldighet",
    url: "https://www.skatteverket.se/foretag/moms/sarskildamomsregler/omvandbetalningsskyldighet.4.47eb30f51122b1aaad28000258292.html",
  },
  vmb: {
    label: "Skatteverket: Vinstmarginalbeskattning",
    url: "https://www.skatteverket.se/foretag/moms/sarskildamomsregler/vinstmarginalbeskattningavbegagnadevarormedmera.4.58d555751259e4d6616800010756.html",
  },
  bilarMoms: {
    label: "Skatteverket: Bilar och moms",
    url: "https://www.skatteverket.se/foretag/moms/sarskildamomsregler/bilarochmoms.4.58d555751259e4d6616800010628.html",
  },
  startaForetag: {
    label: "Skatteverket: För dig som vill starta företag",
    url: "https://www.skatteverket.se/foretag/drivaforetag/startaochregistrera/fordigsomvillstartaforetag.4.6e8a1495181dad540842251.html",
  },
  verksamtEnskild: {
    label: "Verksamt: Enskild näringsverksamhet",
    url: "https://verksamt.se/starta/valj-foretagsform/enskild-naringsverksamhet",
  },
  preliminarskatt: {
    label: "Skatteverket: Preliminärskatt för företag och föreningar",
    url: "https://www.skatteverket.se/foretag/skatterochavdrag/skattekontobetalaochfatillbaka/preliminarskattforforetagochforeningar.4.233f91f71260075abe8800010616.html",
  },
  skattekonto: {
    label: "Skatteverket: Skattekontot (SKV 408)",
    url: "https://www.skatteverket.se/download/18.70685bee19c85dd5dd0325b/1774273676580/Skattekontobroschyren-skv408-utgava13.pdf",
  },
  ranta: {
    label: "Skatteverket: Ränta på skattekontot",
    url: "https://www.skatteverket.se/privat/skatter/skattekontobetalaochfatillbaka/rantapaskattekontot.4.18e1b10334ebe8bc80002582.html",
  },
  belopp2026: {
    label: "Skatteverket: Belopp och procent 2026",
    url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
  },
  enskildDeklaration: {
    label: "Skatteverket: Deklarera enskild näringsverksamhet",
    url: "https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraenskildnaringsverksamhet.4.133ff59513d6f9ee2ebf00.html",
  },
  ink2: {
    label: "Skatteverket: Deklarera för aktiebolag och ekonomisk förening",
    url: "https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraatettaktiebolagellerenekonomiskforening.4.46ae6b26141980f1e2d1261.html",
  },
  byraanstand: {
    label: "Skatteverket: Byråanstånd",
    url: "https://www.skatteverket.se/foretag/inkomstdeklaration/forredovisningsbyraer/byraanstand.4.5c1163881590be297b51a80.html",
  },
  famansBelopp: {
    label: "Skatteverket: Belopp och procentsatser för fåmansföretag",
    url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/beloppochprocentsatser.4.34f3b0b713e2cf5455b7288.html",
  },
  utdelning: {
    label: "Skatteverket: Utdelning från ditt fåmansföretag",
    url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/utdelningfrandittfamansforetag.4.b1014b415f3321c0de27b1.html",
  },
  arbetsgivaravgifter: {
    label: "Skatteverket: Arbetsgivaravgifter",
    url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/arbetsgivaravgifter.4.233f91f71260075abe8800020817.html",
  },
  agiNar: {
    label: "Skatteverket: När ska jag lämna arbetsgivardeklaration?",
    url: "https://www.skatteverket.se/foretag/arbetsgivare/lamnaarbetsgivardeklaration/narskajaglamnaarbetsgivardeklaration.4.361dc8c15312eff6fd13c11.html",
  },
  agi: {
    label: "Skatteverket: Lämna arbetsgivardeklaration",
    url: "https://www.skatteverket.se/foretag/arbetsgivare/lamnaarbetsgivardeklaration.4.41f1c61d16193087d7fcaeb.html",
  },
  skatteavdrag: {
    label: "Skatteverket: Skatteavdrag",
    url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/skatteavdrag.4.233f91f71260075abe8800021121.html",
  },
  startaAb: {
    label: "Bolagsverket: Starta aktiebolag",
    url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag",
  },
  arsredovisning: {
    label: "Bolagsverket: Årsredovisning för aktiebolag",
    url: "https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag.759.html",
  },
  revisor: {
    label: "Bolagsverket: Revisor i aktiebolag",
    url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag/revisoriaktiebolag.521.html",
  },
  enskildBolagsverket: {
    label: "Bolagsverket: Enskild näringsverksamhet",
    url: "https://bolagsverket.se/foretag/enskildnaringsverksamhet.817.html",
  },
  ideell: {
    label: "Skatteverket: Starta en ideell förening",
    url: "https://www.skatteverket.se/foreningar/driva/ideellforening/startaenideellforening.4.70ac421612e2a997f85800028338.html",
  },
  ekonomisk: {
    label: "Bolagsverket: Starta ekonomisk förening",
    url: "https://bolagsverket.se/forening/ekonomiskforening/startaekonomiskforening.1335.html",
  },
  samordningsnummer: {
    label: "Skatteverket: Samordningsnummer",
    url: "https://www.skatteverket.se/privat/folkbokforing/samordningsnummer.4.5c281c7015abecc2e201130b.html",
  },
  srfArk: {
    label: "Srf konsulterna: Auktoriserad Redovisningskonsult",
    url: "https://www.srfkonsult.se/redovisningskonsult/auktoriserad-redovisningskonsult",
  },
  srfHitta: {
    label: "Srf konsulterna: Hitta konsult",
    url: "https://www.srfkonsult.se/hitta-konsult",
  },
} satisfies Record<string, SourceLink>;

/** The terms of /ordlista; see content/glossary.ts. */
export const glossaryTerms: GlossaryTerm[] = [
  // Bookkeeping
  {
    id: "bokforing",
    sv: "Bokföring",
    en: "Bookkeeping",
    ar: "مسك الدفاتر",
    definition: {
      sv: "Bokföring är att registrera företagets affärshändelser, som försäljning, inköp och betalningar, i tidsordning och på konton. Aktiebolag, handelsbolag och enskilda näringsidkare är bokföringsskyldiga enligt bokföringslagen och behöver en [löpande bokföring](service:bookkeeping). Kontanta in- och utbetalningar ska bokföras senast påföljande arbetsdag, andra affärshändelser så snart det kan ske.",
      en: "Bookkeeping means recording every business transaction, such as sales, purchases and payments, in date order and on accounts. Under the Bookkeeping Act (bokföringslagen), limited companies, partnerships and sole traders must keep [ongoing books](service:bookkeeping). Cash receipts and payments must be recorded by the next working day, and other transactions as soon as possible.",
      ar: "مسك الدفاتر (bokföring) هو تسجيل معاملات الشركة، مثل المبيعات والمشتريات والمدفوعات، بترتيب زمني وفي حسابات محددة. يُلزم قانون المحاسبة (bokföringslagen) الشركات المحدودة وشركات التضامن والشركات الفردية [بمسك الدفاتر بشكل مستمر](service:bookkeeping). تُسجَّل المقبوضات والمدفوعات النقدية في موعد أقصاه يوم العمل التالي، وتُسجَّل المعاملات الأخرى في أقرب وقت ممكن.",
    },
    serviceKey: "bookkeeping",
    source: S.bfl,
  },
  {
    id: "verifikation",
    sv: "Verifikation",
    en: "Voucher (supporting document)",
    ar: "المستند المحاسبي",
    definition: {
      sv: "En verifikation är underlaget som visar en affärshändelse, till exempel ett kvitto, en faktura eller ett kontoutdrag. Varje post i bokföringen ska bygga på en verifikation som visar när affärshändelsen inträffade, vad den avser, beloppet och vem motparten är. Verifikationen får ett nummer eller en annan beteckning och sparas som räkenskapsinformation.",
      en: "A voucher (verifikation) is the record behind a business transaction, such as a receipt, an invoice or a bank statement. Every entry in the books must rest on one, showing when the transaction took place, what it concerns, the amount and who the other party is. Each voucher gets a number or other identifier and is kept as part of the accounting records.",
      ar: "المستند المحاسبي (verifikation) هو الوثيقة التي تثبت معاملة تجارية، مثل إيصال أو فاتورة أو كشف حساب بنكي. يجب أن يستند كل قيد في الدفاتر إلى مستند يبين تاريخ المعاملة وموضوعها ومبلغها والطرف الآخر فيها. يحمل كل مستند رقماً أو علامة تعريف، ويُحفظ ضمن المعلومات المحاسبية (räkenskapsinformation).",
    },
    source: S.bfl,
  },
  {
    id: "rakenskapsar",
    sv: "Räkenskapsår",
    en: "Financial year",
    ar: "السنة المالية",
    definition: {
      sv: "Räkenskapsåret är den period som bokföringen och bokslutet avser, normalt tolv månader. Det kan följa kalenderåret eller vara ett brutet räkenskapsår, till exempel 1 maj till 30 april. När räkenskapsåret slutar styr när bokslutet ska vara klart och när deklarationen och, för aktiebolag, årsredovisningen ska lämnas.",
      en: "The financial year (räkenskapsår) is the period that the books and the year-end accounts cover, normally twelve months. It can follow the calendar year or be a non-calendar year (brutet räkenskapsår), for example 1 May to 30 April. The date it ends decides when the year-end accounts, the tax return and, for a limited company, the annual report are due.",
      ar: "السنة المالية (räkenskapsår) هي الفترة التي تغطيها الدفاتر والحسابات الختامية، وتكون عادة اثني عشر شهراً. قد تتطابق مع السنة الميلادية، وقد تكون سنة مالية مختلفة (brutet räkenskapsår)، مثل الفترة من 1 مايو إلى 30 أبريل. ويحدد تاريخ انتهائها مواعيد الحسابات الختامية (bokslut) والإقرار الضريبي، والتقرير السنوي (årsredovisning) للشركة المحدودة.",
    },
  },
  {
    id: "rakenskapsinformation",
    sv: "Räkenskapsinformation",
    en: "Accounting records",
    ar: "المعلومات المحاسبية",
    definition: {
      sv: "Räkenskapsinformation är allt material som visar och förklarar bokföringen: verifikationer, grundbok, huvudbok, årsbokslut eller årsredovisning och liknande. Den ska sparas i Sverige till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades. Sedan 1 juli 2024 får ett papperskvitto förstöras när det har överförts digitalt på ett säkert sätt.",
      en: "Accounting records (räkenskapsinformation) are everything that shows and explains the books: vouchers, journals, the general ledger, the year-end accounts or annual report and similar material. They must be kept in Sweden until the end of the seventh year after the calendar year in which the financial year ended. Since 1 July 2024 a paper receipt may be destroyed once it has been safely digitised.",
      ar: "المعلومات المحاسبية (räkenskapsinformation) هي كل ما يوضح الدفاتر ويشرحها: المستندات المحاسبية (verifikationer) والسجلات اليومية ودفتر الأستاذ والحسابات الختامية أو التقرير السنوي. يجب حفظها في السويد حتى نهاية السنة السابعة بعد السنة الميلادية التي انتهت فيها السنة المالية. ومنذ 1 يوليو 2024 يجوز إتلاف الإيصال الورقي بعد نقله رقمياً بطريقة آمنة.",
    },
    source: S.bfl,
  },
  {
    id: "kontantmetoden",
    sv: "Kontantmetoden",
    en: "Cash method",
    ar: "الطريقة النقدية",
    definition: {
      sv: "Med kontantmetoden bokför du fakturor när de betalas, i stället för när de skickas eller tas emot som med fakturametoden. Metoden får användas av företag vars årliga nettoomsättning normalt är högst 3 miljoner kronor. Vid räkenskapsårets slut ska alla obetalda kund- och leverantörsfakturor ändå [bokföras](service:bookkeeping). Även momsen redovisas då när betalningen sker.",
      en: "Under the cash method (kontantmetoden) you record invoices when they are paid, rather than when they are sent or received as under the invoice method (fakturametoden). It is open to businesses whose annual net turnover is normally at most SEK 3 million. At the end of the financial year, all unpaid customer and supplier invoices must still be [recorded in the books](service:bookkeeping). VAT then also follows the payments.",
      ar: "في الطريقة النقدية (kontantmetoden) تُسجَّل الفواتير عند دفعها، لا عند إرسالها أو استلامها كما في طريقة الفواتير (fakturametoden). يحق استخدامها للشركات التي لا يتجاوز صافي مبيعاتها السنوية عادةً 3 ملايين كرونة. وفي نهاية السنة المالية يجب [تسجيل](service:bookkeeping) كل فواتير العملاء والموردين غير المدفوعة. وتُحسب ضريبة القيمة المضافة (moms) كذلك عند الدفع.",
    },
    serviceKey: "bookkeeping",
    source: S.bfl,
  },
  {
    id: "avstamning",
    sv: "Avstämning",
    en: "Reconciliation",
    ar: "المطابقة",
    definition: {
      sv: "Avstämning betyder att du jämför saldona i bokföringen med en annan källa och [rättar skillnaderna](service:bookkeeping-correction). Vanligast är att stämma av bankkontot mot kontoutdraget, skattekontot mot Skatteverkets uppgifter och kund- och leverantörsreskontran mot obetalda fakturor. Regelbundna avstämningar gör att fel upptäcks före moms- och arbetsgivardeklarationen och före bokslutet.",
      en: "Reconciliation (avstämning) means comparing the balances in your books with another source and [correcting the differences](service:bookkeeping-correction). The most common checks are the bank account against the bank statement, the tax account against Skatteverket's figures, and the customer and supplier ledgers against unpaid invoices. Regular reconciliation catches errors before the VAT return, the employer declaration and the year-end accounts.",
      ar: "المطابقة (avstämning) هي مقارنة الأرصدة في الدفاتر بمصدر آخر و[تصحيح الفروق](service:bookkeeping-correction). وأكثرها شيوعاً مطابقة الحساب البنكي مع كشف الحساب، والحساب الضريبي (skattekonto) مع بيانات مصلحة الضرائب (Skatteverket)، وحسابات العملاء والموردين مع الفواتير غير المدفوعة. المطابقة المنتظمة تكشف الأخطاء قبل إقرار ضريبة القيمة المضافة وإقرار صاحب العمل والحسابات الختامية.",
    },
    serviceKey: "bookkeeping-correction",
  },
  {
    id: "balansrakning",
    sv: "Balansräkning",
    en: "Balance sheet",
    ar: "الميزانية العمومية",
    definition: {
      sv: "Balansräkningen visar företagets ställning på en viss dag, oftast räkenskapsårets sista dag: vilka tillgångar företaget har och hur de är finansierade med eget kapital och skulder. Tillgångarna är alltid lika stora som eget kapital och skulder tillsammans. Balansräkningen ingår i årsbokslutet och årsredovisningen.",
      en: "The balance sheet (balansräkning) shows the company's position on a given date, usually the last day of the financial year: what it owns and how this is financed through equity and liabilities. Total assets always equal equity plus liabilities. The balance sheet is part of the year-end accounts and the annual report.",
      ar: "الميزانية العمومية (balansräkning) تبين وضع الشركة في يوم محدد، وهو عادةً آخر يوم في السنة المالية: ما تملكه من أصول، وكيف تُموَّل هذه الأصول من حقوق الملكية والديون. ومجموع الأصول يساوي دائماً مجموع حقوق الملكية والديون. وهي جزء من الحسابات الختامية (bokslut) والتقرير السنوي (årsredovisning).",
    },
  },
  {
    id: "resultatrakning",
    sv: "Resultaträkning",
    en: "Income statement",
    ar: "قائمة الدخل",
    definition: {
      sv: "Resultaträkningen sammanfattar företagets intäkter och kostnader under räkenskapsåret och visar om året gav vinst eller förlust. Den ingår tillsammans med balansräkningen i årsbokslutet och årsredovisningen. Resultatet är utgångspunkten för skatteberäkningen i inkomstdeklarationen, även om vissa poster justeras skattemässigt.",
      en: "The income statement (resultaträkning) sums up the company's income and expenses for the financial year and shows whether the year ended in a profit or a loss. Together with the balance sheet it forms part of the year-end accounts and the annual report. The result is the starting point for the tax calculation in the income tax return, although some items are adjusted for tax.",
      ar: "قائمة الدخل (resultaträkning) تلخص إيرادات الشركة ومصروفاتها خلال السنة المالية، وتبين هل انتهت السنة بربح أم بخسارة. وهي مع الميزانية العمومية (balansräkning) جزء من الحسابات الختامية والتقرير السنوي. ونتيجتها هي نقطة البداية لحساب الضريبة في الإقرار الضريبي (inkomstdeklaration)، مع تعديل بعض البنود لأغراض ضريبية.",
    },
  },
  {
    id: "bas-kontoplan",
    sv: "BAS-kontoplan",
    en: "BAS chart of accounts",
    ar: "دليل الحسابات BAS",
    definition: {
      sv: "BAS-kontoplanen är den kontoplan som de flesta svenska företag och bokföringsprogram använder. Varje konto har ett fyrsiffrigt nummer, och den första siffran visar kontoklassen: 1 tillgångar, 2 eget kapital och skulder, 3 intäkter, 4–7 kostnader och 8 finansiella poster, bokslutsdispositioner och skatt. En gemensam kontoplan gör bokföringen lätt att följa för både företaget och redovisningskonsulten.",
      en: "The BAS chart of accounts (BAS-kontoplan) is the chart that most Swedish companies and accounting programs use. Each account has a four-digit number, and the first digit shows its class: 1 assets, 2 equity and liabilities, 3 revenue, 4–7 expenses, and 8 financial items, appropriations and tax. A shared chart makes the books easy to follow for both the business and its accountant.",
      ar: "دليل الحسابات BAS (BAS-kontoplan) هو دليل الحسابات الذي تستخدمه معظم الشركات وبرامج المحاسبة في السويد. لكل حساب رقم من أربع خانات، ويدل الرقم الأول على فئته: 1 للأصول، و2 لحقوق الملكية والديون، و3 للإيرادات، ومن 4 إلى 7 للمصروفات، و8 للبنود المالية والتسويات الختامية والضريبة. ويسهّل الدليل الموحد متابعة الدفاتر على الشركة والمحاسب معاً.",
    },
  },
  {
    id: "sie-fil",
    sv: "SIE-fil",
    en: "SIE file",
    ar: "ملف SIE",
    definition: {
      sv: "En SIE-fil är en textfil i ett svenskt standardformat för att flytta bokföringsdata mellan program. Med den kan du exportera kontoplan, saldon och verifikationer från ett bokföringsprogram och läsa in dem i ett annat, till exempel när du byter program eller när redovisningskonsulten gör bokslutet i sitt eget system.",
      en: "An SIE file is a text file in a Swedish standard format for moving accounting data between programs. It lets you export the chart of accounts, balances and vouchers from one accounting program and import them into another, for example when you switch programs or when your accountant prepares the year-end accounts in their own system.",
      ar: "ملف SIE هو ملف نصي بصيغة سويدية موحدة لنقل البيانات المحاسبية بين البرامج. يمكنك من خلاله تصدير دليل الحسابات والأرصدة والمستندات المحاسبية (verifikationer) من برنامج محاسبة واستيرادها إلى برنامج آخر، مثلاً عند تغيير البرنامج أو عندما يعدّ المحاسب الحسابات الختامية (bokslut) في نظامه الخاص.",
    },
  },

  // VAT
  {
    id: "moms",
    sv: "Moms",
    en: "VAT",
    ar: "ضريبة القيمة المضافة",
    definition: {
      sv: "Moms, eller mervärdesskatt, är en skatt på försäljning av varor och tjänster. Företaget lägger moms på sina priser, drar av momsen på sina inköp och redovisar mellanskillnaden i [momsdeklarationen](service:vat-reporting). Normalskattesatsen är 25 procent, och 12 eller 6 procent gäller för vissa varor och tjänster. Livsmedel har 6 procent moms från 1 april 2026 till 31 december 2027. Mer i guiden om [momssatser](article:vat-rates-sweden).",
      en: "VAT (moms, formally mervärdesskatt) is a tax on sales of goods and services. A business adds VAT to its prices, deducts the VAT on its purchases and reports the difference in its [VAT return](service:vat-reporting). The standard rate is 25 percent, and 12 or 6 percent applies to certain goods and services. Food carries 6 percent VAT from 1 April 2026 to 31 December 2027. More in the guide to [Swedish VAT rates](article:vat-rates-sweden).",
      ar: "ضريبة القيمة المضافة (moms) ضريبة على بيع السلع والخدمات. تضيف الشركة الضريبة إلى أسعارها، وتخصم الضريبة المدفوعة على مشترياتها، وتصرّح بالفرق في [إقرار ضريبة القيمة المضافة](service:vat-reporting). النسبة العامة 25 بالمئة، وتُطبَّق نسبة 12 أو 6 بالمئة على بعض السلع والخدمات. وتخضع المواد الغذائية لنسبة 6 بالمئة من 1 أبريل 2026 حتى 31 ديسمبر 2027. التفاصيل في [دليل نسب ضريبة القيمة المضافة](article:vat-rates-sweden).",
    },
    serviceKey: "vat-reporting",
    source: S.momssatser,
  },
  {
    id: "momsdeklaration",
    sv: "Momsdeklaration",
    en: "VAT return",
    ar: "إقرار ضريبة القيمة المضافة",
    definition: {
      sv: "I momsdeklarationen redovisar företaget utgående och ingående moms för en redovisningsperiod till Skatteverket. Momsen ska vara betald och finnas på skattekontot samma dag som deklarationen ska vara inlämnad. Hur ofta du deklarerar beror på redovisningsperioden. Den som [lämnar momsdeklarationen](service:vat-reporting) för sent får normalt en förseningsavgift på 625 kronor (2026).",
      en: "In the VAT return (momsdeklaration) a business reports its output and input VAT for a reporting period to Skatteverket. The VAT must be paid and on the tax account by the same day the return is due. How often you file depends on your reporting period. [Filing the VAT return](service:vat-reporting) late normally costs a late-filing fee of SEK 625 (2026).",
      ar: "في إقرار ضريبة القيمة المضافة (momsdeklaration) تصرّح الشركة لمصلحة الضرائب (Skatteverket) بضريبة المبيعات وضريبة المشتريات عن فترة الإقرار. يجب أن يصل مبلغ الضريبة إلى الحساب الضريبي (skattekonto) في اليوم نفسه الذي يُستحق فيه الإقرار. ويتوقف عدد مرات الإقرار على فترة الإقرار. و[تقديم الإقرار](service:vat-reporting) متأخراً يعني عادةً رسوم تأخير (förseningsavgift) قدرها 625 كرونة (2026).",
    },
    serviceKey: "vat-reporting",
    source: S.deklareraMoms,
  },
  {
    id: "ingaende-moms",
    sv: "Ingående moms",
    en: "Input VAT",
    ar: "ضريبة المدخلات",
    definition: {
      sv: "Ingående moms är momsen på företagets inköp, till exempel varor, verktyg och tjänster. Görs inköpet för en momspliktig verksamhet drar du av den ingående momsen i momsdeklarationen. Vissa inköp ger inget eller bara delvis avdrag: när du köper en personbil får du normalt inte dra av momsen, och när du hyr en personbil får du dra av 50 procent.",
      en: "Input VAT (ingående moms) is the VAT on the business's purchases, such as goods, tools and services. If the purchase is for VAT-liable activity, you deduct the input VAT in the VAT return. Some purchases give no deduction or only part of one: buying a passenger car normally gives no deduction, while renting one gives a 50 percent deduction.",
      ar: "ضريبة المدخلات (ingående moms) هي ضريبة القيمة المضافة على مشتريات الشركة، مثل البضائع والأدوات والخدمات. إذا كان الشراء لنشاط خاضع للضريبة تخصمها في إقرار ضريبة القيمة المضافة (momsdeklaration). وبعض المشتريات لا تمنح خصماً أو تمنح خصماً جزئياً فقط: فشراء سيارة ركاب لا يمنح عادةً حق الخصم، أما استئجارها فيمنح خصم 50 بالمئة.",
    },
    source: S.bilarMoms,
  },
  {
    id: "utgaende-moms",
    sv: "Utgående moms",
    en: "Output VAT",
    ar: "ضريبة المخرجات",
    definition: {
      sv: "Utgående moms är den moms som företaget tar ut av sina kunder när det säljer varor och tjänster. Den ska anges på fakturan och redovisas i momsdeklarationen. Det som blir kvar efter avdrag för ingående moms betalar du till Skatteverket. Är den ingående momsen större än den utgående får du i stället tillbaka mellanskillnaden.",
      en: "Output VAT (utgående moms) is the VAT a business charges its customers when it sells goods and services. It must be shown on the invoice and reported in the VAT return. What remains after deducting input VAT is paid to Skatteverket. If input VAT is larger than output VAT, you get the difference back instead.",
      ar: "ضريبة المخرجات (utgående moms) هي ضريبة القيمة المضافة التي تحصّلها الشركة من عملائها عند بيع السلع والخدمات. يجب أن تظهر في الفاتورة وأن يُصرَّح بها في إقرار ضريبة القيمة المضافة (momsdeklaration). وما يتبقى بعد خصم ضريبة المدخلات تدفعه لمصلحة الضرائب (Skatteverket). وإذا كانت ضريبة المدخلات أكبر استرددت الفرق.",
    },
  },
  {
    id: "redovisningsperiod",
    sv: "Redovisningsperiod (moms)",
    en: "VAT reporting period",
    ar: "فترة إقرار ضريبة القيمة المضافة",
    definition: {
      sv: "Redovisningsperioden är den period som varje momsdeklaration avser: månad, kvartal eller helår. Den beror på företagets beskattningsunderlag för moms. Med högst 1 miljon kronor är helår det normala, med högst 40 miljoner kronor kvartal och över 40 miljoner kronor månad. Den som väljer att [redovisa momsen](service:vat-reporting) oftare kan gå tillbaka till en längre period först efter 24 månader.",
      en: "The reporting period (redovisningsperiod) is the period each VAT return covers: a month, a quarter or a full year. It depends on the business's taxable turnover for VAT. Up to SEK 1 million the normal period is the year, up to SEK 40 million the quarter, and above SEK 40 million the month. If you choose to [report VAT](service:vat-reporting) more often, you can only switch back after 24 months.",
      ar: "فترة الإقرار (redovisningsperiod) هي المدة التي يغطيها كل إقرار لضريبة القيمة المضافة: شهر أو ربع سنة أو سنة كاملة. وتتحدد بحسب الأساس الخاضع للضريبة لدى الشركة. فإذا لم يتجاوز مليون كرونة تكون الفترة عادةً سنة، وإذا لم يتجاوز 40 مليون كرونة تكون ربع سنة، وفوق ذلك تكون شهراً. ومن اختار [الإقرار](service:vat-reporting) بوتيرة أكثر لا يعود إلى فترة أطول إلا بعد 24 شهراً.",
    },
    serviceKey: "vat-reporting",
    source: S.narMoms,
  },
  {
    id: "periodisk-sammanstallning",
    sv: "Periodisk sammanställning",
    en: "EC sales list",
    ar: "الكشف الدوري للمبيعات داخل الاتحاد الأوروبي",
    definition: {
      sv: "Periodisk sammanställning är en redovisning till Skatteverket av momsfri försäljning av varor och tjänster till företag i andra EU-länder. Momsregistrerade företag lämnar den per månad eller kvartal, senast den 25:e i månaden efter perioden i e-tjänsten eller den 20:e på pappersblankett. Den lämnas vid sidan av [momsdeklarationen](service:vat-reporting). Kommer den in för sent är förseningsavgiften 1 250 kronor (2026).",
      en: "The EC sales list (periodisk sammanställning) reports a business's VAT-free sales of goods and services to businesses in other EU countries to Skatteverket. VAT-registered businesses file it monthly or quarterly, by the 25th of the month after the period in the e-service, or the 20th on a paper form. It is filed alongside the [VAT return](service:vat-reporting). A late list costs a SEK 1,250 fee (2026).",
      ar: "الكشف الدوري (periodisk sammanställning) هو تقرير يُقدَّم لمصلحة الضرائب (Skatteverket) عن مبيعات السلع والخدمات المعفاة من الضريبة إلى شركات في دول أخرى من الاتحاد الأوروبي. تقدّمه الشركات المسجلة في ضريبة القيمة المضافة شهرياً أو ربع سنوياً، في موعد أقصاه يوم 25 من الشهر التالي للفترة عبر الخدمة الإلكترونية، أو يوم 20 على النموذج الورقي. ويُقدَّم إلى جانب [إقرار ضريبة القيمة المضافة](service:vat-reporting). ورسوم التأخير 1250 كرونة (2026).",
    },
    serviceKey: "vat-reporting",
    source: S.periodisk,
  },
  {
    id: "omvand-betalningsskyldighet",
    sv: "Omvänd betalningsskyldighet",
    en: "Reverse charge",
    ar: "الاحتساب العكسي للضريبة",
    definition: {
      sv: "Omvänd betalningsskyldighet, i äldre texter omvänd skattskyldighet, betyder att köparen och inte säljaren räknar ut och redovisar momsen. Det gäller till exempel när ett svenskt företag köper tjänster från ett annat EU-land. Säljaren skriver ”omvänd betalningsskyldighet” och köparens momsregistreringsnummer på fakturan. Köparen redovisar utgående moms och drar av den som ingående moms om inköpet görs i momspliktig verksamhet.",
      en: "Reverse charge (omvänd betalningsskyldighet, in older texts omvänd skattskyldighet) means the buyer, not the seller, calculates and reports the VAT. It applies, for example, when a Swedish business buys services from another EU country. The seller writes “omvänd betalningsskyldighet” and the buyer's VAT number on the invoice. The buyer reports output VAT and deducts it as input VAT if the purchase is for VAT-liable activity.",
      ar: "الاحتساب العكسي (omvänd betalningsskyldighet، ويُسمّى في النصوص القديمة omvänd skattskyldighet) يعني أن المشتري لا البائع هو من يحسب ضريبة القيمة المضافة ويصرّح بها. ويُطبَّق مثلاً عندما تشتري شركة سويدية خدمات من دولة أخرى في الاتحاد الأوروبي. يكتب البائع على الفاتورة عبارة الاحتساب العكسي ورقم التسجيل الضريبي للمشتري. ويصرّح المشتري بضريبة المخرجات، ويخصمها كضريبة مدخلات إذا كان الشراء لنشاط خاضع للضريبة.",
    },
    source: S.omvand,
  },
  {
    id: "vmb",
    sv: "Vinstmarginalbeskattning (VMB)",
    en: "Margin scheme (VMB)",
    ar: "ضريبة هامش الربح",
    definition: {
      sv: "Vinstmarginalbeskattning (VMB) är en särskild momsregel för handel med begagnade varor, till exempel [begagnade bilar](service:car-dealership-accounting), samt konst, samlarföremål och antikviteter. Momsen beräknas bara på vinstmarginalen, skillnaden mellan försäljnings- och inköpspriset, och blir 20 procent av marginalen vid momssatsen 25 procent. Varan ska ha köpts utan avdragsrätt för moms, till exempel från en privatperson. Fakturan får inte visa något momsbelopp.",
      en: "The margin scheme (vinstmarginalbeskattning, VMB) is a special VAT rule for selling second-hand goods, such as [used cars](service:car-dealership-accounting), art, collectors' items and antiques. VAT is charged only on the margin, the selling price minus the purchase price: 20 percent of the margin at the 25 percent rate. The item must have been bought without a VAT deduction, for example from a private person. The invoice shows no VAT amount.",
      ar: "ضريبة هامش الربح (VMB) قاعدة خاصة لضريبة القيمة المضافة في تجارة السلع المستعملة، مثل [السيارات المستعملة](service:car-dealership-accounting)، وكذلك الأعمال الفنية والمقتنيات والتحف. تُحسب الضريبة على هامش الربح فقط، أي الفرق بين سعر البيع وسعر الشراء، وتساوي 20 بالمئة من الهامش عند نسبة 25 بالمئة. ويجب أن تكون السلعة مشتراة دون حق خصم الضريبة، مثلاً من شخص عادي. ولا يجوز أن تُظهر الفاتورة أي مبلغ ضريبة.",
    },
    serviceKey: "car-dealership-accounting",
    source: S.vmb,
  },

  // Tax forms, tax account, income tax
  {
    id: "f-skatt",
    sv: "F-skatt",
    en: "F-tax approval",
    ar: "شهادة الضريبة F",
    definition: {
      sv: "F-skatt är ett godkännande från Skatteverket som visar att du driver näringsverksamhet och själv betalar din preliminära skatt och dina avgifter. Den som köper tjänster av dig behöver då inte göra skatteavdrag eller betala arbetsgivaravgifter. Du ansöker kostnadsfritt när du [registrerar företaget](service:business-registration) i tjänsten för företagsregistrering på verksamt.se. Aktiebolag och handelsbolag registreras först hos Bolagsverket. Mer i guiden om [F-skatt och FA-skatt](article:f-skatt-sweden).",
      en: "F-tax (F-skatt) is an approval from Skatteverket showing that you run a business and pay your own preliminary tax and contributions. Customers who buy services from you then do not withhold tax or pay employer contributions. You apply free of charge when you [register the business](service:business-registration) in the company registration service on verksamt.se. Limited companies and partnerships register with Bolagsverket first. More in the guide to [F-tax and FA-tax](article:f-skatt-sweden).",
      ar: "شهادة الضريبة F (F-skatt) موافقة من مصلحة الضرائب (Skatteverket) تثبت أنك تمارس نشاطاً تجارياً وتدفع ضريبتك المسبقة ورسومك بنفسك. لذلك لا يقتطع من يشتري خدماتك ضريبة منها ولا يدفع عنها رسوم صاحب العمل. تقدّم الطلب مجاناً عند [تسجيل الشركة](service:business-registration) في خدمة تسجيل الشركات على موقع verksamt.se. وتُسجَّل الشركة المحدودة وشركة التضامن أولاً لدى هيئة تسجيل الشركات (Bolagsverket). التفاصيل في [دليل شهادة الضريبة F](article:f-skatt-sweden).",
    },
    serviceKey: "business-registration",
    source: S.startaForetag,
  },
  {
    id: "fa-skatt",
    sv: "FA-skatt",
    en: "FA-tax approval",
    ar: "شهادة الضريبة FA",
    definition: {
      sv: "FA-skatt är F-skatt med villkor. Den är till för den som är anställd och samtidigt driver enskild näringsverksamhet vid sidan av. F-skatten gäller då bara i näringsverksamheten, medan arbetsgivaren drar skatt på lönen som vanligt. Du ansöker på samma sätt som för F-skatt, i tjänsten för företagsregistrering på verksamt.se.",
      en: "FA-tax (FA-skatt) is a conditional F-tax approval. It is for people who are employed and also run a sole-trader business on the side. The F-tax then applies only to the business, while the employer withholds tax from the salary as usual. You apply the same way as for F-tax, in the company registration service on verksamt.se.",
      ar: "شهادة الضريبة FA (FA-skatt) هي شهادة ضريبة F مشروطة. وهي لمن يعمل موظفاً ويمارس في الوقت نفسه نشاطاً تجارياً كشركة فردية (enskild firma). تسري شهادة F عندها على النشاط التجاري فقط، بينما يقتطع صاحب العمل الضريبة من الراتب كالمعتاد. ويُقدَّم الطلب بالطريقة نفسها كشهادة F، في خدمة تسجيل الشركات على موقع verksamt.se.",
    },
    source: S.verksamtEnskild,
  },
  {
    id: "a-skatt",
    sv: "A-skatt",
    en: "A-tax",
    ar: "الضريبة A",
    definition: {
      sv: "A-skatt är den vanliga skatteformen för anställda. Arbetsgivaren drar preliminär skatt från lönen och betalar arbetsgivaravgifter på den. Den som inte är godkänd för F-skatt har A-skatt. Betalar ditt företag ersättning för arbete till någon som saknar F-skatt ska du därför som regel göra skatteavdrag och kan behöva betala arbetsgivaravgifter.",
      en: "A-tax (A-skatt) is the ordinary tax status of employees. The employer withholds preliminary tax from the pay and pays employer contributions on it. Anyone not approved for F-tax has A-tax. So if your business pays someone without F-tax for work, you must as a rule withhold tax and may have to pay employer contributions.",
      ar: "الضريبة A (A-skatt) هي الوضع الضريبي المعتاد للموظفين. يقتطع صاحب العمل الضريبة المسبقة من الراتب ويدفع عنه رسوم صاحب العمل (arbetsgivaravgifter). وكل من لا يحمل شهادة الضريبة F (F-skatt) يخضع للضريبة A. لذلك إذا دفعت شركتك أجراً عن عمل لشخص لا يحمل شهادة F، فعليك في الغالب اقتطاع الضريبة، وقد تلزمك رسوم صاحب العمل.",
    },
    source: S.skatteavdrag,
  },
  {
    id: "preliminarskatt",
    sv: "Preliminärskatt",
    en: "Preliminary tax",
    ar: "الضريبة المسبقة",
    definition: {
      sv: "Preliminärskatt är skatt som betalas i förskott under året. Anställda betalar den genom arbetsgivarens skatteavdrag. Med F-skatt får du i stället debiterad preliminärskatt, beräknad på din preliminära inkomstdeklaration, och betalar lika stora belopp varje månad till skattekontot, normalt senast den 12:e, i januari och augusti den 17:e. Ändras inkomsten kan du lämna en ny preliminär inkomstdeklaration.",
      en: "Preliminary tax (preliminärskatt) is tax paid in advance during the year. Employees pay it through their employer's withholding. With F-tax you are instead charged preliminary tax based on your preliminary income return, and pay the same amount each month to the tax account, normally by the 12th, or the 17th in January and August. If your income changes, you can file a new preliminary return.",
      ar: "الضريبة المسبقة (preliminärskatt) ضريبة تُدفع مقدماً خلال السنة. يدفعها الموظفون عن طريق الاقتطاع من رواتبهم. أما صاحب شهادة الضريبة F (F-skatt) فتُفرض عليه ضريبة مسبقة محسوبة على أساس إقراره المبدئي للدخل، ويدفع المبلغ نفسه كل شهر إلى الحساب الضريبي (skattekonto)، عادةً قبل يوم 12، أو يوم 17 في يناير وأغسطس. وإذا تغير دخلك يمكنك تقديم إقرار مبدئي جديد.",
    },
    source: S.preliminarskatt,
  },
  {
    id: "skattekonto",
    sv: "Skattekonto",
    en: "Tax account",
    ar: "الحساب الضريبي",
    definition: {
      sv: "Skattekontot är företagets konto hos Skatteverket. Där bokas moms, arbetsgivaravgifter, avdragen skatt, preliminärskatt och slutlig skatt, och där syns dina inbetalningar. Pengarna ska finnas på kontot senast på förfallodagen. Saknas pengar tar Skatteverket ut kostnadsränta. Stäm av skattekontot mot bokföringen varje månad så att du ser skulder och fel i tid.",
      en: "The tax account (skattekonto) is the business's account with Skatteverket. VAT, employer contributions, withheld tax, preliminary tax and final tax are all booked there, along with your payments. The money must be on the account by the due date. If it is short, Skatteverket charges cost interest. Reconcile the tax account with your books every month so you spot debts and errors in time.",
      ar: "الحساب الضريبي (skattekonto) هو حساب الشركة لدى مصلحة الضرائب (Skatteverket). تُسجَّل فيه ضريبة القيمة المضافة ورسوم صاحب العمل والضريبة المقتطعة والضريبة المسبقة والضريبة النهائية، وتظهر فيه مدفوعاتك. يجب أن يصل المال إلى الحساب في موعد أقصاه تاريخ الاستحقاق. وإذا نقص الرصيد تُحتسب فائدة التأخير (kostnadsränta). طابِق الحساب الضريبي مع دفاترك كل شهر لتكتشف الديون والأخطاء في وقتها.",
    },
    source: S.skattekonto,
  },
  {
    id: "kostnadsranta",
    sv: "Kostnadsränta",
    en: "Cost interest",
    ar: "فائدة التأخير",
    definition: {
      sv: "Kostnadsränta är den ränta Skatteverket tar ut när det fattas pengar på skattekontot. Fram till förfallodagen gäller låg kostnadsränta, som är lika med basräntan. Efter förfallodagen gäller hög kostnadsränta, som är basräntan plus 15 procentenheter. Räntan beräknas dag för dag och får inte dras av som en kostnad.",
      en: "Cost interest (kostnadsränta) is the interest Skatteverket charges when the tax account is short of money. Up to the due date the low rate applies, equal to the base rate (basränta). After the due date the high rate applies, which is the base rate plus 15 percentage points. Interest is calculated day by day and is not tax-deductible.",
      ar: "فائدة التأخير (kostnadsränta) هي الفائدة التي تفرضها مصلحة الضرائب (Skatteverket) عندما ينقص الرصيد في الحساب الضريبي (skattekonto). حتى تاريخ الاستحقاق تُطبَّق فائدة منخفضة تساوي سعر الفائدة الأساسي (basränta). وبعد تاريخ الاستحقاق تُطبَّق فائدة مرتفعة تساوي السعر الأساسي مضافاً إليه 15 نقطة مئوية. وتُحسب الفائدة يومياً، ولا يجوز خصمها كمصروف.",
    },
    source: S.ranta,
  },
  {
    id: "inkomstdeklaration",
    sv: "Inkomstdeklaration",
    en: "Income tax return",
    ar: "الإقرار الضريبي",
    definition: {
      sv: "Inkomstdeklarationen är den årliga deklarationen av inkomster till Skatteverket. Privatpersoner och enskilda näringsidkare lämnar Inkomstdeklaration 1, där firmans resultat redovisas på NE-bilagan. Aktiebolag och ekonomiska föreningar lämnar Inkomstdeklaration 2 (INK2). Utifrån [deklarationen](service:tax-reporting) beslutar Skatteverket om slutlig skatt, och skillnaden mot den preliminärskatt du har betalat ska betalas in eller betalas tillbaka.",
      en: "The income tax return (inkomstdeklaration) is the yearly declaration of income to Skatteverket. Individuals and sole traders file Inkomstdeklaration 1, reporting the business result on the NE-bilaga. Limited companies and economic associations file Inkomstdeklaration 2 (INK2). Based on the [tax return](service:tax-reporting), Skatteverket sets the final tax, and the difference from the preliminary tax you paid is either charged or refunded.",
      ar: "الإقرار الضريبي (inkomstdeklaration) هو التصريح السنوي بالدخل لمصلحة الضرائب (Skatteverket). يقدّم الأفراد وأصحاب الشركات الفردية الإقرار رقم 1، ويُصرَّح بنتيجة النشاط في ملحق NE (NE-bilaga). وتقدّم الشركات المحدودة والجمعيات الاقتصادية إقرار الشركات (INK2). وبناءً على [الإقرار](service:tax-reporting) تحدد مصلحة الضرائب الضريبة النهائية، ثم يُدفع الفرق عن الضريبة المسبقة أو يُسترد.",
    },
    serviceKey: "tax-reporting",
    source: S.enskildDeklaration,
  },
  {
    id: "ne-bilaga",
    sv: "NE-bilaga",
    en: "NE form (sole traders)",
    ar: "ملحق NE",
    definition: {
      sv: "NE-bilagan är den bilaga till Inkomstdeklaration 1 där en enskild näringsidkare redovisar årets resultat från firman. Uppgifterna hämtas från årsbokslutet eller det förenklade årsbokslutet och justeras sedan skattemässigt, bland annat med avdrag för egenavgifter. [NE-bilagan](service:tax-reporting) lämnas samtidigt som den privata deklarationen, senast den 2 maj året efter inkomståret eller närmaste vardag därefter, om du inte har anstånd. Mer i guiden om [NE-bilagan](article:ne-bilaga-sole-trader).",
      en: "The NE form (NE-bilaga) is the attachment to Inkomstdeklaration 1 where a sole trader reports the year's business result. The figures come from the year-end accounts or simplified year-end accounts and are then adjusted for tax, including a deduction for self-employment contributions. The [NE form](service:tax-reporting) is filed with the personal return, by 2 May the year after the income year or the next weekday, unless you have an extension. More in the guide to [the NE form](article:ne-bilaga-sole-trader).",
      ar: "ملحق NE (NE-bilaga) هو الملحق الذي يرفقه صاحب الشركة الفردية (enskild firma) بإقراره الضريبي الشخصي ليصرّح بنتيجة نشاطه خلال السنة. تؤخذ الأرقام من الحسابات الختامية (bokslut) أو الحسابات الختامية المبسطة (förenklat årsbokslut)، ثم تُعدَّل لأغراض ضريبية، ومنها خصم الرسوم الاجتماعية الذاتية. ويُقدَّم [ملحق NE](service:tax-reporting) مع الإقرار الشخصي في موعد أقصاه 2 مايو من السنة التالية أو يوم العمل الذي يليه، ما لم تحصل على مهلة. التفاصيل في [دليل ملحق NE](article:ne-bilaga-sole-trader).",
    },
    serviceKey: "tax-reporting",
    source: S.enskildDeklaration,
  },
  {
    id: "ink2",
    sv: "INK2 (Inkomstdeklaration 2)",
    en: "INK2 (company tax return)",
    ar: "إقرار الشركات INK2",
    definition: {
      sv: "INK2 är den årliga inkomstdeklarationen för aktiebolag och ekonomiska föreningar. Sista dag beror på när räkenskapsåret slutar, och den som lämnar digitalt får en månad längre tid. Ett aktiebolag med kalenderår som räkenskapsår ska [lämna INK2](service:tax-reporting) för 2026 digitalt senast 2 augusti 2027. Byråanstånd finns inte för INK2.",
      en: "INK2 is the yearly income tax return for limited companies and economic associations. The deadline depends on when the financial year ends, and filing digitally gives one extra month. A limited company whose financial year is the calendar year must [file its INK2](service:tax-reporting) for 2026 digitally by 2 August 2027. The accounting-firm extension (byråanstånd) does not apply to INK2.",
      ar: "إقرار الشركات (INK2) هو الإقرار الضريبي السنوي للشركات المحدودة والجمعيات الاقتصادية. يتوقف موعده على تاريخ انتهاء السنة المالية (räkenskapsår)، ويمنح التقديم الإلكتروني شهراً إضافياً. فالشركة المحدودة التي تتطابق سنتها المالية مع السنة الميلادية [تقدّم إقرار INK2](service:tax-reporting) عن سنة 2026 إلكترونياً في موعد أقصاه 2 أغسطس 2027. ولا تسري مهلة المكتب (byråanstånd) على هذا الإقرار.",
    },
    serviceKey: "tax-reporting",
    source: S.ink2,
  },
  {
    id: "k10",
    sv: "K10",
    en: "K10 form",
    ar: "نموذج K10",
    definition: {
      sv: "K10 är blanketten som delägare med kvalificerade aktier i ett fåmansföretag lämnar med sin privata deklaration. På den beräknar du gränsbeloppet, alltså hur mycket utdelning som beskattas med 20 procent, och redovisar utdelning och kapitalvinst. Från inkomståret 2026 gäller förenklade regler med ett grundbelopp på 322 400 kronor. [Blanketten](service:tax-reporting) följer 3:12-reglerna. Mer i guiden om [K10 och gränsbeloppet](article:k10-3-12-rules).",
      en: "K10 is the form that owners of qualified shares in a closely held company (fåmansföretag) file with their personal tax return. On it you calculate the threshold amount (gränsbelopp), meaning how much dividend is taxed at 20 percent, and report dividends and capital gains. From income year 2026 simpler rules apply, with a basic amount of SEK 322,400. The [form](service:tax-reporting) follows the 3:12 rules. More in the guide to [K10 and the gränsbelopp](article:k10-3-12-rules).",
      ar: "نموذج K10 هو النموذج الذي يرفقه مالكو الأسهم المؤهلة في الشركات المغلقة (fåmansföretag) بإقرارهم الضريبي الشخصي. تحسب فيه الحد المسموح (gränsbelopp)، أي مقدار الأرباح الموزعة الذي يخضع لضريبة 20 بالمئة، وتصرّح فيه بالأرباح الموزعة وأرباح بيع الأسهم. ومن سنة الدخل 2026 تُطبَّق قواعد مبسطة بمبلغ أساسي قدره 322400 كرونة. ويتبع [النموذج](service:tax-reporting) قواعد 3:12. التفاصيل في [دليل نموذج K10](article:k10-3-12-rules).",
    },
    serviceKey: "tax-reporting",
    source: S.famansBelopp,
  },
  {
    id: "3-12-reglerna",
    sv: "3:12-reglerna",
    en: "3:12 rules",
    ar: "قواعد 3:12",
    definition: {
      sv: "3:12-reglerna är skattereglerna för utdelning och kapitalvinst på kvalificerade aktier i fåmansföretag, där ägarna själva arbetar i bolaget. Utdelning upp till gränsbeloppet beskattas med 20 procent. Utdelning över gränsbeloppet beskattas som inkomst av tjänst, upp till ett tak. Reglerna förenklades från inkomståret 2026, och beräkningen görs på blankett K10. Mer i guiden om [3:12-reglerna](article:k10-3-12-rules).",
      en: "The 3:12 rules (3:12-reglerna) are the tax rules for dividends and capital gains on qualified shares in closely held companies, where the owners work in the business. Dividends up to the threshold amount (gränsbelopp) are taxed at 20 percent. Dividends above it are taxed as employment income, up to a cap. The rules were simplified from income year 2026, and the calculation is made on form K10. More in the guide to [the 3:12 rules](article:k10-3-12-rules).",
      ar: "قواعد 3:12 (3:12-reglerna) هي القواعد الضريبية للأرباح الموزعة وأرباح بيع الأسهم المؤهلة في الشركات المغلقة (fåmansföretag) التي يعمل فيها مالكوها. تخضع الأرباح الموزعة حتى الحد المسموح (gränsbelopp) لضريبة 20 بالمئة. وما يزيد عليه يُعامَل كدخل من العمل حتى سقف محدد. وقد بُسّطت القواعد ابتداءً من سنة الدخل 2026، ويُجرى الحساب على نموذج K10. التفاصيل في [دليل قواعد 3:12](article:k10-3-12-rules).",
    },
    source: S.utdelning,
  },
  {
    id: "utdelning",
    sv: "Utdelning",
    en: "Dividend",
    ar: "توزيع الأرباح",
    definition: {
      sv: "Utdelning är den del av ett aktiebolags vinst som betalas ut till aktieägarna. Den beslutas av bolagsstämman, oftast på årsstämman. För ägare i fåmansföretag styr 3:12-reglerna hur utdelningen beskattas: upp till gränsbeloppet är skatten 20 procent. [Valet mellan lön och utdelning](service:advisory) påverkar både skatten och den framtida pensionen.",
      en: "A dividend (utdelning) is the part of a limited company's profit paid out to its shareholders. It is decided by the shareholders' meeting, usually the annual general meeting. For owners of closely held companies, the 3:12 rules decide how it is taxed: up to the threshold amount the tax is 20 percent. [The choice between salary and dividend](service:advisory) affects both tax and future pension.",
      ar: "توزيع الأرباح (utdelning) هو الجزء من ربح الشركة المحدودة الذي يُدفع للمساهمين. ويُقرَّر في اجتماع المساهمين، وغالباً في الاجتماع السنوي. وبالنسبة لمالكي الشركات المغلقة تحدد قواعد 3:12 ونموذج K10 كيفية فرض الضريبة عليه: فحتى الحد المسموح تكون الضريبة 20 بالمئة. و[الاختيار بين الراتب وتوزيع الأرباح](service:advisory) يؤثر في الضريبة وفي التقاعد مستقبلاً.",
    },
    serviceKey: "advisory",
    source: S.utdelning,
  },

  // Payroll
  {
    id: "arbetsgivaravgifter",
    sv: "Arbetsgivaravgifter",
    en: "Employer contributions",
    ar: "رسوم صاحب العمل",
    definition: {
      sv: "Arbetsgivaravgifter är sociala avgifter som arbetsgivaren betalar på bruttolön och förmåner, utöver själva lönen. Full avgift är 31,42 procent både 2026 och 2027. Lägre avgifter gäller för vissa äldre anställda och, tillfälligt från 1 april 2026 till 30 september 2027, för unga mellan 19 och 23 år. Avgifterna redovisas i [arbetsgivardeklarationen](service:payroll) och betalas till skattekontot.",
      en: "Employer contributions (arbetsgivaravgifter) are social security charges the employer pays on gross pay and benefits, on top of the pay itself. The full rate is 31.42 percent in both 2026 and 2027. Lower rates apply to some older employees and, temporarily from 1 April 2026 to 30 September 2027, to young people aged 19 to 23. They are reported in the [employer declaration](service:payroll) and paid to the tax account.",
      ar: "رسوم صاحب العمل (arbetsgivaravgifter) رسوم اجتماعية يدفعها صاحب العمل على إجمالي الراتب والمزايا، إضافة إلى الراتب نفسه. النسبة الكاملة 31.42 بالمئة في 2026 و2027. وتُطبَّق نسب أقل على بعض الموظفين الأكبر سناً، وبصفة مؤقتة من 1 أبريل 2026 حتى 30 سبتمبر 2027 على الشباب بين 19 و23 سنة. ويُصرَّح بها في [إقرار صاحب العمل](service:payroll) وتُدفع إلى الحساب الضريبي.",
    },
    serviceKey: "payroll",
    source: S.arbetsgivaravgifter,
  },
  {
    id: "arbetsgivardeklaration",
    sv: "Arbetsgivardeklaration (AGI)",
    en: "Employer declaration (AGI)",
    ar: "إقرار صاحب العمل",
    definition: {
      sv: "Arbetsgivardeklarationen (AGI) lämnas till Skatteverket varje månad av den som betalar ut lön. Den visar lön, förmåner och avdragen skatt för varje anställd och arbetsgivaravgifterna för hela företaget. Med en omsättning på högst 40 miljoner kronor ska den lämnas och betalas senast den 12:e månaden efter utbetalningen, i januari och augusti den 17:e. En registrerad arbetsgivare deklarerar noll även en månad utan [lön](service:payroll).",
      en: "Anyone who pays wages files the employer declaration (arbetsgivardeklaration, AGI) with Skatteverket monthly. It shows pay, benefits and withheld tax per employee, and the employer contributions in total. With turnover of at most SEK 40 million it is filed and paid by the 12th of the month after payment, or the 17th in January and August. A registered employer files a zero return even in a month without [payroll](service:payroll).",
      ar: "إقرار صاحب العمل (arbetsgivardeklaration أو AGI) يقدّمه كل من يدفع رواتب إلى مصلحة الضرائب (Skatteverket) كل شهر. يبين الراتب والمزايا والضريبة المقتطعة لكل موظف، ورسوم صاحب العمل عن الشركة كلها. إذا لم يتجاوز رقم الأعمال 40 مليون كرونة يُقدَّم ويُدفع في موعد أقصاه يوم 12 من الشهر التالي للدفع، ويوم 17 في يناير وأغسطس. ويقدّم صاحب العمل المسجل إقراراً صفرياً حتى في شهر بلا [رواتب](service:payroll).",
    },
    serviceKey: "payroll",
    source: S.agiNar,
  },
  {
    id: "skatteavdrag",
    sv: "Skatteavdrag",
    en: "Tax withholding",
    ar: "الاقتطاع الضريبي",
    definition: {
      sv: "Skatteavdrag är den preliminära skatt som arbetsgivaren drar från den anställdes lön och betalar in till Skatteverket. Avdraget görs enligt skattetabellen när lönen är huvudinkomst, med 30 procent när den är en sidoinkomst, eller enligt ett särskilt beslut från Skatteverket (jämkning). Den avdragna skatten redovisas i arbetsgivardeklarationen och betalas samma dag som den ska lämnas.",
      en: "Tax withholding (skatteavdrag) is the preliminary tax the employer deducts from an employee's pay and pays to Skatteverket. It follows the tax table when the pay is the main income, is 30 percent when it is a side income, or follows a special decision from Skatteverket (jämkning). The withheld tax is reported in the employer declaration and paid by the day it is due.",
      ar: "الاقتطاع الضريبي (skatteavdrag) هو الضريبة المسبقة التي يقتطعها صاحب العمل من راتب الموظف ويدفعها لمصلحة الضرائب (Skatteverket). يُحسب وفق جدول الضرائب (skattetabell) إذا كان الراتب هو الدخل الرئيسي، وبنسبة 30 بالمئة إذا كان دخلاً جانبياً، أو وفق قرار خاص من مصلحة الضرائب (jämkning). ويُصرَّح به في إقرار صاحب العمل ويُدفع في يوم استحقاقه.",
    },
    source: S.skatteavdrag,
  },
  {
    id: "skattetabell",
    sv: "Skattetabell",
    en: "Tax table",
    ar: "جدول الضرائب",
    definition: {
      sv: "Skattetabellen visar hur mycket preliminär skatt arbetsgivaren ska dra från en lön. Skatteverket ger ut nya tabeller varje år, och vilken tabell som gäller beror på den anställdes kommunalskatt. Tabellen används när lönen är den anställdes huvudinkomst. Under januari får arbetsgivaren fortfarande använda den tabell som gällde året innan.",
      en: "The tax table (skattetabell) shows how much preliminary tax the employer must withhold from a salary. Skatteverket publishes new tables every year, and which table applies depends on the employee's municipal tax rate. The table is used when the pay is the employee's main income. In January the employer may still use the previous year's table.",
      ar: "جدول الضرائب (skattetabell) يبين مقدار الضريبة المسبقة التي يقتطعها صاحب العمل من الراتب. تصدر مصلحة الضرائب (Skatteverket) جداول جديدة كل سنة، ويتحدد الجدول المناسب بحسب ضريبة البلدية التي يخضع لها الموظف. ويُستخدم الجدول عندما يكون الراتب هو الدخل الرئيسي للموظف. وفي شهر يناير يجوز لصاحب العمل الاستمرار في استخدام جدول السنة السابقة.",
    },
    source: S.skatteavdrag,
  },
  {
    id: "jamkning",
    sv: "Jämkning",
    en: "Adjusted withholding (jämkning)",
    ar: "تعديل الاقتطاع الضريبي",
    definition: {
      sv: "Jämkning är ett beslut från Skatteverket som ändrar skatteavdraget från lönen, så att den preliminära skatten stämmer bättre med den slutliga. Den anställde ansöker, till exempel när stora avdrag eller andra inkomster annars skulle göra skatten för hög eller för låg. Arbetsgivaren ska följa beslutet och dra skatt enligt det i stället för enligt skattetabellen.",
      en: "Adjusted withholding (jämkning) is a decision by Skatteverket that changes the tax withheld from pay, so the preliminary tax better matches the final tax. The employee applies, for example when large deductions or other income would otherwise make the tax too high or too low. The employer must follow the decision and withhold tax by it instead of by the tax table.",
      ar: "تعديل الاقتطاع (jämkning) قرار من مصلحة الضرائب (Skatteverket) يغيّر مقدار الضريبة المقتطعة من الراتب، لتقترب الضريبة المسبقة من الضريبة النهائية. يقدّم الموظف الطلب، مثلاً عندما تجعل خصومات كبيرة أو دخول أخرى الضريبة مرتفعة جداً أو منخفضة جداً. ويجب على صاحب العمل الالتزام بالقرار واقتطاع الضريبة بموجبه بدلاً من جدول الضرائب (skattetabell).",
    },
    source: S.skatteavdrag,
  },
  {
    id: "loneadministration",
    sv: "Löneadministration",
    en: "Payroll administration",
    ar: "إدارة الرواتب",
    definition: {
      sv: "Löneadministration är arbetet med att räkna ut och betala ut [löner](service:payroll): bruttolön, skatteavdrag, förmåner, semester, frånvaro och andra avdrag. Varje månad lämnar arbetsgivaren arbetsgivardeklaration och betalar skatt och avgifter. Den anställde ska senast samma dag få veta vad som har rapporterats om hen, till exempel i en lönespecifikation. Lönerna ska också bokföras.",
      en: "Payroll administration (löneadministration) is the work of calculating and paying [wages](service:payroll): gross pay, tax withholding, benefits, holiday pay, absence and other deductions. Every month the employer files the employer declaration and pays tax and contributions. By the same day, each employee must be told what was reported about them, for example on a payslip. Payroll must also be recorded in the books.",
      ar: "إدارة الرواتب (löneadministration) هي عمل حساب [الرواتب](service:payroll) ودفعها: الراتب الإجمالي والاقتطاع الضريبي والمزايا والإجازات والغياب والخصومات الأخرى. وكل شهر يقدّم صاحب العمل إقرار صاحب العمل (arbetsgivardeklaration) ويدفع الضرائب والرسوم. ويجب إبلاغ كل موظف بما صُرِّح به عنه في موعد أقصاه اليوم نفسه، مثلاً في قسيمة الراتب. كما يجب تسجيل الرواتب في الدفاتر.",
    },
    serviceKey: "payroll",
    source: S.agi,
  },

  // Year-end
  {
    id: "forenklat-arsbokslut",
    sv: "Förenklat årsbokslut",
    en: "Simplified year-end accounts",
    ar: "الحسابات الختامية المبسطة",
    definition: {
      sv: "Förenklat årsbokslut är en enklare form av årsbokslut. Det får användas av företag vars årliga nettoomsättning normalt är högst 3 miljoner kronor och som inte ska upprätta årsredovisning, i praktiken främst enskilda firmor. [Bokslutet](service:annual-closing) ligger till grund för NE-bilagan i deklarationen, och Skatteverket har en e-tjänst för förenklat årsbokslut.",
      en: "Simplified year-end accounts (förenklat årsbokslut) are a simpler form of year-end accounts. They may be used by businesses whose annual net turnover is normally at most SEK 3 million and that do not have to prepare an annual report, in practice mainly sole traders. The [accounts](service:annual-closing) form the basis of the NE form in the tax return, and Skatteverket offers an e-service for them.",
      ar: "الحسابات الختامية المبسطة (förenklat årsbokslut) صيغة أبسط من الحسابات الختامية. يحق استخدامها للشركات التي لا يتجاوز صافي مبيعاتها السنوية عادةً 3 ملايين كرونة ولا يلزمها إعداد تقرير سنوي (årsredovisning)، أي الشركات الفردية في الغالب. وتُبنى على [هذه الحسابات](service:annual-closing) أرقام ملحق NE (NE-bilaga) في الإقرار الضريبي، ولدى مصلحة الضرائب خدمة إلكترونية لإعدادها.",
    },
    serviceKey: "annual-closing",
    source: S.bfl,
  },
  {
    id: "arsbokslut",
    sv: "Årsbokslut",
    en: "Year-end accounts",
    ar: "الحسابات الختامية",
    definition: {
      sv: "Årsbokslutet avslutar räkenskapsåret för företag som inte ska upprätta årsredovisning, till exempel de flesta enskilda firmor och många handelsbolag. Det består av en resultaträkning och en balansräkning med vissa upplysningar. Före [bokslutet](service:annual-closing) stäms alla konton av. Företag med en nettoomsättning på normalt högst 3 miljoner kronor kan i stället göra ett förenklat årsbokslut.",
      en: "Year-end accounts (årsbokslut) close the financial year for businesses that do not prepare an annual report, such as most sole traders and many partnerships. They consist of an income statement and a balance sheet with certain notes. Before the [year-end closing](service:annual-closing) all accounts are reconciled. Businesses with net turnover normally at most SEK 3 million can prepare simplified year-end accounts instead.",
      ar: "الحسابات الختامية (årsbokslut) تُغلق السنة المالية للشركات التي لا يلزمها إعداد تقرير سنوي، مثل معظم الشركات الفردية وكثير من شركات التضامن. وتتكون من قائمة الدخل والميزانية العمومية مع بعض الإيضاحات. وقبل [إعداد الحسابات الختامية](service:annual-closing) تُطابَق كل الحسابات. ويمكن للشركات التي لا يتجاوز صافي مبيعاتها عادةً 3 ملايين كرونة إعداد الحسابات الختامية المبسطة (förenklat årsbokslut) بدلاً منها.",
    },
    serviceKey: "annual-closing",
    source: S.bfl,
  },
  {
    id: "arsredovisning",
    sv: "Årsredovisning",
    en: "Annual report",
    ar: "التقرير السنوي",
    definition: {
      sv: "Årsredovisningen är den offentliga rapporten över räkenskapsåret som alla aktiebolag ska upprätta och skicka in till Bolagsverket. Den innehåller bland annat förvaltningsberättelse, resultaträkning, balansräkning och noter. Årsstämman ska hållas inom sex månader efter räkenskapsårets slut, och [årsredovisningen](service:annual-closing) ska ha kommit in till Bolagsverket senast sju månader efter räkenskapsårets slut.",
      en: "The annual report (årsredovisning) is the public report on the financial year that every limited company must prepare and send to Bolagsverket. It includes a directors' report, income statement, balance sheet and notes. The annual general meeting must be held within six months of the year end, and the [annual report](service:annual-closing) must reach Bolagsverket no later than seven months after the year end.",
      ar: "التقرير السنوي (årsredovisning) هو التقرير العلني عن السنة المالية الذي يجب على كل شركة محدودة (aktiebolag) إعداده وإرساله إلى هيئة تسجيل الشركات (Bolagsverket). ويضم تقرير الإدارة وقائمة الدخل والميزانية العمومية والإيضاحات. يجب عقد الاجتماع السنوي للمساهمين خلال ستة أشهر من نهاية السنة المالية، وأن يصل [التقرير السنوي](service:annual-closing) إلى الهيئة في موعد أقصاه سبعة أشهر من نهايتها.",
    },
    serviceKey: "annual-closing",
    source: S.arsredovisning,
  },
  {
    id: "revisor",
    sv: "Revisor och revisionsplikt",
    en: "Auditor and statutory audit",
    ar: "مدقق حسابات",
    definition: {
      sv: "En revisor granskar företagets årsredovisning, bokföring och förvaltning och lämnar en revisionsberättelse. Ett privat aktiebolag måste ha revisor om det under vart och ett av de två senaste räkenskapsåren har överskridit mer än ett av tre gränsvärden: fler än 3 anställda i medeltal, mer än 1,5 miljoner kronor i balansomslutning och mer än 3 miljoner kronor i nettoomsättning. Ekonomiska föreningar ska alltid ha revisor.",
      en: "An auditor (revisor) examines a company's annual report, books and management and issues an audit report. A private limited company must have an auditor if, in each of the last two financial years, it exceeded more than one of three limits: more than 3 employees on average, a balance sheet total above SEK 1.5 million, and net turnover above SEK 3 million. Economic associations must always have an auditor.",
      ar: "مدقق الحسابات (revisor) يراجع التقرير السنوي للشركة ودفاترها وإدارتها، ويصدر تقرير التدقيق. ويجب على الشركة المحدودة الخاصة تعيين مدقق إذا تجاوزت في كل من السنتين الماليتين الأخيرتين أكثر من حد واحد من ثلاثة: أكثر من 3 موظفين في المتوسط، وإجمالي ميزانية أكثر من 1.5 مليون كرونة، وصافي مبيعات أكثر من 3 ملايين كرونة. أما الجمعية الاقتصادية (ekonomisk förening) فيلزمها مدقق دائماً.",
    },
    source: S.revisor,
  },
  {
    id: "forseningsavgift",
    sv: "Förseningsavgift",
    en: "Late-filing fee",
    ar: "رسوم التأخير",
    definition: {
      sv: "Förseningsavgift tas ut när en deklaration eller årsredovisning kommer in för sent. Hos Skatteverket är den 625 kronor för en sen moms- eller arbetsgivardeklaration och 1 250 kronor för en sen inkomstdeklaration, eller 6 250 kronor för aktiebolag (2026). Bolagsverket tar ut en egen förseningsavgift när årsredovisningen kommer in för sent. Fortsätter förseningen kan fler avgifter tillkomma.",
      en: "A late-filing fee (förseningsavgift) is charged when a return or annual report arrives late. At Skatteverket it is SEK 625 for a late VAT return or employer declaration, and SEK 1,250 for a late income tax return, or SEK 6,250 for a limited company (2026). Bolagsverket charges its own fee when the annual report is late. If the delay continues, further fees can follow.",
      ar: "رسوم التأخير (förseningsavgift) تُفرض عندما يصل إقرار أو تقرير سنوي بعد موعده. لدى مصلحة الضرائب (Skatteverket) تبلغ 625 كرونة لإقرار ضريبة القيمة المضافة أو إقرار صاحب العمل المتأخر، و1250 كرونة للإقرار الضريبي المتأخر، و6250 كرونة للشركة المحدودة (2026). وتفرض هيئة تسجيل الشركات (Bolagsverket) رسوماً خاصة بها عند تأخر التقرير السنوي. وإذا استمر التأخير قد تُضاف رسوم أخرى.",
    },
    source: S.belopp2026,
  },
  {
    id: "byraanstand",
    sv: "Byråanstånd",
    en: "Accounting-firm extension",
    ar: "مهلة مكتب المحاسبة",
    definition: {
      sv: "Byråanstånd är extra tid att lämna deklarationen, som en redovisningsbyrå kan ansöka om hos Skatteverket för sina kunder. Det gäller Inkomstdeklaration 1 för privatpersoner och enskilda näringsidkare, och deras helårsmoms. För inkomståret 2026 ska [deklarationen](service:tax-reporting) då lämnas senast 15 juni 2027 och helårsmomsen senast 28 juni 2027. Byråanstånd finns inte för aktiebolagens INK2.",
      en: "An accounting-firm extension (byråanstånd) is extra time to file, which an accounting firm can apply for from Skatteverket on behalf of its clients. It covers Inkomstdeklaration 1 for individuals and sole traders, and their annual VAT return. For income year 2026 the [tax return](service:tax-reporting) is then due by 15 June 2027 and the annual VAT return by 28 June 2027. It does not apply to a limited company's INK2.",
      ar: "مهلة مكتب المحاسبة (byråanstånd) وقت إضافي لتقديم الإقرار، يطلبه مكتب المحاسبة (redovisningsbyrå) من مصلحة الضرائب (Skatteverket) نيابةً عن عملائه. وتشمل الإقرار الضريبي للأفراد وأصحاب الشركات الفردية، وإقرارهم السنوي لضريبة القيمة المضافة. فعن سنة الدخل 2026 يُقدَّم [الإقرار](service:tax-reporting) حينها في موعد أقصاه 15 يونيو 2027، والإقرار السنوي للضريبة حتى 28 يونيو 2027. ولا تسري المهلة على إقرار الشركات (INK2).",
    },
    serviceKey: "tax-reporting",
    source: S.byraanstand,
  },

  // Company forms and identity numbers
  {
    id: "aktiebolag",
    sv: "Aktiebolag (AB)",
    en: "Limited company (AB)",
    ar: "شركة محدودة",
    definition: {
      sv: "Ett aktiebolag (AB) är ett företag som är en egen juridisk person och ägs av en eller flera aktieägare. Ägarna riskerar i regel bara det kapital de har satt in. Ett privat aktiebolag behöver minst 25 000 kronor i aktiekapital och [registreras hos Bolagsverket](service:business-registration). Aktiebolaget ska föra bokföring, upprätta årsredovisning och lämna INK2 varje år.",
      en: "A limited company (aktiebolag, AB) is a business that is a legal person in its own right, owned by one or more shareholders. The owners as a rule risk only the capital they put in. A private limited company needs at least SEK 25,000 in share capital and is [registered with Bolagsverket](service:business-registration). It must keep books, prepare an annual report and file an INK2 every year.",
      ar: "الشركة المحدودة (aktiebolag، AB) شخصية اعتبارية مستقلة يملكها مساهم واحد أو أكثر. ولا يخاطر المالكون في العادة إلا برأس المال الذي وضعوه فيها. تحتاج الشركة المحدودة الخاصة إلى رأس مال لا يقل عن 25000 كرونة، و[تُسجَّل لدى هيئة تسجيل الشركات](service:business-registration) (Bolagsverket). ويجب عليها مسك الدفاتر وإعداد التقرير السنوي (årsredovisning) وتقديم إقرار الشركات (INK2) كل سنة.",
    },
    serviceKey: "business-registration",
    source: S.startaAb,
  },
  {
    id: "aktiekapital",
    sv: "Aktiekapital",
    en: "Share capital",
    ar: "رأس مال الأسهم",
    definition: {
      sv: "Aktiekapitalet är det kapital som aktieägarna sätter in när aktiebolaget bildas, i utbyte mot aktier. Ett privat aktiebolag ska ha minst 25 000 kronor och ett publikt minst 500 000 kronor. Pengarna får användas i verksamheten. Finns det skäl att anta att det egna kapitalet understiger hälften av det registrerade aktiekapitalet måste styrelsen genast upprätta en kontrollbalansräkning.",
      en: "Share capital (aktiekapital) is the money shareholders put in when the limited company is formed, in exchange for shares. A private company must have at least SEK 25,000 and a public company at least SEK 500,000. The money may be used in the business. If there is reason to believe equity has fallen below half the registered share capital, the board must at once prepare a control balance sheet (kontrollbalansräkning).",
      ar: "رأس مال الأسهم (aktiekapital) هو المال الذي يضعه المساهمون عند تأسيس الشركة المحدودة مقابل الأسهم. يجب ألا يقل عن 25000 كرونة للشركة الخاصة و500000 كرونة للشركة العامة. ويجوز استخدام هذا المال في نشاط الشركة. وإذا وُجد سبب للاعتقاد بأن حقوق الملكية أصبحت أقل من نصف رأس المال المسجل، وجب على مجلس الإدارة فوراً إعداد ميزانية رقابية (kontrollbalansräkning).",
    },
    source: S.abl,
  },
  {
    id: "enskild-firma",
    sv: "Enskild firma",
    en: "Sole trader",
    ar: "شركة فردية",
    definition: {
      sv: "Enskild firma, officiellt enskild näringsverksamhet, är när en person driver företag i eget namn. Företaget är inte en egen juridisk person: ägaren ansvarar personligen för skulderna, och personnumret är företagets organisationsnummer. Du behöver F-skatt, och [registrering](service:business-registration) hos Bolagsverket är i de flesta fall frivillig. Resultatet redovisas på NE-bilagan i din privata deklaration. Mer i guiden om att [starta enskild firma](article:start-sole-trader-sweden).",
      en: "A sole trader business (enskild firma, officially enskild näringsverksamhet) is a business run by one person in their own name. It is not a separate legal person: the owner is personally liable for its debts, and their personal identity number is the business's organisation number. You need F-tax, and [registration](service:business-registration) with Bolagsverket is voluntary in most cases. The result goes on the NE form in your personal tax return. More in the guide to [starting a sole trader business](article:start-sole-trader-sweden).",
      ar: "الشركة الفردية (enskild firma، واسمها الرسمي enskild näringsverksamhet) نشاط تجاري يمارسه شخص واحد باسمه. وهي ليست شخصية اعتبارية مستقلة: فالمالك مسؤول شخصياً عن ديونها، ورقمه الشخصي (personnummer) هو رقمها التنظيمي (organisationsnummer). تحتاج إلى شهادة الضريبة F (F-skatt)، أما [التسجيل](service:business-registration) لدى هيئة تسجيل الشركات (Bolagsverket) فاختياري في أغلب الحالات. وتُصرَّح نتيجتها في ملحق NE (NE-bilaga) مع إقرارك الشخصي. التفاصيل في [دليل فتح شركة فردية](article:start-sole-trader-sweden).",
    },
    serviceKey: "business-registration",
    source: S.enskildBolagsverket,
  },
  {
    id: "handelsbolag",
    sv: "Handelsbolag (HB)",
    en: "Trading partnership (HB)",
    ar: "شركة تضامن",
    definition: {
      sv: "Ett handelsbolag (HB) är ett företag med minst två delägare, som kan vara personer eller företag. Delägarna ansvarar personligen och solidariskt för bolagets skulder. Handelsbolaget måste registreras hos Bolagsverket för att få organisationsnummer. Bolaget betalar ingen inkomstskatt själv, utan varje delägare deklarerar sin del av resultatet.",
      en: "A trading partnership (handelsbolag, HB) is a business with at least two partners, who can be people or companies. The partners are personally and jointly liable for the partnership's debts. It must be registered with Bolagsverket to get an organisation number. The partnership pays no income tax itself; each partner declares their share of the result.",
      ar: "شركة التضامن (handelsbolag، HB) شركة لها شريكان على الأقل، قد يكونان أفراداً أو شركات. والشركاء مسؤولون شخصياً وبالتضامن عن ديون الشركة. ويجب تسجيلها لدى هيئة تسجيل الشركات (Bolagsverket) للحصول على رقم تنظيمي (organisationsnummer). ولا تدفع الشركة ضريبة دخل بنفسها، بل يصرّح كل شريك بحصته من النتيجة في إقراره.",
    },
    source: S.startaForetag,
  },
  {
    id: "ideell-forening",
    sv: "Ideell förening",
    en: "Non-profit association",
    ar: "جمعية غير ربحية",
    definition: {
      sv: "En ideell förening är en sammanslutning av medlemmar som arbetar för ett gemensamt, oftast icke-ekonomiskt, syfte, till exempel en idrotts- eller kulturförening. För att [starta en förening](service:association-formation) måste ni vara minst tre personer, anta stadgar och välja en styrelse. Organisationsnummer söker ni kostnadsfritt hos Skatteverket på blankett SKV 8400, som skickas per post med stadgar och protokoll.",
      en: "A non-profit association (ideell förening) is a group of members working for a shared, usually non-commercial, purpose, such as a sports or cultural club. To [start an association](service:association-formation) you need at least three people, adopted statutes and an elected board. You apply free of charge to Skatteverket for an organisation number on form SKV 8400, sent by post with the statutes and minutes.",
      ar: "الجمعية غير الربحية (ideell förening) تجمّع أعضاء يعملون لهدف مشترك غير تجاري في الغالب، مثل نادٍ رياضي أو ثقافي. و[لتأسيس جمعية](service:association-formation) يجب أن تكونوا ثلاثة أشخاص على الأقل، وأن تعتمدوا نظاماً أساسياً (stadgar) وتنتخبوا مجلس إدارة. ويُطلب الرقم التنظيمي (organisationsnummer) مجاناً من مصلحة الضرائب (Skatteverket) على النموذج SKV 8400، ويُرسل بالبريد مع النظام الأساسي والمحضر.",
    },
    serviceKey: "association-formation",
    source: S.ideell,
  },
  {
    id: "ekonomisk-forening",
    sv: "Ekonomisk förening",
    en: "Economic association",
    ar: "جمعية اقتصادية",
    definition: {
      sv: "En ekonomisk förening främjar sina medlemmars ekonomiska intressen genom gemensam verksamhet, till exempel ett kooperativ. Den ska ha minst tre medlemmar, en styrelse med minst tre personer och en revisor, och ska [registreras hos Bolagsverket](service:association-formation) senast sex månader efter beslutet att bilda föreningen. Från räkenskapsår som börjar 2025 ska årsredovisningen skickas in till Bolagsverket.",
      en: "An economic association (ekonomisk förening) promotes its members' economic interests through joint business activity, such as a cooperative. It must have at least three members, a board of at least three people and an auditor, and must be [registered with Bolagsverket](service:association-formation) within six months of the decision to form it. From financial years starting in 2025, its annual report must be sent to Bolagsverket.",
      ar: "الجمعية الاقتصادية (ekonomisk förening) تعمل لمصلحة أعضائها الاقتصادية من خلال نشاط مشترك، مثل التعاونيات. ويجب أن يكون لها ثلاثة أعضاء على الأقل، ومجلس إدارة من ثلاثة أشخاص على الأقل، ومدقق حسابات (revisor). و[تُسجَّل لدى هيئة تسجيل الشركات](service:association-formation) (Bolagsverket) خلال ستة أشهر من قرار التأسيس. ومن السنوات المالية التي تبدأ في 2025 يجب إرسال تقريرها السنوي إلى الهيئة.",
    },
    serviceKey: "association-formation",
    source: S.ekonomisk,
  },
  {
    id: "organisationsnummer",
    sv: "Organisationsnummer",
    en: "Organisation number",
    ar: "الرقم التنظيمي",
    definition: {
      sv: "Organisationsnumret är ett företags eller en förenings identitetsnummer. Aktiebolag, handelsbolag och ekonomiska föreningar får det när de registreras hos Bolagsverket, medan en ideell förening ansöker om det hos Skatteverket. För en enskild firma är ägarens personnummer också organisationsnummer. Numret används i deklarationer, på fakturor och i kontakter med myndigheter och banker.",
      en: "The organisation number (organisationsnummer) is the identity number of a company or association. Limited companies, partnerships and economic associations get one when they register with Bolagsverket, while a non-profit association applies to Skatteverket. For a sole trader, the owner's personal identity number is also the organisation number. It is used in tax returns, on invoices and in dealings with authorities and banks.",
      ar: "الرقم التنظيمي (organisationsnummer) هو رقم هوية الشركة أو الجمعية. تحصل عليه الشركات المحدودة وشركات التضامن والجمعيات الاقتصادية عند تسجيلها لدى هيئة تسجيل الشركات (Bolagsverket)، أما الجمعية غير الربحية فتطلبه من مصلحة الضرائب (Skatteverket). وفي الشركة الفردية يكون الرقم الشخصي (personnummer) للمالك هو رقمها التنظيمي. ويُستخدم في الإقرارات والفواتير والتعامل مع الجهات الرسمية والبنوك.",
    },
    source: S.enskildBolagsverket,
  },
  {
    id: "personnummer",
    sv: "Personnummer",
    en: "Personal identity number",
    ar: "الرقم الشخصي",
    definition: {
      sv: "Personnumret är den identitetsbeteckning som Skatteverket ger den som folkbokförs i Sverige. Det har tio siffror och börjar med födelsedatumet. Driver du enskild firma är ditt personnummer också företagets organisationsnummer. Den som inte är eller har varit folkbokförd i Sverige kan i stället få ett samordningsnummer.",
      en: "The personal identity number (personnummer) is the identity number Skatteverket gives to everyone registered as living in Sweden (folkbokförd). It has ten digits and starts with the date of birth. If you run a sole-trader business, your personal identity number is also its organisation number. People who are not and have never been registered in Sweden can get a coordination number instead.",
      ar: "الرقم الشخصي (personnummer) رقم هوية تمنحه مصلحة الضرائب (Skatteverket) لكل من يُسجَّل مقيماً في السويد (folkbokförd). يتكون من عشرة أرقام ويبدأ بتاريخ الميلاد. وإذا كنت تدير شركة فردية فرقمك الشخصي هو أيضاً رقمها التنظيمي (organisationsnummer). أما من لم يُسجَّل مقيماً في السويد قط فيمكنه الحصول على رقم التنسيق (samordningsnummer) بدلاً منه.",
    },
    source: S.samordningsnummer,
  },
  {
    id: "samordningsnummer",
    sv: "Samordningsnummer",
    en: "Coordination number",
    ar: "رقم التنسيق",
    definition: {
      sv: "Samordningsnummer är en identitetsbeteckning för den som inte är eller har varit folkbokförd i Sverige, till exempel en [utländsk företagare](service:investment-establishment). Det kan tilldelas i samband med att du ansöker om F-skatt. Du behöver styrka din identitet vid ett personligt besök på ett servicekontor. Numret gäller i fem år och kan förnyas.",
      en: "A coordination number (samordningsnummer) is an identity number for people who are not and have never been registered as living in Sweden, such as a [foreign business owner](service:investment-establishment). It can be assigned when you apply for F-tax. You must prove your identity in person at a service office. The number is valid for five years and can be renewed.",
      ar: "رقم التنسيق (samordningsnummer) رقم هوية لمن لم يُسجَّل مقيماً في السويد قط، مثل [صاحب الأعمال الأجنبي](service:investment-establishment). ويمكن منحه عند التقدم بطلب شهادة الضريبة F (F-skatt). ويجب إثبات الهوية بالحضور الشخصي إلى أحد مكاتب الخدمة. والرقم صالح لمدة خمس سنوات ويمكن تجديده.",
    },
    serviceKey: "investment-establishment",
    source: S.samordningsnummer,
  },

  // Authorities and the profession
  {
    id: "skatteverket",
    sv: "Skatteverket",
    en: "Swedish Tax Agency (Skatteverket)",
    ar: "مصلحة الضرائب",
    definition: {
      sv: "Skatteverket är den myndighet som ansvarar för skatter och folkbokföring i Sverige. För företag hanterar Skatteverket bland annat F-skatt, momsregistrering, arbetsgivarregistrering, moms- och arbetsgivardeklarationer, inkomstdeklarationer och skattekontot. Brev från Skatteverket kan innehålla ett förslag till beslut med en svarstid, så läs dem direkt och svara i tid.",
      en: "Skatteverket, the Swedish Tax Agency, is responsible for taxes and population registration in Sweden. For businesses it handles F-tax, VAT and employer registration, VAT returns and employer declarations, income tax returns and the tax account, among other things. A letter from Skatteverket may contain a proposed decision with a reply deadline, so read it straight away and answer in time.",
      ar: "مصلحة الضرائب (Skatteverket) هي الجهة المسؤولة عن الضرائب وسجل السكان في السويد. وتتولى بالنسبة للشركات أموراً منها شهادة الضريبة F (F-skatt) والتسجيل في ضريبة القيمة المضافة وكصاحب عمل، وإقرارات ضريبة القيمة المضافة وإقرارات صاحب العمل والإقرارات الضريبية والحساب الضريبي (skattekonto). وقد تتضمن رسائلها اقتراح قرار مع مهلة للرد، فاقرأها فوراً ورُدّ في الوقت المحدد.",
    },
  },
  {
    id: "bolagsverket",
    sv: "Bolagsverket",
    en: "Swedish Companies Registration Office (Bolagsverket)",
    ar: "هيئة تسجيل الشركات",
    definition: {
      sv: "Bolagsverket är den myndighet som registrerar företag och föreningar i Sverige, bland annat aktiebolag, handelsbolag och ekonomiska föreningar. Hit skickar aktiebolag sin årsredovisning, och hit anmäls ändringar som en ny styrelse. Bolagsverket tar ut avgifter för registrering och en förseningsavgift om årsredovisningen kommer in för sent.",
      en: "Bolagsverket, the Swedish Companies Registration Office, registers companies and associations in Sweden, including limited companies, partnerships and economic associations. Limited companies send their annual report here, and changes such as a new board are reported here. Bolagsverket charges fees for registration and a late-filing fee if the annual report arrives late.",
      ar: "هيئة تسجيل الشركات (Bolagsverket) هي الجهة التي تسجل الشركات والجمعيات في السويد، ومنها الشركات المحدودة وشركات التضامن والجمعيات الاقتصادية. وإليها ترسل الشركات المحدودة تقريرها السنوي (årsredovisning)، ويُبلَّغ إليها بالتغييرات مثل تعيين مجلس إدارة جديد. وتفرض رسوماً على التسجيل، ورسوم تأخير (förseningsavgift) إذا وصل التقرير السنوي بعد موعده.",
    },
    source: S.arsredovisning,
  },
  {
    id: "auktoriserad-redovisningskonsult",
    sv: "Auktoriserad redovisningskonsult",
    en: "Authorised accounting consultant",
    ar: "مستشار محاسبة معتمد",
    definition: {
      sv: "Auktoriserad redovisningskonsult är en titel som Srf konsulterna ger redovisningskonsulter som uppfyller krav på utbildning och erfarenhet och har klarat en auktorisationsexamen. Konsulten arbetar enligt Rex, svensk standard för redovisningstjänster, genomgår 60 timmars vidareutbildning per treårsperiod och kvalitetsuppföljning minst vart sjätte år, och ska ha en ansvarsförsäkring.",
      en: "Authorised accounting consultant (auktoriserad redovisningskonsult) is a title that Srf konsulterna grants to accounting consultants who meet its education and experience requirements and pass an authorisation exam. They work by Rex, the Swedish standard for accounting services, complete 60 hours of further training per three-year period, undergo a quality review at least every sixth year and carry professional liability insurance.",
      ar: "مستشار المحاسبة المعتمد (auktoriserad redovisningskonsult) لقب تمنحه منظمة Srf konsulterna لمستشاري المحاسبة الذين يستوفون شروط التعليم والخبرة وينجحون في امتحان الاعتماد. يعمل المستشار وفق معيار Rex السويدي للخدمات المحاسبية، ويُكمل 60 ساعة من التدريب المستمر كل ثلاث سنوات، ويخضع لمراجعة الجودة مرة كل ست سنوات على الأقل، ويجب أن يكون لديه تأمين المسؤولية المهنية.",
    },
    source: S.srfArk,
  },
  {
    id: "srf-konsulterna",
    sv: "Srf konsulterna",
    en: "Srf konsulterna",
    ar: "Srf konsulterna",
    definition: {
      sv: "Srf konsulterna är branschorganisationen för redovisnings- och lönekonsulter i Sverige. Organisationen auktoriserar redovisningskonsulter och lönekonsulter och följer upp att de auktoriserade håller sig uppdaterade och arbetar enligt branschens standarder, Rex för redovisning och SALK för lönehantering. På Srf konsulternas webbplats kan du söka fram auktoriserade konsulter och byråer.",
      en: "Srf konsulterna is the Swedish professional body for accounting and payroll consultants. It authorises accounting consultants and payroll consultants, and checks that those authorised keep their knowledge current and work to the industry standards, Rex for accounting and SALK for payroll. You can look up authorised consultants and firms on the Srf konsulterna website.",
      ar: "Srf konsulterna هي المنظمة المهنية لمستشاري المحاسبة والرواتب في السويد. تمنح الاعتماد لمستشاري المحاسبة (auktoriserad redovisningskonsult) ومستشاري الرواتب، وتتابع التزام المعتمدين بتحديث معارفهم والعمل وفق معايير المهنة: معيار Rex للمحاسبة ومعيار SALK للرواتب. ويمكنك البحث عن المستشارين والمكاتب المعتمدة على موقع المنظمة الإلكتروني.",
    },
    source: S.srfHitta,
  },
];
