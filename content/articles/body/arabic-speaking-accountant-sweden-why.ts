import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "De vanligaste missförstånden om bokföring och skatt i Sverige är att F-skatt betyder att skatten är betald, att momsen på kontot är företagets pengar, att små kontantbelopp kan bokföras senare och att ägaren fritt kan ta pengar ur sitt aktiebolag. Reglerna säger något annat: momsen ska deklareras och betalas, kontanter bokförs senast nästa arbetsdag och underlagen sparas i sju år.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vilka regler missförstås oftast?",
    },
    {
      type: "table",
      caption: "Vanliga missförstånd och vad reglerna säger, 2026 och 2027",
      head: ["Missförstånd", "Vad som gäller", "Myndighet"],
      rows: [
        [
          "Med F-skatt är skatten redan betald",
          "Du betalar själv preliminärskatt varje månad, senast den 12:e (den 17:e i januari och augusti)",
          "Skatteverket",
        ],
        [
          "Momsen på kontot är företagets pengar",
          "Utgående moms minus ingående moms ska deklareras och betalas senast på förfallodagen",
          "Skatteverket",
        ],
        [
          "Små kontantbelopp kan bokföras senare",
          "Kontanta in- och utbetalningar bokförs senast påföljande arbetsdag",
          "Bokföringslagen (riksdagen)",
        ],
        [
          "Ägaren får ta bolagets pengar fritt",
          "Pengarna tas ut som lön, med 31,42 procent arbetsgivaravgift, eller som utdelning enligt 3:12-reglerna",
          "Skatteverket",
        ],
        [
          "Kvitton kan slängas efter ett par år",
          "Underlagen sparas till och med det sjunde året efter kalenderåret då räkenskapsåret slutade",
          "Bokföringslagen (riksdagen)",
        ],
        [
          "Ett litet aktiebolag behöver ingen årsredovisning",
          "Varje aktiebolag skickar in årsredovisningen inom sju månader efter räkenskapsårets slut",
          "Bolagsverket",
        ],
        [
          "Förseningsavgiften är en småsak",
          "625 kronor för sen moms- eller arbetsgivardeklaration, 6 250 kronor för sen INK2 och 7 500 kronor för sen årsredovisning, med fler avgifter vid längre försening",
          "Skatteverket och Bolagsverket",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Betyder F-skatt att skatten redan är betald?",
    },
    {
      type: "paragraph",
      text: "Nej. F-skatt betyder att du själv betalar din skatt. Har du bara inkomster från din enskilda näringsverksamhet ansöker du om F-skatt. Är du samtidigt anställd har du FA-skatt: arbetsgivaren drar skatt på lönen, och skatten för företaget betalar du själv. Godkännandet är kostnadsfritt. Skatteverket debiterar sedan preliminärskatt som betalas med lika stora belopp varje månad, senast den 12:e (den 17:e i januari och augusti). Blir vinsten mycket högre än beräknat ska du lämna en ny preliminär inkomstdeklaration. Det krävs när skillnaden är omkring 30 procent, lägst ett prisbasbelopp (59 200 kronor för 2026). Den slutliga skatten räknas fram i [deklarationen](service:tax-reporting).",
    },
    {
      type: "heading",
      level: 2,
      text: "Är momsen på kontot företagets pengar?",
    },
    {
      type: "paragraph",
      text: "Nej. Momsen du tar ut av kunderna (utgående moms) är inte din inkomst. Du drar av momsen på dina inköp (ingående moms) och betalar mellanskillnaden till Skatteverket. Pengarna ska finnas på skattekontot på förfallodagen, som är samma dag som momsdeklarationen ska vara inlämnad. Det räcker alltså inte att deklarationen är inlämnad. Kommer deklarationen in för sent är förseningsavgiften normalt 625 kronor (2026). Ett underskott efter förfallodagen ger hög kostnadsränta, som är basräntan plus 15 procentenheter: 17,5 procent per år med den basränta på 2,5 procent som gäller sedan 1 december 2024. Kostnadsräntan är inte avdragsgill. Mer om [momsdeklarationen](service:vat-reporting).",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad kostar det att betala momsen för sent?",
    },
    {
      type: "paragraph",
      text: "Ett räkneexempel med påhittade siffror: ett städbolag redovisar moms per kvartal. Under juli–september 2026 säljer det för 100 000 kronor exklusive moms. Kunderna betalar 125 000 kronor, varav 25 000 kronor är utgående moms. Inköpen innehåller 4 000 kronor i ingående moms. Att betala: 25 000 − 4 000 = 21 000 kronor, senast den 12 november 2026. Om deklarationen lämnas och momsen betalas 30 dagar för sent blir förseningsavgiften 625 kronor. Räntan räknas dag för dag och blir ungefär 21 000 × 17,5 % × 30 / 365 = 302 kronor. Totalt kostar förseningen alltså omkring 625 + 302 = 927 kronor, för pengar som aldrig var bolagets.",
    },
    {
      type: "heading",
      level: 2,
      text: "Behöver små kontantbelopp bokföras direkt?",
    },
    {
      type: "paragraph",
      text: "Ja. Enligt bokföringslagen ska kontanta in- och utbetalningar bokföras senast påföljande arbetsdag, oavsett belopp. Andra affärshändelser, som fakturor, ska bokföras så snart det kan ske, och Bokföringsnämndens vägledning ger i vissa fall uppskov till 50 dagar efter månadens eller kvartalets slut. Uppskovet gäller inte registreringen av kontanta betalningar. Det som saknas i bokföringen saknas också i momsdeklarationen och i inkomstdeklarationen, och allvarliga brister i bokföringen kan vara bokföringsbrott. Mer om [löpande bokföring](service:bookkeeping).",
    },
    {
      type: "heading",
      level: 2,
      text: "Får jag ta pengar ur mitt aktiebolag när jag vill?",
    },
    {
      type: "paragraph",
      text: "Pengarna i ett aktiebolag tillhör bolaget, även när du äger alla aktier. Ägaren tar normalt ut dem som lön eller som utdelning. Lön redovisas i arbetsgivardeklarationen och ger arbetsgivaravgifter: en månadslön på 30 000 kronor kostar bolaget 30 000 + 30 000 × 31,42 % = 39 426 kronor (2026 och 2027). Utdelning från ett fåmansföretag beskattas enligt 3:12-reglerna och redovisas på blankett K10. Från inkomstår 2026 är skatten 20 procent på utdelning upp till gränsbeloppet, och grundbeloppet är 322 400 kronor. För att få räkna fram gränsbeloppet måste du ha ägt aktierna vid årets början. I en enskild firma är privata uttag inga kostnader och minskar inte skatten. Mer om [lön och arbetsgivardeklaration](service:payroll).",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur länge måste kvitton sparas?",
    },
    {
      type: "paragraph",
      text: "Kvitton, fakturor, verifikationer och själva bokföringen ska sparas till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades. Slutar räkenskapsåret 31 december 2026 ska materialet alltså finnas kvar till 31 december 2033. Sedan 1 juli 2024 får du slänga papperskvittot så snart det har förts över till en digital kopia, om överföringen inte innebär risk att informationen ändras eller försvinner: alla uppgifter och alla sidor ska finnas med och vara läsbara. Sjuårsregeln gäller då kopian. Läs mer om [vilka underlag som ska sparas](article:bookkeeping-records-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "Behöver ett litet aktiebolag lämna årsredovisning?",
    },
    {
      type: "paragraph",
      text: "Ja. Varje aktiebolag ska upprätta en årsredovisning och skicka in den till Bolagsverket, oavsett storlek. Årsstämman hålls inom sex månader efter räkenskapsårets slut, och årsredovisningen ska vara hos Bolagsverket senast sju månader efter, med kalenderår 2026 senast 31 juli 2027. Den är något annat än inkomstdeklarationen (INK2), som lämnas till Skatteverket. Kommer årsredovisningen in för sent är förseningsavgiften 7 500 kronor för ett privat aktiebolag. Har ingen fullständig årsredovisning kommit in inom 15 månader blir styrelsen personligt betalningsansvarig för bolagets skulder. Mer om [bokslut och årsredovisning](service:annual-closing).",
    },
    {
      type: "heading",
      level: 2,
      text: "Är en förseningsavgift bara en småsak?",
    },
    {
      type: "paragraph",
      text: "Avgifterna växer med tiden. En sen moms- eller arbetsgivardeklaration kostar 625 kronor, och 1 250 kronor om den lämnas efter ett föreläggande. För en sen inkomstdeklaration är avgiften 1 250 kronor för en enskild firma och 6 250 kronor för ett aktiebolag, och den tas ut igen efter tre och fem månader, till sammanlagt 3 750 respektive 18 750 kronor (belopp för 2026). För årsredovisningen tillkommer 7 500 kronor efter två månader och 15 000 kronor efter fyra månader. Innan Skatteverket beslutar om en avgift får du ett förslag till beslut som du kan svara på.",
    },
    {
      type: "heading",
      level: 2,
      text: "Varför hjälper det att få reglerna förklarade på arabiska?",
    },
    {
      type: "paragraph",
      text: "Skatteverket och Bolagsverket skriver på svenska, och deklarationerna lämnas på svenska. Många av missförstånden ovan börjar med ett ord som betyder något annat i lagen än i vardagen, som F-skatt, föreläggande eller förslag till beslut. Ett förslag till beslut går att svara på innan Skatteverket beslutar, men bara om du förstår vad det står och svarar i tid. När reglerna förklaras på ditt eget språk är det lättare att ställa följdfrågor och att veta vad som lämnas in i ditt namn.",
    },
    {
      type: "paragraph",
      text: "Economy Codes AB är en Srf Auktoriserad Redovisningsbyrå med kontor i Trollhättan och Mellerud. Hadi Al Maani går igenom reglerna med företagare i hela Sverige på arabiska, svenska eller engelska. Läs om [redovisning på arabiska](service:arabic-speaking-accounting), eller [skriv till oss på arabiska](contact:arabic-speaking-accounting) och berätta vad du undrar över.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "The most common misunderstandings about Swedish accounting and tax are that F-skatt means your tax is paid, that the VAT in your account is the company's money, that small cash amounts can be booked later, and that owners can take money out of their limited company at will. The rules say otherwise: VAT must be reported and paid, cash is booked by the next working day, and records are kept for seven years.",
    },
    {
      type: "heading",
      level: 2,
      text: "Which rules are most often misunderstood?",
    },
    {
      type: "table",
      caption: "Common misunderstandings and what the rules say, 2026 and 2027",
      head: ["Misunderstanding", "What actually applies", "Authority"],
      rows: [
        [
          "With F-skatt, the tax is already paid",
          "You pay preliminary tax yourself every month, by the 12th (the 17th in January and August)",
          "Skatteverket",
        ],
        [
          "The VAT in the account is the company's money",
          "Output VAT minus input VAT must be reported and paid by the due date",
          "Skatteverket",
        ],
        [
          "Small cash amounts can be booked later",
          "Cash receipts and payments are booked by the next working day",
          "Bookkeeping Act (Riksdag)",
        ],
        [
          "The owner can take the company's money freely",
          "Money is taken out as salary, with 31.42 percent employer contributions, or as dividends under the 3:12 rules",
          "Skatteverket",
        ],
        [
          "Receipts can be thrown away after a couple of years",
          "Records are kept until the end of the seventh year after the calendar year in which the financial year ended",
          "Bookkeeping Act (Riksdag)",
        ],
        [
          "A small limited company needs no annual report",
          "Every limited company files its annual report within seven months of the year end",
          "Bolagsverket",
        ],
        [
          "A late-filing fee is a minor matter",
          "625 kronor for a late VAT or employer return, 6,250 kronor for a late INK2 and 7,500 kronor for a late annual report, with more fees for longer delays",
          "Skatteverket and Bolagsverket",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Does F-skatt mean my tax is already paid?",
    },
    {
      type: "paragraph",
      text: "No. F-skatt means you pay your own tax. If your only income comes from your sole trader business, you apply for F-skatt. If you are also employed, you have FA-skatt: your employer withholds tax on your salary, and you pay the tax on the business yourself. Approval is free. Skatteverket then charges preliminary tax, paid in equal monthly amounts by the 12th (the 17th in January and August). If your profit turns out much higher than estimated, you must file a new preliminary income tax return. This is required when the difference is around 30 percent and at least one price base amount (59,200 kronor for 2026). The final tax is worked out in the [tax return](service:tax-reporting).",
    },
    {
      type: "heading",
      level: 2,
      text: "Is the VAT in my account the company's money?",
    },
    {
      type: "paragraph",
      text: "No. The VAT you charge customers (output VAT, utgående moms) is not your income. You deduct the VAT on your purchases (input VAT, ingående moms) and pay the difference to Skatteverket. The money must be in your tax account on the due date, which is the same day the VAT return (momsdeklaration) is due. Filing the return is not enough on its own. If the return is late, the fee is normally 625 kronor (2026). A deficit after the due date carries high cost interest, which is the base rate plus 15 percentage points: 17.5 percent a year with the 2.5 percent base rate in force since 1 December 2024. Cost interest is not tax-deductible. More about the [VAT return](service:vat-reporting).",
    },
    {
      type: "heading",
      level: 2,
      text: "What does it cost to pay VAT late?",
    },
    {
      type: "paragraph",
      text: "A worked example with made-up figures: a cleaning company reports VAT quarterly. In July–September 2026 it sells for 100,000 kronor excluding VAT. Customers pay 125,000 kronor, of which 25,000 kronor is output VAT. Its purchases include 4,000 kronor of input VAT. To pay: 25,000 − 4,000 = 21,000 kronor, by 12 November 2026. If the return is filed and the VAT paid 30 days late, the late-filing fee is 625 kronor. Interest is calculated day by day and comes to about 21,000 × 17.5% × 30 / 365 = 302 kronor. In total the delay costs about 625 + 302 = 927 kronor, for money that was never the company's.",
    },
    {
      type: "heading",
      level: 2,
      text: "Do small cash amounts have to be booked right away?",
    },
    {
      type: "paragraph",
      text: "Yes. Under the Bookkeeping Act, cash receipts and payments must be booked by the next working day, whatever the amount. Other transactions, such as invoices, must be booked as soon as possible, and guidance from the Accounting Standards Board (BFN) allows postponement in some cases until 50 days after the end of the month or quarter. That postponement does not apply to recording cash payments. Whatever is missing from the books is also missing from the VAT return and the income tax return, and serious failures in bookkeeping can be a criminal offence (bokföringsbrott). More about [ongoing bookkeeping](service:bookkeeping).",
    },
    {
      type: "heading",
      level: 2,
      text: "Can I take money out of my limited company whenever I want?",
    },
    {
      type: "paragraph",
      text: "The money in a limited company belongs to the company, even when you own all the shares. The owner normally takes it out as salary or as dividends. Salary is reported in the employer declaration (AGI) and carries employer contributions: a monthly salary of 30,000 kronor costs the company 30,000 + 30,000 × 31.42% = 39,426 kronor (2026 and 2027). Dividends from a closely held company (fåmansföretag) are taxed under the 3:12 rules and reported on form K10. From income year 2026 the tax is 20 percent on dividends up to your threshold amount (gränsbelopp), and the basic amount is 322,400 kronor. To calculate a threshold amount, you must have owned the shares at the start of the year. In a sole trader business, private withdrawals are not costs and do not reduce the tax. More about [payroll and employer returns](service:payroll).",
    },
    {
      type: "heading",
      level: 2,
      text: "How long must receipts be kept?",
    },
    {
      type: "paragraph",
      text: "Receipts, invoices, vouchers and the books themselves must be kept until the end of the seventh year after the calendar year in which the financial year ended. If the financial year ends on 31 December 2026, the material must be kept until 31 December 2033. Since 1 July 2024 you may throw away a paper receipt as soon as it has been transferred to a digital copy, provided the transfer creates no risk that the information is changed or lost: every detail and every page must be captured and readable. The seven-year rule then applies to the copy. Read more about [which records you must keep](article:bookkeeping-records-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "Does a small limited company have to file an annual report?",
    },
    {
      type: "paragraph",
      text: "Yes. Every limited company must prepare an annual report (årsredovisning) and file it with Bolagsverket, whatever its size. The annual general meeting is held within six months of the year end, and the report must reach Bolagsverket within seven months; for calendar year 2026, by 31 July 2027. It is separate from the income tax return (INK2), which goes to Skatteverket. If the annual report is late, the fee is 7,500 kronor for a private limited company. If no complete annual report has been filed within 15 months, the board becomes personally liable for the company's debts. More about [year-end accounts and annual reports](service:annual-closing).",
    },
    {
      type: "heading",
      level: 2,
      text: "Is a late-filing fee just a minor matter?",
    },
    {
      type: "paragraph",
      text: "The fees grow over time. A late VAT or employer return costs 625 kronor, or 1,250 kronor if it is filed after a formal order to file (föreläggande). For a late income tax return the fee is 1,250 kronor for a sole trader and 6,250 kronor for a limited company, and it is charged again after three and five months, to a total of 3,750 and 18,750 kronor respectively (2026 amounts). For the annual report, 7,500 kronor is added after two months and 15,000 kronor after four. Before Skatteverket decides on a fee, it sends you a proposed decision (förslag till beslut) that you can respond to.",
    },
    {
      type: "heading",
      level: 2,
      text: "Why does it help to have the rules explained in Arabic?",
    },
    {
      type: "paragraph",
      text: "Skatteverket and Bolagsverket write in Swedish, and returns are filed in Swedish. Many of the misunderstandings above start with a word that means something different in law than in everyday speech, such as F-skatt, föreläggande or förslag till beslut. You can respond to a proposed decision before Skatteverket decides, but only if you understand what it says and reply in time. When the rules are explained in your own language, it is easier to ask follow-up questions and to know what is being filed in your name.",
    },
    {
      type: "paragraph",
      text: "Economy Codes AB is an Srf-authorized accounting firm (Srf Auktoriserad Redovisningsbyrå) with offices in Trollhättan and Mellerud. Hadi Al Maani goes through the rules with business owners across Sweden in Arabic, Swedish or English. Read about [accounting in Arabic](service:arabic-speaking-accounting), or [write to us in Arabic](contact:arabic-speaking-accounting) and tell us what you are unsure about.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "أكثر الأخطاء شيوعًا في فهم المحاسبة والضرائب في السويد أربعة: أن شهادة الضريبة F تعني أن الضريبة مدفوعة، وأن ضريبة القيمة المضافة في الحساب مال الشركة، وأن المبالغ النقدية الصغيرة يمكن تسجيلها لاحقًا، وأن صاحب الشركة المحدودة يأخذ من مالها ما يشاء. والقواعد تقول غير ذلك: ضريبة القيمة المضافة يجب الإقرار بها ودفعها، والنقد يُسجَّل في موعد أقصاه يوم العمل التالي، والمستندات تُحفظ سبع سنوات.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما القواعد التي يُساء فهمها أكثر من غيرها؟",
    },
    {
      type: "table",
      caption: "أخطاء شائعة وما تقوله القواعد فعلًا، 2026 و2027",
      head: ["الفهم الخاطئ", "القاعدة الصحيحة", "الجهة"],
      rows: [
        [
          "مع شهادة الضريبة F تكون الضريبة مدفوعة",
          "تدفع أنت الضريبة المسبقة كل شهر، في موعد أقصاه يوم 12 (ويوم 17 في يناير وأغسطس)",
          "مصلحة الضرائب (Skatteverket)",
        ],
        [
          "ضريبة القيمة المضافة في الحساب مال الشركة",
          "ضريبة المبيعات ناقص ضريبة المشتريات يجب الإقرار بها ودفعها حتى تاريخ الاستحقاق",
          "مصلحة الضرائب",
        ],
        [
          "المبالغ النقدية الصغيرة تُسجَّل لاحقًا",
          "المقبوضات والمدفوعات النقدية تُسجَّل في موعد أقصاه يوم العمل التالي",
          "قانون المحاسبة (البرلمان السويدي)",
        ],
        [
          "المالك يأخذ مال الشركة كما يشاء",
          "يُسحب المال راتبًا مع رسوم صاحب عمل 31,42 في المئة، أو توزيعًا للأرباح وفق قواعد 3:12",
          "مصلحة الضرائب",
        ],
        [
          "الإيصالات تُرمى بعد سنة أو سنتين",
          "تُحفظ المستندات حتى نهاية السنة السابعة بعد السنة الميلادية التي انتهت فيها السنة المالية",
          "قانون المحاسبة (البرلمان السويدي)",
        ],
        [
          "الشركة المحدودة الصغيرة لا تحتاج إلى تقرير سنوي",
          "كل شركة محدودة تقدّم تقريرها السنوي خلال سبعة أشهر من نهاية السنة المالية",
          "هيئة تسجيل الشركات (Bolagsverket)",
        ],
        [
          "رسوم التأخير أمر بسيط",
          "625 كرونة لتأخر إقرار ضريبة القيمة المضافة أو إقرار صاحب العمل، و6 250 كرونة لتأخر INK2، و7 500 كرونة لتأخر التقرير السنوي، مع رسوم إضافية كلما طال التأخير",
          "مصلحة الضرائب وهيئة تسجيل الشركات",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "هل تعني شهادة الضريبة F أن ضريبتي مدفوعة؟",
    },
    {
      type: "paragraph",
      text: "لا. شهادة الضريبة F (F-skatt) تعني أنك أنت من يدفع ضريبتك. إذا كان كل دخلك من شركتك الفردية (enskild firma) فأنت تطلب شهادة F. وإذا كنت موظفًا أيضًا فلديك شهادة FA (FA-skatt): صاحب العمل يقتطع الضريبة من راتبك، وتدفع أنت ضريبة الشركة بنفسك. والحصول على الشهادة مجاني. بعد ذلك تحدد مصلحة الضرائب ضريبة مسبقة (preliminärskatt) تدفعها بأقساط شهرية متساوية، في موعد أقصاه يوم 12 من كل شهر (ويوم 17 في يناير وأغسطس). وإذا جاء الربح أعلى بكثير من المتوقع فعليك تقديم إقرار مسبق جديد. وهذا واجب عندما يبلغ الفرق نحو 30 في المئة، وبحد أدنى مبلغ أساس الأسعار (prisbasbelopp)، أي 59 200 كرونة لعام 2026. أما الضريبة النهائية فتُحسب في [الإقرار الضريبي (deklaration)](service:tax-reporting).",
    },
    {
      type: "heading",
      level: 2,
      text: "هل ضريبة القيمة المضافة في حسابي مال الشركة؟",
    },
    {
      type: "paragraph",
      text: "لا. ضريبة القيمة المضافة (moms) التي تأخذها من زبائنك، أي ضريبة المبيعات (utgående moms)، ليست دخلًا لك. تخصم منها الضريبة التي دفعتها على مشترياتك، أي ضريبة المشتريات (ingående moms)، وتدفع الفرق إلى مصلحة الضرائب. ويجب أن يكون المبلغ في الحساب الضريبي (skattekonto) يوم الاستحقاق، وهو اليوم نفسه الذي يجب فيه تقديم إقرار ضريبة القيمة المضافة (momsdeklaration). فتقديم الإقرار وحده لا يكفي. وإذا تأخر الإقرار فرسوم التأخير (förseningsavgift) عادةً 625 كرونة (2026). وأي عجز بعد يوم الاستحقاق تُحسب عليه فائدة مرتفعة تساوي سعر الفائدة الأساسي زائد 15 نقطة مئوية، أي 17,5 في المئة سنويًا مع السعر الأساسي 2,5 في المئة المعمول به منذ 1 ديسمبر 2024. وهذه الفائدة لا تُخصم من الضريبة. المزيد عن [إقرار ضريبة القيمة المضافة](service:vat-reporting).",
    },
    {
      type: "heading",
      level: 2,
      text: "كم يكلّف التأخر في دفع ضريبة القيمة المضافة؟",
    },
    {
      type: "paragraph",
      text: "مثال بأرقام افتراضية: شركة تنظيف تقدّم إقرار ضريبة القيمة المضافة كل ربع سنة. في الفترة من يوليو إلى سبتمبر 2026 باعت بمبلغ 100 000 كرونة دون الضريبة. دفع الزبائن 125 000 كرونة، منها 25 000 كرونة ضريبة مبيعات. وفي مشترياتها 4 000 كرونة ضريبة مشتريات. المبلغ المستحق: 25 000 − 4 000 = 21 000 كرونة، في موعد أقصاه 12 نوفمبر 2026. فإذا قُدِّم الإقرار ودُفعت الضريبة متأخرة 30 يومًا، تكون رسوم التأخير 625 كرونة. وتُحسب الفائدة يومًا بيوم، فتبلغ نحو 21 000 × 17,5 % × 30 / 365 = 302 كرونة. أي أن التأخير يكلّف نحو 625 + 302 = 927 كرونة، مقابل مال لم يكن للشركة أصلًا.",
    },
    {
      type: "heading",
      level: 2,
      text: "هل يجب تسجيل المبالغ النقدية الصغيرة فورًا؟",
    },
    {
      type: "paragraph",
      text: "نعم. ينص قانون المحاسبة (bokföringslagen) على تسجيل المقبوضات والمدفوعات النقدية في موعد أقصاه يوم العمل التالي، مهما صغر المبلغ. أما المعاملات الأخرى، كالفواتير، فتُسجَّل في أسرع وقت ممكن، وتسمح إرشادات مجلس معايير المحاسبة (BFN) في بعض الحالات بتأجيلها حتى 50 يومًا بعد نهاية الشهر أو الربع. لكن هذا التأجيل لا يشمل تسجيل الدفعات النقدية. وما ينقص من الدفاتر ينقص أيضًا من إقرار ضريبة القيمة المضافة ومن الإقرار الضريبي، والتقصير الجسيم في مسك الدفاتر قد يُعد جريمة محاسبية (bokföringsbrott). المزيد عن [مسك الدفاتر (bokföring)](service:bookkeeping).",
    },
    {
      type: "heading",
      level: 2,
      text: "هل يمكنني أن آخذ المال من شركتي المحدودة متى شئت؟",
    },
    {
      type: "paragraph",
      text: "المال في الشركة المحدودة (aktiebolag, AB) ملك للشركة، حتى لو كنت تملك كل أسهمها. ويأخذه المالك عادةً راتبًا أو توزيعًا للأرباح (utdelning). الراتب يُصرَّح به في إقرار صاحب العمل (arbetsgivardeklaration / AGI) وتُدفع عليه رسوم صاحب العمل (arbetsgivaravgifter): راتب شهري قدره 30 000 كرونة يكلّف الشركة 30 000 + 30 000 × 31,42 % = 39 426 كرونة (2026 و2027). أما توزيع الأرباح من الشركة المغلقة (fåmansföretag) فيخضع لقواعد 3:12 ونموذج K10. ومن سنة الدخل 2026 تكون الضريبة 20 في المئة على الأرباح الموزعة ضمن الحد المسموح (gränsbelopp)، والمبلغ الأساسي (grundbelopp) 322 400 كرونة. ولكي تحسب هذا الحد يجب أن تكون مالكًا للأسهم في بداية السنة. أما في الشركة الفردية فالسحوبات الشخصية ليست تكاليف ولا تخفّض الضريبة. المزيد عن [الرواتب وإقرار صاحب العمل](service:payroll).",
    },
    {
      type: "heading",
      level: 2,
      text: "كم سنة يجب حفظ الإيصالات؟",
    },
    {
      type: "paragraph",
      text: "تُحفظ الإيصالات والفواتير والمستندات المحاسبية (verifikation) والدفاتر نفسها حتى نهاية السنة السابعة بعد السنة الميلادية التي انتهت فيها السنة المالية (räkenskapsår). فإذا انتهت السنة المالية في 31 ديسمبر 2026، تُحفظ المستندات حتى 31 ديسمبر 2033. ومنذ 1 يوليو 2024 يجوز لك رمي الإيصال الورقي بمجرد نقله إلى نسخة رقمية، بشرط ألا يعرّض النقل المعلومات للتغيير أو الضياع: يجب أن تظهر كل البيانات وكل الصفحات بوضوح. وعندها تنطبق قاعدة السنوات السبع على النسخة الرقمية. اقرأ المزيد عن [المستندات التي يجب حفظها](article:bookkeeping-records-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "هل تحتاج الشركة المحدودة الصغيرة إلى تقرير سنوي؟",
    },
    {
      type: "paragraph",
      text: "نعم. كل شركة محدودة، مهما كان حجمها، يجب أن تُعدّ تقريرًا سنويًا (årsredovisning) وترسله إلى هيئة تسجيل الشركات. تُعقد الجمعية العامة السنوية خلال ستة أشهر من نهاية السنة المالية، ويجب أن يصل التقرير خلال سبعة أشهر، أي في موعد أقصاه 31 يوليو 2027 إذا كانت السنة المالية هي السنة الميلادية 2026. والتقرير السنوي شيء غير إقرار الشركات (INK2) الذي يُقدَّم إلى مصلحة الضرائب. وإذا تأخر التقرير فرسوم التأخير 7 500 كرونة للشركة المحدودة الخاصة. وإذا لم يصل تقرير كامل خلال 15 شهرًا، يصبح أعضاء مجلس الإدارة مسؤولين شخصيًا عن ديون الشركة. المزيد عن [الحسابات الختامية (bokslut) والتقرير السنوي](service:annual-closing).",
    },
    {
      type: "heading",
      level: 2,
      text: "هل رسوم التأخير أمر بسيط؟",
    },
    {
      type: "paragraph",
      text: "الرسوم تكبر مع الوقت. تأخر إقرار ضريبة القيمة المضافة أو إقرار صاحب العمل يكلّف 625 كرونة، و1 250 كرونة إذا قُدِّم بعد أمر رسمي بالتقديم (föreläggande). وتأخر الإقرار الضريبي السنوي يكلّف 1 250 كرونة للشركة الفردية و6 250 كرونة للشركة المحدودة، وتُفرض الرسوم مرة أخرى بعد ثلاثة أشهر وبعد خمسة أشهر، فيصل المجموع إلى 3 750 كرونة و18 750 كرونة على التوالي (مبالغ 2026). وفي التقرير السنوي تُضاف 7 500 كرونة بعد شهرين و15 000 كرونة بعد أربعة أشهر. وقبل أن تقرر مصلحة الضرائب أي رسوم، ترسل إليك مقترح قرار (förslag till beslut) يمكنك الرد عليه.",
    },
    {
      type: "heading",
      level: 2,
      text: "لماذا يساعدك شرح القواعد بالعربية؟",
    },
    {
      type: "paragraph",
      text: "مصلحة الضرائب وهيئة تسجيل الشركات تكتبان بالسويدية، والإقرارات تُقدَّم بالسويدية. وكثير من الأخطاء السابقة يبدأ بكلمة معناها في القانون غير معناها في الحياة اليومية، مثل F-skatt أو föreläggande أو förslag till beslut. يمكنك الرد على مقترح القرار قبل أن تقرر مصلحة الضرائب، لكن بشرط أن تفهم ما فيه وأن ترد في الوقت المحدد. وعندما تُشرح لك القواعد بلغتك، يسهل عليك أن تسأل عمّا لم تفهمه، وأن تعرف ما الذي يُقدَّم باسمك.",
    },
    {
      type: "paragraph",
      text: "Economy Codes AB مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، لديه مكتبان في ترولهتان وميلرود. ويشرح هادي المعاني، مستشار المحاسبة المعتمد (Srf)، هذه القواعد لأصحاب الأعمال في كل السويد بالعربية أو السويدية أو الإنجليزية. اقرأ عن [المحاسبة باللغة العربية](service:arabic-speaking-accounting)، أو [اكتب لنا بالعربية](contact:arabic-speaking-accounting) وأخبرنا بما يشغلك.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
