import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "Från inkomstår 2026 ersätts förenklingsregeln i 3:12-reglerna av ett grundbelopp på 322 400 kronor, och för inkomstår 2027 är grundbeloppet 333 600 kronor. Utdelning upp till gränsbeloppet beskattas med 20 procent. Gränsbeloppet räknar du fram på blankett K10, som lämnas med Inkomstdeklaration 1 senast 3 maj 2027 för inkomstår 2026, eller 15 juni 2027 med byråanstånd.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vem omfattas av 3:12-reglerna?",
    },
    {
      type: "paragraph",
      text: "Reglerna gäller dig som äger kvalificerade aktier i ett fåmansföretag. Ett aktiebolag räknas som fåmansföretag om högst fyra delägare äger aktier som motsvarar mer än hälften av rösterna. Delägare i samma krets av närstående räknas som en enda delägare. Den som startar ett eget aktiebolag och äger alla aktier, som i guiden om att [registrera aktiebolag i Sverige](article:register-aktiebolag-sweden-foreigner), är därmed delägare i ett fåmansföretag.",
    },
    {
      type: "paragraph",
      text: "Aktierna är oftast kvalificerade om du eller någon närstående är eller har varit verksam i betydande omfattning i företaget, vilket förenklat betyder att arbetsinsatsen har haft stor betydelse för resultatet. Det prövas för inkomståret och de fem föregående inkomståren, och från och med inkomstår 2027 för fyra år. Slutar företaget vara fåmansföretag under inkomstår 2026 eller senare, är karensperioden inkomståret och fyra inkomstår framåt, i stället för fem.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad ändras i 3:12-reglerna från inkomstår 2026?",
    },
    {
      type: "paragraph",
      text: "De nya reglerna kom med budgetpropositionen för 2026 och gäller för beskattningsår som börjar efter 31 december 2025. Första gången de syns är alltså i deklarationen 2027. Tabellen jämför de tre åren. Där Skatteverket ännu inte har publicerat 2027 års belopp står det så.",
    },
    {
      type: "table",
      caption: "3:12-reglerna för inkomstår 2025, 2026 och 2027",
      head: ["Regel", "Inkomstår 2025", "Inkomstår 2026", "Inkomstår 2027"],
      rows: [
        [
          "Schablonbelopp",
          "Förenklingsregeln: 209 550 kr",
          "Grundbelopp: 322 400 kr",
          "Grundbelopp: 333 600 kr",
        ],
        [
          "Ränta på omkostnadsbelopp",
          "10,96 % på hela beloppet (huvudregeln)",
          "11,55 % på delen över 100 000 kr",
          "Räntesatsen inte publicerad än",
        ],
        [
          "Lönebaserat utrymme",
          "50 % av bolagets kontanta löner året före",
          "(din andel av lönerna − 644 800 kr) × 50 %",
          "Samma formel, avdraget på 8 inkomstbasbelopp inte publicerat än",
        ],
        [
          "Lönekrav och krav på 4 % av kapitalet",
          "Gällde",
          "Borttagna",
          "Borttagna",
        ],
        ["Uppräkning av sparat utdelningsutrymme", "4,96 %", "Ingen", "Ingen"],
        [
          "Tak för utdelning som beskattas i tjänst (90 inkomstbasbelopp)",
          "7 254 000 kr",
          "7 506 000 kr",
          "Inte publicerat än",
        ],
        [
          "Tak för kapitalvinst som beskattas i tjänst (100 inkomstbasbelopp)",
          "8 060 000 kr",
          "8 340 000 kr",
          "Inte publicerat än",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Skatten på utdelning inom gränsbeloppet är densamma, 20 procent, för inkomstår 2025 och 2026.",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur räknar man ut gränsbeloppet för 2026?",
    },
    {
      type: "paragraph",
      text: "Gränsbeloppet för dina aktier i ett bolag är årets gränsbelopp plus ditt sparade utdelningsutrymme. Årets gränsbelopp har tre delar:",
    },
    {
      type: "list",
      items: [
        "Grundbelopp: fyra inkomstbasbelopp, 322 400 kronor för 2026, fördelat med lika stort belopp på varje aktie i bolaget. Du får aldrig tillgodoräkna dig mer än ett grundbelopp, hur många bolag du än äger kvalificerade aktier i.",
        "Lönebaserat utrymme: (löneunderlag × din ägarandel − 644 800 kronor) × 50 %. Löneunderlaget är de kontanta lönerna i bolaget och dess dotterföretag året före inkomståret. Utrymmet får inte bli högre än 50 gånger din egen eller en närståendes kontanta ersättning från bolaget.",
        "Ränta på omkostnadsbeloppet: 11,55 procent på den del av omkostnadsbeloppet som överstiger 100 000 kronor.",
      ],
    },
    {
      type: "paragraph",
      text: "Du måste ha ägt aktierna vid ingången av inkomståret för att få räkna fram årets gränsbelopp. Ett bolag som bildas 1 januari 2026 ger därför inget gränsbelopp för 2026, medan ett bolag som bildades 1 november 2025 gör det. Sparat utdelningsutrymme från tidigare år får du fortfarande föra vidare, men från och med inkomstår 2026 räknas det inte längre upp med ränta.",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur beskattas utdelning inom och över gränsbeloppet?",
    },
    {
      type: "paragraph",
      text: "Utdelning upp till gränsbeloppet beskattas med 20 procent: två tredjedelar tas upp som inkomst av kapital, som beskattas med 30 procent. Utdelning över gränsbeloppet beskattas som inkomst av tjänst, men bara upp till ett tak på 90 inkomstbasbelopp per år och bolag för dig och dina närstående. För inkomstår 2026 är taket 7 506 000 kronor. Det som överstiger taket tas upp som inkomst av kapital. Hur du fördelar mellan lön och utdelning är därför värt att planera, och det kan vi gå igenom inom [ekonomisk rådgivning](service:advisory).",
    },
    {
      type: "heading",
      level: 2,
      text: "När ska K10 lämnas?",
    },
    {
      type: "paragraph",
      text: "[Blankett K10](term:k10) lämnas med din privata Inkomstdeklaration 1, inte med bolagets INK2. För inkomstår 2026 är sista dagen 3 maj 2027, eftersom 2 maj är en söndag, eller 15 juni 2027 om en redovisningsbyrå har byråanstånd för dig. Har du fått utdelning på kvalificerade aktier ska utdelningen deklareras på K10. Har du inte tagit utdelning kan du ändå räkna fram gränsbeloppet på K10, så att det outnyttjade beloppet sparas till kommande år.",
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: ensam ägare tar utdelning inom grundbeloppet",
    },
    {
      type: "paragraph",
      text: "Sara äger alla 1 000 aktier i Saras Konsult AB, som bildades 2024 med 25 000 kronor i aktiekapital. Hennes omkostnadsbelopp är 25 000 kronor och hon har inget sparat utdelningsutrymme. Bolagets enda kontanta lön 2025 var hennes egen, 480 000 kronor. Under 2026 beslutar årsstämman om en utdelning på 300 000 kronor.",
    },
    {
      type: "list",
      items: [
        "Grundbelopp: hela 322 400 kronor, eftersom hon äger 100 procent av aktierna och ägde dem vid ingången av 2026.",
        "Lönebaserat utrymme: 480 000 × 100 % − 644 800 = −164 800 kronor, alltså 0 kronor.",
        "Ränta: omkostnadsbeloppet 25 000 kronor är under 100 000 kronor, alltså 0 kronor.",
        "Gränsbelopp 2026: 322 400 + 0 + 0 = 322 400 kronor.",
        "Skatt: 300 000 × 2/3 = 200 000 kronor i kapitalinkomst, och 200 000 × 30 % = 60 000 kronor, det vill säga 20 procent av utdelningen.",
        "Sparat utdelningsutrymme till 2027: 322 400 − 300 000 = 22 400 kronor, utan uppräkning.",
      ],
    },
    {
      type: "paragraph",
      text: "Med 2025 års förenklingsregel hade gränsbeloppet varit 209 550 kronor, och 300 000 − 209 550 = 90 450 kronor av samma utdelning hade beskattats som inkomst av tjänst. Hade bolaget 2025 även haft en anställd, så att de kontanta lönerna blev 1 000 000 kronor inklusive Saras 480 000, hade det lönebaserade utrymmet blivit (1 000 000 − 644 800) × 50 % = 177 600 kronor och gränsbeloppet 322 400 + 177 600 = 500 000 kronor. Taket på 50 × 480 000 = 24 000 000 kronor påverkar inte.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad ska du tänka på inför 2027?",
    },
    {
      type: "list",
      items: [
        "Gränsbeloppet för inkomstår 2027 bygger på grundbeloppet 333 600 kronor. Räntesatsen och taken för 2027 har Skatteverket ännu inte publicerat.",
        "Det lönebaserade utrymmet för 2027 bygger på bolagets kontanta [löner](service:payroll) under 2026. Din andel av dem behöver överstiga åtta inkomstbasbelopp för att ge något utrymme.",
        "Spara underlag för omkostnadsbeloppet, till exempel vad du betalade för aktierna, eftersom det styr räntedelen.",
        "Väljer du fortfarande företagsform, jämför först [enskild firma och aktiebolag](article:sole-trader-or-aktiebolag).",
        "Bolagets egen deklaration och årsredovisning beskrivs i guiden om [redovisning i Sverige](article:accounting-in-sweden-guide).",
      ],
    },
    { type: "heading", level: 2, text: "Hur vi kan hjälpa till" },
    {
      type: "paragraph",
      text: "Economy Codes är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud och kunder i hela Sverige. Vi kan hjälpa dig att räkna fram gränsbeloppet och fylla i [K10 med deklarationen](service:tax-reporting), på svenska, engelska eller arabiska. [Kontakta oss](contact:tax-reporting) så går vi igenom ditt bolag inför deklarationen 2027.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "From income year 2026, the simplification rule in Sweden's 3:12 rules is replaced by a basic amount (grundbelopp) of SEK 322,400, and for income year 2027 the basic amount is SEK 333,600. Dividends up to the threshold amount (gränsbelopp) are taxed at 20 percent. You calculate the threshold on form K10, filed with Inkomstdeklaration 1 by 3 May 2027 for income year 2026, or 15 June 2027 with byråanstånd.",
    },
    {
      type: "heading",
      level: 2,
      text: "Who do the 3:12 rules apply to?",
    },
    {
      type: "paragraph",
      text: "The rules apply if you own qualified shares in a closely held company (fåmansföretag). A limited company counts as closely held if no more than four shareholders own shares carrying more than half of the votes. Shareholders in the same circle of related persons count as one. If you set up your own limited company and own all the shares, as in our guide to [registering an aktiebolag in Sweden](article:register-aktiebolag-sweden-foreigner), you are a shareholder in a closely held company.",
    },
    {
      type: "paragraph",
      text: "Shares are usually qualified if you or a related person are or have been active to a significant extent in the company, which in simple terms means your work has mattered greatly to its result. This is tested for the income year and the five previous income years, and for four years from income year 2027. If the company stops being closely held in income year 2026 or later, the waiting period (karensperiod) is the income year and the four following years, instead of five.",
    },
    {
      type: "heading",
      level: 2,
      text: "What changes in the 3:12 rules from income year 2026?",
    },
    {
      type: "paragraph",
      text: "The new rules came with the 2026 budget bill and apply to tax years beginning after 31 December 2025, so they show up for the first time in the return filed in 2027. The table compares the three years. Where Skatteverket has not yet published a 2027 amount, the table says so.",
    },
    {
      type: "table",
      caption: "The 3:12 rules for income years 2025, 2026 and 2027",
      head: [
        "Rule",
        "Income year 2025",
        "Income year 2026",
        "Income year 2027",
      ],
      rows: [
        [
          "Standard amount",
          "Simplification rule: SEK 209,550",
          "Basic amount: SEK 322,400",
          "Basic amount: SEK 333,600",
        ],
        [
          "Interest on the cost basis (omkostnadsbelopp)",
          "10.96% on the whole amount (main rule)",
          "11.55% on the part above SEK 100,000",
          "Rate not yet published",
        ],
        [
          "Salary-based allowance (lönebaserat utrymme)",
          "50% of the company's cash wages the year before",
          "(your share of wages − SEK 644,800) × 50%",
          "Same formula, the 8 income base amount deduction not yet published",
        ],
        [
          "Minimum-salary and 4% ownership requirements",
          "Applied",
          "Removed",
          "Removed",
        ],
        ["Uplift of saved dividend allowance", "4.96%", "None", "None"],
        [
          "Cap on dividends taxed as employment income (90 income base amounts)",
          "SEK 7,254,000",
          "SEK 7,506,000",
          "Not yet published",
        ],
        [
          "Cap on capital gains taxed as employment income (100 income base amounts)",
          "SEK 8,060,000",
          "SEK 8,340,000",
          "Not yet published",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "The tax on dividends within the threshold is the same, 20 percent, for income years 2025 and 2026.",
    },
    {
      type: "heading",
      level: 2,
      text: "How is the gränsbelopp calculated for 2026?",
    },
    {
      type: "paragraph",
      text: "The threshold for your shares in a company is this year's threshold plus your saved dividend allowance (sparat utdelningsutrymme). This year's threshold has three parts:",
    },
    {
      type: "list",
      items: [
        "Basic amount: four income base amounts, SEK 322,400 for 2026, spread equally over every share in the company. You can never claim more than one basic amount in total, however many companies you own qualified shares in.",
        "Salary-based allowance: (wage base × your ownership share − SEK 644,800) × 50%. The wage base is the cash wages paid by the company and its subsidiaries in the year before the income year. The allowance cannot exceed 50 times your own or a related person's cash pay from the company.",
        "Interest on the cost basis: 11.55 percent on the part of your cost basis above SEK 100,000.",
      ],
    },
    {
      type: "paragraph",
      text: "You must have owned the shares at the start of the income year to calculate that year's threshold. A company formed on 1 January 2026 therefore gives no threshold for 2026, while one formed on 1 November 2025 does. You can still carry forward saved allowance from earlier years, but from income year 2026 it is no longer uplifted with interest.",
    },
    {
      type: "heading",
      level: 2,
      text: "How are dividends within and above the threshold taxed?",
    },
    {
      type: "paragraph",
      text: "Dividends (utdelning) up to the threshold are taxed at 20 percent: two-thirds are reported as capital income, which is taxed at 30 percent. Dividends above the threshold are taxed as employment income, but only up to a cap of 90 income base amounts per year and company for you and your related persons. For income year 2026 the cap is SEK 7,506,000. Anything above the cap is reported as capital income. How you split your pay between salary and dividends is therefore worth planning, and we can go through it as part of our [financial advice](service:advisory).",
    },
    {
      type: "heading",
      level: 2,
      text: "When is form K10 filed?",
    },
    {
      type: "paragraph",
      text: "[Form K10](term:k10) is filed with your personal Inkomstdeklaration 1, not with the company's INK2. For income year 2026 the deadline is 3 May 2027, since 2 May is a Sunday, or 15 June 2027 if an accounting firm holds byråanstånd for you. If you received a dividend on qualified shares, it must be reported on K10. If you took no dividend, you can still calculate your threshold on K10 so that the unused amount is saved for future years.",
    },
    {
      type: "heading",
      level: 2,
      text: "Example: a sole owner takes a dividend within the basic amount",
    },
    {
      type: "paragraph",
      text: "Sara owns all 1,000 shares in Saras Konsult AB, formed in 2024 with SEK 25,000 in share capital. Her cost basis is SEK 25,000 and she has no saved allowance. The company's only cash wages in 2025 were her own salary of SEK 480,000. In 2026 the annual general meeting decides on a dividend of SEK 300,000.",
    },
    {
      type: "list",
      items: [
        "Basic amount: the full SEK 322,400, because she owns 100 percent of the shares and owned them at the start of 2026.",
        "Salary-based allowance: 480,000 × 100% − 644,800 = −SEK 164,800, so SEK 0.",
        "Interest: the cost basis of SEK 25,000 is below SEK 100,000, so SEK 0.",
        "Threshold for 2026: 322,400 + 0 + 0 = SEK 322,400.",
        "Tax: 300,000 × 2/3 = SEK 200,000 of capital income, and 200,000 × 30% = SEK 60,000, which is 20 percent of the dividend.",
        "Saved allowance carried to 2027: 322,400 − 300,000 = SEK 22,400, with no uplift.",
      ],
    },
    {
      type: "paragraph",
      text: "Under the 2025 simplification rule the threshold would have been SEK 209,550, and 300,000 − 209,550 = SEK 90,450 of the same dividend would have been taxed as employment income. Had the company also had an employee in 2025, bringing cash wages to SEK 1,000,000 including Sara's 480,000, the salary-based allowance would have been (1,000,000 − 644,800) × 50% = SEK 177,600 and the threshold 322,400 + 177,600 = SEK 500,000. The cap of 50 × 480,000 = SEK 24,000,000 does not come into play.",
    },
    {
      type: "heading",
      level: 2,
      text: "What should you think about before 2027?",
    },
    {
      type: "list",
      items: [
        "The threshold for income year 2027 builds on the basic amount of SEK 333,600. Skatteverket has not yet published the 2027 interest rate or caps.",
        "The salary-based allowance for 2027 builds on the company's cash [wages](service:payroll) in 2026. Your share of them must exceed eight income base amounts to give any allowance.",
        "Keep records of your cost basis, such as what you paid for the shares, because it drives the interest part.",
        "Still choosing a company form? Compare [sole trader and aktiebolag](article:sole-trader-or-aktiebolag) first.",
        "The company's own tax return and annual report are covered in our [guide to accounting in Sweden](article:accounting-in-sweden-guide).",
      ],
    },
    { type: "heading", level: 2, text: "How we can help" },
    {
      type: "paragraph",
      text: "Economy Codes is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud and clients across Sweden. We can help you calculate your threshold and complete [K10 with your tax return](service:tax-reporting), in English, Swedish or Arabic. [Contact us](contact:tax-reporting) and we will go through your company before the 2027 return.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "من سنة الدخل 2026 تغيّرت قواعد 3:12 ونموذج K10: حلّ محل القاعدة المبسطة مبلغ أساسي (grundbelopp) قدره 322 400 كرونة، ويبلغ لسنة الدخل 2027 مبلغ 333 600 كرونة. ويخضع توزيع الأرباح (utdelning) حتى الحد المسموح (gränsbelopp) لضريبة 20 بالمئة. ويُحسب الحد على نموذج K10 الذي يُقدَّم مع الإقرار الضريبي (inkomstdeklaration) حتى 3 مايو 2027 لسنة الدخل 2026، أو حتى 15 يونيو 2027 بمهلة المكتب.",
    },
    {
      type: "heading",
      level: 2,
      text: "على من تنطبق قواعد 3:12؟",
    },
    {
      type: "paragraph",
      text: "تنطبق القواعد عليك إذا كنت تملك أسهمًا مؤهلة في شركة مغلقة (fåmansföretag). وتُعد الشركة المحدودة (aktiebolag, AB) مغلقة إذا امتلك أربعة مساهمين أو أقل أسهمًا تمثل أكثر من نصف الأصوات. ويُحسب المساهمون من دائرة الأقارب نفسها مساهمًا واحدًا. فمن يؤسس شركته المحدودة ويملك كل أسهمها، كما في دليل [تسجيل شركة محدودة في السويد](article:register-aktiebolag-sweden-foreigner)، يكون مساهمًا في شركة مغلقة.",
    },
    {
      type: "paragraph",
      text: "تكون الأسهم مؤهلة غالبًا إذا كنت أنت أو أحد أقاربك تعمل أو عملت في الشركة بقدر كبير، أي أن لعملك أثرًا كبيرًا في نتيجتها. ويُنظر في ذلك لسنة الدخل والسنوات الخمس السابقة، ولأربع سنوات ابتداءً من سنة الدخل 2027. وإذا توقفت الشركة عن كونها مغلقة في سنة الدخل 2026 أو بعدها، تكون فترة الانتظار (karensperiod) سنة الدخل والسنوات الأربع التالية بدلًا من خمس.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما الذي يتغير في قواعد 3:12 من سنة الدخل 2026؟",
    },
    {
      type: "paragraph",
      text: "جاءت القواعد الجديدة مع مشروع ميزانية 2026، وتسري على السنوات الضريبية التي تبدأ بعد 31 ديسمبر 2025، أي أنها تظهر لأول مرة في الإقرار المقدَّم في 2027. يقارن الجدول بين السنوات الثلاث، وحيث لم تنشر مصلحة الضرائب (Skatteverket) مبالغ 2027 بعد ذكرنا ذلك.",
    },
    {
      type: "table",
      caption: "قواعد 3:12 لسنوات الدخل 2025 و2026 و2027",
      head: ["القاعدة", "سنة الدخل 2025", "سنة الدخل 2026", "سنة الدخل 2027"],
      rows: [
        [
          "المبلغ التقديري",
          "القاعدة المبسطة: 209 550 كرونة",
          "المبلغ الأساسي: 322 400 كرونة",
          "المبلغ الأساسي: 333 600 كرونة",
        ],
        [
          "الفائدة على تكلفة الأسهم (omkostnadsbelopp)",
          "10,96% على كامل المبلغ (القاعدة الرئيسية)",
          "11,55% على الجزء الذي يزيد على 100 000 كرونة",
          "النسبة لم تُنشر بعد",
        ],
        [
          "الحصة المبنية على الرواتب (lönebaserat utrymme)",
          "50% من الرواتب النقدية للشركة في السنة السابقة",
          "(حصتك من الرواتب − 644 800 كرونة) × 50%",
          "الصيغة نفسها، ومبلغ الخصم (8 مبالغ أساس للدخل) لم يُنشر بعد",
        ],
        [
          "شرط الحد الأدنى للراتب وشرط ملكية 4%",
          "كانا ساريين",
          "أُلغيا",
          "أُلغيا",
        ],
        ["زيادة الحد غير المستخدم المرحّل", "4,96%", "لا زيادة", "لا زيادة"],
        [
          "سقف الأرباح الموزعة الخاضعة لضريبة دخل العمل (90 مبلغ أساس)",
          "7 254 000 كرونة",
          "7 506 000 كرونة",
          "لم يُنشر بعد",
        ],
        [
          "سقف أرباح بيع الأسهم الخاضعة لضريبة دخل العمل (100 مبلغ أساس)",
          "8 060 000 كرونة",
          "8 340 000 كرونة",
          "لم يُنشر بعد",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "الضريبة على الأرباح الموزعة ضمن الحد المسموح هي نفسها، 20 بالمئة، لسنتي الدخل 2025 و2026.",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف يُحسب الحد المسموح لعام 2026؟",
    },
    {
      type: "paragraph",
      text: "الحد المسموح لأسهمك في شركة ما هو حد هذه السنة مضافًا إليه الحد غير المستخدم المرحّل (sparat utdelningsutrymme). ويتكون حد هذه السنة من ثلاثة أجزاء:",
    },
    {
      type: "list",
      items: [
        "المبلغ الأساسي: أربعة مبالغ أساس للدخل، أي 322 400 كرونة لعام 2026، يُوزَّع بالتساوي على كل أسهم الشركة. ولا يحق لك أبدًا أكثر من مبلغ أساسي واحد مهما كان عدد الشركات التي تملك فيها أسهمًا مؤهلة.",
        "الحصة المبنية على الرواتب: (أساس الرواتب × نسبة ملكيتك − 644 800 كرونة) × 50%. وأساس الرواتب هو الرواتب النقدية في الشركة وشركاتها التابعة في السنة السابقة لسنة الدخل. ولا يجوز أن تتجاوز الحصة 50 ضعف الأجر النقدي الذي تتقاضاه أنت أو أحد أقاربك من الشركة.",
        "الفائدة على تكلفة الأسهم: 11,55 بالمئة على الجزء من تكلفة الأسهم الذي يزيد على 100 000 كرونة.",
      ],
    },
    {
      type: "paragraph",
      text: "يجب أن تكون مالكًا للأسهم في بداية سنة الدخل كي تحسب حد تلك السنة. فالشركة التي تأسست في 1 يناير 2026 لا تعطي حدًا لعام 2026، أما التي تأسست في 1 نوفمبر 2025 فتعطيه. ويمكنك الاستمرار في ترحيل الحد غير المستخدم من السنوات السابقة، لكنه لم يعد يزداد بفائدة ابتداءً من سنة الدخل 2026.",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تُفرض الضريبة على الأرباح ضمن الحد المسموح وفوقه؟",
    },
    {
      type: "paragraph",
      text: "يخضع توزيع الأرباح حتى الحد المسموح لضريبة 20 بالمئة: يُصرَّح بثلثيه دخلًا رأسماليًا تُفرض عليه ضريبة 30 بالمئة. وما يزيد على الحد يخضع لضريبة دخل العمل، ولكن حتى سقف قدره 90 مبلغ أساس للدخل في السنة ولكل شركة، لك ولأقاربك معًا. ويبلغ السقف لسنة الدخل 2026 مبلغ 7 506 000 كرونة. وما يتجاوز السقف يُصرَّح به دخلًا رأسماليًا. لذلك يستحق التوزيع بين الراتب والأرباح تخطيطًا مسبقًا، ويمكننا مراجعته معك ضمن [الاستشارات المالية](service:advisory).",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يُقدَّم نموذج K10؟",
    },
    {
      type: "paragraph",
      text: "يُقدَّم [نموذج K10](term:k10) مع إقرارك الضريبي الشخصي (Inkomstdeklaration 1)، لا مع إقرار الشركات (INK2). لسنة الدخل 2026 آخر موعد هو 3 مايو 2027 لأن 2 مايو يوم أحد، أو 15 يونيو 2027 إذا كان لمكتب المحاسبة (redovisningsbyrå) مهلة (byråanstånd) لك. وإذا حصلت على أرباح موزعة على أسهم مؤهلة فيجب التصريح بها على نموذج K10. وإن لم توزّع أرباحًا فيمكنك مع ذلك حساب الحد على النموذج كي يُرحَّل المبلغ غير المستخدم إلى السنوات القادمة.",
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: مالكة وحيدة توزّع أرباحًا ضمن المبلغ الأساسي",
    },
    {
      type: "paragraph",
      text: "تملك سارة كل الأسهم الألف في شركة Saras Konsult AB التي تأسست في 2024 برأس مال قدره 25 000 كرونة. تكلفة أسهمها 25 000 كرونة وليس لديها حد مرحّل. وكان الراتب النقدي الوحيد في الشركة عام 2025 راتبها هي، 480 000 كرونة. وفي 2026 يقرر الاجتماع السنوي للمساهمين توزيع أرباح بمبلغ 300 000 كرونة.",
    },
    {
      type: "list",
      items: [
        "المبلغ الأساسي: كامل 322 400 كرونة، لأنها تملك 100 بالمئة من الأسهم وكانت تملكها في بداية 2026.",
        "الحصة المبنية على الرواتب: 480 000 × 100% − 644 800 = −164 800 كرونة، أي صفر.",
        "الفائدة: تكلفة الأسهم 25 000 كرونة أقل من 100 000 كرونة، أي صفر.",
        "الحد المسموح لعام 2026: 322 400 + 0 + 0 = 322 400 كرونة.",
        "الضريبة: 300 000 × 2/3 = 200 000 كرونة دخلًا رأسماليًا، و200 000 × 30% = 60 000 كرونة، أي 20 بالمئة من الأرباح الموزعة.",
        "الحد المرحّل إلى 2027: 322 400 − 300 000 = 22 400 كرونة، دون زيادة.",
      ],
    },
    {
      type: "paragraph",
      text: "وفق القاعدة المبسطة لعام 2025 كان الحد سيبلغ 209 550 كرونة، وكان 300 000 − 209 550 = 90 450 كرونة من الأرباح نفسها سيخضع لضريبة دخل العمل. ولو كان لدى الشركة في 2025 موظف أيضًا فبلغت الرواتب النقدية 1 000 000 كرونة شاملة راتب سارة 480 000، لكانت الحصة المبنية على الرواتب (1 000 000 − 644 800) × 50% = 177 600 كرونة، والحد 322 400 + 177 600 = 500 000 كرونة. ولا يؤثر السقف البالغ 50 × 480 000 = 24 000 000 كرونة.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما الذي يجب مراعاته قبل 2027؟",
    },
    {
      type: "list",
      items: [
        "يُبنى الحد المسموح لسنة الدخل 2027 على المبلغ الأساسي 333 600 كرونة. ولم تنشر مصلحة الضرائب بعد نسبة الفائدة والسقوف لعام 2027.",
        "تُبنى الحصة المبنية على الرواتب لعام 2027 على [الرواتب](service:payroll) النقدية للشركة في 2026. ويجب أن تتجاوز حصتك منها ثمانية مبالغ أساس للدخل كي تعطي أي حصة.",
        "احتفظ بمستندات تكلفة الأسهم، مثل المبلغ الذي دفعته مقابلها، لأنها تحدد جزء الفائدة.",
        "إن كنت ما زلت تختار شكل الشركة فقارن أولًا بين [الشركة الفردية (enskild firma) والشركة المحدودة](article:sole-trader-or-aktiebolag).",
        "إقرار الشركة نفسها وتقريرها السنوي (årsredovisning) موضّحان في [دليل المحاسبة في السويد](article:accounting-in-sweden-guide).",
      ],
    },
    { type: "heading", level: 2, text: "كيف يمكننا مساعدتك" },
    {
      type: "paragraph",
      text: "Economy Codes مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، له مكتبان في ترولهتان وميلرود ويخدم العملاء في كل السويد. يمكننا مساعدتك في حساب الحد المسموح وملء [نموذج K10 مع الإقرار الضريبي](service:tax-reporting) بالعربية أو السويدية أو الإنجليزية. [تواصل معنا](contact:tax-reporting) لنراجع شركتك قبل إقرار 2027.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
