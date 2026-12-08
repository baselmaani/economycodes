import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "Du startar enskild firma genom att ansöka om F-skatt hos Skatteverket på verksamt.se. Ansökan om F-skatt, momsregistrering och arbetsgivarregistrering är kostnadsfri och kan ta upp till sex veckor. Registrering hos Bolagsverket är oftast frivillig och kostar 1 800 kronor i e-tjänsten. Som enskild näringsidkare ansvarar du personligen för företagets skulder och betalar 2026 egenavgifter på 28,97 procent av överskottet, plus inkomstskatt.",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur startar man enskild firma steg för steg?",
    },
    {
      type: "paragraph",
      text: "I en enskild firma driver du verksamheten som privatperson, och ditt personnummer blir företagets organisationsnummer. Det finns inget krav på startkapital. Stegen nedan gäller dig som är folkbokförd i Sverige. Bor du utomlands eller saknar personnummer gäller andra vägar, som beskrivs i guiden om att [starta företag i Sverige utan uppehållstillstånd](article:start-business-sweden-without-residence-permit).",
    },
    {
      type: "list",
      items: [
        "Steg 1, affärsidén: beskriv vad du ska sälja, till vem och till vilket pris, och räkna på vad det kostar att komma igång. Svaret avgör också om du behöver momsregistrera dig och om du ska anställa.",
        "Steg 2, registreringen på verksamt.se: i e-tjänsten för företagsregistrering ansöker du om [F-skatt](term:f-skatt) och anmäler moms och arbetsgivare i samma ärende. På papper används blanketten Företagsregistrering (SKV 4620). Har du också en anställning söker du FA-skatt.",
        "Steg 3, Skatteverkets beslut: registreringen är kostnadsfri. Skatteverket kan behöva upp till sex veckor, och längre om ansökan behöver kompletteras.",
        "Steg 4, Bolagsverket om du vill: registreringen skyddar företagsnamnet i länet. Den blir obligatorisk först om verksamheten under vart och ett av de två senaste räkenskapsåren har passerat två av tre gränser: fler än 50 anställda, mer än 40 miljoner kronor i balansomslutning eller mer än 80 miljoner kronor i nettoomsättning.",
        "Steg 5, bokföringen: bokföringslagen gäller från första affären, så välj bokföringsprogram och en rutin för kvitton och fakturor innan du skickar din första faktura.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Vad kostar det att starta enskild firma?",
    },
    {
      type: "paragraph",
      text: "Myndighetsavgifterna är låga. Registreringarna hos Skatteverket är gratis, och den enda avgiften är Bolagsverkets, om du väljer att registrera dig där. Det som kostar är främst det verksamheten själv behöver, som utrustning, bokföringsprogram och eventuell hjälp med att [registrera företaget](service:business-registration).",
    },
    {
      type: "table",
      caption: "Myndighetsavgifter för att starta enskild firma 2026",
      head: ["Registrering", "Myndighet", "Avgift 2026", "Behövs när"],
      rows: [
        [
          "F-skatt",
          "Skatteverket",
          "0 kr",
          "Alltid, eller FA-skatt om du också är anställd",
        ],
        [
          "Moms",
          "Skatteverket",
          "0 kr",
          "När omsättningen överstiger 120 000 kr per år, eller om du köper tjänster från ett annat EU-land",
        ],
        ["Arbetsgivare", "Skatteverket", "0 kr", "När du betalar ut lön"],
        [
          "Enskild näringsverksamhet, e-tjänst",
          "Bolagsverket",
          "1 800 kr",
          "Frivilligt i de flesta fall",
        ],
        [
          "Enskild näringsverksamhet, blankett",
          "Bolagsverket",
          "2 100 kr",
          "Frivilligt i de flesta fall",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Bolagsverkets avgifter har gällt sedan 19 juni 2025 och gällde fortfarande i december 2026.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vem ansvarar för skulderna i en enskild firma?",
    },
    {
      type: "paragraph",
      text: "Du gör det. Som enskild näringsidkare har du obegränsat personligt ekonomiskt ansvar, så om företaget inte kan betala sina skulder kan du behöva betala dem med privata pengar. Det är den största skillnaden mot ett aktiebolag, där ägarna normalt inte ansvarar personligen för bolagets skulder. Tar verksamheten stora risker, till exempel genom lån, långa avtal eller dyra inköp, är det en anledning att [jämföra enskild firma och aktiebolag](article:sole-trader-or-aktiebolag) innan du registrerar dig.",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur beskattas en enskild firma 2026?",
    },
    {
      type: "paragraph",
      text: "Skatten beräknas på överskottet i verksamheten, inte på det du tar ut. Du betalar ingen skatt och inga egenavgifter på dina egna uttag. På överskottet betalar du inkomstskatt och egenavgifter, de sociala avgifter som du som egenföretagare betalar själv. Eftersom de slutliga egenavgifterna inte är kända när du deklarerar gör du ett schablonavdrag i NE-bilagan, och året efter stämmer du av det mot de egenavgifter som faktiskt har påförts.",
    },
    {
      type: "table",
      caption: "Egenavgifter och schablonavdrag, inkomstår 2026",
      head: ["Du är", "Egenavgifter", "Schablonavdrag"],
      rows: [
        ["Född 1959 eller senare, aktiv verksamhet", "28,97 %", "25 %"],
        ["Född 1938–1958", "10,21 %", "10 %"],
        [
          "Passiv näringsverksamhet",
          "24,26 % (särskild löneskatt)",
          "Högst 20 %",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Skatteverket har ännu inte publicerat egenavgifterna för 2027. Under året betalar du preliminärskatt med F-skatten, med lika stora belopp varje månad senast den 12:e, i januari och augusti den 17:e. Beloppet bygger på en preliminär inkomstdeklaration där du uppskattar vinsten, och som ny företagare kan du begära att den första betalningen skjuts upp tre månader. Avviker vinsten med omkring 30 procent, och minst ett prisbasbelopp, ska du lämna en ny preliminär inkomstdeklaration.",
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: egenavgifter på 300 000 kronor i överskott",
    },
    {
      type: "paragraph",
      text: "Ett förenklat räkneexempel för inkomstår 2026. Ägaren är född efter 1959 och driver en aktiv verksamhet med 300 000 kronor i överskott före avdraget för egenavgifter. Siffrorna är påhittade.",
    },
    {
      type: "list",
      items: [
        "Schablonavdrag: 300 000 × 25 % = 75 000 kr",
        "Avgiftsunderlag: 300 000 − 75 000 = 225 000 kr",
        "Egenavgifter: 225 000 × 28,97 % ≈ 65 183 kr, ungefär 5 430 kr i månaden",
        "Avstämning året efter: schablonavdraget på 75 000 kr återförs och de faktiska egenavgifterna på 65 183 kr dras av, så nästa års överskott ökar med 75 000 − 65 183 = 9 817 kr",
      ],
    },
    {
      type: "paragraph",
      text: "Inkomstskatten på de 225 000 kronorna kommer till och räknas inte här, eftersom den beror på din skattesats och dina avdrag. Exemplet är förenklat: de egenavgifter som gäller är de som Skatteverket påför i slutskattebeskedet. Skatteverkets eget exempel följer samma metod, där 75 000 kronor i underlag ger 21 727 kronor i egenavgifter.",
    },
    {
      type: "heading",
      level: 2,
      text: "Måste en enskild firma registreras för moms?",
    },
    {
      type: "paragraph",
      text: "Inte alltid. Är årsomsättningen i Sverige högst 120 000 kronor exklusive moms, och har den inte varit högre något av de två föregående kalenderåren, är företaget automatiskt undantaget från moms. Gränsen gäller sedan 1 januari 2025 och var tidigare 80 000 kronor. Med undantaget tar du inte ut moms, men du kan inte heller dra av momsen på dina inköp, och på fakturan ska det stå att försäljningen är undantagen från momsplikt. Går du över gränsen ska du ta ut moms från den försäljning som passerar gränsen och registrera dig. Köper du tjänster från ett annat EU-land måste du registrera dig även under gränsen.",
    },
    {
      type: "paragraph",
      text: "Med ett beskattningsunderlag på högst 1 miljon kronor lämnar du normalt [momsdeklaration](service:vat-reporting) en gång per år, men du kan välja kvartal eller månad. För år 2026 är sista dagen 12 maj 2027, eller 26 februari 2027 om du handlar med andra EU-länder. Alla datum finns i [skattekalendern för 2027](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "Vilken bokföring och vilket bokslut krävs?",
    },
    {
      type: "paragraph",
      text: "Bokföringslagen gäller också enskilda firmor. Kontanta in- och utbetalningar bokförs senast påföljande arbetsdag och andra affärshändelser så snart det kan ske. Är nettoomsättningen normalt högst 3 miljoner kronor får du använda kontantmetoden och bokföra när betalningen sker, men obetalda fordringar och skulder bokförs vid årets slut. Med samma omsättning får du göra ett förenklat årsbokslut i stället för ett fullständigt årsbokslut. Räkenskapsinformationen sparas till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades.",
    },
    {
      type: "paragraph",
      text: "Resultatet förs över till NE-bilagan, som lämnas med Inkomstdeklaration 1. För inkomstår 2026 är sista dagen 3 maj 2027, eftersom 2 maj är en söndag, och 15 juni 2027 om en redovisningsbyrå har byråanstånd för dig. Kommer deklarationen in för sent är förseningsavgiften 1 250 kronor. Läs mer om [deklaration för enskild firma](service:tax-reporting) och i guiden om [NE-bilagan steg för steg](article:ne-bilaga-sole-trader).",
    },
    {
      type: "heading",
      level: 2,
      text: "Checklista för det första året",
    },
    {
      type: "list",
      items: [
        "Läs beslutet från Skatteverket och kontrollera att F-skatt, moms och arbetsgivare är registrerade som du ansökte om.",
        "Bokför löpande och spara kvitton och fakturor, digitalt eller på papper.",
        "Betala preliminärskatten senast den 12:e varje månad, den 17:e i januari och augusti.",
        "Följ omsättningen om du inte är momsregistrerad, så att du märker när du passerar 120 000 kronor.",
        "Lämna en ny preliminär inkomstdeklaration om vinsten blir en helt annan än du räknade med.",
        "Anställer du någon: registrera dig som arbetsgivare och lämna arbetsgivardeklaration varje månad, även när ingen lön har betalats ut.",
        "Gör årsbokslutet efter årets slut och lämna NE-bilagan senast 3 maj 2027.",
      ],
    },
    { type: "heading", level: 2, text: "Så kan vi hjälpa till" },
    {
      type: "paragraph",
      text: "Economy Codes AB är en Srf Auktoriserad Redovisningsbyrå med kontor i Trollhättan och Mellerud och kunder i hela Sverige, på svenska, engelska och arabiska. Vi kan hjälpa dig med registreringen, bokföringen, momsen och NE-bilagan. [Berätta om din affärsidé](contact:business-registration) så går vi igenom vad som gäller för dig.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "To start a sole trader business (enskild firma) in Sweden, you apply for F-skatt with Skatteverket on verksamt.se. F-skatt, VAT and employer registration are free and can take up to six weeks. Bolagsverket registration is usually optional, at SEK 1,800 online. As a sole trader you are personally liable for the business's debts, and in 2026 you pay self-employment contributions of 28.97 percent on the profit, plus income tax.",
    },
    {
      type: "heading",
      level: 2,
      text: "How do you start a sole trader business in Sweden, step by step?",
    },
    {
      type: "paragraph",
      text: "A sole trader (enskild näringsidkare) runs the business as a private person, and your personal identity number (personnummer) becomes the business's organisation number. No starting capital is required. The steps below apply if you are registered as living in Sweden (folkbokförd). If you live abroad or have no personnummer, other routes apply, covered in our guide to [starting a business in Sweden without a residence permit](article:start-business-sweden-without-residence-permit).",
    },
    {
      type: "list",
      items: [
        "Step 1, the business idea: describe what you will sell, to whom and at what price, and work out what it costs to get started. The answer also tells you whether you need to register for VAT and whether you will hire staff.",
        "Step 2, registering on verksamt.se: in the business registration e-service you apply for [F-skatt](term:f-skatt) and register for VAT and as an employer in the same application. The paper form is Företagsregistrering (SKV 4620). If you also have a job, you apply for FA-skatt.",
        "Step 3, Skatteverket's decision: registration is free. Skatteverket can take up to six weeks, and longer if it needs more information from you.",
        "Step 4, Bolagsverket if you want: registration protects the business name in your county (län). It only becomes mandatory if, in each of the last two financial years, the business has exceeded two of three limits: more than 50 employees, more than SEK 40 million in total assets, or more than SEK 80 million in net turnover.",
        "Step 5, bookkeeping: the Bookkeeping Act applies from your first transaction, so choose a bookkeeping program and a routine for receipts and invoices before you send your first invoice.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "What does it cost to start a sole trader business?",
    },
    {
      type: "paragraph",
      text: "The official fees are low. Registering with Skatteverket is free, and the only fee is Bolagsverket's, if you choose to register there. The real costs are what the business itself needs, such as equipment, a bookkeeping program and any help to [register the business](service:business-registration).",
    },
    {
      type: "table",
      caption: "Official fees for starting a sole trader business in 2026",
      head: ["Registration", "Authority", "Fee 2026", "Needed when"],
      rows: [
        [
          "F-skatt",
          "Skatteverket",
          "SEK 0",
          "Always, or FA-skatt if you are also employed",
        ],
        [
          "VAT (moms)",
          "Skatteverket",
          "SEK 0",
          "When turnover exceeds SEK 120,000 a year, or if you buy services from another EU country",
        ],
        ["Employer", "Skatteverket", "SEK 0", "When you pay salaries"],
        [
          "Sole trader business, e-service",
          "Bolagsverket",
          "SEK 1,800",
          "Optional in most cases",
        ],
        [
          "Sole trader business, paper form",
          "Bolagsverket",
          "SEK 2,100",
          "Optional in most cases",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Bolagsverket's fees have applied since 19 June 2025 and still applied in December 2026.",
    },
    {
      type: "heading",
      level: 2,
      text: "Who is liable for a sole trader's debts?",
    },
    {
      type: "paragraph",
      text: "You are. A sole trader has unlimited personal financial liability, so if the business cannot pay its debts, you may have to pay them with your private money. That is the biggest difference from a limited company (aktiebolag), whose owners are normally not personally liable for the company's debts. If the business takes on real risk, such as loans, long contracts or large purchases, [compare a sole trader business with a limited company](article:sole-trader-or-aktiebolag) before you register.",
    },
    {
      type: "heading",
      level: 2,
      text: "How is a sole trader taxed in 2026?",
    },
    {
      type: "paragraph",
      text: "Tax is based on the business's profit, not on what you take out. You pay no tax and no contributions on your own withdrawals. On the profit you pay income tax and self-employment contributions (egenavgifter), the social security contributions you pay yourself as a self-employed person. Because the final contributions are not known when you file, you take a standard deduction (schablonavdrag) in the NE-bilaga, and the following year you reconcile it against the contributions actually charged.",
    },
    {
      type: "table",
      caption:
        "Self-employment contributions and standard deduction, income year 2026",
      head: ["You are", "Contributions", "Standard deduction"],
      rows: [
        ["Born 1959 or later, active business", "28.97%", "25%"],
        ["Born 1938–1958", "10.21%", "10%"],
        [
          "Passive business activity",
          "24.26% (special payroll tax)",
          "At most 20%",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Skatteverket has not yet published the contribution rates for 2027. During the year you pay preliminary tax through your F-skatt, in equal monthly amounts by the 12th, or the 17th in January and August. The amount is based on a preliminary income tax return in which you estimate the profit, and as a new business you can ask for the first payment to be postponed by three months. If the profit differs by around 30 percent, and by at least one price base amount (prisbasbelopp), you must file a new preliminary return.",
    },
    {
      type: "heading",
      level: 2,
      text: "Example: contributions on SEK 300,000 of profit",
    },
    {
      type: "paragraph",
      text: "A simplified example for income year 2026. The owner was born after 1959 and runs an active business with SEK 300,000 of profit before the deduction for contributions. The figures are made up.",
    },
    {
      type: "list",
      items: [
        "Standard deduction: 300,000 × 25% = SEK 75,000",
        "Contribution base: 300,000 − 75,000 = SEK 225,000",
        "Contributions: 225,000 × 28.97% ≈ SEK 65,183, about SEK 5,430 a month",
        "Reconciliation the next year: the SEK 75,000 deduction is reversed and the actual SEK 65,183 is deducted, so next year's profit rises by 75,000 − 65,183 = SEK 9,817",
      ],
    },
    {
      type: "paragraph",
      text: "Income tax on the SEK 225,000 comes on top and is not calculated here, since it depends on your tax rate and deductions. The example is simplified: the contributions that count are the ones Skatteverket charges in your final tax statement (slutskattebesked). Skatteverket's own example uses the same method, where a base of SEK 75,000 gives SEK 21,727 in contributions.",
    },
    {
      type: "heading",
      level: 2,
      text: "Does a sole trader have to register for VAT?",
    },
    {
      type: "paragraph",
      text: "Not always. If annual turnover in Sweden is at most SEK 120,000 excluding VAT, and it was not higher in either of the two previous calendar years, the business is automatically exempt from VAT. The limit has applied since 1 January 2025; before that it was SEK 80,000. With the exemption you charge no VAT, but you cannot deduct VAT on your purchases either, and your invoices must say that the sale is exempt from VAT. If you go over the limit, you charge VAT from the sale that takes you over it and must register. If you buy services from another EU country, you must register even below the limit.",
    },
    {
      type: "paragraph",
      text: "With taxable turnover up to SEK 1 million you normally file a [VAT return (momsdeklaration)](service:vat-reporting) once a year, though you can choose quarterly or monthly. For 2026 the deadline is 12 May 2027, or 26 February 2027 if you trade with other EU countries. All the dates are in our [2027 tax calendar](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "What bookkeeping and year-end accounts are required?",
    },
    {
      type: "paragraph",
      text: "The Bookkeeping Act applies to sole traders too. Cash payments are booked by the next working day and other transactions as soon as possible. If net turnover is normally at most SEK 3 million, you may use the cash method and book when payment is made, but unpaid receivables and debts are booked at year end. With the same turnover you may prepare simplified year-end accounts (förenklat årsbokslut) instead of full ones. Accounting records are kept until the end of the seventh year after the calendar year in which the financial year ended.",
    },
    {
      type: "paragraph",
      text: "The result is carried to the NE-bilaga, which you file with your income tax return (Inkomstdeklaration 1). For income year 2026 the deadline is 3 May 2027, because 2 May is a Sunday, or 15 June 2027 if an accounting firm has an agent extension (byråanstånd) for you. A late return costs a SEK 1,250 late fee. Read more about the [sole trader tax return](service:tax-reporting) and in our [step-by-step guide to the NE-bilaga](article:ne-bilaga-sole-trader).",
    },
    {
      type: "heading",
      level: 2,
      text: "Checklist for the first year",
    },
    {
      type: "list",
      items: [
        "Read Skatteverket's decision and check that F-skatt, VAT and employer registration match what you applied for.",
        "Keep your books up to date and keep receipts and invoices, digitally or on paper.",
        "Pay preliminary tax by the 12th of each month, the 17th in January and August.",
        "If you are not registered for VAT, watch your turnover so you notice when you pass SEK 120,000.",
        "File a new preliminary income tax return if the profit turns out very different from your estimate.",
        "If you hire someone: register as an employer and file an employer return (AGI) every month, even when no salary was paid.",
        "Prepare the year-end accounts after the year ends and file the NE-bilaga by 3 May 2027.",
      ],
    },
    { type: "heading", level: 2, text: "How we can help" },
    {
      type: "paragraph",
      text: "Economy Codes AB is an Srf-authorized accounting firm (Srf Auktoriserad Redovisningsbyrå) with offices in Trollhättan and Mellerud and clients across Sweden, in Swedish, English and Arabic. We can help with the registration, bookkeeping, VAT and the NE-bilaga. [Tell us about your business idea](contact:business-registration) and we will go through what applies to you.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "لفتح شركة فردية (enskild firma) في السويد تتقدّم بطلب شهادة الضريبة F (F-skatt) لدى مصلحة الضرائب (Skatteverket) عبر موقع verksamt.se. طلب الشهادة والتسجيل في ضريبة القيمة المضافة وكصاحب عمل مجاني، وقد يستغرق حتى ستة أسابيع. أما التسجيل لدى هيئة تسجيل الشركات (Bolagsverket) فاختياري غالبًا ويكلف 1 800 كرونة إلكترونيًا. وصاحب الشركة الفردية مسؤول شخصيًا عن ديونها، ويدفع في 2026 رسومًا ذاتية بنسبة 28,97 بالمئة من الربح، إضافة إلى ضريبة الدخل.",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تفتح شركة فردية في السويد خطوة بخطوة؟",
    },
    {
      type: "paragraph",
      text: "في الشركة الفردية تدير النشاط بصفتك الشخصية، ويصبح الرقم الشخصي (personnummer) هو الرقم التنظيمي (organisationsnummer) للشركة. ولا يُشترط رأس مال للبدء. الخطوات التالية لمن هو مسجّل في السجل السكاني في السويد (folkbokförd). أما إذا كنت تقيم في الخارج أو ليس لديك رقم شخصي فهناك طرق أخرى نشرحها في دليل [تأسيس شركة في السويد دون تصريح إقامة](article:start-business-sweden-without-residence-permit).",
    },
    {
      type: "list",
      items: [
        "الخطوة 1، فكرة المشروع: حدّد ما ستبيعه ولمن وبأي سعر، واحسب تكلفة البداية. فالجواب يحدد أيضًا هل تحتاج إلى التسجيل في ضريبة القيمة المضافة (moms) وهل ستوظف أحدًا.",
        "الخطوة 2، التسجيل عبر verksamt.se: في الخدمة الإلكترونية لتسجيل الشركات تطلب [شهادة الضريبة F](term:f-skatt) وتسجّل في ضريبة القيمة المضافة وكصاحب عمل في الطلب نفسه. والنموذج الورقي هو Företagsregistrering (SKV 4620). وإذا كنت موظفًا أيضًا فتطلب شهادة FA-skatt.",
        "الخطوة 3، قرار مصلحة الضرائب: التسجيل مجاني. وقد تحتاج المصلحة حتى ستة أسابيع، وأكثر إذا طلبت منك معلومات إضافية.",
        "الخطوة 4، هيئة تسجيل الشركات إن أردت: التسجيل يحمي اسم الشركة في المحافظة (län). ولا يصبح إلزاميًا إلا إذا تجاوز النشاط في كل من السنتين الماليتين الأخيرتين حدّين من ثلاثة: أكثر من 50 موظفًا، أو أكثر من 40 مليون كرونة في مجموع الميزانية، أو أكثر من 80 مليون كرونة في صافي المبيعات.",
        "الخطوة 5، مسك الدفاتر (bokföring): قانون المحاسبة يسري من أول معاملة، لذا اختر برنامج محاسبة وطريقة لحفظ الإيصالات والفواتير قبل إرسال أول فاتورة.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "كم يكلف فتح شركة فردية؟",
    },
    {
      type: "paragraph",
      text: "الرسوم الرسمية منخفضة. التسجيل لدى مصلحة الضرائب مجاني، والرسم الوحيد هو رسم هيئة تسجيل الشركات إذا اخترت التسجيل لديها. أما التكلفة الفعلية فهي ما يحتاجه النشاط نفسه، مثل المعدات وبرنامج المحاسبة وأي مساعدة في [تسجيل الشركة](service:business-registration).",
    },
    {
      type: "table",
      caption: "الرسوم الرسمية لفتح شركة فردية في 2026",
      head: ["التسجيل", "الجهة", "الرسم في 2026", "متى يلزم"],
      rows: [
        [
          "شهادة الضريبة F",
          "مصلحة الضرائب",
          "0 كرونة",
          "دائمًا، أو FA-skatt إذا كنت موظفًا أيضًا",
        ],
        [
          "ضريبة القيمة المضافة",
          "مصلحة الضرائب",
          "0 كرونة",
          "عندما تتجاوز المبيعات 120 000 كرونة سنويًا، أو إذا اشتريت خدمات من دولة أوروبية أخرى",
        ],
        ["صاحب عمل", "مصلحة الضرائب", "0 كرونة", "عندما تدفع رواتب"],
        [
          "نشاط فردي، خدمة إلكترونية",
          "هيئة تسجيل الشركات",
          "1 800 كرونة",
          "اختياري في معظم الحالات",
        ],
        [
          "نشاط فردي، نموذج ورقي",
          "هيئة تسجيل الشركات",
          "2 100 كرونة",
          "اختياري في معظم الحالات",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "تسري رسوم هيئة تسجيل الشركات منذ 19 يونيو 2025، وكانت لا تزال سارية في ديسمبر 2026.",
    },
    {
      type: "heading",
      level: 2,
      text: "من يتحمل ديون الشركة الفردية؟",
    },
    {
      type: "paragraph",
      text: "أنت. صاحب الشركة الفردية مسؤول ماليًا مسؤولية شخصية غير محدودة، فإذا عجزت الشركة عن سداد ديونها قد تضطر إلى دفعها من مالك الخاص. وهذا أكبر فرق عن الشركة المحدودة (aktiebolag, AB)، التي لا يكون مالكوها عادةً مسؤولين شخصيًا عن ديونها. وإذا كان نشاطك يحمل مخاطر حقيقية، مثل القروض أو العقود الطويلة أو المشتريات الكبيرة، [فقارن بين الشركة الفردية والشركة المحدودة](article:sole-trader-or-aktiebolag) قبل التسجيل.",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تُفرض الضريبة على الشركة الفردية في 2026؟",
    },
    {
      type: "paragraph",
      text: "تُحسب الضريبة على ربح النشاط، لا على ما تسحبه منه. فلا تدفع ضريبة ولا رسومًا على سحوباتك الخاصة. وعلى الربح تدفع ضريبة الدخل والرسوم الذاتية (egenavgifter)، وهي رسوم الضمان الاجتماعي التي يدفعها صاحب العمل الحر عن نفسه. ولأن الرسوم النهائية لا تكون معروفة عند تقديم الإقرار، تخصم خصمًا تقديريًا (schablonavdrag) في ملحق NE (NE-bilaga)، ثم تسوّيه في السنة التالية مع الرسوم المفروضة فعلًا.",
    },
    {
      type: "table",
      caption: "الرسوم الذاتية والخصم التقديري، سنة الدخل 2026",
      head: ["وضعك", "الرسوم الذاتية", "الخصم التقديري"],
      rows: [
        ["مولود في 1959 أو بعدها، نشاط فعلي", "28,97 %", "25 %"],
        ["مولود بين 1938 و1958", "10,21 %", "10 %"],
        [
          "نشاط تجاري غير فعلي (passiv)",
          "24,26 % (ضريبة رواتب خاصة)",
          "20 % كحد أقصى",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "لم تنشر مصلحة الضرائب بعد نسب الرسوم الذاتية لعام 2027. وخلال السنة تدفع الضريبة المسبقة عبر شهادة الضريبة F بمبالغ شهرية متساوية حتى يوم 12، أو يوم 17 في يناير وأغسطس. ويُحدَّد المبلغ بناءً على إقرار دخل مبدئي تقدّر فيه الربح، ويمكنك كشركة جديدة أن تطلب تأجيل الدفعة الأولى ثلاثة أشهر. وإذا اختلف الربح بنحو 30 بالمئة، وبما لا يقل عن مبلغ أساس الأسعار (prisbasbelopp)، فعليك تقديم إقرار مبدئي جديد.",
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: الرسوم الذاتية على ربح قدره 300 000 كرونة",
    },
    {
      type: "paragraph",
      text: "مثال مبسّط لسنة الدخل 2026. صاحب الشركة مولود بعد 1959 ويدير نشاطًا فعليًا ربحه 300 000 كرونة قبل خصم الرسوم. الأرقام افتراضية.",
    },
    {
      type: "list",
      items: [
        "الخصم التقديري: 300 000 × 25 % = 75 000 كرونة",
        "وعاء الرسوم: 300 000 − 75 000 = 225 000 كرونة",
        "الرسوم الذاتية: 225 000 × 28,97 % ≈ 65 183 كرونة، أي نحو 5 430 كرونة شهريًا",
        "التسوية في السنة التالية: يُعاد الخصم التقديري البالغ 75 000 كرونة وتُخصم الرسوم الفعلية البالغة 65 183 كرونة، فيرتفع ربح السنة التالية بمقدار 75 000 − 65 183 = 9 817 كرونة",
      ],
    },
    {
      type: "paragraph",
      text: "تُضاف ضريبة الدخل على مبلغ 225 000 كرونة ولا نحسبها هنا، لأنها تتوقف على نسبة ضريبتك وخصوماتك. والمثال مبسّط: فالرسوم المعتمدة هي التي تفرضها مصلحة الضرائب في إشعار الضريبة النهائية (slutskattebesked). ومثال المصلحة نفسها يتبع الطريقة ذاتها، إذ يعطي وعاء قدره 75 000 كرونة رسومًا قدرها 21 727 كرونة.",
    },
    {
      type: "heading",
      level: 2,
      text: "هل يجب أن تسجّل الشركة الفردية في ضريبة القيمة المضافة؟",
    },
    {
      type: "paragraph",
      text: "ليس دائمًا. إذا كانت المبيعات السنوية في السويد 120 000 كرونة أو أقل دون الضريبة، ولم تتجاوز ذلك في أي من السنتين الميلاديتين السابقتين، فالشركة معفاة تلقائيًا. ويسري هذا الحد منذ 1 يناير 2025، وكان قبلها 80 000 كرونة. ومع الإعفاء لا تضيف الضريبة على فواتيرك، لكنك لا تستطيع خصم الضريبة على مشترياتك، ويجب أن تذكر في الفاتورة أن البيع معفى من الضريبة. وإذا تجاوزت الحد فعليك إضافة الضريبة من البيع الذي يتخطى الحد والتسجيل. وإذا اشتريت خدمات من دولة أوروبية أخرى فعليك التسجيل حتى تحت الحد.",
    },
    {
      type: "paragraph",
      text: "إذا لم يتجاوز الوعاء الضريبي مليون كرونة تقدّم عادةً [إقرار ضريبة القيمة المضافة (momsdeklaration)](service:vat-reporting) مرة في السنة، ويمكنك اختيار التقديم فصليًا أو شهريًا. وعن عام 2026 يكون آخر موعد 12 مايو 2027، أو 26 فبراير 2027 إذا كانت لديك تجارة مع دول أوروبية أخرى. وتجد كل المواعيد في [التقويم الضريبي لعام 2027](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "ما المطلوب في المحاسبة والحسابات الختامية؟",
    },
    {
      type: "paragraph",
      text: "يسري قانون المحاسبة على الشركات الفردية أيضًا. تُقيَّد المدفوعات النقدية في يوم العمل التالي على الأكثر، وبقية المعاملات في أقرب وقت ممكن. وإذا كان صافي المبيعات عادةً 3 ملايين كرونة أو أقل يمكنك استخدام الطريقة النقدية والقيد عند الدفع، على أن تُقيَّد المستحقات والديون غير المدفوعة في نهاية السنة. وبالحجم نفسه يمكنك إعداد الحسابات الختامية المبسطة (förenklat årsbokslut) بدل الحسابات الختامية الكاملة. وتُحفظ المعلومات المحاسبية حتى نهاية السنة السابعة بعد السنة الميلادية التي انتهت فيها السنة المالية.",
    },
    {
      type: "paragraph",
      text: "تُنقل النتيجة إلى ملحق NE الذي يُقدَّم مع الإقرار الضريبي (Inkomstdeklaration 1). وعن سنة الدخل 2026 يكون آخر موعد 3 مايو 2027 لأن 2 مايو يوافق الأحد، أو 15 يونيو 2027 إذا حصل مكتب محاسبة (redovisningsbyrå) على مهلة المكتب (byråanstånd) لك. وتأخر الإقرار يعني رسوم تأخير (förseningsavgift) قدرها 1 250 كرونة. اقرأ المزيد عن [الإقرار الضريبي للشركة الفردية](service:tax-reporting) وفي [دليل ملحق NE خطوة بخطوة](article:ne-bilaga-sole-trader).",
    },
    {
      type: "heading",
      level: 2,
      text: "قائمة مهام السنة الأولى",
    },
    {
      type: "list",
      items: [
        "اقرأ قرار مصلحة الضرائب وتأكد أن شهادة الضريبة F وضريبة القيمة المضافة وتسجيل صاحب العمل مطابقة لما طلبته.",
        "قيّد المعاملات أولًا بأول واحفظ الإيصالات والفواتير، رقميًا أو ورقيًا.",
        "ادفع الضريبة المسبقة حتى يوم 12 من كل شهر، ويوم 17 في يناير وأغسطس.",
        "إذا لم تكن مسجلًا في ضريبة القيمة المضافة فراقب مبيعاتك لتعرف متى تتجاوز 120 000 كرونة.",
        "قدّم إقرار دخل مبدئيًا جديدًا إذا جاء الربح مختلفًا كثيرًا عن تقديرك.",
        "إذا وظّفت أحدًا: سجّل كصاحب عمل وقدّم إقرار صاحب العمل (arbetsgivardeklaration / AGI) كل شهر، حتى إن لم تدفع رواتب.",
        "أعدّ الحسابات الختامية بعد نهاية السنة وقدّم ملحق NE حتى 3 مايو 2027.",
      ],
    },
    { type: "heading", level: 2, text: "كيف يمكننا مساعدتك" },
    {
      type: "paragraph",
      text: "Economy Codes AB مكتب محاسبة معتمد من Srf konsulterna، له مكتبان في ترولهتان وميلرود ويخدم العملاء في كل السويد بالسويدية والإنجليزية والعربية. يمكننا مساعدتك في التسجيل ومسك الدفاتر وضريبة القيمة المضافة وملحق NE. [حدّثنا عن فكرة مشروعك](contact:business-registration) لنراجع معك ما ينطبق عليك.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
