import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "NE-bilagan är den bilaga till Inkomstdeklaration 1 där du som har enskild firma redovisar årets resultat. För inkomstår 2026 ska den vara inne senast 3 maj 2027, eller 15 juni 2027 om en redovisningsbyrå har byråanstånd för dig. Underlaget är ditt årsbokslut eller förenklade årsbokslut. I bilagan justerar du resultatet skattemässigt och gör bland annat ett schablonavdrag för egenavgifter på 25 procent.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad är NE-bilagan och vem ska lämna den?",
    },
    {
      type: "paragraph",
      text: "[NE-bilagan](term:ne-bilaga) ska lämnas av den som har haft en enskild näringsverksamhet under året. Det gäller även om verksamheten har upphört, och då ska alla obeskattade reserver, till exempel periodiseringsfond och expansionsfond, återföras. Bilagan lämnas tillsammans med din privata Inkomstdeklaration 1, och överskottet beskattas hos dig personligen. Ett aktiebolag lämnar i stället en egen deklaration, INK2.",
    },
    {
      type: "paragraph",
      text: "Har du flera verksamheter med separata bokföringar, eller driver du verksamheten tillsammans med någon annan, kan du använda underbilagan NEA (SKV 2164). Står du i begrepp att börja? Läs först guiden om att [starta enskild firma](article:start-sole-trader-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "När ska NE-bilagan lämnas 2027?",
    },
    {
      type: "paragraph",
      text: "Enligt skatteförfarandelagen ska privatpersoner deklarera senast 2 maj året efter inkomståret. 2 maj 2027 är en söndag, så sista dagen för inkomstår 2026 blir 3 maj 2027. Det finns ingen extra tid för att deklarera digitalt. Längre tid får du bara genom eget anstånd eller genom byråanstånd, som en redovisningsbyrå ansöker om för sina kunder.",
    },
    {
      type: "table",
      caption:
        "NE-bilagan för inkomstår 2026: sista dag 2027 och förseningsavgifter",
      head: ["Vad", "Datum eller belopp", "Att tänka på"],
      rows: [
        [
          "Inkomstdeklaration 1 med NE-bilaga",
          "3 maj 2027",
          "Samma dag digitalt och på papper",
        ],
        [
          "Med byråanstånd via redovisningsbyrå",
          "15 juni 2027",
          "Gäller deklarationen med bilagor, digitalt och på papper",
        ],
        [
          "Förseningsavgift efter sista dagen",
          "1 250 kr",
          "Skatteverket skickar först ett förslag till beslut",
        ],
        [
          "Tre månader efter sista dagen",
          "Totalt 2 500 kr",
          "En andra avgift läggs till",
        ],
        [
          "Fem månader efter sista dagen",
          "Totalt 3 750 kr",
          "En tredje avgift läggs till",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Datumen för moms, arbetsgivardeklaration och aktiebolag finns samlade i guiden [deklarationsdatum 2027 för företag](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad behöver du innan du fyller i NE-bilagan?",
    },
    {
      type: "paragraph",
      text: "NE-bilagan bygger på räkenskaperna. Därför behöver [den löpande bokföringen](service:bookkeeping) vara klar och avstämd för hela året, och [bokslutet](service:annual-closing) vara upprättat, innan bilagan fylls i. Det här behöver du ha framme:",
    },
    {
      type: "list",
      items: [
        "Ett årsbokslut, eller ett [förenklat årsbokslut](term:forenklat-arsbokslut) om nettoomsättningen normalt är högst 3 miljoner kronor. Skatteverket har en e-tjänst för förenklat årsbokslut.",
        "Förra årets NE-bilaga, eftersom beloppet i R43 ska föras in i årets R40.",
        "Förra årets slutskattebesked eller specifikationen till årets deklaration, med de egenavgifter som faktiskt påfördes.",
        "Uppgifter om tidigare avsättningar till periodiseringsfond och om en eventuell expansionsfond.",
        "Outnyttjat underskott från föregående år, som står i specifikationen till Inkomstdeklaration 1.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Vilka delar har NE-bilagan?",
    },
    {
      type: "paragraph",
      text: "Bilagan har fyra delar: allmänna uppgifter, balans- och resultaträkning, skattemässiga justeringar och övriga uppgifter. Balans- och resultaträkningen förs över från bokslutet. I de skattemässiga justeringarna blir det bokförda resultatet ett skattemässigt överskott eller underskott. De viktigaste rutorna är:",
    },
    {
      type: "list",
      items: [
        "R12: det bokförda resultatet, överfört från R11.",
        "R13 och R14: kostnader som inte får dras av, till exempel privata utgifter bokförda som kostnad, och intäkter som inte ska tas upp, till exempel skattefri ränta på skattekontot.",
        "R30 och R31: positiv och negativ räntefördelning.",
        "R32 och R34: återföring av och avsättning till periodiseringsfond.",
        "R36 och R37: ökning och minskning av expansionsfond.",
        "R40, R41 och R43: avstämning av förra årets avdrag för egenavgifter och årets schablonavdrag.",
        "R47 eller R48: överskott eller underskott, som vid aktiv näringsverksamhet förs till punkt 10.1 respektive 10.2 i Inkomstdeklaration 1.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Hur fungerar schablonavdraget för egenavgifter?",
    },
    {
      type: "paragraph",
      text: "Som enskild näringsidkare betalar du egenavgifter på överskottet. För 2026 är full egenavgift 28,97 procent om du är född 1959 eller senare och bedriver aktiv näringsverksamhet. Eftersom de verkliga avgifterna inte är kända när du deklarerar, gör du i R43 ett schablonavdrag beräknat på underlaget i R42. Procentsatsen för inkomstår 2026 beror på din situation:",
    },
    {
      type: "list",
      items: [
        "25 procent om du är född 1959 eller senare.",
        "10 procent om du är född 1938–1958, eller har full ålderspension eller sjuk- eller aktivitetsersättning.",
        "Högst 20 procent om du bedriver passiv näringsverksamhet.",
      ],
    },
    {
      type: "paragraph",
      text: "Avdraget stäms av nästa år. I R40 för du in förra årets avdrag från R43, och i R41 drar du av de egenavgifter som faktiskt påfördes enligt slutskattebeskedet. Samma avstämning gör du även året efter att verksamheten har avslutats.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad gäller för periodiseringsfond, expansionsfond och räntefördelning?",
    },
    {
      type: "paragraph",
      text: "Med en periodiseringsfond skjuter du upp skatten på en del av överskottet till ett senare år. Avdraget i R34 är frivilligt och får vara högst 30 procent av underlaget i R33. Avsättningen måste återföras senast sex år efter det år du gjorde den, men du får återföra den tidigare, till exempel ett år med lägre resultat.",
    },
    {
      type: "paragraph",
      text: "En expansionsfond passar när vinst ska stanna kvar i firman. På ökningen betalar du expansionsfondsskatt, 20,6 procent för 2026. Ökningen dras av i R36 och får inte vara större än beloppet i R35. Den räknas fram på hjälpblanketten SKV 2196, samma belopp tas upp vid punkt 12.1 i Inkomstdeklaration 1, och kapitalunderlaget anges under övriga uppgifter.",
    },
    {
      type: "paragraph",
      text: "Räntefördelning flyttar en del av resultatet mellan näringsverksamhet och kapital, utifrån det kapital som finns i firman. Positiv räntefördelning i R30 är frivillig, och samma belopp tas upp som kapitalinkomst vid punkt 11.1. Negativ räntefördelning i R31 är tvingande, och beloppet dras av som kapitalkostnad vid punkt 11.2. Även den räknas fram på SKV 2196.",
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: från bokfört resultat till överskott 2026",
    },
    {
      type: "paragraph",
      text: "Lina driver en konsultfirma som enskild näringsidkare, är född 1985 och bedriver aktiv näringsverksamhet. 2026 är hennes första år, så R40 och R41 är tomma. Omsättningen är under 3 miljoner kronor och hon gör ett förenklat årsbokslut med ett bokfört resultat på 380 000 kronor. I bokföringen ligger en privat telefonräkning på 4 000 kronor som kostnad. Hon har ingen räntefördelning eller expansionsfond. Tabellen visar två val: utan och med periodiseringsfond.",
    },
    {
      type: "table",
      caption:
        "Exempel för inkomstår 2026: enskild firma, aktiv näringsverksamhet, född 1959 eller senare",
      head: [
        "Ruta i NE-bilagan",
        "Utan periodiseringsfond",
        "Med periodiseringsfond",
      ],
      rows: [
        ["R12 Bokfört resultat", "380 000 kr", "380 000 kr"],
        ["R13 Privat utgift bokförd som kostnad", "+ 4 000 kr", "+ 4 000 kr"],
        ["R33 Underlag för periodiseringsfond", "384 000 kr", "384 000 kr"],
        ["R34 Avsättning, 30 procent av R33", "0 kr", "− 115 200 kr"],
        ["R42 Underlag för årets avdrag", "384 000 kr", "268 800 kr"],
        ["R43 Schablonavdrag, 25 procent av R42", "− 96 000 kr", "− 67 200 kr"],
        ["R47 Överskott till punkt 10.1", "288 000 kr", "201 600 kr"],
      ],
    },
    {
      type: "paragraph",
      text: "Utan periodiseringsfond: 380 000 + 4 000 = 384 000 kronor. Schablonavdraget blir 384 000 × 25 % = 96 000 kronor, och överskottet 384 000 − 96 000 = 288 000 kronor. Med periodiseringsfond sätter hon av 384 000 × 30 % = 115 200 kronor. Underlaget blir 384 000 − 115 200 = 268 800 kronor, avdraget 268 800 × 25 % = 67 200 kronor och överskottet 268 800 − 67 200 = 201 600 kronor. Fonden på 115 200 kronor ska återföras senast inkomstår 2032. I nästa års NE-bilaga för hon in avdraget från R43 i R40 och de påförda egenavgifterna i R41.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vilka misstag är vanligast i NE-bilagan?",
    },
    {
      type: "list",
      items: [
        "Att glömma avstämningen i R40 och R41, så att förra årets schablonavdrag aldrig ersätts av de verkliga egenavgifterna.",
        "Att privata utgifter ligger kvar som kostnad i bokföringen utan att läggas tillbaka i R13.",
        "Att göra positiv räntefördelning eller öka expansionsfonden utan att ta upp samma belopp vid punkt 11.1 eller 12.1 i Inkomstdeklaration 1.",
        "Att missa att en periodiseringsfond ska återföras senast sex år efter avsättningsåret.",
        "Att använda förenklat årsbokslut fast nettoomsättningen normalt är över 3 miljoner kronor.",
        "Att inte lämna NE-bilaga för det år verksamheten upphörde, eller att lämna den efter 3 maj 2027 utan byråanstånd.",
      ],
    },
    { type: "heading", level: 2, text: "Hur vi kan hjälpa till" },
    {
      type: "paragraph",
      text: "Economy Codes är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud och kunder i hela Sverige. Vi kan hjälpa dig med bokslutet och med [NE-bilagan och deklarationen](service:tax-reporting), på svenska, engelska eller arabiska. [Kontakta oss](contact:tax-reporting) så går vi igenom din firma inför deklarationen.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "The NE-bilaga is the attachment to Inkomstdeklaration 1 where a sole trader (enskild firma) reports the year's business result. For income year 2026 it is due by 3 May 2027, or 15 June 2027 if an accounting firm holds an extension (byråanstånd) for you. It is based on your year-end accounts, and on it you adjust the result for tax, including a 25 percent standard deduction for self-employment contributions.",
    },
    {
      type: "heading",
      level: 2,
      text: "What is the NE-bilaga and who has to file it?",
    },
    {
      type: "paragraph",
      text: "You must file the [NE-bilaga](term:ne-bilaga) if you ran a sole proprietorship (enskild näringsverksamhet) at any point during the year. That applies even if the business has closed, in which case all untaxed reserves, such as a tax allocation reserve (periodiseringsfond) and an expansion fund (expansionsfond), must be reversed. The form goes in with your personal Inkomstdeklaration 1, and the surplus is taxed in your own name. A limited company files its own return instead, the INK2.",
    },
    {
      type: "paragraph",
      text: "If you run several businesses with separate books, or run a business together with someone else, you can use the supplementary form NEA (SKV 2164). Not registered yet? Start with our guide to [starting a sole trader business in Sweden](article:start-sole-trader-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "When is the NE-bilaga due in 2027?",
    },
    {
      type: "paragraph",
      text: "Under the Tax Procedures Act, individuals file by 2 May of the year after the income year. In 2027, 2 May is a Sunday, so the deadline for income year 2026 is 3 May 2027. Filing online gives no extra time. You only get longer through a personal extension or through byråanstånd, which an accounting firm applies for on behalf of its clients.",
    },
    {
      type: "table",
      caption:
        "The NE-bilaga for income year 2026: 2027 deadlines and late-filing fees",
      head: ["What", "Date or amount", "Good to know"],
      rows: [
        [
          "Inkomstdeklaration 1 with the NE-bilaga",
          "3 May 2027",
          "Same date online and on paper",
        ],
        [
          "With byråanstånd through an accounting firm",
          "15 June 2027",
          "Covers the return with its attachments, online and on paper",
        ],
        [
          "Late-filing fee after the deadline",
          "SEK 1,250",
          "Skatteverket first sends a proposed decision",
        ],
        [
          "Three months after the deadline",
          "SEK 2,500 in total",
          "A second fee is added",
        ],
        [
          "Five months after the deadline",
          "SEK 3,750 in total",
          "A third fee is added",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "The VAT, employer and limited-company dates are collected in our guide to [Sweden's business tax deadlines for 2027](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "What do you need before filling in the NE-bilaga?",
    },
    {
      type: "paragraph",
      text: "The NE-bilaga is built on your accounts. Your [bookkeeping](service:bookkeeping) needs to be complete and reconciled for the whole year, and your [year-end accounts](service:annual-closing) prepared, before you start. Have these ready:",
    },
    {
      type: "list",
      items: [
        "Year-end accounts (årsbokslut), or [simplified year-end accounts](term:forenklat-arsbokslut) if your net turnover is normally at most SEK 3 million. Skatteverket offers an e-service for the simplified version.",
        "Last year's NE-bilaga, because the amount in box R43 goes into this year's R40.",
        "Last year's final tax statement (slutskattebesked) or the specification sent with this year's return, showing the self-employment contributions actually charged.",
        "Details of earlier allocations to a periodiseringsfond and of any expansionsfond.",
        "Any unused deficit from earlier years, shown in the specification to Inkomstdeklaration 1.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "What are the parts of the NE-bilaga?",
    },
    {
      type: "paragraph",
      text: "The form has four parts: general details, balance sheet and income statement, tax adjustments, and other details. The balance sheet and income statement are copied from your year-end accounts. The tax adjustments turn the book result into a taxable surplus or deficit. The boxes that matter most:",
    },
    {
      type: "list",
      items: [
        "R12: the book result, carried over from R11.",
        "R13 and R14: costs that are not deductible, such as private expenses booked as costs, and income that is not taxable, such as tax-free interest on the tax account.",
        "R30 and R31: positive and negative interest allocation (räntefördelning).",
        "R32 and R34: reversal of and allocation to a periodiseringsfond.",
        "R36 and R37: increase and decrease of an expansionsfond.",
        "R40, R41 and R43: reconciling last year's deduction for self-employment contributions and making this year's standard deduction.",
        "R47 or R48: the surplus or deficit, which for an active business goes to item 10.1 or 10.2 of Inkomstdeklaration 1.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "How does the standard deduction for self-employment contributions work?",
    },
    {
      type: "paragraph",
      text: "As a sole trader you pay self-employment contributions (egenavgifter) on your surplus. For 2026 the full rate is 28.97 percent if you were born in 1959 or later and run an active business. Because the actual charge is not known when you file, you make a standard deduction (schablonavdrag) in R43, calculated on the base in R42. The rate for income year 2026 depends on your situation:",
    },
    {
      type: "list",
      items: [
        "25 percent if you were born in 1959 or later.",
        "10 percent if you were born 1938–1958, or receive a full retirement pension or sickness or activity compensation.",
        "At most 20 percent for a passive business.",
      ],
    },
    {
      type: "paragraph",
      text: "The deduction is reconciled the following year. In R40 you enter last year's deduction from R43, and in R41 you deduct the contributions actually charged according to your final tax statement. You also do this reconciliation in the year after the business closes.",
    },
    {
      type: "heading",
      level: 2,
      text: "How do the tax allocation reserve, expansion fund and interest allocation work?",
    },
    {
      type: "paragraph",
      text: "A periodiseringsfond lets you defer tax on part of the surplus to a later year. The deduction in R34 is voluntary and may be at most 30 percent of the base in R33. Each allocation must be reversed no later than six years after the year you made it, though you can reverse it earlier, for example in a weaker year.",
    },
    {
      type: "paragraph",
      text: "An expansionsfond suits profit that stays in the business. On the increase you pay expansion fund tax, 20.6 percent for 2026. The increase is deducted in R36 and may not exceed the amount in R35. It is calculated on the worksheet SKV 2196, the same amount is reported at item 12.1 of Inkomstdeklaration 1, and the capital base is given under other details.",
    },
    {
      type: "paragraph",
      text: "Interest allocation (räntefördelning) moves part of the result between business income and capital income, based on the capital in the business. Positive allocation in R30 is voluntary, and the same amount is reported as capital income at item 11.1. Negative allocation in R31 is mandatory, and the amount is deducted as a capital cost at item 11.2. It is also calculated on SKV 2196.",
    },
    {
      type: "heading",
      level: 2,
      text: "Example: from book result to taxable surplus in 2026",
    },
    {
      type: "paragraph",
      text: "Lina runs a consulting business as a sole trader, was born in 1985 and is actively involved. 2026 is her first year, so R40 and R41 are empty. Her turnover is below SEK 3 million and she prepares simplified year-end accounts showing a book result of SEK 380,000. A private phone bill of SEK 4,000 was booked as a cost. She has no interest allocation and no expansion fund. The table compares two choices: without and with a periodiseringsfond.",
    },
    {
      type: "table",
      caption:
        "Example for income year 2026: sole trader, active business, born 1959 or later",
      head: [
        "Box on the NE-bilaga",
        "Without periodiseringsfond",
        "With periodiseringsfond",
      ],
      rows: [
        ["R12 Book result", "SEK 380,000", "SEK 380,000"],
        ["R13 Private expense booked as a cost", "+ SEK 4,000", "+ SEK 4,000"],
        ["R33 Base for periodiseringsfond", "SEK 384,000", "SEK 384,000"],
        ["R34 Allocation, 30 percent of R33", "SEK 0", "− SEK 115,200"],
        ["R42 Base for this year's deduction", "SEK 384,000", "SEK 268,800"],
        [
          "R43 Standard deduction, 25 percent of R42",
          "− SEK 96,000",
          "− SEK 67,200",
        ],
        ["R47 Surplus to item 10.1", "SEK 288,000", "SEK 201,600"],
      ],
    },
    {
      type: "paragraph",
      text: "Without a reserve: 380,000 + 4,000 = SEK 384,000. The standard deduction is 384,000 × 25% = SEK 96,000, leaving a surplus of 384,000 − 96,000 = SEK 288,000. With a reserve she allocates 384,000 × 30% = SEK 115,200. The base becomes 384,000 − 115,200 = SEK 268,800, the deduction 268,800 × 25% = SEK 67,200 and the surplus 268,800 − 67,200 = SEK 201,600. The SEK 115,200 reserve must be reversed by income year 2032 at the latest. On next year's NE-bilaga she enters the R43 deduction in R40 and the contributions charged in R41.",
    },
    {
      type: "heading",
      level: 2,
      text: "What are the most common NE-bilaga mistakes?",
    },
    {
      type: "list",
      items: [
        "Forgetting the reconciliation in R40 and R41, so last year's standard deduction is never replaced by the actual contributions.",
        "Leaving private expenses booked as business costs without adding them back in R13.",
        "Making a positive interest allocation or increasing the expansion fund without reporting the same amount at item 11.1 or 12.1 of Inkomstdeklaration 1.",
        "Missing that a periodiseringsfond must be reversed within six years of the allocation year.",
        "Using simplified year-end accounts when net turnover is normally above SEK 3 million.",
        "Not filing an NE-bilaga for the year the business closed, or filing after 3 May 2027 without byråanstånd.",
      ],
    },
    { type: "heading", level: 2, text: "How we can help" },
    {
      type: "paragraph",
      text: "Economy Codes is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud and clients across Sweden. We can help with your year-end accounts and with [the NE-bilaga and your tax return](service:tax-reporting), in English, Swedish or Arabic. [Contact us](contact:tax-reporting) and we will go through your business before the return is due.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "ملحق NE (NE-bilaga) هو الملحق الذي يرفقه صاحب الشركة الفردية (enskild firma) بإقراره الضريبي (Inkomstdeklaration 1) ليصرّح بنتيجة نشاطه خلال السنة. عن سنة الدخل 2026 يجب تقديمه حتى 3 مايو 2027، أو حتى 15 يونيو 2027 إذا كان لمكتب المحاسبة مهلة (byråanstånd) لك. ويُبنى على الحسابات الختامية، وفيه تُعدَّل النتيجة ضريبيًا، ومن ذلك خصم تقديري للرسوم الاجتماعية الذاتية بنسبة 25 بالمئة.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما ملحق NE ومن يجب أن يقدّمه؟",
    },
    {
      type: "paragraph",
      text: "يقدّم [ملحق NE](term:ne-bilaga) كل من مارس نشاطًا تجاريًا فرديًا خلال السنة، حتى لو توقف النشاط. وفي هذه الحالة يجب إعادة كل الاحتياطيات غير الخاضعة للضريبة، مثل صندوق التأجيل الضريبي (periodiseringsfond) وصندوق التوسع (expansionsfond)، إلى الدخل الخاضع للضريبة. ويُرفق الملحق بإقرارك الشخصي، وتُفرض الضريبة على الفائض باسمك أنت. أما الشركة المحدودة (aktiebolag, AB) فتقدّم إقرارها الخاص، إقرار الشركات (INK2).",
    },
    {
      type: "paragraph",
      text: "إذا كانت لديك عدة أنشطة بدفاتر منفصلة، أو تمارس النشاط مع شخص آخر، يمكنك استخدام الملحق الفرعي NEA (SKV 2164). وإن لم تسجّل شركتك بعد فابدأ بدليل [تأسيس شركة فردية في السويد](article:start-sole-trader-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يجب تقديم ملحق NE في 2027؟",
    },
    {
      type: "paragraph",
      text: "ينص قانون الإجراءات الضريبية على أن يقدّم الأفراد إقرارهم حتى 2 مايو من السنة التالية لسنة الدخل. ويصادف 2 مايو 2027 يوم أحد، فيصبح آخر موعد لسنة الدخل 2026 هو 3 مايو 2027. ولا يمنح التقديم الإلكتروني وقتًا إضافيًا. ولا تحصل على وقت أطول إلا بمهلة شخصية أو بمهلة المكتب التي يطلبها مكتب المحاسبة (redovisningsbyrå) لعملائه.",
    },
    {
      type: "table",
      caption: "ملحق NE لسنة الدخل 2026: مواعيد 2027 ورسوم التأخير",
      head: ["البند", "التاريخ أو المبلغ", "ملاحظة"],
      rows: [
        [
          "الإقرار الضريبي (Inkomstdeklaration 1) مع ملحق NE",
          "3 مايو 2027",
          "الموعد نفسه للتقديم الإلكتروني والورقي",
        ],
        [
          "مع مهلة المكتب (byråanstånd)",
          "15 يونيو 2027",
          "تشمل الإقرار مع ملاحقه، إلكترونيًا وورقيًا",
        ],
        [
          "رسوم التأخير (förseningsavgift) بعد الموعد",
          "1 250 كرونة",
          "ترسل مصلحة الضرائب (Skatteverket) أولًا مقترح قرار",
        ],
        ["بعد ثلاثة أشهر من الموعد", "المجموع 2 500 كرونة", "يُضاف رسم ثانٍ"],
        ["بعد خمسة أشهر من الموعد", "المجموع 3 750 كرونة", "يُضاف رسم ثالث"],
      ],
    },
    {
      type: "paragraph",
      text: "تجد مواعيد ضريبة القيمة المضافة وإقرار صاحب العمل والشركات المحدودة مجمّعة في دليل [مواعيد الضرائب للشركات في السويد 2027](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "ماذا تحتاج قبل أن تملأ ملحق NE؟",
    },
    {
      type: "paragraph",
      text: "يُبنى ملحق NE على حساباتك. لذلك يجب أن يكون [مسك الدفاتر (bokföring)](service:bookkeeping) مكتملًا ومطابَقًا للسنة كلها، وأن تكون [الحسابات الختامية (bokslut)](service:annual-closing) جاهزة قبل البدء. جهّز ما يلي:",
    },
    {
      type: "list",
      items: [
        "الحسابات الختامية (årsbokslut)، أو [الحسابات الختامية المبسطة (förenklat årsbokslut)](term:forenklat-arsbokslut) إذا كان صافي المبيعات عادةً لا يتجاوز 3 ملايين كرونة. ولدى مصلحة الضرائب خدمة إلكترونية للصيغة المبسطة.",
        "ملحق NE للسنة الماضية، لأن مبلغ الخانة R43 يُنقل إلى خانة R40 هذه السنة.",
        "قرار الضريبة النهائية (slutskattebesked) للسنة الماضية أو البيان المرفق بإقرار هذه السنة، وفيه الرسوم الاجتماعية الذاتية المفروضة فعلًا.",
        "معلومات عن المبالغ السابقة في صندوق التأجيل الضريبي وعن صندوق التوسع إن وُجد.",
        "أي خسارة غير مستخدمة من السنوات السابقة، وهي مذكورة في البيان المرفق بالإقرار.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "ما أقسام ملحق NE؟",
    },
    {
      type: "paragraph",
      text: "للملحق أربعة أقسام: معلومات عامة، والميزانية وقائمة الدخل، والتعديلات الضريبية، ومعلومات أخرى. تُنقل الميزانية وقائمة الدخل من الحسابات الختامية. وفي التعديلات الضريبية تتحول النتيجة المحاسبية إلى فائض أو عجز ضريبي. أهم الخانات:",
    },
    {
      type: "list",
      items: [
        "R12: النتيجة المحاسبية المنقولة من R11.",
        "R13 وR14: التكاليف غير القابلة للخصم، مثل المصروفات الخاصة المسجلة كتكاليف، والإيرادات غير الخاضعة للضريبة، مثل الفائدة المعفاة على الحساب الضريبي.",
        "R30 وR31: توزيع الفائدة (räntefördelning) الموجب والسالب.",
        "R32 وR34: إعادة صندوق التأجيل الضريبي والتخصيص له.",
        "R36 وR37: زيادة صندوق التوسع وتخفيضه.",
        "R40 وR41 وR43: مطابقة خصم الرسوم الاجتماعية الذاتية للسنة الماضية والخصم التقديري لهذه السنة.",
        "R47 أو R48: الفائض أو العجز، ويُنقل في النشاط الفعلي إلى البند 10.1 أو 10.2 في الإقرار الضريبي.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "كيف يعمل الخصم التقديري للرسوم الاجتماعية الذاتية؟",
    },
    {
      type: "paragraph",
      text: "يدفع صاحب الشركة الفردية رسومًا اجتماعية ذاتية (egenavgifter) على الفائض. في 2026 تبلغ الرسوم الكاملة 28,97 بالمئة لمن وُلد في 1959 أو بعده ويمارس نشاطًا فعليًا. ولأن الرسوم الفعلية لا تكون معروفة وقت تقديم الإقرار، تُجري في R43 خصمًا تقديريًا (schablonavdrag) يُحسب على الأساس في R42. وتعتمد النسبة لسنة الدخل 2026 على وضعك:",
    },
    {
      type: "list",
      items: [
        "25 بالمئة لمن وُلد في 1959 أو بعده.",
        "10 بالمئة لمن وُلد بين 1938 و1958، أو يتقاضى معاشًا تقاعديًا كاملًا أو تعويض مرض أو نشاط.",
        "20 بالمئة كحد أقصى للنشاط غير الفعلي (passiv näringsverksamhet).",
      ],
    },
    {
      type: "paragraph",
      text: "يُطابَق الخصم في السنة التالية. في R40 تُدخل خصم السنة الماضية من R43، وفي R41 تخصم الرسوم المفروضة فعلًا حسب قرار الضريبة النهائية. وتُجري المطابقة نفسها أيضًا في السنة التالية لإغلاق النشاط.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما قواعد صندوق التأجيل الضريبي وصندوق التوسع وتوزيع الفائدة؟",
    },
    {
      type: "paragraph",
      text: "يتيح صندوق التأجيل الضريبي (periodiseringsfond) تأجيل الضريبة على جزء من الفائض إلى سنة لاحقة. الخصم في R34 اختياري ولا يتجاوز 30 بالمئة من الأساس في R33. ويجب إعادة كل مبلغ مخصص في موعد أقصاه ست سنوات بعد سنة التخصيص، ويجوز إعادته قبل ذلك، مثلًا في سنة أضعف.",
    },
    {
      type: "paragraph",
      text: "يناسب صندوق التوسع (expansionsfond) الأرباح التي تبقى في النشاط. وتدفع على الزيادة ضريبة صندوق التوسع، وهي 20,6 بالمئة في 2026. تُخصم الزيادة في R36 ولا يجوز أن تتجاوز المبلغ في R35. وتُحسب على النموذج المساعد SKV 2196، ويُصرَّح بالمبلغ نفسه في البند 12.1 من الإقرار الضريبي، ويُذكر أساس رأس المال في قسم المعلومات الأخرى.",
    },
    {
      type: "paragraph",
      text: "ينقل توزيع الفائدة (räntefördelning) جزءًا من النتيجة بين دخل النشاط ودخل رأس المال بحسب رأس المال الموجود في النشاط. التوزيع الموجب في R30 اختياري، ويُصرَّح بالمبلغ نفسه دخلًا رأسماليًا في البند 11.1. والتوزيع السالب في R31 إلزامي، ويُخصم المبلغ تكلفةً رأسمالية في البند 11.2. ويُحسب هو أيضًا على SKV 2196.",
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: من النتيجة المحاسبية إلى الفائض الخاضع للضريبة في 2026",
    },
    {
      type: "paragraph",
      text: "تدير لينا نشاطًا استشاريًا كشركة فردية، وهي من مواليد 1985 وتمارس نشاطًا فعليًا. سنة 2026 هي سنتها الأولى، لذا تبقى R40 وR41 فارغتين. مبيعاتها أقل من 3 ملايين كرونة، وتعدّ حسابات ختامية مبسطة بنتيجة محاسبية قدرها 380 000 كرونة. وقد سُجلت فاتورة هاتف خاصة بمبلغ 4 000 كرونة كتكلفة. ولا يوجد لديها توزيع فائدة ولا صندوق توسع. يقارن الجدول بين خيارين: بدون صندوق تأجيل ومعه.",
    },
    {
      type: "table",
      caption:
        "مثال لسنة الدخل 2026: شركة فردية، نشاط فعلي، مواليد 1959 أو بعدها",
      head: ["الخانة في ملحق NE", "بدون صندوق تأجيل", "مع صندوق تأجيل"],
      rows: [
        ["R12 النتيجة المحاسبية", "380 000 كرونة", "380 000 كرونة"],
        ["R13 مصروف خاص سُجل كتكلفة", "+ 4 000 كرونة", "+ 4 000 كرونة"],
        ["R33 أساس صندوق التأجيل", "384 000 كرونة", "384 000 كرونة"],
        ["R34 التخصيص، 30 بالمئة من R33", "0 كرونة", "− 115 200 كرونة"],
        ["R42 أساس خصم هذه السنة", "384 000 كرونة", "268 800 كرونة"],
        [
          "R43 الخصم التقديري، 25 بالمئة من R42",
          "− 96 000 كرونة",
          "− 67 200 كرونة",
        ],
        ["R47 الفائض إلى البند 10.1", "288 000 كرونة", "201 600 كرونة"],
      ],
    },
    {
      type: "paragraph",
      text: "بدون صندوق: 380 000 + 4 000 = 384 000 كرونة. والخصم التقديري 384 000 × 25% = 96 000 كرونة، فيبقى فائض قدره 384 000 − 96 000 = 288 000 كرونة. ومع الصندوق تخصص 384 000 × 30% = 115 200 كرونة. فيصبح الأساس 384 000 − 115 200 = 268 800 كرونة، والخصم 268 800 × 25% = 67 200 كرونة، والفائض 268 800 − 67 200 = 201 600 كرونة. ويجب إعادة مبلغ الصندوق 115 200 كرونة في سنة الدخل 2032 على الأكثر. وفي ملحق NE للسنة التالية تُدخل خصم R43 في R40 والرسوم المفروضة في R41.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما الأخطاء الأكثر شيوعًا في ملحق NE؟",
    },
    {
      type: "list",
      items: [
        "نسيان المطابقة في R40 وR41، فلا يُستبدل الخصم التقديري للسنة الماضية بالرسوم الفعلية أبدًا.",
        "بقاء مصروفات خاصة مسجلة كتكاليف دون إعادتها في R13.",
        "إجراء توزيع فائدة موجب أو زيادة صندوق التوسع دون التصريح بالمبلغ نفسه في البند 11.1 أو 12.1 من الإقرار الضريبي.",
        "نسيان أن صندوق التأجيل يجب إعادته خلال ست سنوات من سنة التخصيص.",
        "استخدام الحسابات الختامية المبسطة مع أن صافي المبيعات يتجاوز عادةً 3 ملايين كرونة.",
        "عدم تقديم ملحق NE عن سنة إغلاق النشاط، أو تقديمه بعد 3 مايو 2027 دون مهلة المكتب.",
      ],
    },
    { type: "heading", level: 2, text: "كيف يمكننا مساعدتك" },
    {
      type: "paragraph",
      text: "Economy Codes مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، له مكتبان في ترولهتان وميلرود ويخدم العملاء في كل السويد. يمكننا مساعدتك في الحسابات الختامية وفي [ملحق NE والإقرار الضريبي](service:tax-reporting) بالعربية أو السويدية أو الإنجليزية. [تواصل معنا](contact:tax-reporting) لنراجع نشاطك قبل موعد الإقرار.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
