import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const bookkeepingCorrection: Service = {
  key: "bookkeeping-correction",
  order: 12,
  slug: {
    sv: "ratta-fel-i-bokforingen",
    en: "correcting-bookkeeping-errors",
    ar: "تصحيح-اخطاء-المحاسبة",
  },
  name: {
    sv: "Rätta fel i bokföringen",
    en: "Correcting bookkeeping errors",
    ar: "تصحيح أخطاء المحاسبة",
  },
  summary: {
    sv: "Vi hjälper företag i hela Sverige att rätta fel i bokföringen: fel momskod, privata kostnader, saknade verifikationer, oavstämda konton och poster i fel period. Rättelsen görs med en rättelsepost som visar vad som ändrats, när och av vem, och vi hjälper till att rätta redan inlämnade moms- och arbetsgivardeklarationer. Economy Codes är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud.",
    en: "We help businesses all over Sweden with correcting bookkeeping errors: wrong VAT codes, private costs, missing vouchers, unreconciled accounts and entries in the wrong period. Each error is corrected with a correction entry that shows what changed, when and by whom, and we help correct VAT returns and employer declarations already filed. Economy Codes is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud.",
    ar: "نساعد الشركات في كل أنحاء السويد على تصحيح أخطاء المحاسبة: رمز ضريبي خاطئ، ومصاريف شخصية، ومستندات مفقودة، وحسابات غير مطابَقة، وقيود في فترة خاطئة. يُصحَّح كل خطأ بقيد تصحيح يبيّن ما تغيّر ومتى ومن قام به، ونساعد في تصحيح إقرارات ضريبة القيمة المضافة وإقرارات صاحب العمل المقدَّمة سابقًا. Economy Codes مكتب محاسبة (redovisningsbyrå) معتمد من Srf، له مكتبان في ترولهتان وميلرود.",
  },
  teaser: {
    sv: "Vi hittar felen i bokföringen och rättar dem med spårbara rättelseposter.",
    en: "We find the errors in your books and fix them with traceable correction entries.",
    ar: "نكتشف أخطاء الدفاتر ونصححها بقيود تصحيح واضحة يمكن تتبعها.",
  },
  whoItsFor: {
    sv: [
      "Företag där bank, momskonto eller skattekonto inte stämmer mot bokföringen",
      "Företagare som bokfört själva och vill få bokföringen granskad inför bokslut",
      "Företag som bytt byrå, program eller ansvarig utan ordentlig överlämning",
      "Arbetsgivare och momsregistrerade företag som behöver rätta en inlämnad deklaration",
    ],
    en: [
      "Businesses whose bank, VAT account or tax account does not match the books",
      "Owners who have done their own bookkeeping and want it checked before year-end",
      "Businesses that changed accounting firm, program or staff without a proper handover",
      "Employers and VAT-registered businesses that need to correct a filed return",
    ],
    ar: [
      "الشركات التي لا يتطابق فيها الحساب البنكي أو حساب الضريبة أو الحساب الضريبي مع الدفاتر",
      "أصحاب الأعمال الذين مسكوا دفاترهم بأنفسهم ويريدون مراجعتها قبل الحسابات الختامية",
      "الشركات التي غيّرت مكتب المحاسبة أو البرنامج أو المسؤول دون تسليم منظم",
      "أصحاب العمل والشركات المسجلة في الضريبة الذين يحتاجون إلى تصحيح إقرار مقدَّم",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång och avstämning av bank-, moms-, skatte- och reskontrakonton",
      "Rättelseposter med egen verifikation, datum och uppgift om vem som rättat",
      "Egna verifikationer där underlag saknas",
      "Underlag för rättad momsdeklaration och arbetsgivardeklaration",
      "En sammanfattning av vad som rättats och rutiner för att undvika samma fel",
    ],
    en: [
      "Review and reconciliation of bank, VAT, tax and ledger accounts",
      "Correction entries with their own voucher, date and who made them",
      "Self-made vouchers where records are missing",
      "Figures for a corrected VAT return and employer declaration",
      "A summary of what was corrected and routines to avoid the same errors",
    ],
    ar: [
      "مراجعة ومطابقة حسابات البنك والضريبة والحساب الضريبي وحسابات العملاء والموردين",
      "قيود تصحيح لكل منها مستند محاسبي خاص وتاريخ وبيان بمن أجرى التصحيح",
      "مستندات تُعد داخليًا حين تكون المستندات الأصلية مفقودة",
      "الأرقام اللازمة لإقرار ضريبة قيمة مضافة أو إقرار صاحب عمل مصحَّح",
      "ملخص بما صُحح وإجراءات لتجنب تكرار الأخطاء نفسها",
    ],
  },
  process: {
    sv: [
      "Vi tar del av bokföringen, kontoutdragen och de deklarationer som lämnats för perioden",
      "Vi stämmer av kontona och listar varje avvikelse med orsak",
      "Du får besked om vilka fel som påverkar moms, lön eller resultat",
      "Vi bokför rättelserna i rätt period och tar fram underlag för rättade deklarationer",
      "Vi går igenom resultatet med dig",
    ],
    en: [
      "We go through the books, bank statements and returns filed for the period",
      "We reconcile the accounts and list each difference with its cause",
      "You hear which errors affect VAT, payroll or the result",
      "We book the corrections in the right period and prepare figures for corrected returns",
      "We go through the outcome with you",
    ],
    ar: [
      "نطّلع على الدفاتر وكشوف الحساب والإقرارات المقدَّمة عن الفترة",
      "نطابق الحسابات ونحدد كل فرق مع سببه",
      "نوضح لك أي الأخطاء تؤثر في الضريبة أو الرواتب أو النتيجة",
      "نسجل التصحيحات في الفترة الصحيحة ونجهز أرقام الإقرارات المصححة",
      "نراجع النتيجة معك",
    ],
  },
  whatToPrepare: {
    sv: [
      "Tillgång till bokföringsprogrammet eller en SIE-fil",
      "Kontoutdrag och utdrag från skattekontot för perioden",
      "Kvitton, fakturor och avtal, även de du är osäker på",
      "Inlämnade moms- och arbetsgivardeklarationer",
    ],
    en: [
      "Access to the bookkeeping program or an SIE file",
      "Bank statements and tax account statements for the period",
      "Receipts, invoices and contracts, including those you are unsure about",
      "VAT returns and employer declarations already filed",
    ],
    ar: [
      "إمكانية الدخول إلى برنامج المحاسبة أو ملف SIE",
      "كشوف الحساب البنكي وكشوف الحساب الضريبي للفترة",
      "الإيصالات والفواتير والعقود، حتى تلك التي لست متأكدًا منها",
      "إقرارات ضريبة القيمة المضافة وإقرارات صاحب العمل المقدَّمة",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Rätta fel i bokföringen: så säger reglerna",
      },
      {
        type: "paragraph",
        text: "Det som har bokförts får inte raderas eller göras oläsligt. Ett fel rättas i stället så att både den ursprungliga posten och rättelsen syns. Enligt bokföringslagen (5 kap. 5 §) ska det framgå när rättelsen gjordes och vem som gjorde den. Görs rättelsen med en särskild rättelsepost ska det också gå att se rättelsen utan svårighet när den rättade posten granskas.",
      },
      {
        type: "paragraph",
        text: "Enligt Bokföringsnämndens allmänna råd (BFNAR 2013:2) ska en bokföringspost i ett bokföringsprogram rättas med en särskild rättelsepost. Rättelseposten är en ny bokföringspost med egen verifikation. Sambandet kan visas genom att rättelsens verifikationsnummer anges på verifikationen till den felaktiga posten. En registrering som ännu inte är låst räknas inte som bokförd; reglerna om rättelse gäller från det att posten är bokförd.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vanliga fel som behöver rättas",
      },
      {
        type: "list",
        items: [
          "Fel momskod: livsmedel med 12 procent moms efter 1 april 2026, när satsen är 6 procent, eller köp av tjänster från EU-länder utan omvänd betalningsskyldighet.",
          "Privata kostnader bokförda som företagets kostnad, ofta med avdragen moms. I en enskild firma blir de ett eget uttag; i ett aktiebolag behöver beloppet utredas.",
          "Saknade verifikationer: kvitton som har kommit bort eller betalningar utan underlag.",
          "Oavstämda konton: bank, skattekonto, momskonto eller kund- och leverantörsreskontra som inte stämmer mot bokföringen.",
          "Fel period: en faktura bokförd i fel månad eller fel år, vilket flyttar både moms och resultat.",
        ],
      },
      { type: "heading", level: 2, text: "Så rättas olika fel" },
      {
        type: "table",
        caption: "Hur fel i bokföring och inlämnade deklarationer rättas",
        head: ["Situation", "Så görs rättelsen", "Gäller"],
        rows: [
          [
            "Felaktig bokföringspost",
            "Särskild rättelsepost med egen verifikation, där det framgår när och av vem rättelsen gjordes",
            "2026 och 2027",
          ],
          [
            "Felet upptäcks innan perioden är avslutad",
            "Rättelsen hänförs till den period där felet finns",
            "2026 och 2027",
          ],
          [
            "Felet upptäcks när perioden är avslutad",
            "Rättelseposten bokförs i den period då felet upptäcktes",
            "2026 och 2027",
          ],
          [
            "Felaktig verifikation",
            "Rättas så att den ursprungliga uppgiften framgår, eller ersätts med en ny; den gamla sparas",
            "2026 och 2027",
          ],
          [
            "Verifikation saknas",
            "Be motparten om en kopia, eller upprätta en egen verifikation med datum, innehåll, belopp och motpart",
            "2026 och 2027",
          ],
          [
            "Inlämnad momsdeklaration",
            "Hela deklarationen görs om och lämnas på nytt",
            "2026 och 2027",
          ],
          [
            "Inlämnad arbetsgivardeklaration",
            "En ny, rättad deklaration för samma period; frånvarouppgifter kan inte ändras i efterhand",
            "2026 och 2027",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Ett fel från februari som upptäcks när februari stäms av i mars hänförs alltså till februari. Arbetet med en period är avslutat när periodens affärshändelser är bokförda och avstämningarna och rättelserna efter dem är gjorda. Därefter bokförs rättelsen i den period då felet upptäcktes.",
      },
      {
        type: "heading",
        level: 2,
        text: "Rätta en inlämnad moms- eller arbetsgivardeklaration",
      },
      {
        type: "paragraph",
        text: "Påverkar felet en [momsdeklaration](service:vat-reporting) som redan är inlämnad ska hela deklarationen göras om och lämnas på nytt, med alla rätta belopp för perioden och inte bara skillnaden. Tidigare deklarationer finns i Skatteverkets e-tjänst Lämna momsdeklaration. Leder rättelsen till mer moms att betala kan kostnadsränta tillkomma, så det lönar sig att rätta snabbt.",
      },
      {
        type: "paragraph",
        text: "En arbetsgivardeklaration rättas enklast med en ny, rättad deklaration för samma redovisningsperiod. Har en förmån missats rättas deklarationen för den månad då förmånen gavs. Frånvarouppgifter går däremot inte att ändra eller lägga till efter att deklarationen skickats in. Fel i löner och förmåner hänger ihop med [löneadministrationen](service:payroll), som vi också hjälper till med.",
      },
      {
        type: "heading",
        level: 2,
        text: "Exempel: en privat kostnad i en enskild firma",
      },
      {
        type: "paragraph",
        text: "Sara driver en enskild konsultfirma med kvartalsmoms. Nettoomsättningen är normalt högst 3 miljoner kronor, så hon bokför per kvartal. När tredje kvartalet 2026 stäms av i oktober hittar vi ett kvitto på en tv för 12 500 kronor inklusive moms. Den köptes i augusti för privat bruk men bokfördes som kontorsutrustning med avdragen moms.",
      },
      {
        type: "list",
        items: [
          "Felaktigt bokfört: 12 500 / 1,25 = 10 000 kr som kostnad och 2 500 kr som ingående moms.",
          "Rättelsepost: debet eget uttag 12 500 kr, kredit kostnad 10 000 kr och kredit ingående moms 2 500 kr.",
          "Rättelsens verifikation anger datum, vem som gjort rättelsen och numret på den ursprungliga verifikationen.",
          "Momsen att betala för kvartalet blir 2 500 kronor högre än den felaktiga bokföringen visade.",
        ],
      },
      {
        type: "paragraph",
        text: "Arbetet med kvartalet är inte avslutat, så rättelsen hänförs till tredje kvartalet, och deklarationen som ska lämnas senast 12 november blir rätt från början. Hade den redan lämnats hade hela deklarationen gjorts om och lämnats på nytt med 2 500 kronor lägre ingående moms.",
      },
      {
        type: "heading",
        level: 2,
        text: "Om felen hittas före bokslutet",
      },
      {
        type: "paragraph",
        text: "Det bästa läget är att hitta felen före bokslutet. Då rättas de i den löpande bokföringen, och [bokslutet](service:annual-closing) bygger på avstämda konton. När den löpande bokföringen avslutas bokförs bokslutstransaktionerna, alltså de poster som behövs för att bestämma årets intäkter och kostnader och den finansiella ställningen på balansdagen. Med kontantmetoden ska alla obetalda fordringar och skulder bokföras vid räkenskapsårets slut. Upptäcks felen först när bokslut och deklaration är klara blir rättelsen mer omfattande, eftersom den kan påverka flera inlämnade handlingar.",
      },
      { type: "heading", level: 2, text: "Så arbetar vi" },
      {
        type: "paragraph",
        text: "Vi arbetar i vårt systerbolags program [Boknova](boknova:bokforing), i Fortnox eller i det program du redan använder, och tar emot underlagen digitalt. Hadi Al Maani, auktoriserad redovisningskonsult och auktoriserad lönekonsult (Srf), går igenom felen med dig på svenska, engelska eller arabiska. Vi har kontor i Trollhättan och Mellerud och hjälper företag i hela Sverige. När bokföringen är rättad kan vi också sköta [den löpande bokföringen](service:bookkeeping) om du vill.",
      },
      {
        type: "paragraph",
        text: "[Kontakta oss om rättelse av bokföringen](contact:bookkeeping-correction) och beskriv vad du har upptäckt.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Correcting bookkeeping errors: what the rules say",
      },
      {
        type: "paragraph",
        text: "Once something has been booked, it must not be deleted or made unreadable. An error is corrected so that both the original entry and the correction remain visible. Under the Swedish Bookkeeping Act (bokföringslagen, chapter 5, section 5), the correction must show when it was made and who made it. If it is made with a separate correction entry, anyone reviewing the corrected entry must be able to see the correction without difficulty.",
      },
      {
        type: "paragraph",
        text: "Under the general guidance of the Swedish Accounting Standards Board (BFN, BFNAR 2013:2), an entry in a bookkeeping program must be corrected with a separate correction entry. That entry is a new entry with its own voucher. The link can be shown by writing the correction's voucher number on the voucher of the incorrect entry. A registration that has not yet been locked does not count as booked; the correction rules apply once the entry is booked.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common errors that need correcting",
      },
      {
        type: "list",
        items: [
          "Wrong VAT code: food at 12% VAT after 1 April 2026, when the rate is 6%, or services bought from EU countries without the reverse charge.",
          "Private costs booked as business costs, often with the VAT deducted. In a sole trader business they become a private withdrawal; in a limited company the amount needs to be looked into.",
          "Missing vouchers: lost receipts or payments without any record.",
          "Unreconciled accounts: bank, tax account, VAT account or customer and supplier ledgers that do not match the books.",
          "Wrong period: an invoice booked in the wrong month or year, which moves both VAT and profit.",
        ],
      },
      { type: "heading", level: 2, text: "How different errors are corrected" },
      {
        type: "table",
        caption: "How errors in the books and in filed returns are corrected",
        head: ["Situation", "How it is corrected", "Applies"],
        rows: [
          [
            "Incorrect entry",
            "A separate correction entry with its own voucher, showing when and by whom the correction was made",
            "2026 and 2027",
          ],
          [
            "Error found before the period is closed",
            "The correction belongs to the period where the error is",
            "2026 and 2027",
          ],
          [
            "Error found after the period is closed",
            "The correction entry is booked in the period in which the error was found",
            "2026 and 2027",
          ],
          [
            "Incorrect voucher",
            "Corrected so the original information still shows, or replaced with a new one; the old one is kept",
            "2026 and 2027",
          ],
          [
            "Missing voucher",
            "Ask the other party for a copy, or prepare your own voucher with date, content, amount and counterparty",
            "2026 and 2027",
          ],
          [
            "Filed VAT return (momsdeklaration)",
            "The whole return is redone and filed again",
            "2026 and 2027",
          ],
          [
            "Filed employer declaration (AGI)",
            "A new, corrected declaration for the same period; absence data cannot be changed afterwards",
            "2026 and 2027",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "So an error from February that is found when February is reconciled in March belongs to February. Work on a period is closed when its transactions are booked and the reconciliations, and the corrections they lead to, are done. After that, the correction is booked in the period in which the error was found.",
      },
      {
        type: "heading",
        level: 2,
        text: "Correcting a filed VAT return or employer declaration",
      },
      {
        type: "paragraph",
        text: "If the error affects a [VAT return](service:vat-reporting) that has already been filed, the whole return is redone and filed again, with all the correct amounts for the period rather than just the difference. Earlier returns can be found in Skatteverket's e-service for VAT returns (Lämna momsdeklaration). If the correction means more VAT to pay, cost interest may be added, so it pays to correct quickly.",
      },
      {
        type: "paragraph",
        text: "An employer declaration is most easily corrected by filing a new, corrected declaration for the same reporting period. If a benefit was missed, the declaration for the month the benefit was given is corrected. Absence data, however, cannot be changed or added after the declaration has been sent. Errors in salaries and benefits are tied to [payroll](service:payroll), which we also help with.",
      },
      {
        type: "heading",
        level: 2,
        text: "Example: a private cost in a sole trader business",
      },
      {
        type: "paragraph",
        text: "Sara runs a consulting business as a sole trader with quarterly VAT. Her net turnover is normally no more than SEK 3 million, so she books quarterly. When the third quarter of 2026 is reconciled in October, we find a receipt for a TV costing SEK 12,500 including VAT. It was bought in August for private use but booked as office equipment with the VAT deducted.",
      },
      {
        type: "list",
        items: [
          "Booked incorrectly: 12,500 / 1.25 = SEK 10,000 as a cost and SEK 2,500 as input VAT.",
          "Correction entry: debit private withdrawal SEK 12,500, credit cost SEK 10,000 and credit input VAT SEK 2,500.",
          "The correction's voucher states the date, who made the correction and the number of the original voucher.",
          "The VAT to pay for the quarter becomes SEK 2,500 higher than the incorrect books showed.",
        ],
      },
      {
        type: "paragraph",
        text: "Work on the quarter is not closed, so the correction belongs to the third quarter, and the return due by 12 November is right from the start. Had it already been filed, the whole return would have been redone and filed again with SEK 2,500 less input VAT.",
      },
      {
        type: "heading",
        level: 2,
        text: "When errors are found before year-end",
      },
      {
        type: "paragraph",
        text: "The best time to find errors is before the year-end accounts. They are then corrected in the ongoing bookkeeping, and the [annual accounts](service:annual-closing) are built on reconciled accounts. When ongoing bookkeeping is closed for the year, the year-end entries are booked: the entries needed to determine the year's income and costs and the financial position at the balance sheet date. Under the cash method, all unpaid receivables and liabilities must be booked at the end of the financial year. If errors are only found once the annual accounts and tax return are done, the correction is larger, because it can affect several documents already filed.",
      },
      { type: "heading", level: 2, text: "How we work" },
      {
        type: "paragraph",
        text: "We work in our sister company's software [Boknova](boknova:bokforing), in Fortnox or in the program you already use, and receive records digitally. Hadi Al Maani, authorized accounting consultant and authorized payroll consultant (Srf), goes through the errors with you in Swedish, English or Arabic. We have offices in Trollhättan and Mellerud and help businesses all over Sweden. Once the books are corrected, we can also take care of [your ongoing bookkeeping](service:bookkeeping) if you wish.",
      },
      {
        type: "paragraph",
        text: "[Contact us about correcting your bookkeeping](contact:bookkeeping-correction) and describe what you have found.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "تصحيح أخطاء المحاسبة: ماذا تقول القواعد",
      },
      {
        type: "paragraph",
        text: "ما سُجِّل في الدفاتر لا يجوز حذفه أو جعله غير مقروء. بل يُصحَّح الخطأ بحيث يبقى القيد الأصلي والتصحيح ظاهرين معًا. ووفق قانون المحاسبة السويدي (bokföringslagen، الفصل 5، المادة 5) يجب أن يتضح متى أُجري التصحيح ومن أجراه. وإذا تم التصحيح بقيد تصحيح مستقل، فيجب أن يتمكن من يراجع القيد المصحَّح من رؤية التصحيح دون صعوبة.",
      },
      {
        type: "paragraph",
        text: "ووفق التوصيات العامة لمجلس المعايير المحاسبية (BFN، المعيار BFNAR 2013:2) يُصحَّح القيد في برنامج المحاسبة بقيد تصحيح مستقل. وهذا القيد قيد جديد له مستند محاسبي (verifikation) خاص به. ويمكن إظهار الصلة بكتابة رقم مستند التصحيح على مستند القيد الخاطئ. والتسجيل الذي لم يُقفل بعد لا يُعد قيدًا مسجلًا، وتنطبق قواعد التصحيح من لحظة تسجيل القيد.",
      },
      {
        type: "heading",
        level: 2,
        text: "أخطاء شائعة تحتاج إلى تصحيح",
      },
      {
        type: "list",
        items: [
          "رمز ضريبي خاطئ: مواد غذائية بضريبة قيمة مضافة (moms) 12% بعد 1 أبريل 2026 بينما النسبة 6%، أو شراء خدمات من دول الاتحاد الأوروبي دون الاحتساب العكسي.",
          "مصاريف شخصية مسجلة كتكاليف للشركة، وغالبًا مع خصم ضريبتها. في الشركة الفردية (enskild firma) تصبح سحبًا شخصيًا، وفي الشركة المحدودة (aktiebolag) يحتاج المبلغ إلى دراسة.",
          "مستندات مفقودة: إيصالات ضاعت أو مدفوعات بلا مستند.",
          "حسابات غير مطابَقة: البنك أو الحساب الضريبي أو حساب الضريبة أو حسابات العملاء والموردين لا تتطابق مع الدفاتر.",
          "فترة خاطئة: فاتورة سُجلت في شهر أو سنة خاطئة، فيتغير معها كل من الضريبة والنتيجة.",
        ],
      },
      { type: "heading", level: 2, text: "كيف تُصحَّح الأخطاء المختلفة" },
      {
        type: "table",
        caption: "طريقة تصحيح أخطاء الدفاتر والإقرارات المقدَّمة",
        head: ["الحالة", "طريقة التصحيح", "السريان"],
        rows: [
          [
            "قيد خاطئ",
            "قيد تصحيح مستقل له مستند خاص، يبيّن متى أُجري التصحيح ومن أجراه",
            "2026 و2027",
          ],
          [
            "اكتشاف الخطأ قبل إقفال الفترة",
            "يُنسب التصحيح إلى الفترة التي وقع فيها الخطأ",
            "2026 و2027",
          ],
          [
            "اكتشاف الخطأ بعد إقفال الفترة",
            "يُسجَّل قيد التصحيح في الفترة التي اكتُشف فيها الخطأ",
            "2026 و2027",
          ],
          [
            "مستند خاطئ",
            "يُصحَّح بحيث تبقى المعلومة الأصلية ظاهرة، أو يُستبدل بمستند جديد مع حفظ القديم",
            "2026 و2027",
          ],
          [
            "مستند مفقود",
            "اطلب نسخة من الطرف الآخر، أو أعدّ مستندًا داخليًا بالتاريخ والمحتوى والمبلغ والطرف الآخر",
            "2026 و2027",
          ],
          [
            "إقرار ضريبة القيمة المضافة (momsdeklaration) المقدَّم",
            "يُعاد إعداد الإقرار كاملًا ويُقدَّم من جديد",
            "2026 و2027",
          ],
          [
            "إقرار صاحب العمل (arbetsgivardeklaration) المقدَّم",
            "إقرار جديد مصحَّح للفترة نفسها، ولا يمكن تعديل بيانات الغياب لاحقًا",
            "2026 و2027",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "فالخطأ الذي وقع في فبراير واكتُشف عند مطابقة فبراير في مارس يُنسب إلى فبراير. ويُعد العمل على الفترة مقفلًا عندما تُسجَّل معاملاتها وتُنجز المطابقات والتصحيحات الناتجة عنها. وبعد ذلك يُسجَّل التصحيح في الفترة التي اكتُشف فيها الخطأ.",
      },
      {
        type: "heading",
        level: 2,
        text: "تصحيح إقرار ضريبة القيمة المضافة أو إقرار صاحب العمل بعد تقديمه",
      },
      {
        type: "paragraph",
        text: "إذا أثّر الخطأ في [إقرار ضريبة القيمة المضافة](service:vat-reporting) بعد تقديمه، يُعاد إعداد الإقرار كاملًا ويُقدَّم من جديد بكل المبالغ الصحيحة للفترة، لا بالفرق فقط. وتجد الإقرارات السابقة في الخدمة الإلكترونية لمصلحة الضرائب (Skatteverket) الخاصة بإقرار الضريبة (Lämna momsdeklaration). وإذا ترتب على التصحيح مبلغ ضريبة إضافي فقد تُضاف فائدة، لذا يحسن التصحيح بسرعة.",
      },
      {
        type: "paragraph",
        text: "أما إقرار صاحب العمل فأسهل طريقة لتصحيحه تقديم إقرار جديد مصحَّح عن فترة الإقرار نفسها. وإذا فاتت ميزة عينية، يُصحَّح إقرار الشهر الذي حصل فيه الموظف عليها. لكن بيانات الغياب لا يمكن تعديلها أو إضافتها بعد إرسال الإقرار. وترتبط أخطاء الرواتب والمزايا بـ[إدارة الرواتب](service:payroll)، وهي خدمة نساعد فيها أيضًا.",
      },
      {
        type: "heading",
        level: 2,
        text: "مثال: مصروف شخصي في شركة فردية",
      },
      {
        type: "paragraph",
        text: "تدير سارة شركة فردية للاستشارات وتقدم إقرار ضريبة القيمة المضافة كل ربع سنة. صافي مبيعاتها عادةً لا يتجاوز 3 ملايين كرونة، لذا تسجل قيودها كل ربع سنة. عند مطابقة الربع الثالث من 2026 في أكتوبر وجدنا إيصال تلفاز بمبلغ 12,500 كرونة شاملًا الضريبة. اشتُري في أغسطس للاستخدام الشخصي، لكنه سُجل كمعدات مكتبية مع خصم ضريبته.",
      },
      {
        type: "list",
        items: [
          "التسجيل الخاطئ: 12,500 / 1.25 = 10,000 كرونة كتكلفة و2,500 كرونة كضريبة على المشتريات.",
          "قيد التصحيح: مدين السحب الشخصي 12,500 كرونة، ودائن التكلفة 10,000 كرونة، ودائن الضريبة على المشتريات 2,500 كرونة.",
          "يذكر مستند التصحيح التاريخ ومن أجرى التصحيح ورقم المستند الأصلي.",
          "تصبح الضريبة المستحقة عن الربع أعلى بمبلغ 2,500 كرونة مما أظهرته الدفاتر الخاطئة.",
        ],
      },
      {
        type: "paragraph",
        text: "العمل على الربع لم يُقفل بعد، لذا يُنسب التصحيح إلى الربع الثالث، ويكون الإقرار الذي يجب تقديمه في موعد أقصاه 12 نوفمبر صحيحًا من البداية. ولو كان قد قُدّم لأُعيد إعداده كاملًا وقُدّم من جديد بضريبة مشتريات أقل بمبلغ 2,500 كرونة.",
      },
      {
        type: "heading",
        level: 2,
        text: "إذا اكتُشفت الأخطاء قبل الحسابات الختامية",
      },
      {
        type: "paragraph",
        text: "أفضل وقت لاكتشاف الأخطاء هو قبل الحسابات الختامية (bokslut). عندها تُصحَّح في مسك الدفاتر المستمر، وتُبنى [الحسابات الختامية](service:annual-closing) على حسابات مطابَقة. وعند إقفال الدفاتر للسنة تُسجَّل قيود الإقفال، أي القيود اللازمة لتحديد إيرادات السنة وتكاليفها والمركز المالي في تاريخ الميزانية. ومع الطريقة النقدية (kontantmetoden) يجب تسجيل كل المستحقات والديون غير المدفوعة في نهاية السنة المالية. وإذا لم تُكتشف الأخطاء إلا بعد الانتهاء من الحسابات الختامية والإقرار الضريبي، يصبح التصحيح أوسع لأنه قد يمس عدة وثائق سبق تقديمها.",
      },
      { type: "heading", level: 2, text: "كيف نعمل" },
      {
        type: "paragraph",
        text: "نعمل في برنامج [Boknova](boknova:bokforing) من شركتنا الشقيقة أو في Fortnox أو في البرنامج الذي تستخدمه حاليًا، ونستلم المستندات رقميًا. يراجع هادي المعاني، مستشار محاسبة معتمد ومستشار رواتب معتمد (Srf)، الأخطاء معك بالعربية أو السويدية أو الإنجليزية. لدينا مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud)، ونساعد الشركات في كل أنحاء السويد. وبعد تصحيح الدفاتر يمكننا أيضًا تولي [مسك الدفاتر المستمر](service:bookkeeping) إذا رغبت.",
      },
      {
        type: "paragraph",
        text: "[تواصل معنا بخصوص تصحيح المحاسبة](contact:bookkeeping-correction) وصف لنا ما اكتشفته.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-correction-when",
    "faq-correction-consequence",
    "faq-correction-delete",
    "faq-correction-vat-return",
    "faq-correction-agi",
    "faq-correction-missing-voucher",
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
      label: "Skatteverket: Deklarera moms",
      url: "https://www.skatteverket.se/foretag/moms/deklareramoms.4.7459477810df5bccdd480006935.html",
    },
    {
      label: "Skatteverket: Lämna arbetsgivardeklaration",
      url: "https://www.skatteverket.se/foretag/arbetsgivare/lamnaarbetsgivardeklaration.4.41f1c61d16193087d7fcaeb.html",
    },
    {
      label: "Sveriges riksdag: Brottsbalk (1962:700)",
      url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/brottsbalk-1962700_sfs-1962-700/",
    },
  ],
};

export const bookkeepingCorrectionFaqs: Faq[] = [
  {
    id: "faq-correction-when",
    scope: { serviceKey: "bookkeeping-correction" },
    question: {
      sv: "När ska man rätta fel i bokföringen?",
      en: "When should bookkeeping errors be corrected?",
      ar: "متى يجب تصحيح أخطاء المحاسبة؟",
    },
    answer: {
      sv: "Så snart felet upptäcks. Upptäcks det innan arbetet med perioden är avslutat, till exempel vid månadens avstämning, hänförs rättelsen till den period där felet finns. Är perioden redan avslutad bokförs rättelsen i den period då felet upptäcktes. Rätta helst innan momsdeklaration, arbetsgivardeklaration och bokslut lämnas, eftersom felet annars följer med in i dem och måste rättas där också.",
      en: "As soon as the error is found. If it is found before work on the period is closed, for example at the monthly reconciliation, the correction belongs to the period where the error is. If the period is already closed, the correction is booked in the period in which the error was found. Ideally, correct before the VAT return, employer declaration and annual accounts are filed, because otherwise the error goes into them and must be corrected there too.",
      ar: "فور اكتشاف الخطأ. فإذا اكتُشف قبل إقفال العمل على الفترة، مثلًا عند المطابقة الشهرية، يُنسب التصحيح إلى الفترة التي وقع فيها الخطأ. وإذا كانت الفترة مقفلة بالفعل، يُسجَّل التصحيح في الفترة التي اكتُشف فيها الخطأ. والأفضل التصحيح قبل تقديم إقرار ضريبة القيمة المضافة وإقرار صاحب العمل والحسابات الختامية، وإلا انتقل الخطأ إليها ووجب تصحيحه فيها أيضًا.",
    },
  },
  {
    id: "faq-correction-consequence",
    scope: { serviceKey: "bookkeeping-correction" },
    question: {
      sv: "Vad händer om bokföringen innehåller fel?",
      en: "What happens if my bookkeeping contains errors?",
      ar: "ماذا يحدث إذا كانت في دفاتري أخطاء؟",
    },
    answer: {
      sv: "Felen följer med till allt som bygger på bokföringen: momsdeklarationen, arbetsgivardeklarationen, bokslutet och inkomstdeklarationen. Det kan ge för lite eller för mycket skatt och moms, och kostnadsränta om något betalas in för sent. Den som uppsåtligen eller av oaktsamhet åsidosätter bokföringsskyldigheten, så att verksamhetens förlopp, resultat eller ställning inte i huvudsak kan bedömas, kan dömas för bokföringsbrott enligt brottsbalken. Det är ett skäl att rätta fel så snart de upptäcks.",
      en: "The errors carry over into everything built on the books: the VAT return, the employer declaration, the annual accounts and the income tax return. That can mean too little or too much tax and VAT, and cost interest if something is paid late. Anyone who intentionally or negligently neglects the bookkeeping obligation, so that the business's course, result or position cannot essentially be assessed, can be convicted of an accounting offence (bokföringsbrott) under the Swedish Penal Code. That is one reason to correct errors as soon as they are found.",
      ar: "تنتقل الأخطاء إلى كل ما يُبنى على الدفاتر: إقرار ضريبة القيمة المضافة، وإقرار صاحب العمل، والحسابات الختامية، والإقرار الضريبي (deklaration). وقد يؤدي ذلك إلى ضريبة أقل أو أكثر من الواجب، وإلى فائدة إذا تأخر الدفع. ومن يُهمل التزام مسك الدفاتر عمدًا أو إهمالًا، بحيث لا يمكن تقييم سير النشاط أو نتيجته أو وضعه المالي في جوهره، يمكن أن يُدان بجريمة محاسبية (bokföringsbrott) وفق قانون العقوبات السويدي. وهذا سبب إضافي لتصحيح الأخطاء فور اكتشافها.",
    },
  },
  {
    id: "faq-correction-delete",
    scope: { serviceKey: "bookkeeping-correction" },
    question: {
      sv: "Får jag radera en felaktig bokföringspost?",
      en: "Can I delete an incorrect entry in my books?",
      ar: "هل يجوز لي حذف قيد خاطئ من الدفاتر؟",
    },
    answer: {
      sv: "Nej, inte när posten är bokförd. Det som har bokförts får inte raderas eller göras oläsligt. I ett bokföringsprogram rättas en felaktig post med en särskild rättelsepost, som är en ny bokföringspost med egen verifikation. Det ska framgå när rättelsen gjordes och vem som gjorde den, och sambandet med den ursprungliga posten ska synas, till exempel genom att rättelsens verifikationsnummer anges på den felaktiga verifikationen.",
      en: "No, not once the entry is booked. What has been booked must not be deleted or made unreadable. In a bookkeeping program, an incorrect entry is corrected with a separate correction entry, which is a new entry with its own voucher. It must show when the correction was made and who made it, and the link to the original entry must be visible, for example by writing the correction's voucher number on the incorrect voucher.",
      ar: "لا، ليس بعد تسجيل القيد. فما سُجِّل لا يجوز حذفه أو جعله غير مقروء. وفي برنامج المحاسبة يُصحَّح القيد الخاطئ بقيد تصحيح مستقل، وهو قيد جديد له مستند محاسبي (verifikation) خاص. ويجب أن يتضح متى أُجري التصحيح ومن أجراه، وأن تظهر الصلة بالقيد الأصلي، مثلًا بكتابة رقم مستند التصحيح على المستند الخاطئ.",
    },
  },
  {
    id: "faq-correction-vat-return",
    scope: { serviceKey: "bookkeeping-correction" },
    question: {
      sv: "Hur rättar jag en momsdeklaration som redan är inlämnad?",
      en: "How do I correct a VAT return that has already been filed?",
      ar: "كيف أصحح إقرار ضريبة القيمة المضافة بعد تقديمه؟",
    },
    answer: {
      sv: "Du gör om hela momsdeklarationen för perioden och lämnar den på nytt. Tidigare inlämnade deklarationer hittar du i Skatteverkets e-tjänst Lämna momsdeklaration. Den nya deklarationen ska innehålla alla rätta belopp för perioden, inte bara skillnaden. Rätta samtidigt bokföringen med en rättelsepost så att bokföring och deklaration stämmer överens. Blir det mer moms att betala kan kostnadsränta tillkomma, så vänta inte med rättelsen.",
      en: "You redo the whole VAT return for the period and file it again. Returns you have already filed can be found in Skatteverket's e-service for VAT returns (Lämna momsdeklaration). The new return must contain all the correct amounts for the period, not just the difference. Correct the books at the same time with a correction entry so that books and return match. If more VAT is due, cost interest may be added, so do not wait with the correction.",
      ar: "تعيد إعداد إقرار ضريبة القيمة المضافة (momsdeklaration) للفترة كاملًا وتقدمه من جديد. وتجد الإقرارات المقدَّمة سابقًا في الخدمة الإلكترونية لمصلحة الضرائب (Lämna momsdeklaration). ويجب أن يتضمن الإقرار الجديد كل المبالغ الصحيحة للفترة، لا الفرق فقط. وصحّح الدفاتر في الوقت نفسه بقيد تصحيح حتى تتطابق الدفاتر مع الإقرار. وإذا ترتب مبلغ ضريبة إضافي فقد تُضاف فائدة، فلا تؤجل التصحيح.",
    },
  },
  {
    id: "faq-correction-agi",
    scope: { serviceKey: "bookkeeping-correction" },
    question: {
      sv: "Kan man rätta en arbetsgivardeklaration i efterhand?",
      en: "Can an employer declaration be corrected afterwards?",
      ar: "هل يمكن تصحيح إقرار صاحب العمل لاحقًا؟",
    },
    answer: {
      sv: "Ja. Enligt Skatteverket görs det enklast genom att lämna en ny, rättad arbetsgivardeklaration för den redovisningsperiod som är fel. Har en förmån missats rättas deklarationen för den månad då den anställda fick förmånen. Uppgifter om frånvaro kan däremot inte ändras eller läggas till efter att deklarationen skickats in. Rätta samtidigt lönebokföringen så att den stämmer mot det som redovisats.",
      en: "Yes. According to Skatteverket, the easiest way is to file a new, corrected employer declaration (AGI) for the reporting period that is wrong. If a benefit was missed, the declaration for the month the employee received the benefit is corrected. Absence data, however, cannot be changed or added after the declaration has been sent. Correct the payroll entries in the books at the same time so they match what was reported.",
      ar: "نعم. وفق مصلحة الضرائب (Skatteverket) أسهل طريقة هي تقديم إقرار صاحب عمل (arbetsgivardeklaration) جديد ومصحَّح عن فترة الإقرار الخاطئة. وإذا فاتت ميزة عينية، يُصحَّح إقرار الشهر الذي حصل فيه الموظف عليها. لكن بيانات الغياب لا يمكن تعديلها أو إضافتها بعد إرسال الإقرار. وصحّح قيود الرواتب في الدفاتر في الوقت نفسه حتى تتطابق مع ما صُرّح به.",
    },
  },
  {
    id: "faq-correction-missing-voucher",
    scope: { serviceKey: "bookkeeping-correction" },
    question: {
      sv: "Vad gör jag om ett kvitto saknas i bokföringen?",
      en: "What do I do if a receipt is missing from my books?",
      ar: "ماذا أفعل إذا كان إيصال مفقودًا من الدفاتر؟",
    },
    answer: {
      sv: "Varje affärshändelse ska ha en verifikation. Be i första hand säljaren om en kopia av kvittot eller fakturan. Går det inte upprättar företaget en egen verifikation med uppgift om när den sammanställdes, när affärshändelsen inträffade, vad den avser, belopp och motpart. Spara också det som styrker köpet, till exempel kontoutdraget. Saknas underlag för många poster går vi igenom perioden och bedömer vad som behöver kompletteras.",
      en: "Every transaction needs a voucher. First, ask the seller for a copy of the receipt or invoice. If that is not possible, the company prepares its own voucher stating when it was compiled, when the transaction took place, what it concerns, the amount and the counterparty. Also keep whatever supports the purchase, such as the bank statement. If records are missing for many entries, we go through the period and assess what needs to be completed.",
      ar: "يجب أن يكون لكل معاملة مستند محاسبي (verifikation). اطلب أولًا من البائع نسخة من الإيصال أو الفاتورة. وإذا تعذر ذلك، تُعد الشركة مستندًا داخليًا يبيّن تاريخ إعداده وتاريخ المعاملة وموضوعها ومبلغها والطرف الآخر. واحفظ أيضًا ما يثبت الشراء، مثل كشف الحساب البنكي. وإذا كانت المستندات ناقصة لقيود كثيرة، نراجع الفترة ونقدّر ما يجب استكماله.",
    },
  },
];
