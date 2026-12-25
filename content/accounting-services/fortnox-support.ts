import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const fortnoxSupport: Service = {
  key: "fortnox-support",
  order: 13,
  slug: { sv: "fortnox-hjalp", en: "fortnox-support", ar: "دعم-فورتنوكس" },
  name: { sv: "Fortnox-hjälp", en: "Fortnox support", ar: "دعم فورتنوكس" },
  summary: {
    sv: "Fortnox-hjälp för företag som bokför i Fortnox och vill ha en redovisningskonsult i programmet. Vi hjälper till med uppsättning, BAS-kontoplan, momskoder, bankavstämning, periodavslut och flytt från ett annat program. Du behåller Fortnox och får hjälp där. Economy Codes AB är en Srf Auktoriserad Redovisningsbyrå med kontor i Trollhättan och Mellerud och arbetar digitalt med kunder i hela Sverige.",
    en: "Fortnox accountant support for companies that keep their books in Fortnox and want an accounting consultant working in the program. We help with setup, the BAS chart of accounts, VAT codes, bank reconciliation, period closing and moving from another program. You keep Fortnox and get help there. Economy Codes AB is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud, working digitally across Sweden.",
    ar: "محاسب Fortnox للشركات التي تمسك دفاترها على برنامج Fortnox وتريد مستشار محاسبة يعمل معها داخل البرنامج. نساعد في الإعداد ودليل الحسابات BAS ورموز ضريبة القيمة المضافة (moms) ومطابقة الحساب البنكي وإغلاق الفترات والانتقال من برنامج آخر. تحتفظ ببرنامج Fortnox وتحصل على المساعدة فيه. وEconomy Codes AB مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، له مكتبان في ترولهتان وميلرود، ويعمل رقميًا في كل السويد.",
  },
  teaser: {
    sv: "En redovisningskonsult i ditt Fortnox: uppsättning, moms, avstämningar och periodavslut.",
    en: "An accounting consultant in your Fortnox: setup, VAT, reconciliations and period closing.",
    ar: "مستشار محاسبة داخل حسابك على Fortnox: الإعداد والضريبة والمطابقات وإغلاق الفترات.",
  },
  whoItsFor: {
    sv: [
      "Företag som redan bokför i Fortnox och vill fortsätta med det",
      "Företagare som bokför själva i Fortnox och vill att en konsult kontrollerar moms och avstämningar",
      "Företag som ska börja med Fortnox och vill ha rätt kontoplan och momskoder från start",
      "Företag som flyttar bokföringen till Fortnox från ett annat program",
    ],
    en: [
      "Companies that already keep their books in Fortnox and want to continue",
      "Owners who do their own bookkeeping in Fortnox and want a consultant to check VAT and reconciliations",
      "Companies starting with Fortnox that want the right chart of accounts and VAT codes from the start",
      "Companies moving their bookkeeping to Fortnox from another program",
    ],
    ar: [
      "الشركات التي تمسك دفاترها على Fortnox وتريد الاستمرار فيه",
      "أصحاب الأعمال الذين يمسكون دفاترهم بأنفسهم على Fortnox ويريدون مستشارًا يراجع الضريبة والمطابقات",
      "الشركات التي تبدأ استخدام Fortnox وتريد دليل الحسابات ورموز الضريبة الصحيحة من البداية",
      "الشركات التي تنقل محاسبتها إلى Fortnox من برنامج آخر",
    ],
  },
  whatsIncluded: {
    sv: [
      "Uppsättning i Fortnox: räkenskapsår, momsperiod och BAS-kontoplan",
      "Kontroll av momskoder på konton och artiklar",
      "Löpande bokföring och avstämning av bankkonto och skattekonto",
      "Periodavslut och underlag till momsdeklarationen",
      "Flytt från ett annat program, med kontroll av ingående balanser",
    ],
    en: [
      "Setup in Fortnox: financial year, VAT period and BAS chart of accounts",
      "A check of the VAT codes on accounts and items",
      "Ongoing bookkeeping and reconciliation of the bank account and tax account",
      "Period closing and figures for the VAT return",
      "Moving from another program, with a check of opening balances",
    ],
    ar: [
      "الإعداد في Fortnox: السنة المالية (räkenskapsår) وفترة الإقرار ودليل الحسابات BAS",
      "مراجعة رموز ضريبة القيمة المضافة على الحسابات والأصناف",
      "مسك الدفاتر المستمر ومطابقة الحساب البنكي والحساب الضريبي (skattekonto)",
      "إغلاق الفترات وإعداد بيانات إقرار ضريبة القيمة المضافة",
      "الانتقال من برنامج آخر مع التحقق من الأرصدة الافتتاحية",
    ],
  },
  process: {
    sv: [
      "Du ger oss behörighet till företagets Fortnox",
      "Vi går igenom inställningar, kontoplan, momskoder och de senaste avstämningarna",
      "Vi rättar det som är fel och kommer överens om vem som bokför vad",
      "Vi stämmer av och stänger varje period innan momsen deklareras",
    ],
    en: [
      "You give us access to the company's Fortnox",
      "We review the settings, chart of accounts, VAT codes and latest reconciliations",
      "We correct what is wrong and agree on who books what",
      "We reconcile and close each period before the VAT is declared",
    ],
    ar: [
      "تمنحنا صلاحية الدخول إلى حساب شركتك على Fortnox",
      "نراجع الإعدادات ودليل الحسابات ورموز الضريبة وآخر المطابقات",
      "نصحّح الأخطاء ونتفق على من يسجّل ماذا",
      "نطابق كل فترة ونغلقها قبل تقديم إقرار الضريبة",
    ],
  },
  whatToPrepare: {
    sv: [
      "En användare med behörighet för oss i ert Fortnox",
      "Uppgift om räkenskapsår och momsperiod",
      "Kontoutdrag för bankkontona och skattekontot för perioden",
      "Om du flyttar: en SIE-fil och en balansrapport från det gamla programmet",
    ],
    en: [
      "A user account with access for us in your Fortnox",
      "Your financial year and VAT period",
      "Statements for the bank accounts and the tax account for the period",
      "If you are moving: an SIE file and a balance report from the old program",
    ],
    ar: [
      "حساب مستخدم بصلاحيات لنا في Fortnox الخاص بشركتك",
      "معلومات السنة المالية وفترة إقرار الضريبة",
      "كشوف الحسابات البنكية والحساب الضريبي للفترة",
      "إذا كنت تنتقل من برنامج آخر: ملف SIE وتقرير الأرصدة من البرنامج القديم",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Fortnox-hjälp från en auktoriserad redovisningskonsult",
      },
      {
        type: "paragraph",
        text: "Fortnox är ett vanligt bokföringsprogram bland svenska småföretag. Programmet gör mycket av räknearbetet, men det bokför bara så rätt som inställningarna och de val du gör. En felaktig momskod på ett konto eller ett bankkonto som aldrig stäms av syns ofta först när momsdeklarationen inte går ihop eller när bokslutet ska göras. Använder du redan Fortnox behåller du det. Vi arbetar i ditt konto, med samma kontoplan och samma underlag, och hjälper till där det behövs, från uppsättning till periodavslut. Vi arbetar i Fortnox, i [bokföringsprogrammet Boknova](page:/bokforingsprogram) eller i det program du redan använder; valet av program är ditt.",
      },
      {
        type: "heading",
        level: 2,
        text: "Det här hjälper vi till med i Fortnox",
      },
      {
        type: "list",
        items: [
          "Uppsättning: räkenskapsår, momsperiod, BAS-kontoplanen och de konton just ditt företag behöver.",
          "Momskoder: rätt momssats på försäljningskonton och artiklar, och kontroll av att ingående moms bara dras av där avdrag är tillåtet.",
          "Bankavstämning: att saldot på företagskontot i bokföringen stämmer med kontoutdraget, och att skattekontot stämmer med Skatteverkets.",
          "Periodavslut: avstämning av kundfordringar, leverantörsskulder och momskonton innan perioden stängs och momsen deklareras.",
          "Byte av program: inläsning av kontoplan, ingående balanser och verifikationer från det gamla programmet, oftast med en SIE-fil, och kontroll av att balanserna stämmer.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Regler som avgör hur Fortnox ska vara inställt",
      },
      {
        type: "table",
        caption:
          "Regler för bokföring och moms bakom inställningarna, 2026 och 2027",
        head: ["Område", "Regel", "Gäller"],
        rows: [
          [
            "Momsperiod",
            "Beskattningsunderlag upp till 1 miljon kronor: helår (eller månad eller kvartal). Upp till 40 miljoner kronor: kvartal (eller månad). Över 40 miljoner kronor: månad",
            "2026 och 2027",
          ],
          [
            "Momssatser",
            "25 procent som huvudregel, 12 procent till exempel för hotell och restaurang, 6 procent till exempel för böcker och persontransporter",
            "2026 och 2027",
          ],
          [
            "Livsmedel",
            "6 procent i stället för 12 procent; restaurang- och cateringtjänster ligger kvar på 12 procent",
            "1 april 2026 – 31 december 2027",
          ],
          [
            "Kontantmetoden",
            "Tillåten vid årlig nettoomsättning normalt högst 3 miljoner kronor; obetalda fordringar och skulder bokförs vid räkenskapsårets slut",
            "2026 och 2027",
          ],
          [
            "Kontanta betalningar",
            "Bokförs senast påföljande arbetsdag",
            "2026 och 2027",
          ],
          [
            "Övriga affärshändelser",
            "Så snart det kan ske, senast 50 dagar efter månadens utgång, eller efter kvartalets utgång vid nettoomsättning upp till 3 miljoner kronor",
            "2026 och 2027",
          ],
          [
            "Arkivering",
            "Räkenskapsinformation sparas till och med sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades",
            "2026 och 2027",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Räkneexempel: kontroll före kvartalets momsdeklaration",
      },
      {
        type: "paragraph",
        text: "Ett räkneexempel med påhittade siffror. Ett aktiebolag som bokför i Fortnox redovisar moms per kvartal. Under oktober–december 2026 har det fakturerat 240 000 kronor exklusive moms med 25 procents moms, vilket ger 60 000 kronor i utgående moms. Inköpen innehåller 14 000 kronor i ingående moms. Momsen att betala är 60 000 − 14 000 = 46 000 kronor, och deklaration och betalning ska vara hos Skatteverket senast den 12 februari 2027.",
      },
      {
        type: "paragraph",
        text: "Innan perioden stängs stämmer vi av. Kontoutdraget visar 312 400 kronor på företagskontot den 31 december, men bokföringen visar 309 900 kronor. Skillnaden på 2 500 kronor visar sig vara en kundbetalning som inte har matchats mot sin faktura. När den är bokförd stämmer banken. Vi kontrollerar också att momskontona tillsammans visar exakt 46 000 kronor, samma belopp som momsrapporten. Först då deklareras momsen och perioden stängs, så att inget ändras i efterhand i en period som redan är redovisad.",
      },
      {
        type: "heading",
        level: 2,
        text: "Byta till Fortnox från ett annat program",
      },
      {
        type: "paragraph",
        text: "Det enklaste är att byta vid ett nytt räkenskapsår. Då läser vi in kontoplan och ingående balanser och kontrollerar dem mot det gamla programmets balansrapport. Byter du mitt i året är det bäst att även årets verifikationer flyttas, så att hela räkenskapsåret finns på ett ställe inför bokslutet. Det gamla programmets data får inte försvinna: räkenskapsinformationen ska sparas till och med sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades. Spara därför en fullständig export innan du säger upp det gamla abonnemanget. Har något blivit fel i bokföringen före bytet hjälper vi dig med [rättelserna](service:bookkeeping-correction).",
      },
      {
        type: "heading",
        level: 2,
        text: "Vanliga fel i Fortnox",
      },
      {
        type: "list",
        items: [
          "Moms som dras av på en personbil. Vid köp av personbil får du normalt inte dra av momsen, och vid hyra eller leasing normalt 50 procent.",
          "Fel momssats på livsmedel efter 1 april 2026. Livsmedel har 6 procent till och med 31 december 2027, men restaurang- och cateringtjänster har fortfarande 12 procent.",
          "Banken stäms aldrig av. Skillnader som ligger kvar i flera månader blir svåra att reda ut och följer med in i bokslutet.",
          "Papperskvitton som slängs innan de är ordentligt överförda. Sedan 1 juli 2024 får originalet förstöras så snart informationen har förts över till en annan handling, om överföringen inte innebär risk för att uppgifterna förändras eller försvinner. Kontrollera att hela kvittot är läsbart och att alla sidor har kommit med.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Så arbetar vi med dig i Fortnox",
      },
      {
        type: "paragraph",
        text: "Du ger oss behörighet i företagets Fortnox, och vi arbetar i samma data som du ser. Du kan bokföra själv och låta oss kontrollera, eller låta oss sköta [den löpande bokföringen](service:bookkeeping) och [momsdeklarationen](service:vat-reporting). Hadi Al Maani, auktoriserad redovisningskonsult (Srf), är din kontakt, på svenska, engelska eller arabiska. Vi arbetar digitalt med kunder i hela Sverige och har kontor i Trollhättan och Mellerud. [Berätta hur ni använder Fortnox i dag](contact:fortnox-support).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Fortnox help from an authorized accounting consultant",
      },
      {
        type: "paragraph",
        text: "Fortnox is a common accounting program among small Swedish companies. It does much of the arithmetic, but it books only as correctly as its settings and the choices you make. A wrong VAT code on an account, or a bank account that is never reconciled, often shows up only when the VAT return doesn't add up or the year-end accounts are due. If you already use Fortnox, you keep it. We work in your account, with the same chart of accounts and the same documents, and help where it is needed, from setup to period closing. We work in Fortnox, in the [Boknova accounting software](page:/bokforingsprogram) or in the program you already use; the choice of program is yours.",
      },
      {
        type: "heading",
        level: 2,
        text: "What we help with in Fortnox",
      },
      {
        type: "list",
        items: [
          "Setup: financial year, VAT period, the BAS chart of accounts and the accounts your company actually needs.",
          "VAT codes: the right VAT rate on sales accounts and items, and a check that input VAT is deducted only where a deduction is allowed.",
          "Bank reconciliation: making sure the business account balance in the books matches the bank statement, and that the tax account matches Skatteverket's.",
          "Period closing: reconciling customer receivables, supplier payables and the VAT accounts before the period is closed and the VAT is declared.",
          "Changing programs: importing the chart of accounts, opening balances and vouchers from the old program, usually with an SIE file, and checking that the balances agree.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Rules that decide how Fortnox should be set up",
      },
      {
        type: "table",
        caption: "Bookkeeping and VAT rules behind the settings, 2026 and 2027",
        head: ["Area", "Rule", "Applies"],
        rows: [
          [
            "VAT period",
            "Taxable turnover up to 1 million kronor: yearly (or monthly or quarterly). Up to 40 million kronor: quarterly (or monthly). Over 40 million kronor: monthly",
            "2026 and 2027",
          ],
          [
            "VAT rates",
            "25 percent as the main rule, 12 percent for example for hotels and restaurants, 6 percent for example for books and passenger transport",
            "2026 and 2027",
          ],
          [
            "Food",
            "6 percent instead of 12 percent; restaurant and catering services stay at 12 percent",
            "1 April 2026 – 31 December 2027",
          ],
          [
            "Cash method (kontantmetoden)",
            "Allowed when annual net turnover is normally at most 3 million kronor; unpaid receivables and liabilities are booked at the end of the financial year",
            "2026 and 2027",
          ],
          [
            "Cash payments",
            "Booked by the next working day at the latest",
            "2026 and 2027",
          ],
          [
            "Other transactions",
            "As soon as possible, at the latest 50 days after the end of the month, or after the end of the quarter for net turnover up to 3 million kronor",
            "2026 and 2027",
          ],
          [
            "Keeping records",
            "Until the end of the seventh year after the calendar year in which the financial year ended",
            "2026 and 2027",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Worked example: a check before the quarterly VAT return",
      },
      {
        type: "paragraph",
        text: "An example with made-up figures. A limited company that keeps its books in Fortnox reports VAT quarterly. In October–December 2026 it invoiced 240,000 kronor excluding VAT at 25 percent, which gives 60,000 kronor of output VAT. Its purchases include 14,000 kronor of input VAT. VAT to pay is 60,000 − 14,000 = 46,000 kronor, and the return and payment must reach Skatteverket by 12 February 2027.",
      },
      {
        type: "paragraph",
        text: "Before the period is closed, we reconcile. The bank statement shows 312,400 kronor in the business account on 31 December, but the books show 309,900 kronor. The 2,500 kronor difference turns out to be a customer payment that was never matched to its invoice. Once it is booked, the bank agrees. We also check that the VAT accounts together show exactly 46,000 kronor, the same amount as the VAT report. Only then is the VAT declared and the period closed, so that nothing is changed afterwards in a period that has already been reported.",
      },
      {
        type: "heading",
        level: 2,
        text: "Moving to Fortnox from another program",
      },
      {
        type: "paragraph",
        text: "The simplest time to switch is at the start of a new financial year. We then import the chart of accounts and opening balances and check them against the old program's balance report. If you switch mid-year, it is best to move the year's vouchers too, so the whole financial year is in one place for the year-end accounts. The old program's data must not disappear: accounting records must be kept until the end of the seventh year after the calendar year in which the financial year ended. So save a complete export before you cancel the old subscription. If something went wrong in the books before the switch, we can help you with [the corrections](service:bookkeeping-correction).",
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes in Fortnox",
      },
      {
        type: "list",
        items: [
          "VAT deducted on a passenger car. When you buy a passenger car you normally cannot deduct the VAT; when renting or leasing, normally 50 percent.",
          "The wrong VAT rate on food after 1 April 2026. Food is at 6 percent until 31 December 2027, but restaurant and catering services are still at 12 percent.",
          "The bank is never reconciled. Differences left for months become hard to untangle and follow you into the year-end accounts.",
          "Paper receipts thrown away before they are properly transferred. Since 1 July 2024 the original may be destroyed as soon as the information has been transferred to another document, provided the transfer creates no risk that the information is changed or lost. Check that the whole receipt is legible and that every page is included.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How we work with you in Fortnox",
      },
      {
        type: "paragraph",
        text: "You give us access to the company's Fortnox, and we work in the same data you see. You can do the bookkeeping yourself and have us check it, or let us handle [the ongoing bookkeeping](service:bookkeeping) and [the VAT return](service:vat-reporting). Hadi Al Maani, authorized accounting consultant (Srf), is your contact, in Swedish, English or Arabic. We work digitally with clients all over Sweden and have offices in Trollhättan and Mellerud. [Tell us how you use Fortnox today](contact:fortnox-support).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "محاسب Fortnox: مساعدة من مستشار محاسبة معتمد",
      },
      {
        type: "paragraph",
        text: "برنامج Fortnox من برامج المحاسبة الشائعة بين الشركات السويدية الصغيرة. وهو يتولى جزءًا كبيرًا من الحسابات، لكن دقة قيوده لا تتجاوز دقة إعداداته والخيارات التي تحددها أنت. فرمز ضريبة خاطئ على حساب ما، أو حساب بنكي لا تُجرى مطابقته أبدًا، كثيرًا ما لا يظهر أثره إلا عندما لا يتطابق إقرار ضريبة القيمة المضافة (momsdeklaration) أو عند إعداد الحسابات الختامية (bokslut). إذا كنت تستخدم Fortnox فاحتفظ به. نعمل داخل حسابك، بدليل الحسابات نفسه والمستندات نفسها، ونساعد حيث تدعو الحاجة، من الإعداد حتى إغلاق الفترة. ونعمل على Fortnox أو على [برنامج المحاسبة Boknova](page:/bokforingsprogram) أو على البرنامج الذي تستخدمه حاليًا، والاختيار لك.",
      },
      {
        type: "heading",
        level: 2,
        text: "ما نساعد فيه داخل Fortnox",
      },
      {
        type: "list",
        items: [
          "الإعداد: السنة المالية وفترة الإقرار ودليل الحسابات BAS والحسابات التي تحتاجها شركتك فعلًا.",
          "رموز ضريبة القيمة المضافة (moms): النسبة الصحيحة على حسابات المبيعات والأصناف، والتحقق من أن ضريبة المشتريات لا تُخصم إلا حيث يُسمح بالخصم.",
          "مطابقة البنك: التأكد من أن رصيد حساب الشركة في الدفاتر يطابق كشف البنك، وأن الحساب الضريبي يطابق ما لدى مصلحة الضرائب (Skatteverket).",
          "إغلاق الفترة: مطابقة مستحقات العملاء والتزامات الموردين وحسابات الضريبة قبل إغلاق الفترة وتقديم الإقرار.",
          "تغيير البرنامج: استيراد دليل الحسابات والأرصدة الافتتاحية والمستندات المحاسبية (verifikationer) من البرنامج القديم، غالبًا عبر ملف SIE، والتحقق من تطابق الأرصدة.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "قواعد تحدد طريقة إعداد Fortnox",
      },
      {
        type: "table",
        caption:
          "قواعد المحاسبة وضريبة القيمة المضافة التي تحكم الإعدادات، 2026 و2027",
        head: ["المجال", "القاعدة", "السنة"],
        rows: [
          [
            "فترة الإقرار",
            "وعاء ضريبي حتى مليون كرونة: سنوية (أو شهرية أو ربع سنوية). حتى 40 مليون كرونة: ربع سنوية (أو شهرية). فوق 40 مليون كرونة: شهرية",
            "2026 و2027",
          ],
          [
            "نسب الضريبة",
            "25 في المئة كقاعدة عامة، و12 في المئة مثلًا للفنادق والمطاعم، و6 في المئة مثلًا للكتب ونقل الركاب",
            "2026 و2027",
          ],
          [
            "المواد الغذائية",
            "6 في المئة بدلًا من 12 في المئة، وتبقى خدمات المطاعم والتموين على 12 في المئة",
            "1 أبريل 2026 – 31 ديسمبر 2027",
          ],
          [
            "طريقة النقد (kontantmetoden)",
            "مسموحة إذا كان صافي المبيعات السنوي لا يتجاوز عادةً 3 ملايين كرونة، وتُسجَّل المستحقات والديون غير المدفوعة في نهاية السنة المالية",
            "2026 و2027",
          ],
          [
            "المدفوعات النقدية",
            "تُسجَّل في موعد أقصاه يوم العمل التالي",
            "2026 و2027",
          ],
          [
            "العمليات الأخرى",
            "في أقرب وقت ممكن، وبحد أقصى 50 يومًا بعد نهاية الشهر، أو بعد نهاية الربع إذا كان صافي المبيعات حتى 3 ملايين كرونة",
            "2026 و2027",
          ],
          [
            "حفظ السجلات",
            "حتى نهاية السنة السابعة بعد انتهاء السنة الميلادية التي انتهت فيها السنة المالية (räkenskapsår)",
            "2026 و2027",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "مثال محسوب: مراجعة قبل إقرار الربع",
      },
      {
        type: "paragraph",
        text: "مثال بأرقام افتراضية. شركة محدودة (aktiebolag) تمسك دفاترها على Fortnox وتقدّم إقرار الضريبة كل ربع سنة. في الفترة من أكتوبر إلى ديسمبر 2026 أصدرت فواتير بمبلغ 240 000 كرونة دون الضريبة، وبنسبة 25 في المئة يكون ذلك 60 000 كرونة ضريبة مبيعات (utgående moms). وفي مشترياتها 14 000 كرونة ضريبة مشتريات (ingående moms). الضريبة المستحقة: 60 000 − 14 000 = 46 000 كرونة، ويجب أن يصل الإقرار والدفع إلى مصلحة الضرائب في موعد أقصاه 12 فبراير 2027.",
      },
      {
        type: "paragraph",
        text: "قبل إغلاق الفترة نجري المطابقة. يُظهر كشف البنك 312 400 كرونة في حساب الشركة يوم 31 ديسمبر، بينما تُظهر الدفاتر 309 900 كرونة. ويتبيّن أن الفرق البالغ 2 500 كرونة دفعة من عميل لم تُربط بفاتورتها. وبعد تسجيلها يتطابق البنك. ونتحقق كذلك من أن حسابات الضريبة مجتمعةً تُظهر 46 000 كرونة بالضبط، وهو المبلغ نفسه في تقرير الضريبة. وبعد ذلك فقط يُقدَّم الإقرار وتُغلق الفترة، حتى لا يُعدَّل شيء لاحقًا في فترة سبق الإقرار عنها.",
      },
      {
        type: "heading",
        level: 2,
        text: "الانتقال إلى Fortnox من برنامج آخر",
      },
      {
        type: "paragraph",
        text: "أسهل وقت للانتقال هو بداية سنة مالية جديدة. عندها نستورد دليل الحسابات والأرصدة الافتتاحية ونطابقها مع تقرير الأرصدة في البرنامج القديم. وإذا انتقلت في منتصف السنة فالأفضل نقل قيود السنة أيضًا، حتى تكون السنة المالية كاملة في مكان واحد عند إعداد الحسابات الختامية. ولا يجوز أن تضيع بيانات البرنامج القديم، فالسجلات المحاسبية تُحفظ حتى نهاية السنة السابعة بعد انتهاء السنة الميلادية التي انتهت فيها السنة المالية. لذلك احفظ نسخة كاملة من بياناتك قبل إلغاء الاشتراك القديم. وإذا وقعت أخطاء في الدفاتر قبل الانتقال، نساعدك في [تصحيحها](service:bookkeeping-correction).",
      },
      {
        type: "heading",
        level: 2,
        text: "أخطاء شائعة في Fortnox",
      },
      {
        type: "list",
        items: [
          "خصم الضريبة على سيارة ركاب. عند شراء سيارة ركاب لا يجوز عادةً خصم الضريبة، وعند استئجارها أو تأجيرها تمويليًا يجوز عادةً خصم 50 في المئة.",
          "نسبة خاطئة على المواد الغذائية بعد 1 أبريل 2026. المواد الغذائية بنسبة 6 في المئة حتى 31 ديسمبر 2027، أما خدمات المطاعم والتموين فما زالت 12 في المئة.",
          "عدم مطابقة البنك أبدًا. الفروق التي تبقى شهورًا يصعب تتبعها، وتنتقل معك إلى الحسابات الختامية.",
          "رمي الإيصالات الورقية قبل نقلها بشكل صحيح. منذ 1 يوليو 2024 يجوز إتلاف الأصل بمجرد نقل المعلومات إلى مستند آخر، بشرط ألا ينطوي النقل على خطر تغيّر المعلومات أو ضياعها. تأكد من أن الإيصال كله مقروء وأن كل الصفحات منقولة.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "كيف نعمل معك في Fortnox",
      },
      {
        type: "paragraph",
        text: "تمنحنا صلاحية الدخول إلى حساب شركتك على Fortnox، فنعمل على البيانات نفسها التي تراها. يمكنك أن تمسك الدفاتر بنفسك ونتولى نحن المراجعة، أو أن نتولى [مسك الدفاتر المستمر](service:bookkeeping) و[إقرار ضريبة القيمة المضافة](service:vat-reporting). هادي المعاني، مستشار محاسبة معتمد (Srf)، هو جهة تواصلك بالسويدية أو الإنجليزية أو العربية. نعمل رقميًا مع العملاء في كل أنحاء السويد، ولدينا مكتبان في ترولهتان وميلرود. [أخبرنا كيف تستخدم Fortnox حاليًا](contact:fortnox-support).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-fortnox-existing",
    "faq-fortnox-help",
    "faq-fortnox-switch",
    "faq-fortnox-receipts",
    "faq-fortnox-food-vat",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Riksdagen: Bokföringslag (1999:1078)",
      url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/",
    },
    {
      label: "BFN: Vägledning Bokföring (BFNAR 2013:2)",
      url: "https://www.bfn.se/wp-content/uploads/vl13-2-bokforing.pdf",
    },
    {
      label: "Skatteverket: Bokföring – vad kräver lagen?",
      url: "https://www.skatteverket.se/foretag/drivaforetag/bokforingochbokslut/bokforingvadkraverlagen.4.18e1b10334ebe8bc80005195.html",
    },
    {
      label: "Skatteverket: När ska jag deklarera moms?",
      url: "https://www.skatteverket.se/foretag/moms/deklareramoms/narskajagdeklareramoms.4.6d02084411db6e252fe80008988.html",
    },
    {
      label: "Skatteverket: Momssatser och undantag från moms",
      url: "https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/momssatserochundantagfranmoms.4.58d555751259e4d66168000409.html",
    },
  ],
};

export const fortnoxSupportFaqs: Faq[] = [
  {
    id: "faq-fortnox-existing",
    scope: { serviceKey: "fortnox-support" },
    question: {
      sv: "Kan jag behålla Fortnox om jag anlitar er som redovisningsbyrå?",
      en: "Can I keep Fortnox if I hire you as my accounting firm?",
      ar: "هل يمكنني الاحتفاظ ببرنامج Fortnox إذا تعاملت معكم كمكتب محاسبة؟",
    },
    answer: {
      sv: "Ja. Använder du redan Fortnox fortsätter du med det, och vi arbetar i ditt konto med din kontoplan och dina underlag. Du behöver inte byta program för att bli kund. Vårt systerbolag har också ett bokföringsprogram, Boknova, men det är ett alternativ och inget krav. Vi arbetar i Fortnox, i Boknova eller i det program du redan använder.",
      en: "Yes. If you already use Fortnox you carry on with it, and we work in your account with your chart of accounts and your documents. You don't need to change programs to become a client. Our sister company also has an accounting program, Boknova, but it is an option, not a requirement. We work in Fortnox, in Boknova or in the program you already use.",
      ar: "نعم. إذا كنت تستخدم Fortnox فاستمر فيه، ونعمل نحن داخل حسابك بدليل حساباتك ومستنداتك. لا يلزمك تغيير البرنامج لتصبح عميلًا لدينا. ولدى شركتنا الشقيقة أيضًا برنامج محاسبة هو Boknova، لكنه خيار لا شرط. نعمل على Fortnox أو على برنامج Boknova أو على البرنامج الذي تستخدمه حاليًا.",
    },
  },
  {
    id: "faq-fortnox-help",
    scope: { serviceKey: "fortnox-support" },
    question: {
      sv: "Vad kan en redovisningskonsult hjälpa till med i Fortnox?",
      en: "What can a Fortnox accountant help with?",
      ar: "بماذا يمكن أن يساعدني محاسب Fortnox؟",
    },
    answer: {
      sv: "En redovisningskonsult kan sätta upp företaget i Fortnox med räkenskapsår, momsperiod och BAS-kontoplan, kontrollera momskoder, stämma av bank och skattekonto, stänga perioder och ta fram underlag till momsdeklarationen. Vi kan också sköta den löpande bokföringen eller kontrollera den du gör själv. Hadi Al Maani är auktoriserad redovisningskonsult (Srf) och hjälper dig på svenska, engelska eller arabiska.",
      en: "An accounting consultant can set up the company in Fortnox with the financial year, VAT period and BAS chart of accounts, check the VAT codes, reconcile the bank and tax account, close periods and prepare the figures for the VAT return. We can also handle the ongoing bookkeeping or check the bookkeeping you do yourself. Hadi Al Maani is an authorized accounting consultant (Srf) and helps you in Swedish, English or Arabic.",
      ar: "يستطيع مستشار المحاسبة إعداد شركتك على Fortnox بالسنة المالية وفترة الإقرار ودليل الحسابات BAS، ومراجعة رموز ضريبة القيمة المضافة، ومطابقة البنك والحساب الضريبي، وإغلاق الفترات، وإعداد بيانات إقرار ضريبة القيمة المضافة (momsdeklaration). ويمكننا أيضًا تولي مسك الدفاتر المستمر أو مراجعة ما تسجّله بنفسك. هادي المعاني مستشار محاسبة معتمد (Srf) ويساعدك بالسويدية أو الإنجليزية أو العربية.",
    },
  },
  {
    id: "faq-fortnox-switch",
    scope: { serviceKey: "fortnox-support" },
    question: {
      sv: "Hur flyttar jag bokföringen till Fortnox från ett annat program?",
      en: "How do I move my bookkeeping to Fortnox from another program?",
      ar: "كيف أنقل محاسبتي إلى Fortnox من برنامج آخر؟",
    },
    answer: {
      sv: "Oftast med en SIE-fil som innehåller kontoplan, ingående balanser och verifikationer. Det enklaste är att byta vid ett nytt räkenskapsår. Efter inläsningen kontrollerar vi att balanserna stämmer mot det gamla programmets rapporter. Spara en fullständig export från det gamla programmet, eftersom räkenskapsinformationen ska sparas till och med sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades.",
      en: "Usually with an SIE file containing the chart of accounts, opening balances and vouchers. The simplest time to switch is at the start of a new financial year. After the import we check that the balances agree with the old program's reports. Keep a complete export from the old program, because accounting records must be kept until the end of the seventh year after the calendar year in which the financial year ended.",
      ar: "غالبًا عبر ملف SIE يحتوي على دليل الحسابات والأرصدة الافتتاحية والمستندات المحاسبية (verifikationer). وأسهل وقت للانتقال هو بداية سنة مالية جديدة. وبعد الاستيراد نتحقق من تطابق الأرصدة مع تقارير البرنامج القديم. واحفظ نسخة كاملة من بيانات البرنامج القديم، لأن السجلات المحاسبية تُحفظ حتى نهاية السنة السابعة بعد انتهاء السنة الميلادية التي انتهت فيها السنة المالية (räkenskapsår).",
    },
  },
  {
    id: "faq-fortnox-receipts",
    scope: { serviceKey: "fortnox-support" },
    question: {
      sv: "Måste jag spara papperskvittot när kvittot finns i Fortnox?",
      en: "Do I have to keep the paper receipt once it is in Fortnox?",
      ar: "هل يجب أن أحتفظ بالإيصال الورقي بعد إدخاله في Fortnox؟",
    },
    answer: {
      sv: "Nej, i regel inte. Sedan 1 juli 2024 får originalet förstöras så snart informationen har förts över till en annan handling, till exempel en bild i Fortnox, om överföringen inte innebär risk för att uppgifterna förändras eller försvinner. Kontrollera att alla uppgifter och sidor har kommit med och är läsbara. Den överförda handlingen ska sparas till och med sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades.",
      en: "As a rule, no. Since 1 July 2024 the original may be destroyed as soon as the information has been transferred to another document, such as an image in Fortnox, provided the transfer creates no risk that the information is changed or lost. Check that every detail and page has come across and is legible. The transferred document must be kept until the end of the seventh year after the calendar year in which the financial year ended.",
      ar: "لا، في الغالب. منذ 1 يوليو 2024 يجوز إتلاف الأصل بمجرد نقل المعلومات إلى مستند آخر، كصورة في Fortnox، بشرط ألا ينطوي النقل على خطر تغيّر المعلومات أو ضياعها. تأكد من أن كل التفاصيل والصفحات نُقلت وأنها مقروءة. ويجب حفظ المستند المنقول حتى نهاية السنة السابعة بعد انتهاء السنة الميلادية التي انتهت فيها السنة المالية.",
    },
  },
  {
    id: "faq-fortnox-food-vat",
    scope: { serviceKey: "fortnox-support" },
    question: {
      sv: "Vilken momssats ska livsmedel ha i Fortnox under 2026 och 2027?",
      en: "Which VAT rate should food have in Fortnox in 2026 and 2027?",
      ar: "ما نسبة الضريبة التي يجب ضبطها للمواد الغذائية في Fortnox خلال 2026 و2027؟",
    },
    answer: {
      sv: "6 procent. Från 1 april 2026 till och med 31 december 2027 är momsen på livsmedel sänkt från 12 till 6 procent, och den 1 januari 2028 går den tillbaka till 12 procent. Restaurang- och cateringtjänster ligger kvar på 12 procent. Vilken sats som gäller avgörs av när den beskattningsgrundande händelsen inträffar, så momskoderna på artiklar och konton behöver stämma med datumet.",
      en: "6 percent. From 1 April 2026 to 31 December 2027 the VAT on food is cut from 12 to 6 percent, and on 1 January 2028 it returns to 12 percent. Restaurant and catering services stay at 12 percent. Which rate applies depends on when the taxable event occurs, so the VAT codes on items and accounts need to match the date.",
      ar: "6 في المئة. من 1 أبريل 2026 حتى 31 ديسمبر 2027 خُفِّضت ضريبة القيمة المضافة (moms) على المواد الغذائية من 12 إلى 6 في المئة، وتعود إلى 12 في المئة في 1 يناير 2028. أما خدمات المطاعم والتموين فتبقى على 12 في المئة. وتتحدد النسبة بحسب تاريخ الحدث الخاضع للضريبة، لذلك يجب أن تتوافق رموز الضريبة على الأصناف والحسابات مع التاريخ.",
    },
  },
];
