import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "Alla företag i Sverige ska bokföra löpande och spara räkenskapsinformationen i sju år. Resten beror på företagsformen. En enskild firma gör ett årsbokslut och lämnar NE-bilagan med sin deklaration senast 3 maj 2027 för inkomståret 2026. Ett aktiebolag med kalenderår lämnar årsredovisningen till Bolagsverket inom sju månader och INK2 till Skatteverket senast 2 augusti 2027. Moms och arbetsgivardeklaration tillkommer när de gäller.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad kräver bokföringslagen av alla företag?",
    },
    {
      type: "paragraph",
      text: "Bokföringslagen gäller alla företagsformer. Kontanta in- och utbetalningar ska bokföras senast påföljande arbetsdag och andra affärshändelser så snart det kan ske. Bokföringsnämndens vägledning tillåter att bokföringen skjuts upp till 50 dagar efter månadens slut, eller 50 dagar efter kvartalets slut om nettoomsättningen normalt är högst 3 miljoner kronor. Med den omsättningen får företaget också använda kontantmetoden och bokföra när betalningen sker, men obetalda fordringar och skulder ska bokföras vid räkenskapsårets slut. Räkenskapsinformationen sparas till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades. Sedan 1 juli 2024 får papperskvitton förstöras när de har förts över till en annan handling på ett säkert sätt. Läs mer om [löpande bokföring](service:bookkeeping) och om [vilka underlag som ska sparas](article:bookkeeping-records-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "Vilka skyldigheter har varje företagsform?",
    },
    {
      type: "paragraph",
      text: "Tabellen visar vilken bokslutshandling och vilken inkomstdeklaration varje företagsform har för räkenskapsår och inkomstår 2026, vart de lämnas och sista dagen.",
    },
    {
      type: "table",
      caption:
        "Bokslut och inkomstdeklaration per företagsform, räkenskapsår och inkomstår 2026",
      head: [
        "Företagsform",
        "Bokslutshandling",
        "Inkomstdeklaration",
        "Lämnas till",
        "Sista dag",
      ],
      rows: [
        [
          "Enskild firma",
          "Förenklat årsbokslut om nettoomsättningen normalt är högst 3 miljoner kronor, annars årsbokslut",
          "Inkomstdeklaration 1 med NE-bilaga",
          "Skatteverket",
          "3 maj 2027 (2 maj är en söndag), 15 juni 2027 med byråanstånd",
        ],
        [
          "Aktiebolag",
          "Årsredovisning",
          "Inkomstdeklaration 2 (INK2)",
          "Årsredovisningen till Bolagsverket, INK2 till Skatteverket",
          "Kalenderår 2026: årsredovisningen 31 juli 2027, INK2 digitalt 2 augusti 2027",
        ],
        [
          "Handelsbolag",
          "Årsbokslut, i förenklad form om nettoomsättningen normalt är högst 3 miljoner kronor och bolaget inte måste upprätta årsredovisning",
          "Inkomstdeklaration 4 för bolaget; delägarna redovisar sin del på bilaga N3A eller N3B",
          "Skatteverket",
          "Delägare som är privatpersoner: med Inkomstdeklaration 1, 3 maj 2027",
        ],
        [
          "Ekonomisk förening",
          "Årsredovisning, som lämnas på papper även för räkenskapsåret 2026",
          "Inkomstdeklaration 2 (INK2)",
          "Årsredovisningen till Bolagsverket, INK2 till Skatteverket",
          "INK2: samma datum som för aktiebolag",
        ],
        [
          "Ideell förening",
          "Beror på verksamheten",
          "Beror på verksamheten",
          "Organisationsnummer söks hos Skatteverket (SKV 8400)",
          "Beror på verksamheten",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "I ett aktiebolag ska årsstämman hållas inom sex månader efter räkenskapsårets slut, och årsredovisningen ska ha ett fastställelseintyg. Bolaget betalar 20,6 procent bolagsskatt på vinsten (2026). I ett handelsbolag är det delägarna, inte bolaget, som beskattas för resultatet. En ideell förening behöver inte registreras hos någon myndighet, men om den driver näringsverksamhet kan den registrera sig hos Bolagsverket för att skydda namnet i länet.",
    },
    { type: "heading", level: 2, text: "När ska företaget redovisa moms?" },
    {
      type: "paragraph",
      text: "Ett företag med säte i Sverige som säljer för högst 120 000 kronor exklusive moms per år kan vara befriat från moms, om gränsen inte heller har överskridits under något av de två föregående kalenderåren. Annars ska företaget momsregistreras. Med ett beskattningsunderlag på högst 1 miljon kronor redovisas momsen normalt per år, upp till 40 miljoner kronor per kvartal och över det per månad, och företaget kan välja att redovisa oftare. Per kvartal ska deklaration och betalning vara hos Skatteverket senast den 12:e i andra månaden efter kvartalet, i augusti den 17:e. En enskild firma med årsmoms och utan EU-handel har sista dag 12 maj 2027 för år 2026. Infaller dagen på en helg flyttas den till nästa vardag. Mer om [momsdeklarationen](service:vat-reporting).",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad gäller när företaget har anställda?",
    },
    {
      type: "paragraph",
      text: "Den som betalar ut lön registrerar sig som arbetsgivare och lämnar arbetsgivardeklaration varje månad, även när ingen lön har betalats ut. Med en omsättning på högst 40 miljoner kronor ska deklaration och betalning vara hos Skatteverket senast den 12:e månaden efter utbetalningen, men den 17 augusti för juli och den 17 januari för december. Full arbetsgivaravgift är 31,42 procent av bruttolönen både 2026 och 2027. För unga födda 2003–2007 (2027: födda 2004–2008) är avgiften 20,81 procent på lön upp till 25 000 kronor i månaden, för löner som betalas ut från 1 april 2026 till 30 september 2027. Ägaren av en enskild firma betalar i stället egenavgifter på verksamhetens överskott, normalt 28,97 procent för 2026. Läs [guiden om lön för arbetsgivare](article:payroll-sweden-employers) eller om [löneadministration](service:payroll).",
    },
    {
      type: "heading",
      level: 2,
      text: "Förenklat årsbokslut, årsbokslut eller årsredovisning?",
    },
    {
      type: "paragraph",
      text: "Alla företag avslutar räkenskapsåret med ett bokslut. Ett förenklat årsbokslut får göras av företag vars nettoomsättning normalt är högst 3 miljoner kronor och som inte måste upprätta årsredovisning, i praktiken enskilda firmor och vissa föreningar. Över den gränsen gör företaget ett fullständigt årsbokslut. Aktiebolag och ekonomiska föreningar upprättar en årsredovisning som skickas in till Bolagsverket. Ett aktiebolag kan lämna in den digitalt, och en fullständig digital inlämning registreras direkt. Kommer den in för sent är förseningsavgiften 7 500 kronor för ett privat aktiebolag (räkenskapsår som börjat 2025 eller senare), och fler avgifter tillkommer efter två och fyra månader. Mer om [bokslut och årsredovisning](service:annual-closing).",
    },
    {
      type: "heading",
      level: 2,
      text: "När ska företagets inkomstdeklaration lämnas?",
    },
    {
      type: "paragraph",
      text: "För en enskild firma lämnas NE-bilagan med Inkomstdeklaration 1. Enligt lagen är sista dagen 2 maj året efter inkomståret, och eftersom 2 maj 2027 är en söndag blir det 3 maj 2027. Samma dag gäller digitalt och på papper. Med byråanstånd genom en redovisningsbyrå är sista dagen 15 juni 2027. Ett aktiebolag lämnar INK2, och datumet beror på när räkenskapsåret slutar: med kalenderår 2026 senast 2 augusti 2027 digitalt, en månad tidigare på papper. Byråanstånd finns inte för INK2. Förseningsavgiften är 1 250 kronor för en enskild firma och 6 250 kronor för ett aktiebolag, och den kan tas ut tre gånger. Se [deklaration för företag](service:tax-reporting) och [alla skattedatum för 2026 och 2027](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "Behöver aktiebolaget en revisor?",
    },
    {
      type: "paragraph",
      text: "Ett privat aktiebolag behöver inte ha revisor om det under de två senaste räkenskapsåren inte har uppfyllt mer än ett av tre villkor: fler än 3 anställda i medeltal, mer än 1,5 miljoner kronor i balansomslutning och mer än 3 miljoner kronor i nettoomsättning. Kravet på revisor på grund av storleken kan därför gälla tidigast från det tredje räkenskapsåret. Publika aktiebolag ska alltid ha revisor, och det ska en ekonomisk förening också. Gränserna är oförändrade för 2026 och 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: ett år med enskild firma",
    },
    {
      type: "paragraph",
      text: "En grafisk formgivare driver enskild firma med kalenderår som räkenskapsår och säljer tjänster med 25 procents moms. Vid hennes omsättning är årsmoms huvudregeln, men hon har valt att redovisa momsen per kvartal. Varje kvartal köper hon material, program och telefoni för 40 000 kronor exklusive moms, med 10 000 kronor i ingående moms. Siffrorna är påhittade.",
    },
    {
      type: "table",
      caption: "Momsen per kvartal 2026 i exemplet",
      head: [
        "Kvartal 2026",
        "Försäljning exkl. moms",
        "Utgående moms 25 %",
        "Ingående moms",
        "Att betala",
        "Sista dag",
      ],
      rows: [
        [
          "Januari–mars",
          "120 000 kr",
          "30 000 kr",
          "10 000 kr",
          "20 000 kr",
          "12 maj 2026",
        ],
        [
          "April–juni",
          "180 000 kr",
          "45 000 kr",
          "10 000 kr",
          "35 000 kr",
          "17 augusti 2026",
        ],
        [
          "Juli–september",
          "160 000 kr",
          "40 000 kr",
          "10 000 kr",
          "30 000 kr",
          "12 november 2026",
        ],
        [
          "Oktober–december",
          "140 000 kr",
          "35 000 kr",
          "10 000 kr",
          "25 000 kr",
          "12 februari 2027",
        ],
        [
          "Hela året",
          "600 000 kr",
          "150 000 kr",
          "40 000 kr",
          "110 000 kr",
          "–",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Årets resultat är 600 000 − 160 000 = 440 000 kronor. Omsättningen är under 3 miljoner kronor, så hon får göra ett förenklat årsbokslut. Överskottet förs in i NE-bilagan, och i deklarationen görs ett schablonavdrag för egenavgifter med 25 procent, förenklat räknat 440 000 × 25 % = 110 000 kronor. Under året har hon betalat preliminärskatt med F-skatt den 12:e varje månad (den 17:e i januari och augusti). NE-bilagan lämnas med Inkomstdeklaration 1 senast 3 maj 2027.",
    },
    { type: "heading", level: 2, text: "Hur kommer du igång?" },
    {
      type: "paragraph",
      text: "En enskild firma ansöker om F-skatt och anmäler moms och arbetsgivare hos Skatteverket via verksamt.se. Det är kostnadsfritt, och handläggningen kan ta upp till sex veckor. Ett aktiebolag behöver minst 25 000 kronor i aktiekapital och registreras först hos Bolagsverket, vilket kostar 2 400 kronor i e-tjänsten och 2 700 kronor på blankett. Läs om att [registrera företag](service:business-registration) och om att [starta aktiebolag i Sverige som utländsk medborgare](article:register-aktiebolag-sweden-foreigner).",
    },
    {
      type: "paragraph",
      text: "Economy Codes AB är en Srf Auktoriserad Redovisningsbyrå med kontor i Trollhättan och Mellerud och hjälper företag i hela Sverige digitalt, på svenska, engelska och arabiska. Vi kan hjälpa till med bokföring, moms, lön, bokslut och deklaration för alla företagsformerna ovan. [Berätta om ditt företag](contact:bookkeeping) så går vi igenom vad som gäller för dig.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "Every business in Sweden must keep its books on an ongoing basis and keep its records for seven years. The rest depends on the company form. A sole trader prepares year-end accounts and files the NE-bilaga by 3 May 2027 for income year 2026. A calendar-year limited company files its annual report with Bolagsverket within seven months and its INK2 return by 2 August 2027. VAT and employer returns come on top.",
    },
    {
      type: "heading",
      level: 2,
      text: "What does the Bookkeeping Act require of every business?",
    },
    {
      type: "paragraph",
      text: "The Bookkeeping Act (bokföringslagen) applies to every company form. Cash receipts and payments must be booked by the next working day, and other transactions as soon as possible. Guidance from the Accounting Standards Board (BFN) allows booking to be postponed until 50 days after the end of the month, or 50 days after the end of the quarter if net turnover is normally at most 3 million kronor. At that turnover a business may also use the cash method (kontantmetoden) and book transactions when they are paid, but unpaid receivables and liabilities must be booked at the end of the financial year. Records are kept until the end of the seventh year after the calendar year in which the financial year ended. Since 1 July 2024, paper receipts may be destroyed once they have been transferred securely to another document. Read more about [ongoing bookkeeping](service:bookkeeping) and [which records you must keep](article:bookkeeping-records-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "What does each company form have to file?",
    },
    {
      type: "paragraph",
      text: "The table shows the year-end document and the income tax return for each company form for financial and income year 2026, where they are filed, and the deadline.",
    },
    {
      type: "table",
      caption:
        "Year-end accounts and income tax return by company form, financial and income year 2026",
      head: [
        "Company form",
        "Year-end document",
        "Income tax return",
        "Filed with",
        "Deadline",
      ],
      rows: [
        [
          "Sole trader (enskild firma)",
          "Simplified year-end accounts (förenklat årsbokslut) if net turnover is normally at most 3 million kronor, otherwise full year-end accounts (årsbokslut)",
          "Inkomstdeklaration 1 with the NE-bilaga",
          "Skatteverket",
          "3 May 2027 (2 May is a Sunday), 15 June 2027 with an agent extension (byråanstånd)",
        ],
        [
          "Limited company (aktiebolag)",
          "Annual report (årsredovisning)",
          "Inkomstdeklaration 2 (INK2)",
          "Annual report to Bolagsverket, INK2 to Skatteverket",
          "Calendar year 2026: annual report 31 July 2027, INK2 filed digitally 2 August 2027",
        ],
        [
          "Trading partnership (handelsbolag)",
          "Year-end accounts, in simplified form if net turnover is normally at most 3 million kronor and the partnership is not required to prepare an annual report",
          "Inkomstdeklaration 4 for the partnership; the partners report their share on schedule N3A or N3B",
          "Skatteverket",
          "Partners who are private individuals: with Inkomstdeklaration 1, 3 May 2027",
        ],
        [
          "Economic association (ekonomisk förening)",
          "Annual report, filed on paper also for financial year 2026",
          "Inkomstdeklaration 2 (INK2)",
          "Annual report to Bolagsverket, INK2 to Skatteverket",
          "INK2: same dates as a limited company",
        ],
        [
          "Non-profit association (ideell förening)",
          "Depends on its activities",
          "Depends on its activities",
          "Organisation number from Skatteverket (form SKV 8400)",
          "Depends on its activities",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "A limited company must hold its annual general meeting within six months of the year end, and the annual report needs a certificate of adoption (fastställelseintyg). The company pays 20.6 percent corporate tax on its profit (2026). In a trading partnership, the partners, not the partnership, are taxed on the result. A non-profit association does not have to register with any authority, but if it runs a business it can register with Bolagsverket to protect its name in the county.",
    },
    { type: "heading", level: 2, text: "When must a business report VAT?" },
    {
      type: "paragraph",
      text: "A business based in Sweden that sells for at most 120,000 kronor a year excluding VAT can be exempt from VAT, provided it did not exceed that limit in either of the two previous calendar years. Otherwise it must register for VAT (moms). With taxable turnover of at most 1 million kronor, VAT is normally reported yearly; up to 40 million kronor, quarterly; above that, monthly. A business can choose to report more often. Quarterly filers must file and pay by the 12th of the second month after the quarter, or the 17th in August. A sole trader filing yearly without EU trade has until 12 May 2027 for 2026. A date that falls on a weekend moves to the next weekday. More about the [VAT return (momsdeklaration)](service:vat-reporting).",
    },
    {
      type: "heading",
      level: 2,
      text: "What applies when the business has employees?",
    },
    {
      type: "paragraph",
      text: "A business that pays salaries registers as an employer and files an employer declaration (arbetsgivardeklaration, AGI) every month, even when no salary was paid. With turnover of at most 40 million kronor, the return and payment must reach Skatteverket by the 12th of the month after payment, but by 17 August for July and 17 January for December. Full employer contributions are 31.42 percent of gross pay in both 2026 and 2027. For young employees born 2003–2007 (in 2027: born 2004–2008) the rate is 20.81 percent on pay up to 25,000 kronor a month, for pay issued from 1 April 2026 to 30 September 2027. The owner of a sole trader business pays self-employment contributions (egenavgifter) on the business surplus instead, normally 28.97 percent for 2026. Read the [payroll guide for employers](article:payroll-sweden-employers) or about [payroll services](service:payroll).",
    },
    {
      type: "heading",
      level: 2,
      text: "Simplified year-end accounts, full year-end accounts or annual report?",
    },
    {
      type: "paragraph",
      text: "Every business closes its financial year with year-end accounts (bokslut). Simplified year-end accounts are allowed for businesses whose net turnover is normally at most 3 million kronor and that are not required to prepare an annual report, in practice sole traders and some associations. Above that limit the business prepares full year-end accounts. Limited companies and economic associations prepare an annual report that is filed with Bolagsverket. A limited company can file it digitally, and a complete digital filing is registered immediately. If it arrives late, the fee is 7,500 kronor for a private limited company (financial years starting in 2025 or later), with further fees after two and four months. More about [year-end accounts and annual reports](service:annual-closing).",
    },
    {
      type: "heading",
      level: 2,
      text: "When is the business income tax return due?",
    },
    {
      type: "paragraph",
      text: "A sole trader files the NE-bilaga with Inkomstdeklaration 1. By law the deadline is 2 May the year after the income year, and since 2 May 2027 is a Sunday, it becomes 3 May 2027. The same date applies online and on paper. With an agent extension through an accounting firm (byråanstånd) the deadline is 15 June 2027. A limited company files INK2, and the date depends on when its financial year ends: for calendar year 2026, by 2 August 2027 digitally, one month earlier on paper. There is no agent extension for INK2. The late-filing fee is 1,250 kronor for a sole trader and 6,250 kronor for a limited company, and it can be charged three times. See [business tax returns](service:tax-reporting) and [every tax deadline for 2026 and 2027](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "Does a limited company need an auditor?",
    },
    {
      type: "paragraph",
      text: "A private limited company does not need an auditor (revisor) if, in the last two financial years, it has not met more than one of three conditions: more than 3 employees on average, a balance sheet total above 1.5 million kronor, and net turnover above 3 million kronor. The size-based duty to have an auditor can therefore apply from the third financial year at the earliest. Public limited companies always need an auditor, and so does an economic association. The thresholds are unchanged for 2026 and 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "Example: one year as a sole trader",
    },
    {
      type: "paragraph",
      text: "A graphic designer runs a sole trader business with the calendar year as her financial year and sells services at 25 percent VAT. At her turnover, yearly VAT is the main rule, but she has chosen to report quarterly. Each quarter she buys materials, software and phone services for 40,000 kronor excluding VAT, with 10,000 kronor of input VAT. The figures are made up.",
    },
    {
      type: "table",
      caption: "VAT per quarter in 2026 in the example",
      head: [
        "Quarter 2026",
        "Sales excl. VAT",
        "Output VAT 25%",
        "Input VAT",
        "To pay",
        "Deadline",
      ],
      rows: [
        [
          "January–March",
          "120,000 kr",
          "30,000 kr",
          "10,000 kr",
          "20,000 kr",
          "12 May 2026",
        ],
        [
          "April–June",
          "180,000 kr",
          "45,000 kr",
          "10,000 kr",
          "35,000 kr",
          "17 August 2026",
        ],
        [
          "July–September",
          "160,000 kr",
          "40,000 kr",
          "10,000 kr",
          "30,000 kr",
          "12 November 2026",
        ],
        [
          "October–December",
          "140,000 kr",
          "35,000 kr",
          "10,000 kr",
          "25,000 kr",
          "12 February 2027",
        ],
        [
          "Whole year",
          "600,000 kr",
          "150,000 kr",
          "40,000 kr",
          "110,000 kr",
          "–",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Her result for the year is 600,000 − 160,000 = 440,000 kronor. Turnover is below 3 million kronor, so she may prepare simplified year-end accounts. The surplus goes into the NE-bilaga, and the return applies a standard deduction for self-employment contributions of 25 percent, in simplified terms 440,000 × 25% = 110,000 kronor. During the year she has paid preliminary tax under her F-skatt on the 12th of each month (the 17th in January and August). The NE-bilaga is filed with Inkomstdeklaration 1 by 3 May 2027.",
    },
    { type: "heading", level: 2, text: "How do you get started?" },
    {
      type: "paragraph",
      text: "A sole trader applies for F-skatt and registers for VAT and as an employer with Skatteverket through verksamt.se. It is free of charge, and handling can take up to six weeks. A limited company needs at least 25,000 kronor in share capital and is first registered with Bolagsverket, which costs 2,400 kronor through the e-service and 2,700 kronor on a paper form. Read about [registering a company](service:business-registration) and about [starting a limited company in Sweden as a foreigner](article:register-aktiebolag-sweden-foreigner).",
    },
    {
      type: "paragraph",
      text: "Economy Codes AB is an Srf-authorized accounting firm (Srf Auktoriserad Redovisningsbyrå) with offices in Trollhättan and Mellerud, helping businesses across Sweden digitally in English, Swedish and Arabic. We can help with bookkeeping, VAT, payroll, year-end accounts and tax returns for all the company forms above. [Tell us about your business](contact:bookkeeping) and we will go through what applies to you.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "على كل شركة في السويد أن تمسك دفاترها (bokföring) باستمرار وتحفظ معلوماتها المحاسبية سبع سنوات، وباقي الالتزامات يتوقف على شكل الشركة. فالشركة الفردية (enskild firma) تقدّم ملحق NE (NE-bilaga) في موعد أقصاه 3 مايو 2027 عن سنة الدخل 2026. والشركة المحدودة (aktiebolag, AB) ذات السنة الميلادية تقدّم تقريرها السنوي إلى هيئة تسجيل الشركات (Bolagsverket) خلال سبعة أشهر، وإقرار الشركات (INK2) إلى مصلحة الضرائب (Skatteverket) حتى 2 أغسطس 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "ماذا يفرض قانون المحاسبة على كل الشركات؟",
    },
    {
      type: "paragraph",
      text: "ينطبق قانون المحاسبة (bokföringslagen) على كل أشكال الشركات. يجب تسجيل المقبوضات والمدفوعات النقدية في موعد أقصاه يوم العمل التالي، وتسجيل باقي المعاملات في أسرع وقت ممكن. وتسمح إرشادات مجلس معايير المحاسبة (BFN) بتأجيل التسجيل حتى 50 يومًا بعد نهاية الشهر، أو 50 يومًا بعد نهاية الربع إذا كان صافي المبيعات عادةً 3 ملايين كرونة أو أقل. وبهذا الحجم يجوز للشركة أيضًا استخدام الطريقة النقدية (kontantmetoden)، أي التسجيل عند الدفع، على أن تُسجَّل كل الذمم والديون غير المدفوعة عند نهاية السنة المالية (räkenskapsår). وتُحفظ المعلومات المحاسبية حتى نهاية السنة السابعة بعد السنة الميلادية التي انتهت فيها السنة المالية. ومنذ 1 يوليو 2024 يجوز إتلاف الإيصالات الورقية بعد نقلها إلى مستند آخر بطريقة آمنة. اقرأ المزيد عن [مسك الدفاتر المستمر](service:bookkeeping) وعن [المستندات التي يجب حفظها](article:bookkeeping-records-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "ما الالتزامات التي تقع على كل شكل من أشكال الشركات؟",
    },
    {
      type: "paragraph",
      text: "يوضح الجدول مستند نهاية السنة والإقرار الضريبي لكل شكل من أشكال الشركات عن السنة المالية وسنة الدخل 2026، والجهة التي يُقدَّمان إليها، وآخر موعد.",
    },
    {
      type: "table",
      caption:
        "الحسابات الختامية والإقرار الضريبي حسب شكل الشركة، السنة المالية وسنة الدخل 2026",
      head: [
        "شكل الشركة",
        "مستند نهاية السنة",
        "الإقرار الضريبي",
        "يُقدَّم إلى",
        "آخر موعد",
      ],
      rows: [
        [
          "شركة فردية (enskild firma)",
          "الحسابات الختامية المبسطة (förenklat årsbokslut) إذا كان صافي المبيعات عادةً 3 ملايين كرونة أو أقل، وإلا فالحسابات الختامية السنوية (årsbokslut)",
          "الإقرار رقم 1 (Inkomstdeklaration 1) مع ملحق NE",
          "مصلحة الضرائب",
          "3 مايو 2027 (لأن 2 مايو يوم أحد)، و15 يونيو 2027 مع مهلة المكتب (byråanstånd)",
        ],
        [
          "شركة محدودة (AB)",
          "التقرير السنوي (årsredovisning)",
          "إقرار الشركات (INK2)",
          "التقرير السنوي إلى هيئة تسجيل الشركات، وINK2 إلى مصلحة الضرائب",
          "السنة الميلادية 2026: التقرير السنوي 31 يوليو 2027، وINK2 إلكترونيًا 2 أغسطس 2027",
        ],
        [
          "شركة تضامن (handelsbolag, HB)",
          "حسابات ختامية سنوية، مبسطة إذا كان صافي المبيعات عادةً 3 ملايين كرونة أو أقل ولم تكن الشركة ملزمة بتقرير سنوي",
          "الإقرار رقم 4 (Inkomstdeklaration 4) للشركة، ويصرّح الشركاء بحصصهم في الملحق N3A أو N3B",
          "مصلحة الضرائب",
          "الشركاء الأفراد: مع الإقرار رقم 1، في 3 مايو 2027",
        ],
        [
          "جمعية اقتصادية (ekonomisk förening)",
          "تقرير سنوي يُقدَّم ورقيًا حتى عن السنة المالية 2026",
          "إقرار الشركات (INK2)",
          "التقرير السنوي إلى هيئة تسجيل الشركات، وINK2 إلى مصلحة الضرائب",
          "INK2: المواعيد نفسها التي تنطبق على الشركة المحدودة",
        ],
        [
          "جمعية غير ربحية (ideell förening)",
          "يتوقف على نشاطها",
          "يتوقف على نشاطها",
          "الرقم التنظيمي (organisationsnummer) من مصلحة الضرائب (النموذج SKV 8400)",
          "يتوقف على نشاطها",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "في الشركة المحدودة يجب عقد الجمعية العامة السنوية (årsstämma) خلال ستة أشهر من نهاية السنة المالية، ويجب أن يرفق بالتقرير السنوي إقرار اعتماد (fastställelseintyg). وتدفع الشركة ضريبة أرباح بنسبة 20,6 في المئة (2026). أما في شركة التضامن فالشركاء هم من يُحاسَبون ضريبيًا على النتيجة، لا الشركة نفسها. والجمعية غير الربحية غير ملزمة بالتسجيل لدى أي جهة، لكنها إن مارست نشاطًا تجاريًا تستطيع التسجيل لدى هيئة تسجيل الشركات لحماية اسمها في المقاطعة.",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يجب الإبلاغ عن ضريبة القيمة المضافة؟",
    },
    {
      type: "paragraph",
      text: "الشركة التي مقرها في السويد ولا تتجاوز مبيعاتها 120 000 كرونة سنويًا دون الضريبة يمكن أن تُعفى من ضريبة القيمة المضافة (moms)، بشرط ألا تكون قد تجاوزت هذا الحد في أي من السنتين الميلاديتين السابقتين. وإلا فعليها التسجيل في الضريبة. إذا كان أساس الضريبة مليون كرونة أو أقل فالإبلاغ يكون عادةً سنويًا، وحتى 40 مليون كرونة كل ربع سنة، وفوق ذلك شهريًا، ويمكن للشركة أن تختار الإبلاغ بوتيرة أكثر. ومن يقدّم الإقرار كل ربع سنة يجب أن يقدّمه ويدفع في موعد أقصاه يوم 12 من الشهر الثاني بعد الربع، وفي أغسطس يوم 17. والشركة الفردية التي تقدّم إقرارًا سنويًا دون تجارة مع دول الاتحاد الأوروبي آخر موعد لها 12 مايو 2027 عن سنة 2026. وإذا وقع الموعد في عطلة نهاية الأسبوع انتقل إلى يوم العمل التالي. المزيد عن [إقرار ضريبة القيمة المضافة (momsdeklaration)](service:vat-reporting).",
    },
    {
      type: "heading",
      level: 2,
      text: "ما الذي ينطبق عندما يكون لدى الشركة موظفون؟",
    },
    {
      type: "paragraph",
      text: "من يصرف رواتب يسجّل نفسه صاحب عمل، ويقدّم إقرار صاحب العمل (arbetsgivardeklaration / AGI) كل شهر، حتى لو لم تُصرف رواتب. وإذا كانت المبيعات 40 مليون كرونة أو أقل، فيجب أن يصل الإقرار والدفع إلى مصلحة الضرائب في موعد أقصاه يوم 12 من الشهر التالي للصرف، ما عدا 17 أغسطس عن يوليو و17 يناير عن ديسمبر. رسوم صاحب العمل (arbetsgivaravgifter) الكاملة 31,42 في المئة من الراتب الإجمالي في 2026 و2027. وللشباب المولودين بين 2003 و2007 (وفي 2027: بين 2004 و2008) تكون النسبة 20,81 في المئة على الراتب حتى 25 000 كرونة شهريًا، للرواتب المصروفة من 1 أبريل 2026 حتى 30 سبتمبر 2027. أما صاحب الشركة الفردية فيدفع بدلًا من ذلك الاشتراكات الذاتية (egenavgifter) على فائض النشاط، وهي عادةً 28,97 في المئة لعام 2026. اقرأ [دليل الرواتب لأصحاب العمل](article:payroll-sweden-employers) أو عن [إدارة الرواتب (löneadministration)](service:payroll).",
    },
    {
      type: "heading",
      level: 2,
      text: "حسابات ختامية مبسطة أم كاملة أم تقرير سنوي؟",
    },
    {
      type: "paragraph",
      text: "كل شركة تختم سنتها المالية بالحسابات الختامية (bokslut). ويجوز إعداد الحسابات الختامية المبسطة للشركات التي يبلغ صافي مبيعاتها عادةً 3 ملايين كرونة أو أقل وغير الملزمة بتقرير سنوي، وهي عمليًا الشركات الفردية وبعض الجمعيات. وفوق هذا الحد تُعدّ الشركة حسابات ختامية كاملة. أما الشركات المحدودة والجمعيات الاقتصادية فتُعدّ تقريرًا سنويًا يُرسل إلى هيئة تسجيل الشركات. ويمكن للشركة المحدودة تقديمه إلكترونيًا، ويُسجَّل التقديم الإلكتروني المكتمل فورًا. وإذا وصل متأخرًا فرسوم التأخير (förseningsavgift) 7 500 كرونة للشركة المحدودة الخاصة (للسنوات المالية التي بدأت في 2025 أو بعدها)، وتُضاف رسوم أخرى بعد شهرين وأربعة أشهر. المزيد عن [الحسابات الختامية والتقرير السنوي](service:annual-closing).",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يجب تقديم الإقرار الضريبي للشركة؟",
    },
    {
      type: "paragraph",
      text: "تقدّم الشركة الفردية ملحق NE مع الإقرار رقم 1. وآخر موعد في القانون هو 2 مايو من السنة التالية لسنة الدخل، ولأن 2 مايو 2027 يوم أحد يصبح الموعد 3 مايو 2027. والموعد نفسه للتقديم الإلكتروني والورقي. ومع مهلة المكتب عبر مكتب محاسبة (redovisningsbyrå) يصبح آخر موعد 15 يونيو 2027. أما الشركة المحدودة فتقدّم INK2، ويتوقف الموعد على نهاية سنتها المالية: إذا كانت السنة الميلادية 2026 فآخر موعد 2 أغسطس 2027 إلكترونيًا، وقبل ذلك بشهر ورقيًا. ولا توجد مهلة مكتب لإقرار INK2. ورسوم التأخير 1 250 كرونة للشركة الفردية و6 250 كرونة للشركة المحدودة، ويمكن أن تُفرض ثلاث مرات. راجع [الإقرار الضريبي للشركات](service:tax-reporting) و[كل المواعيد الضريبية لعامي 2026 و2027](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "هل تحتاج الشركة المحدودة إلى مدقق حسابات؟",
    },
    {
      type: "paragraph",
      text: "لا تحتاج الشركة المحدودة الخاصة إلى مدقق حسابات (revisor) إذا لم تتجاوز في كل من السنتين الماليتين الأخيرتين أكثر من شرط واحد من ثلاثة: أكثر من 3 موظفين في المتوسط، وإجمالي ميزانية يزيد على 1,5 مليون كرونة، وصافي مبيعات يزيد على 3 ملايين كرونة. لذلك لا يبدأ وجوب المدقق بسبب الحجم قبل السنة المالية الثالثة. أما الشركات المحدودة العامة فتحتاج دائمًا إلى مدقق، وكذلك الجمعية الاقتصادية. وهذه الحدود لم تتغير لعامي 2026 و2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: سنة كاملة في شركة فردية",
    },
    {
      type: "paragraph",
      text: "مصممة جرافيك لديها شركة فردية، وسنتها المالية هي السنة الميلادية، وتبيع خدمات بضريبة قيمة مضافة 25 في المئة. القاعدة الأساسية عند مبيعاتها هي الإقرار السنوي، لكنها اختارت الإقرار كل ربع سنة. وفي كل ربع تشتري مواد وبرامج وخدمات هاتف بمبلغ 40 000 كرونة دون الضريبة، فيها 10 000 كرونة ضريبة مشتريات. الأرقام افتراضية.",
    },
    {
      type: "table",
      caption: "ضريبة القيمة المضافة لكل ربع من 2026 في المثال",
      head: [
        "الربع (2026)",
        "المبيعات دون الضريبة",
        "ضريبة المبيعات 25 %",
        "ضريبة المشتريات",
        "المبلغ المستحق",
        "آخر موعد",
      ],
      rows: [
        [
          "يناير–مارس",
          "120 000 كرونة",
          "30 000 كرونة",
          "10 000 كرونة",
          "20 000 كرونة",
          "12 مايو 2026",
        ],
        [
          "أبريل–يونيو",
          "180 000 كرونة",
          "45 000 كرونة",
          "10 000 كرونة",
          "35 000 كرونة",
          "17 أغسطس 2026",
        ],
        [
          "يوليو–سبتمبر",
          "160 000 كرونة",
          "40 000 كرونة",
          "10 000 كرونة",
          "30 000 كرونة",
          "12 نوفمبر 2026",
        ],
        [
          "أكتوبر–ديسمبر",
          "140 000 كرونة",
          "35 000 كرونة",
          "10 000 كرونة",
          "25 000 كرونة",
          "12 فبراير 2027",
        ],
        [
          "السنة كاملة",
          "600 000 كرونة",
          "150 000 كرونة",
          "40 000 كرونة",
          "110 000 كرونة",
          "–",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "نتيجة السنة: 600 000 − 160 000 = 440 000 كرونة. المبيعات أقل من 3 ملايين كرونة، فيجوز لها إعداد الحسابات الختامية المبسطة. ويُنقل الفائض إلى ملحق NE، ويُخصم في الإقرار خصم تقديري للاشتراكات الذاتية بنسبة 25 في المئة، أي بحساب مبسط 440 000 × 25 % = 110 000 كرونة. وخلال السنة دفعت الضريبة المسبقة بموجب شهادة الضريبة F (F-skatt) يوم 12 من كل شهر (ويوم 17 في يناير وأغسطس). وتقدّم ملحق NE مع الإقرار رقم 1 في موعد أقصاه 3 مايو 2027.",
    },
    { type: "heading", level: 2, text: "كيف تبدأ؟" },
    {
      type: "paragraph",
      text: "صاحب الشركة الفردية يطلب شهادة الضريبة F ويسجّل في ضريبة القيمة المضافة وصاحب عمل لدى مصلحة الضرائب عبر موقع verksamt.se. وكل ذلك مجاني، وقد تستغرق المعالجة حتى ستة أسابيع. أما الشركة المحدودة فتحتاج إلى رأس مال لا يقل عن 25 000 كرونة، وتُسجَّل أولًا لدى هيئة تسجيل الشركات بتكلفة 2 400 كرونة عبر الخدمة الإلكترونية و2 700 كرونة بالنموذج الورقي. اقرأ عن [تسجيل الشركة](service:business-registration) وعن [تأسيس شركة محدودة في السويد لغير السويديين](article:register-aktiebolag-sweden-foreigner).",
    },
    {
      type: "paragraph",
      text: "Economy Codes AB مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، لديه مكتبان في ترولهتان وميلرود، ويساعد الشركات في كل السويد رقميًا بالعربية والسويدية والإنجليزية. يمكننا مساعدتك في مسك الدفاتر وضريبة القيمة المضافة والرواتب والحسابات الختامية والإقرار الضريبي لكل أشكال الشركات المذكورة أعلاه. [حدّثنا عن شركتك](contact:bookkeeping) لنراجع معك ما ينطبق عليك.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
