import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "Under 2027 lämnar de flesta företag moms- och arbetsgivardeklaration senast den 12:e i månaden, den 17:e i januari och augusti, och vid helg gäller nästa vardag. Ett aktiebolag med kalenderår lämnar INK2 digitalt senast 2 augusti 2027 och årsredovisningen senast 31 juli 2027. En enskild firma deklarerar senast 3 maj 2027. Missade datum ger förseningsavgift från 625 kronor.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vilka deklarationsdatum gäller för företag 2027?",
    },
    {
      type: "paragraph",
      text: "Tabellen visar de vanligaste datumen för företag med ett beskattningsunderlag för moms på högst 40 miljoner kronor. AGI står för arbetsgivardeklaration. Skatten ska finnas på skattekontot samma dag som deklarationen ska vara inne. Faller ett datum på en lördag, söndag eller helgdag gäller nästa vardag, och det är redan inräknat nedan.",
    },
    {
      type: "table",
      caption:
        "Deklarationsdatum 2027 för företag med högst 40 miljoner kronor i beskattningsunderlag",
      head: [
        "Datum 2027",
        "Vad ska vara inlämnat och betalt",
        "Vem det gäller",
      ],
      rows: [
        [
          "15 januari",
          "INK2, digitalt",
          "Aktiebolag vars räkenskapsår slutade maj–juni 2026",
        ],
        [
          "18 januari",
          "AGI för december 2026, månadsmoms för november 2026",
          "Arbetsgivare, månadsmoms",
        ],
        [
          "12 februari",
          "AGI för januari, månadsmoms för december 2026, kvartalsmoms för oktober–december 2026",
          "Arbetsgivare, månads- och kvartalsmoms",
        ],
        [
          "26 februari",
          "Årsmoms för 2026 vid EU-handel",
          "Enskild firma med EU-handel",
        ],
        [
          "12 mars",
          "AGI för februari, månadsmoms för januari",
          "Arbetsgivare, månadsmoms",
        ],
        [
          "1 april",
          "INK2, digitalt",
          "Aktiebolag vars räkenskapsår slutade juli–augusti 2026",
        ],
        [
          "12 april",
          "AGI för mars, månadsmoms för februari",
          "Arbetsgivare, månadsmoms",
        ],
        [
          "3 maj",
          "Inkomstdeklaration 1 med NE-bilaga",
          "Enskild firma utan byråanstånd",
        ],
        [
          "12 maj",
          "AGI för april, månadsmoms för mars, kvartalsmoms för januari–mars, årsmoms för 2026",
          "Arbetsgivare, moms, enskild firma med årsmoms",
        ],
        [
          "14 juni",
          "AGI för maj, månadsmoms för april",
          "Arbetsgivare, månadsmoms",
        ],
        [
          "15 juni",
          "Inkomstdeklaration 1 med NE-bilaga",
          "Enskild firma med byråanstånd",
        ],
        ["28 juni", "Årsmoms för 2026", "Enskild firma med byråanstånd"],
        [
          "12 juli",
          "AGI för juni, månadsmoms för maj",
          "Arbetsgivare, månadsmoms",
        ],
        [
          "31 juli",
          "Årsredovisning till Bolagsverket",
          "Aktiebolag med kalenderår",
        ],
        [
          "2 augusti",
          "INK2, digitalt",
          "Aktiebolag vars räkenskapsår slutade september–december 2026",
        ],
        [
          "17 augusti",
          "AGI för juli, månadsmoms för juni, kvartalsmoms för april–juni, årsmoms digitalt",
          "Arbetsgivare, moms, aktiebolag med årsmoms och kalenderår",
        ],
        [
          "13 september",
          "AGI för augusti, månadsmoms för juli",
          "Arbetsgivare, månadsmoms",
        ],
        [
          "12 oktober",
          "AGI för september, månadsmoms för augusti",
          "Arbetsgivare, månadsmoms",
        ],
        [
          "12 november",
          "AGI för oktober, månadsmoms för september, kvartalsmoms för juli–september",
          "Arbetsgivare, månads- och kvartalsmoms",
        ],
        [
          "1 december",
          "INK2, digitalt",
          "Aktiebolag vars räkenskapsår slutade januari–april 2027",
        ],
        [
          "13 december",
          "AGI för november, månadsmoms för oktober",
          "Arbetsgivare, månadsmoms",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Datumen för månads- och kvartalsmoms och AGI är räknade ur Skatteverkets regler och helgregeln. Övriga datum har Skatteverket publicerat för 2027. Kalendern Viktiga datum hos Skatteverket visar vad som gäller för ditt företag.",
    },
    { type: "heading", level: 2, text: "När ska momsen deklareras 2027?" },
    {
      type: "paragraph",
      text: "Hur ofta du lämnar [momsdeklaration](service:vat-reporting) beror på beskattningsunderlaget. Med högst 1 miljon kronor är huvudregeln årsmoms och med högst 40 miljoner kronor kvartalsmoms. Över 40 miljoner kronor är månadsmoms obligatoriskt. Du kan välja att redovisa oftare, men byter du till en tätare period kan du gå tillbaka först efter 24 månader.",
    },
    {
      type: "list",
      items: [
        "Månadsmoms, högst 40 miljoner kronor: den 12:e i andra månaden efter perioden, den 17:e i januari och augusti. Momsen för mars 2027 ska vara inne 12 maj 2027.",
        "Kvartalsmoms: 12 februari, 12 maj, 17 augusti och 12 november.",
        "Månadsmoms över 40 miljoner kronor: den 26:e i månaden efter perioden, den 27:e i december.",
        "Årsmoms för enskild firma: 12 maj 2027 för år 2026, 28 juni 2027 med byråanstånd och 26 februari 2027 vid EU-handel.",
        "Årsmoms för aktiebolag utan EU-handel: beror på när räkenskapsåret slutar. Med kalenderår 2026 är sista dagen 17 augusti 2027 digitalt och 12 juli 2027 på papper.",
      ],
    },
    {
      type: "heading",
      level: 3,
      text: "Periodisk sammanställning vid försäljning till andra EU-länder",
    },
    {
      type: "paragraph",
      text: "Säljer du varor eller tjänster momsfritt till företag i andra EU-länder lämnar du också en periodisk sammanställning. Den ska vara inne senast den 25:e i månaden efter perioden via e-tjänsten, eller den 20:e på pappersblankett. Varor redovisas per månad, eller per kvartal om EU-försäljningen av varor är högst 500 000 kronor. Tjänster redovisas per kvartal eller månad.",
    },
    {
      type: "heading",
      level: 2,
      text: "När ska arbetsgivardeklarationen lämnas 2027?",
    },
    {
      type: "paragraph",
      text: "[Arbetsgivardeklarationen](service:payroll) lämnas senast den 12:e i månaden efter att lönen betalades ut. Lön som betalas ut i juli redovisas senast 17 augusti och lön i december senast 17 januari. Lön för december 2026 ska därför redovisas 18 januari 2027, eftersom den 17:e är en söndag. Registrerade arbetsgivare lämnar nolldeklaration även månader utan lön. Över 40 miljoner kronor i omsättning deklarerar du den 26:e men betalar den 12:e, den 17:e i januari. Debiterad preliminärskatt för företaget förfaller samma dagar. Läs mer i guiden om att [betala lön i Sverige](article:payroll-sweden-employers).",
    },
    {
      type: "heading",
      level: 2,
      text: "När ska inkomstdeklarationen lämnas 2027?",
    },
    {
      type: "paragraph",
      text: "En enskild firma deklarerar på Inkomstdeklaration 1 med NE-bilaga. Lagens datum är 2 maj, men 2027 infaller det på en söndag, så sista dagen blir 3 maj 2027. Samma datum gäller digitalt och på papper. Har redovisningsbyrån byråanstånd för dig är sista dagen 15 juni 2027. Ett aktiebolag lämnar [inkomstdeklaration 2 (INK2)](service:tax-reporting), och datumet beror på när räkenskapsåret slutar. Digitalt får bolaget en månad längre, men byråanstånd finns inte för INK2.",
    },
    {
      type: "table",
      caption:
        "Sista dag för INK2 efter räkenskapsårets slut, inlämning 2026–2027",
      head: ["Räkenskapsåret slutar", "På papper", "Digitalt"],
      rows: [
        ["Maj–juni 2026", "15 december 2026", "15 januari 2027"],
        ["Juli–augusti 2026", "1 mars 2027", "1 april 2027"],
        [
          "September–december 2026, även kalenderår",
          "1 juli 2027",
          "2 augusti 2027",
        ],
        ["Januari–april 2027", "1 november 2027", "1 december 2027"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "När ska årsredovisningen vara hos Bolagsverket?",
    },
    {
      type: "paragraph",
      text: "Alla aktiebolag ska upprätta en [årsredovisning](service:annual-closing) och skicka in den till Bolagsverket. Årsstämman ska hållas inom sex månader efter räkenskapsårets slut, och årsredovisningen med fastställelseintyg ska vara hos Bolagsverket inom sju månader. För ett aktiebolag med kalenderår 2026 betyder det årsstämma senast 30 juni 2027 och inlämning senast 31 juli 2027, som är en lördag. Bolagsverket kan inte förlänga tiden. En enskild firma upprättar ett årsbokslut men lämnar ingen årsredovisning.",
    },
    { type: "heading", level: 2, text: "Hur stor är förseningsavgiften?" },
    {
      type: "table",
      caption:
        "Förseningsavgifter 2026–2027 enligt skatteförfarandelagen och årsredovisningslagen",
      head: ["Deklaration", "Första avgiften", "Om det dröjer"],
      rows: [
        [
          "Momsdeklaration och arbetsgivardeklaration",
          "625 kr, 1 250 kr efter föreläggande",
          "En avgift per tillfälle även om flera deklarationer är sena samtidigt",
        ],
        ["Periodisk sammanställning", "1 250 kr", "–"],
        [
          "Inkomstdeklaration, enskild firma",
          "1 250 kr",
          "Totalt 2 500 kr efter tre månader och 3 750 kr efter fem månader",
        ],
        [
          "INK2, aktiebolag",
          "6 250 kr",
          "Totalt 12 500 kr efter tre månader och 18 750 kr efter fem, räknat från pappersdatumet",
        ],
        [
          "Årsredovisning, privat aktiebolag (räkenskapsår från 2025)",
          "7 500 kr dagen efter sista dagen",
          "Ytterligare 7 500 kr efter mer än två månader och 15 000 kr efter mer än fyra, totalt 30 000 kr",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Skatteverket skickar först ett förslag till beslut som du kan svara på. Obetald skatt ger dessutom kostnadsränta, efter förfallodagen 17,5 procent sedan 1 december 2024. Räntan kan ändras och är inte avdragsgill. För aktiebolag finns fler följder: saknas en fullständig årsredovisning efter 11 månader riskerar bolaget tvångslikvidation, och efter 15 månader blir styrelsen personligt betalningsansvarig.",
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: skattekalendern 2027 för ett litet aktiebolag",
    },
    {
      type: "paragraph",
      text: "Ett aktiebolag har kalenderår som räkenskapsår, kvartalsmoms, en anställd med månadslön och ingen EU-försäljning. Allt lämnas digitalt. Så ser bolagets 2027 ut:",
    },
    {
      type: "list",
      items: [
        "18 januari: arbetsgivardeklaration för december 2026",
        "12 februari: arbetsgivardeklaration för januari och moms för oktober–december 2026",
        "12 mars och 12 april: arbetsgivardeklaration för februari och mars",
        "12 maj: arbetsgivardeklaration för april och moms för januari–mars",
        "14 juni och 12 juli: arbetsgivardeklaration för maj och juni",
        "30 juni: sista dag för årsstämman",
        "31 juli: årsredovisningen för 2026 ska vara hos Bolagsverket",
        "2 augusti: INK2 för räkenskapsåret 2026",
        "17 augusti: arbetsgivardeklaration för juli och moms för april–juni",
        "13 september och 12 oktober: arbetsgivardeklaration för augusti och september",
        "12 november: arbetsgivardeklaration för oktober och moms för juli–september",
        "13 december: arbetsgivardeklaration för november",
      ],
    },
    {
      type: "paragraph",
      text: "Det blir 12 arbetsgivardeklarationer + 4 momsdeklarationer + 1 årsredovisning + 1 INK2 = 18 inlämningar. Momsen sammanfaller alltid med en arbetsgivardeklaration, så de fördelas på 12 + 2 = 14 datum. Missar bolaget 12 maj blir avgiften 625 kronor, inte 2 × 625 = 1 250 kronor, eftersom bara en avgift tas ut per tillfälle. Kommer både årsredovisningen och INK2 in för sent blir det 7 500 + 6 250 = 13 750 kronor. Med en [bokföring som är à jour](article:bookkeeping-records-sweden) varje månad blir datumen lättare att hålla.",
    },
    { type: "heading", level: 2, text: "Hjälp att hålla datumen" },
    {
      type: "paragraph",
      text: "Economy Codes är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud och kunder i hela Sverige. Vi kan hjälpa dig med moms, löner, deklarationer och bokslut och lägga upp en kalender för just ditt företag. [Kontakta oss](contact:tax-reporting) så går vi igenom vilka datum som gäller för dig.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "In 2027 most Swedish businesses file their VAT return (momsdeklaration) and employer return (AGI) by the 12th of the month, the 17th in January and August, or the next weekday after a weekend. A calendar-year limited company files its INK2 online by 2 August 2027 and its annual report by 31 July 2027. A sole trader files by 3 May 2027. Late fees start at SEK 625.",
    },
    {
      type: "heading",
      level: 2,
      text: "Which tax deadlines apply to businesses in 2027?",
    },
    {
      type: "paragraph",
      text: "The table shows the most common dates for businesses with taxable VAT turnover of up to SEK 40 million. The VAT, employer contributions and withheld tax must reach the tax account (skattekonto) on the same day the return is due. If a date falls on a Saturday, Sunday or public holiday, the next weekday applies, and that is already reflected below.",
    },
    {
      type: "table",
      caption:
        "Tax filing dates in 2027 for businesses with taxable turnover up to SEK 40 million",
      head: [
        "Date in 2027",
        "What must be filed and paid",
        "Who it applies to",
      ],
      rows: [
        [
          "15 January",
          "INK2, online",
          "Limited companies whose financial year ended May–June 2026",
        ],
        [
          "18 January",
          "Employer return for December 2026, monthly VAT for November 2026",
          "Employers, monthly VAT",
        ],
        [
          "12 February",
          "Employer return for January, monthly VAT for December 2026, quarterly VAT for October–December 2026",
          "Employers, monthly and quarterly VAT",
        ],
        [
          "26 February",
          "Annual VAT for 2026 with EU trade",
          "Sole traders with EU trade",
        ],
        [
          "12 March",
          "Employer return for February, monthly VAT for January",
          "Employers, monthly VAT",
        ],
        [
          "1 April",
          "INK2, online",
          "Limited companies whose financial year ended July–August 2026",
        ],
        [
          "12 April",
          "Employer return for March, monthly VAT for February",
          "Employers, monthly VAT",
        ],
        [
          "3 May",
          "Income tax return (Inkomstdeklaration 1) with NE-bilaga",
          "Sole traders without an agent extension",
        ],
        [
          "12 May",
          "Employer return for April, monthly VAT for March, quarterly VAT for January–March, annual VAT for 2026",
          "Employers, monthly and quarterly VAT, sole traders with annual VAT",
        ],
        [
          "14 June",
          "Employer return for May, monthly VAT for April",
          "Employers, monthly VAT",
        ],
        [
          "15 June",
          "Income tax return (Inkomstdeklaration 1) with NE-bilaga",
          "Sole traders with an agent extension (byråanstånd)",
        ],
        [
          "28 June",
          "Annual VAT for 2026",
          "Sole traders with an agent extension",
        ],
        [
          "12 July",
          "Employer return for June, monthly VAT for May",
          "Employers, monthly VAT",
        ],
        [
          "31 July",
          "Annual report to Bolagsverket",
          "Calendar-year limited companies",
        ],
        [
          "2 August",
          "INK2, online",
          "Limited companies whose financial year ended September–December 2026",
        ],
        [
          "17 August",
          "Employer return for July, monthly VAT for June, quarterly VAT for April–June, annual VAT online",
          "Employers, monthly and quarterly VAT, calendar-year limited companies with annual VAT",
        ],
        [
          "13 September",
          "Employer return for August, monthly VAT for July",
          "Employers, monthly VAT",
        ],
        [
          "12 October",
          "Employer return for September, monthly VAT for August",
          "Employers, monthly VAT",
        ],
        [
          "12 November",
          "Employer return for October, monthly VAT for September, quarterly VAT for July–September",
          "Employers, monthly and quarterly VAT",
        ],
        [
          "1 December",
          "INK2, online",
          "Limited companies whose financial year ended January–April 2027",
        ],
        [
          "13 December",
          "Employer return for November, monthly VAT for October",
          "Employers, monthly VAT",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "The monthly VAT, quarterly VAT and employer return dates are worked out from Skatteverket's rules and the weekend rule; Skatteverket has published the other 2027 dates itself. Its Viktiga datum calendar shows what applies to your business.",
    },
    { type: "heading", level: 2, text: "When is the VAT return due in 2027?" },
    {
      type: "paragraph",
      text: "How often you file a [VAT return](service:vat-reporting) depends on your taxable turnover. Up to SEK 1 million the default is annual VAT, and up to SEK 40 million it is quarterly. Above SEK 40 million, monthly VAT is mandatory. You can choose to report more often, but once you switch to a shorter period you can only switch back after 24 months.",
    },
    {
      type: "list",
      items: [
        "Monthly VAT, up to SEK 40 million: the 12th of the second month after the period, the 17th in January and August. VAT for March 2027 is due on 12 May 2027.",
        "Quarterly VAT: 12 February, 12 May, 17 August and 12 November.",
        "Monthly VAT above SEK 40 million: the 26th of the month after the period, the 27th in December.",
        "Annual VAT for sole traders: 12 May 2027 for 2026, 28 June 2027 with an agent extension, and 26 February 2027 with EU trade.",
        "Annual VAT for limited companies without EU trade: depends on when the financial year ends. For calendar year 2026 the deadline is 17 August 2027 online and 12 July 2027 on paper.",
      ],
    },
    {
      type: "heading",
      level: 3,
      text: "EC sales list (periodisk sammanställning) for sales to other EU countries",
    },
    {
      type: "paragraph",
      text: "If you sell goods or services VAT-free to businesses in other EU countries, you also file an EC sales list. It is due by the 25th of the month after the period through the e-service, or the 20th on a paper form. Goods are reported monthly, or quarterly if EU sales of goods stay at or below SEK 500,000. Services are reported quarterly or monthly.",
    },
    {
      type: "heading",
      level: 2,
      text: "When is the employer return due in 2027?",
    },
    {
      type: "paragraph",
      text: "The [employer return](service:payroll) is due by the 12th of the month after the salary was paid. Pay from July is reported by 17 August and pay from December by 17 January. Pay for December 2026 is therefore due on 18 January 2027, since the 17th is a Sunday. A registered employer must file a zero return even in months with no salary. Above SEK 40 million in turnover you file on the 26th but pay on the 12th, the 17th in January. The company's preliminary tax (F-skatt) is due on the same days. Our guide to [paying salaries in Sweden](article:payroll-sweden-employers) covers the payroll side.",
    },
    {
      type: "heading",
      level: 2,
      text: "When is the income tax return due in 2027?",
    },
    {
      type: "paragraph",
      text: "A sole trader files Inkomstdeklaration 1 with the NE-bilaga. The legal date is 2 May, but in 2027 that is a Sunday, so the deadline is 3 May 2027. The same date applies online and on paper. If your accounting firm has an agent extension (byråanstånd) for you, the deadline is 15 June 2027. A limited company files an [INK2 return](service:tax-reporting), and the date depends on when its financial year ends. Filing online gives one extra month, but no agent extension exists for INK2.",
    },
    {
      type: "table",
      caption: "INK2 deadlines by financial year end, filed in 2026–2027",
      head: ["Financial year ends", "On paper", "Online"],
      rows: [
        ["May–June 2026", "15 December 2026", "15 January 2027"],
        ["July–August 2026", "1 March 2027", "1 April 2027"],
        [
          "September–December 2026, including calendar year",
          "1 July 2027",
          "2 August 2027",
        ],
        ["January–April 2027", "1 November 2027", "1 December 2027"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "When must the annual report reach Bolagsverket?",
    },
    {
      type: "paragraph",
      text: "Every limited company must prepare an [annual report (årsredovisning)](service:annual-closing) and file it with Bolagsverket. The annual general meeting must be held within six months of the financial year end, and the report with its adoption certificate (fastställelseintyg) must reach Bolagsverket within seven months. For a calendar-year company and 2026, that means a meeting by 30 June 2027 and filing by 31 July 2027, which is a Saturday. Bolagsverket cannot extend the deadline. A sole trader prepares year-end accounts but files no annual report.",
    },
    { type: "heading", level: 2, text: "How large is the late fee?" },
    {
      type: "table",
      caption:
        "Late fees (förseningsavgift) 2026–2027 under the Tax Procedure Act and the Annual Accounts Act",
      head: ["Return", "First fee", "If it stays late"],
      rows: [
        [
          "VAT return and employer return",
          "SEK 625, SEK 1,250 after a formal order",
          "One fee per occasion even if several returns are late at the same time",
        ],
        ["EC sales list", "SEK 1,250", "–"],
        [
          "Income tax return, sole trader",
          "SEK 1,250",
          "SEK 2,500 in total after three months and SEK 3,750 after five",
        ],
        [
          "INK2, limited company",
          "SEK 6,250",
          "SEK 12,500 in total after three months and SEK 18,750 after five, counted from the paper deadline",
        ],
        [
          "Annual report, private limited company (financial years from 2025)",
          "SEK 7,500 the day after the deadline",
          "Another SEK 7,500 after more than two months and SEK 15,000 after more than four, SEK 30,000 in total",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Skatteverket first sends a proposed decision that you can respond to. Unpaid tax also carries cost interest, 17.5 percent after the due date since 1 December 2024. The rate can change and is not tax-deductible. Limited companies face more: without a complete annual report after 11 months the company risks compulsory liquidation, and after 15 months the board becomes personally liable for its debts.",
    },
    {
      type: "heading",
      level: 2,
      text: "Example: the 2027 tax calendar of a small limited company",
    },
    {
      type: "paragraph",
      text: "A limited company has the calendar year as its financial year, quarterly VAT, one employee on a monthly salary and no EU sales. Everything is filed online. This is its 2027:",
    },
    {
      type: "list",
      items: [
        "18 January: employer return for December 2026",
        "12 February: employer return for January and VAT for October–December 2026",
        "12 March and 12 April: employer returns for February and March",
        "12 May: employer return for April and VAT for January–March",
        "14 June and 12 July: employer returns for May and June",
        "30 June: last day for the annual general meeting",
        "31 July: the 2026 annual report must reach Bolagsverket",
        "2 August: INK2 for the 2026 financial year",
        "17 August: employer return for July and VAT for April–June",
        "13 September and 12 October: employer returns for August and September",
        "12 November: employer return for October and VAT for July–September",
        "13 December: employer return for November",
      ],
    },
    {
      type: "paragraph",
      text: "That makes 12 employer returns + 4 VAT returns + 1 annual report + 1 INK2 = 18 filings. Each VAT return falls on an employer return date, so they land on 12 + 2 = 14 dates. If it misses 12 May, the fee is SEK 625, not 2 × 625 = SEK 1,250, because only one fee is charged per occasion. If both the annual report and the INK2 are late, the fees add up to 7,500 + 6,250 = SEK 13,750. [Bookkeeping that is up to date](article:bookkeeping-records-sweden) every month makes the dates much easier to meet.",
    },
    { type: "heading", level: 2, text: "Help keeping to the dates" },
    {
      type: "paragraph",
      text: "Economy Codes is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud and clients across Sweden. We can help with VAT, payroll, tax returns and year-end accounts, and set up a calendar for your business. [Contact us](contact:tax-reporting) and we will go through the dates that apply to you.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "في 2027 تقدّم معظم الشركات إقرار ضريبة القيمة المضافة (momsdeklaration) وإقرار صاحب العمل (AGI) حتى يوم 12 من الشهر، و17 في يناير وأغسطس، وعند العطلة يسري يوم العمل التالي. تقدّم الشركة المحدودة (aktiebolag, AB) ذات السنة الميلادية إقرار INK2 إلكترونيًا حتى 2 أغسطس 2027، والتقرير السنوي حتى 31 يوليو 2027. وتقدّم الشركة الفردية إقرارها حتى 3 مايو 2027. ورسوم التأخير تبدأ من 625 كرونة.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما مواعيد الضرائب للشركات في السويد 2027؟",
    },
    {
      type: "paragraph",
      text: "يعرض الجدول أكثر المواعيد شيوعًا للشركات التي لا يتجاوز وعاء ضريبة القيمة المضافة (moms) لديها 40 مليون كرونة. يجب أن تصل الضريبة ورسوم صاحب العمل (arbetsgivaravgifter) والضريبة المقتطعة إلى الحساب الضريبي في اليوم نفسه الذي يُستحق فيه الإقرار. وإذا صادف الموعد يوم سبت أو أحد أو عطلة رسمية فيسري يوم العمل التالي، وقد احتسبنا ذلك في الجدول.",
    },
    {
      type: "table",
      caption:
        "مواعيد الإقرارات في 2027 للشركات التي لا يتجاوز وعاؤها الضريبي 40 مليون كرونة",
      head: ["التاريخ في 2027", "ما يجب تقديمه ودفعه", "على من ينطبق"],
      rows: [
        [
          "15 يناير",
          "إقرار INK2 إلكترونيًا",
          "الشركات المحدودة التي انتهت سنتها المالية في مايو–يونيو 2026",
        ],
        [
          "18 يناير",
          "إقرار صاحب العمل عن ديسمبر 2026، والضريبة الشهرية عن نوفمبر 2026",
          "أصحاب العمل، الإقرار الشهري",
        ],
        [
          "12 فبراير",
          "إقرار صاحب العمل عن يناير، والضريبة الشهرية عن ديسمبر 2026، والفصلية عن أكتوبر–ديسمبر 2026",
          "أصحاب العمل، الإقرار الشهري والفصلي",
        ],
        [
          "26 فبراير",
          "الضريبة السنوية عن 2026 مع تجارة داخل الاتحاد الأوروبي",
          "الشركة الفردية التي لها تجارة أوروبية",
        ],
        [
          "12 مارس",
          "إقرار صاحب العمل عن فبراير، والضريبة الشهرية عن يناير",
          "أصحاب العمل، الإقرار الشهري",
        ],
        [
          "1 أبريل",
          "إقرار INK2 إلكترونيًا",
          "الشركات المحدودة التي انتهت سنتها المالية في يوليو–أغسطس 2026",
        ],
        [
          "12 أبريل",
          "إقرار صاحب العمل عن مارس، والضريبة الشهرية عن فبراير",
          "أصحاب العمل، الإقرار الشهري",
        ],
        [
          "3 مايو",
          "الإقرار الضريبي (Inkomstdeklaration 1) مع ملحق NE (NE-bilaga)",
          "الشركة الفردية دون مهلة المكتب",
        ],
        [
          "12 مايو",
          "إقرار صاحب العمل عن أبريل، والضريبة الشهرية عن مارس، والفصلية عن يناير–مارس، والسنوية عن 2026",
          "أصحاب العمل، الإقرار الشهري والفصلي، والشركة الفردية ذات الإقرار السنوي",
        ],
        [
          "14 يونيو",
          "إقرار صاحب العمل عن مايو، والضريبة الشهرية عن أبريل",
          "أصحاب العمل، الإقرار الشهري",
        ],
        [
          "15 يونيو",
          "الإقرار الضريبي (Inkomstdeklaration 1) مع ملحق NE",
          "الشركة الفردية بمهلة المكتب (byråanstånd)",
        ],
        ["28 يونيو", "الضريبة السنوية عن 2026", "الشركة الفردية بمهلة المكتب"],
        [
          "12 يوليو",
          "إقرار صاحب العمل عن يونيو، والضريبة الشهرية عن مايو",
          "أصحاب العمل، الإقرار الشهري",
        ],
        [
          "31 يوليو",
          "التقرير السنوي (årsredovisning) إلى هيئة تسجيل الشركات (Bolagsverket)",
          "الشركات المحدودة ذات السنة الميلادية",
        ],
        [
          "2 أغسطس",
          "إقرار INK2 إلكترونيًا",
          "الشركات المحدودة التي انتهت سنتها المالية في سبتمبر–ديسمبر 2026",
        ],
        [
          "17 أغسطس",
          "إقرار صاحب العمل عن يوليو، والضريبة الشهرية عن يونيو، والفصلية عن أبريل–يونيو، والسنوية إلكترونيًا",
          "أصحاب العمل، الإقرار الشهري والفصلي، والشركة المحدودة ذات الإقرار السنوي والسنة الميلادية",
        ],
        [
          "13 سبتمبر",
          "إقرار صاحب العمل عن أغسطس، والضريبة الشهرية عن يوليو",
          "أصحاب العمل، الإقرار الشهري",
        ],
        [
          "12 أكتوبر",
          "إقرار صاحب العمل عن سبتمبر، والضريبة الشهرية عن أغسطس",
          "أصحاب العمل، الإقرار الشهري",
        ],
        [
          "12 نوفمبر",
          "إقرار صاحب العمل عن أكتوبر، والضريبة الشهرية عن سبتمبر، والفصلية عن يوليو–سبتمبر",
          "أصحاب العمل، الإقرار الشهري والفصلي",
        ],
        [
          "1 ديسمبر",
          "إقرار INK2 إلكترونيًا",
          "الشركات المحدودة التي انتهت سنتها المالية في يناير–أبريل 2027",
        ],
        [
          "13 ديسمبر",
          "إقرار صاحب العمل عن نوفمبر، والضريبة الشهرية عن أكتوبر",
          "أصحاب العمل، الإقرار الشهري",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "احتسبنا مواعيد الإقرار الشهري والفصلي وإقرار صاحب العمل من قواعد مصلحة الضرائب (Skatteverket) وقاعدة العطلات، أما بقية المواعيد فنشرتها المصلحة لعام 2027. ويعرض تقويم Viktiga datum لدى المصلحة ما ينطبق على شركتك.",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يُقدَّم إقرار ضريبة القيمة المضافة في 2027؟",
    },
    {
      type: "paragraph",
      text: "يتوقف عدد مرات تقديم [إقرار ضريبة القيمة المضافة](service:vat-reporting) على حجم الوعاء الضريبي. حتى مليون كرونة تكون القاعدة إقرارًا سنويًا، وحتى 40 مليون كرونة إقرارًا فصليًا. وفوق 40 مليون كرونة يكون الإقرار الشهري إلزاميًا. يمكنك اختيار التقديم بوتيرة أكثر، لكن إذا انتقلت إلى فترة أقصر فلا يمكنك العودة إلا بعد 24 شهرًا.",
    },
    {
      type: "list",
      items: [
        "الإقرار الشهري حتى 40 مليون كرونة: يوم 12 من الشهر الثاني بعد الفترة، ويوم 17 في يناير وأغسطس. ضريبة مارس 2027 تُقدَّم حتى 12 مايو 2027.",
        "الإقرار الفصلي: 12 فبراير و12 مايو و17 أغسطس و12 نوفمبر.",
        "الإقرار الشهري فوق 40 مليون كرونة: يوم 26 من الشهر التالي للفترة، ويوم 27 في ديسمبر.",
        "الإقرار السنوي للشركة الفردية: 12 مايو 2027 عن عام 2026، و28 يونيو 2027 بمهلة المكتب، و26 فبراير 2027 مع تجارة أوروبية.",
        "الإقرار السنوي للشركة المحدودة دون تجارة أوروبية: يتوقف على نهاية السنة المالية. للسنة الميلادية 2026 يكون الموعد 17 أغسطس 2027 إلكترونيًا و12 يوليو 2027 ورقيًا.",
      ],
    },
    {
      type: "heading",
      level: 3,
      text: "البيان الدوري (periodisk sammanställning) للمبيعات إلى دول الاتحاد الأوروبي",
    },
    {
      type: "paragraph",
      text: "إذا كنت تبيع سلعًا أو خدمات معفاة من الضريبة لشركات في دول أوروبية أخرى، فعليك تقديم بيان دوري أيضًا. يُقدَّم حتى يوم 25 من الشهر التالي للفترة عبر الخدمة الإلكترونية، أو يوم 20 على النموذج الورقي. تُقدَّم السلع شهريًا، أو فصليًا إذا لم تتجاوز مبيعات السلع الأوروبية 500 000 كرونة. وتُقدَّم الخدمات فصليًا أو شهريًا.",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يُقدَّم إقرار صاحب العمل في 2027؟",
    },
    {
      type: "paragraph",
      text: "يُقدَّم [إقرار صاحب العمل](service:payroll) حتى يوم 12 من الشهر التالي لصرف الراتب. رواتب يوليو تُقدَّم حتى 17 أغسطس، ورواتب ديسمبر حتى 17 يناير. لذلك تُقدَّم رواتب ديسمبر 2026 حتى 18 يناير 2027 لأن يوم 17 يوافق الأحد. وعلى صاحب العمل المسجل تقديم إقرار صفري حتى في الأشهر التي لا يصرف فيها رواتب. وفوق 40 مليون كرونة من المبيعات يُقدَّم الإقرار يوم 26 ويُدفع يوم 12، أو 17 في يناير. وتُستحق الضريبة المسبقة للشركة بشهادة الضريبة F (F-skatt) في الأيام نفسها. ولمعرفة المزيد عن الرواتب اقرأ دليلنا حول [دفع الرواتب في السويد](article:payroll-sweden-employers).",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يُقدَّم الإقرار الضريبي في 2027؟",
    },
    {
      type: "paragraph",
      text: "تقدّم الشركة الفردية (enskild firma) الإقرار الضريبي (inkomstdeklaration) على نموذج Inkomstdeklaration 1 مع ملحق NE. الموعد القانوني 2 مايو، لكنه يوافق الأحد في 2027، فيصبح آخر موعد 3 مايو 2027. والموعد نفسه للتقديم الإلكتروني والورقي. وإذا حصل مكتب المحاسبة على مهلة المكتب لك فالموعد 15 يونيو 2027. أما الشركة المحدودة فتقدّم [إقرار الشركات (INK2)](service:tax-reporting)، ويتوقف موعده على نهاية السنة المالية (räkenskapsår). التقديم الإلكتروني يمنح شهرًا إضافيًا، ولا توجد مهلة مكتب لإقرار INK2.",
    },
    {
      type: "table",
      caption:
        "آخر موعد لإقرار INK2 حسب نهاية السنة المالية، للتقديم في 2026–2027",
      head: ["نهاية السنة المالية", "ورقيًا", "إلكترونيًا"],
      rows: [
        ["مايو–يونيو 2026", "15 ديسمبر 2026", "15 يناير 2027"],
        ["يوليو–أغسطس 2026", "1 مارس 2027", "1 أبريل 2027"],
        [
          "سبتمبر–ديسمبر 2026، ومنها السنة الميلادية",
          "1 يوليو 2027",
          "2 أغسطس 2027",
        ],
        ["يناير–أبريل 2027", "1 نوفمبر 2027", "1 ديسمبر 2027"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "متى يجب أن يصل التقرير السنوي إلى Bolagsverket؟",
    },
    {
      type: "paragraph",
      text: "يجب على كل شركة محدودة إعداد [التقرير السنوي](service:annual-closing) وإرساله إلى هيئة تسجيل الشركات. تُعقد الجمعية العامة السنوية خلال ستة أشهر من نهاية السنة المالية، ويجب أن يصل التقرير مع شهادة الاعتماد (fastställelseintyg) خلال سبعة أشهر. للشركة ذات السنة الميلادية 2026 يعني ذلك جمعية عامة حتى 30 يونيو 2027 وتقديم التقرير حتى 31 يوليو 2027، وهو يوم سبت. ولا تستطيع الهيئة تمديد المهلة. أما الشركة الفردية فتعدّ الحسابات الختامية (bokslut) لكنها لا تقدّم تقريرًا سنويًا.",
    },
    { type: "heading", level: 2, text: "كم تبلغ رسوم التأخير؟" },
    {
      type: "table",
      caption:
        "رسوم التأخير (förseningsavgift) في 2026–2027 وفق قانون الإجراءات الضريبية وقانون التقارير السنوية",
      head: ["الإقرار", "الرسم الأول", "إذا استمر التأخير"],
      rows: [
        [
          "إقرار ضريبة القيمة المضافة وإقرار صاحب العمل",
          "625 كرونة، و1 250 كرونة بعد إنذار رسمي",
          "رسم واحد في كل مرة حتى لو تأخرت عدة إقرارات في الوقت نفسه",
        ],
        ["البيان الدوري", "1 250 كرونة", "–"],
        [
          "الإقرار الضريبي للشركة الفردية",
          "1 250 كرونة",
          "مجموع 2 500 كرونة بعد ثلاثة أشهر و3 750 كرونة بعد خمسة",
        ],
        [
          "إقرار INK2 للشركة المحدودة",
          "6 250 كرونة",
          "مجموع 12 500 كرونة بعد ثلاثة أشهر و18 750 كرونة بعد خمسة، محسوبة من الموعد الورقي",
        ],
        [
          "التقرير السنوي لشركة محدودة خاصة (للسنوات المالية من 2025)",
          "7 500 كرونة من اليوم التالي للموعد",
          "7 500 كرونة إضافية بعد أكثر من شهرين و15 000 كرونة بعد أكثر من أربعة، بمجموع 30 000 كرونة",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "ترسل مصلحة الضرائب أولًا مقترح قرار يمكنك الرد عليه. وتُحتسب على الضريبة غير المدفوعة فائدة تبلغ 17,5 بالمئة بعد تاريخ الاستحقاق منذ 1 ديسمبر 2024. وقد تتغير الفائدة ولا يجوز خصمها. وللشركة المحدودة عواقب إضافية: إذا لم يصل تقرير سنوي كامل خلال 11 شهرًا تتعرض الشركة للتصفية الإجبارية، وبعد 15 شهرًا يصبح أعضاء مجلس الإدارة مسؤولين شخصيًا عن ديونها.",
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: التقويم الضريبي لعام 2027 لشركة محدودة صغيرة",
    },
    {
      type: "paragraph",
      text: "شركة محدودة سنتها المالية هي السنة الميلادية، تقدّم إقرار ضريبة القيمة المضافة فصليًا، ولديها موظف واحد براتب شهري ولا مبيعات أوروبية. وكل شيء يُقدَّم إلكترونيًا. هكذا يبدو عامها 2027:",
    },
    {
      type: "list",
      items: [
        "18 يناير: إقرار صاحب العمل عن ديسمبر 2026",
        "12 فبراير: إقرار صاحب العمل عن يناير وضريبة أكتوبر–ديسمبر 2026",
        "12 مارس و12 أبريل: إقرار صاحب العمل عن فبراير ومارس",
        "12 مايو: إقرار صاحب العمل عن أبريل وضريبة يناير–مارس",
        "14 يونيو و12 يوليو: إقرار صاحب العمل عن مايو ويونيو",
        "30 يونيو: آخر موعد للجمعية العامة السنوية",
        "31 يوليو: يجب أن يصل التقرير السنوي لعام 2026 إلى Bolagsverket",
        "2 أغسطس: إقرار INK2 للسنة المالية 2026",
        "17 أغسطس: إقرار صاحب العمل عن يوليو وضريبة أبريل–يونيو",
        "13 سبتمبر و12 أكتوبر: إقرار صاحب العمل عن أغسطس وسبتمبر",
        "12 نوفمبر: إقرار صاحب العمل عن أكتوبر وضريبة يوليو–سبتمبر",
        "13 ديسمبر: إقرار صاحب العمل عن نوفمبر",
      ],
    },
    {
      type: "paragraph",
      text: "المجموع 12 إقرار صاحب عمل + 4 إقرارات ضريبة القيمة المضافة + تقرير سنوي واحد + إقرار INK2 واحد = 18 تقديمًا. وكل إقرار ضريبة قيمة مضافة يقع في يوم إقرار صاحب العمل، فتتوزع على 12 + 2 = 14 موعدًا. إذا فاتها موعد 12 مايو فالرسم 625 كرونة لا 2 × 625 = 1 250 كرونة، لأن الرسم يُفرض مرة واحدة في كل مرة. وإذا تأخر التقرير السنوي وإقرار INK2 معًا فالمجموع 7 500 + 6 250 = 13 750 كرونة. و[مسك الدفاتر (bokföring) أولًا بأول](article:bookkeeping-records-sweden) كل شهر يجعل الالتزام بالمواعيد أسهل بكثير.",
    },
    { type: "heading", level: 2, text: "مساعدتك في الالتزام بالمواعيد" },
    {
      type: "paragraph",
      text: "Economy Codes مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، له مكتبان في ترولهتان وميلرود ويخدم العملاء في كل السويد. يمكننا مساعدتك في ضريبة القيمة المضافة والرواتب والإقرارات والحسابات الختامية، وإعداد تقويم خاص بشركتك. [تواصل معنا](contact:tax-reporting) لنراجع معك المواعيد التي تنطبق عليك.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
