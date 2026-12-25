import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const taxReporting: Service = {
  key: "tax-reporting",
  order: 3,
  slug: { sv: "skattedeklaration", en: "tax-return", ar: "الإقرار-الضريبي" },
  name: {
    sv: "Skattedeklaration",
    en: "Business tax return",
    ar: "الإقرار الضريبي للشركات",
  },
  summary: {
    sv: "Vi hjälper till med deklaration för företag: Inkomstdeklaration 1 med NE-bilaga för enskild firma, Inkomstdeklaration 2 (INK2) för aktiebolag och blankett K10 för delägare i fåmansföretag. Economy Codes AB är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud och hjälper företag i hela Sverige digitalt, på svenska, engelska och arabiska. Vi håller koll på sista dagar och förseningsavgifter.",
    en: "We help with the business tax return in Sweden: Inkomstdeklaration 1 with the NE-bilaga for sole traders, Inkomstdeklaration 2 (INK2) for limited companies, and form K10 for owners of closely held companies. Economy Codes AB is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud, serving businesses across Sweden digitally in English, Swedish and Arabic. We keep track of deadlines and late fees.",
    ar: "نساعد في الإقرار الضريبي للشركات (deklaration) في السويد: الإقرار رقم 1 (Inkomstdeklaration 1) مع ملحق NE (NE-bilaga) للشركة الفردية (enskild firma)، وإقرار الشركات (INK2) للشركة المحدودة (aktiebolag, AB)، ونموذج K10 لمالكي الشركات المغلقة (fåmansföretag). Economy Codes AB مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، له مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud)، ونخدم الشركات في كل السويد رقميًا بالعربية والسويدية والإنجليزية. ونتابع معك المواعيد النهائية ورسوم التأخير.",
  },
  teaser: {
    sv: "Inkomstdeklaration för enskild firma och aktiebolag: NE-bilaga, INK2 och K10.",
    en: "Income tax returns for sole traders and limited companies: NE-bilaga, INK2 and K10.",
    ar: "الإقرار الضريبي للشركة الفردية والشركة المحدودة: ملحق NE وإقرار INK2 ونموذج K10.",
  },
  whoItsFor: {
    sv: [
      "Enskilda näringsidkare som ska lämna NE-bilagan med sin Inkomstdeklaration 1",
      "Aktiebolag och ekonomiska föreningar som ska lämna Inkomstdeklaration 2 (INK2)",
      "Delägare i fåmansföretag som tar utdelning och behöver blankett K10",
      "Företagare som har fått en förseningsavgift eller ett brev från Skatteverket om deklarationen",
    ],
    en: [
      "Sole traders who file the NE-bilaga with their Inkomstdeklaration 1",
      "Limited companies and economic associations that file Inkomstdeklaration 2 (INK2)",
      "Shareholders in closely held companies who take dividends and need form K10",
      "Business owners who have received a late fee or a letter from Skatteverket about their return",
    ],
    ar: [
      "أصحاب الشركات الفردية الذين يقدّمون ملحق NE مع إقرارهم الضريبي الشخصي",
      "الشركات المحدودة والجمعيات الاقتصادية التي تقدّم إقرار الشركات (INK2)",
      "الشركاء في الشركات المغلقة الذين يوزّعون أرباحًا ويحتاجون إلى نموذج K10",
      "أصحاب الأعمال الذين وصلتهم رسوم تأخير (förseningsavgift) أو رسالة من مصلحة الضرائب (Skatteverket) بشأن الإقرار",
    ],
  },
  whatsIncluded: {
    sv: [
      "NE-bilaga eller INK2 upprättad utifrån bokslutet",
      "Skattemässiga justeringar mellan bokfört och skattepliktigt resultat",
      "Beräkning av gränsbelopp för utdelning på K10 enligt 3:12-reglerna",
      "Bevakning av sista dag för just din företagsform och ditt räkenskapsår",
      "Genomgång med dig innan deklarationen lämnas in",
    ],
    en: [
      "The NE-bilaga or INK2 prepared from your annual accounts",
      "Tax adjustments between the book result and the taxable result",
      "Calculating the dividend allowance (gränsbelopp) on K10 under the 3:12 rules",
      "Tracking the deadline for your company type and financial year",
      "A review with you before the return is filed",
    ],
    ar: [
      "إعداد ملحق NE أو إقرار INK2 انطلاقًا من الحسابات الختامية (bokslut)",
      "التعديلات الضريبية بين النتيجة المحاسبية والنتيجة الخاضعة للضريبة",
      "حساب الحد المسموح لتوزيع الأرباح (utdelning) في نموذج K10 وفق قواعد 3:12",
      "متابعة آخر موعد يخص شكل شركتك وسنتها المالية (räkenskapsår)",
      "مراجعة الإقرار معك قبل تقديمه",
    ],
  },
  process: {
    sv: [
      "Vi går igenom företagsform, räkenskapsår och ägarförhållanden",
      "Vi stämmer av bokslutet och tar fram de skattemässiga justeringarna",
      "Vi fyller i NE-bilaga eller INK2 och, för delägare, K10",
      "Du granskar underlaget och vi går igenom frågorna tillsammans",
      "Deklarationen lämnas in till Skatteverket och du får en kopia",
    ],
    en: [
      "We review your company type, financial year and ownership",
      "We reconcile the annual accounts and work out the tax adjustments",
      "We complete the NE-bilaga or INK2 and, for shareholders, K10",
      "You review the figures and we go through any questions together",
      "The return is filed with Skatteverket and you receive a copy",
    ],
    ar: [
      "نراجع شكل الشركة والسنة المالية وهيكل الملكية",
      "نطابق الحسابات الختامية ونحدد التعديلات الضريبية",
      "نملأ ملحق NE أو إقرار INK2، ونموذج K10 للشركاء",
      "تراجع الأرقام ونناقش الأسئلة معًا",
      "يُقدَّم الإقرار إلى مصلحة الضرائب وتحصل على نسخة منه",
    ],
  },
  whatToPrepare: {
    sv: [
      "Bokslut eller årsredovisning för räkenskapsåret",
      "Uppgifter om sådant som påverkar skatten men inte syns i bokföringen",
      "För K10: aktieinnehav vid årets ingång, anskaffningsvärde och bolagets löner året före",
      "Tidigare års deklarationer och eventuella beslut eller brev från Skatteverket",
    ],
    en: [
      "The annual accounts or annual report for the financial year",
      "Details of anything that affects tax but does not show in the books",
      "For K10: shares held at the start of the year, their acquisition cost and the company's wages the year before",
      "Previous years' returns and any decisions or letters from Skatteverket",
    ],
    ar: [
      "الحسابات الختامية أو التقرير السنوي (årsredovisning) للسنة المالية",
      "معلومات عمّا يؤثر في الضريبة ولا يظهر في الدفاتر",
      "لنموذج K10: الأسهم التي تملكها في بداية السنة، وتكلفة شرائها، ورواتب الشركة في السنة السابقة",
      "إقرارات السنوات السابقة وأي قرارات أو رسائل من مصلحة الضرائب",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Deklaration för företag: vilken blankett gäller?",
      },
      {
        type: "paragraph",
        text: "Varje år ska företagets resultat deklareras till Skatteverket, och blanketten beror på företagsformen. En enskild näringsidkare redovisar verksamheten på NE-bilagan, som lämnas tillsammans med den egna Inkomstdeklaration 1. Aktiebolag och ekonomiska föreningar lämnar Inkomstdeklaration 2 (INK2), där bolagsskatten räknas fram: 20,6 procent för 2025 och 2026. Äger du aktier i ett fåmansföretag lämnar du dessutom blankett K10 med din egen deklaration, och där räknas gränsbeloppet för utdelning fram.",
      },
      {
        type: "paragraph",
        text: "Momsen redovisas separat, och den hjälper vi till med under [momsdeklaration](service:vat-reporting).",
      },
      { type: "heading", level: 2, text: "Sista dagar för deklarationen 2027" },
      {
        type: "table",
        caption: "Sista dag för inkomstdeklarationen som lämnas 2027",
        head: ["Vem och vilken blankett", "Sista dag", "Att tänka på"],
        rows: [
          [
            "Enskild firma: Inkomstdeklaration 1 med NE-bilaga",
            "Första vardagen från och med 2 maj 2027",
            "Samma dag digitalt och på papper",
          ],
          [
            "Enskild firma via redovisningsbyrå med byråanstånd",
            "15 juni 2027",
            "Gäller Inkomstdeklaration 1, digitalt och på papper",
          ],
          [
            "Aktiebolag, räkenskapsår som slutar maj–juni 2026: INK2",
            "15 januari 2027",
            "Digital inlämning",
          ],
          [
            "Aktiebolag, räkenskapsår som slutar juli–augusti 2026: INK2",
            "1 april 2027",
            "Digital inlämning",
          ],
          [
            "Aktiebolag, räkenskapsår som slutar september–december 2026: INK2",
            "2 augusti 2027",
            "Digital inlämning; på papper gäller 1 juli 2027",
          ],
          [
            "Aktiebolag, räkenskapsår som slutar januari–april 2027: INK2",
            "1 december 2027",
            "Digital inlämning",
          ],
          [
            "Delägare i fåmansföretag: K10",
            "Med ägarens Inkomstdeklaration 1",
            "Nya 3:12-regler från inkomstår 2026",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Aktiebolag som deklarerar digitalt får en månad extra jämfört med papper. För Inkomstdeklaration 2 går det inte att få byråanstånd, enligt Skatteverkets skrivelse den 3 november 2025, och ett individuellt anstånd kräver synnerliga skäl. Under 2026 var sista dagen för Inkomstdeklaration 1 den 4 maj, och med byråanstånd den 15 juni.",
      },
      {
        type: "heading",
        level: 2,
        text: "Förseningsavgift om deklarationen kommer in för sent",
      },
      {
        type: "paragraph",
        text: "Lämnas deklarationen efter sista dagen tar Skatteverket ut en förseningsavgift. För aktiebolag och ekonomiska föreningar är den 6 250 kronor, och den blir totalt 12 500 kronor efter tre månader och 18 750 kronor efter fem månader. För enskilda näringsidkare och andra är beloppen 1 250, 2 500 och 3 750 kronor. För aktiebolag räknas de tre månaderna från sista dagen på papper, inte från den senare digitala dagen.",
      },
      {
        type: "heading",
        level: 2,
        text: "Nya 3:12-regler och K10 från inkomstår 2026",
      },
      {
        type: "paragraph",
        text: "Reglerna för utdelning från fåmansföretag har gjorts om. De flesta ändringarna gäller från inkomstår 2026, alltså den deklaration som lämnas 2027:",
      },
      {
        type: "list",
        items: [
          "Ett grundbelopp på 322 400 kronor (fyra inkomstbasbelopp) ersätter förenklingsregeln. Det fördelas lika på alla aktier i bolaget, och varje person får högst ett grundbelopp oavsett antal bolag.",
          "Lönebaserat utrymme = (löneunderlag × din ägarandel − 644 800 kronor) × 50 procent. Löneunderlaget är kontanta löner i bolaget året före inkomståret. Utrymmet är högst 50 gånger din egen eller en närståendes kontanta lön.",
          "Kravet på eget löneuttag och kravet på att äga minst 4 procent av kapitalet är borttagna.",
          "Ränta räknas bara på den del av omkostnadsbeloppet som överstiger 100 000 kronor, med 11,55 procent för 2026.",
          "Sparat utdelningsutrymme förs vidare men räknas inte längre upp med ränta.",
          "Utdelning inom gränsbeloppet beskattas med 20 procent. Du måste ha ägt aktierna vid årets ingång för att få ett gränsbelopp.",
          "För inkomstår 2027 är grundbeloppet 333 600 kronor.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Räkneexempel: aktiebolag med en ägare",
      },
      {
        type: "paragraph",
        text: "Ett aktiebolag har kalenderår som räkenskapsår och har ägts till 100 procent av en person i flera år. Det skattepliktiga resultatet för 2026 är 400 000 kronor. Bolagsskatten blir 400 000 × 20,6 % = 82 400 kronor, och INK2 ska lämnas digitalt senast 2 augusti 2027.",
      },
      {
        type: "paragraph",
        text: "Under 2025 betalade bolaget ut 900 000 kronor i kontant lön, varav 480 000 kronor till ägaren, så taket på 50 gånger den egna lönen påverkar inte. Omkostnadsbeloppet för aktierna är 25 000 kronor. Ägarens gränsbelopp för 2026 blir:",
      },
      {
        type: "list",
        items: [
          "Grundbelopp: 322 400 kronor",
          "Lönebaserat utrymme: (900 000 − 644 800) × 50 % = 127 600 kronor",
          "Ränta på omkostnadsbelopp: 0 kronor, eftersom 25 000 kronor understiger 100 000",
          "Gränsbelopp: 322 400 + 127 600 = 450 000 kronor",
        ],
      },
      {
        type: "paragraph",
        text: "En utdelning på 450 000 kronor under 2026 beskattas då med 20 procent, alltså 90 000 kronor. Den redovisas på K10 i ägarens deklaration 2027.",
      },
      { type: "heading", level: 2, text: "Enskild firma och NE-bilagan" },
      {
        type: "paragraph",
        text: "I en enskild firma beskattas överskottet hos dig som person. Resultatet från [bokslutet](service:annual-closing) förs över till NE-bilagan. Är du född 1959 eller senare och driver aktiv verksamhet är egenavgifterna 28,97 procent för 2026, och i deklarationen får du göra ett schablonavdrag för beräknade egenavgifter med 25 procent.",
      },
      { type: "heading", level: 2, text: "Vanliga misstag" },
      {
        type: "list",
        items: [
          "Att räkna med byråanstånd för aktiebolaget. Det finns inte för INK2, så ett kalenderårsbolag ska deklarera digitalt senast 2 augusti 2027.",
          "Att använda fjolårets 3:12-regler. Förenklingsregeln och lönekravet gäller inte från inkomstår 2026.",
          "Att ta utdelning i ett bolag som bildats under året. Aktierna måste ha ägts vid årets ingång för att ge ett gränsbelopp.",
          "Att blanda privata utgifter och företagets, så att det skattepliktiga resultatet blir fel.",
          "Att tro att en sen deklaration kostar lite. Ett aktiebolag kan få betala upp till 18 750 kronor i förseningsavgifter.",
        ],
      },
      { type: "heading", level: 2, text: "Så arbetar vi med din deklaration" },
      {
        type: "paragraph",
        text: "Vi utgår från bokföringen i Fortnox, vårt systerbolags program [Boknova](boknova:software) eller det program du redan använder, och du skickar underlag digitalt. Du har kontakt med Hadi Al Maani, auktoriserad redovisningskonsult, på svenska, engelska eller arabiska. Vi har kontor i Trollhättan och Mellerud och hjälper företag i hela Sverige digitalt. Alla återkommande datum finns samlade i artikeln om [skattedeadlines för företag](article:sweden-business-tax-deadlines). Blanketterna förklaras steg för steg i guiderna om [NE-bilagan](article:ne-bilaga-sole-trader) och [K10 och 3:12-reglerna](article:k10-3-12-rules). [Kontakta oss om din deklaration](contact:tax-reporting).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Business tax returns in Sweden: which form applies?",
      },
      {
        type: "paragraph",
        text: "Every year a business reports its result to Skatteverket, and the form depends on the company type. A sole trader reports the business on the NE-bilaga, filed together with their personal Inkomstdeklaration 1. Limited companies and economic associations file Inkomstdeklaration 2 (INK2), where corporate tax is calculated: 20.6% for 2025 and 2026. If you own shares in a closely held company (fåmansföretag), you also file form K10 with your own return, where your dividend allowance (gränsbelopp) is calculated.",
      },
      {
        type: "paragraph",
        text: "VAT is reported separately, and we cover it under [VAT returns (momsdeklaration)](service:vat-reporting).",
      },
      { type: "heading", level: 2, text: "Filing deadlines in 2027" },
      {
        type: "table",
        caption: "Deadlines for the income tax return filed in 2027",
        head: ["Who and which form", "Deadline", "Note"],
        rows: [
          [
            "Sole trader: Inkomstdeklaration 1 with NE-bilaga",
            "The first weekday on or after 2 May 2027",
            "Same date online and on paper",
          ],
          [
            "Sole trader filing through an accounting firm with byråanstånd",
            "15 June 2027",
            "Applies to Inkomstdeklaration 1, online and on paper",
          ],
          [
            "Limited company, financial year ending May–June 2026: INK2",
            "15 January 2027",
            "Electronic filing",
          ],
          [
            "Limited company, financial year ending July–August 2026: INK2",
            "1 April 2027",
            "Electronic filing",
          ],
          [
            "Limited company, financial year ending September–December 2026: INK2",
            "2 August 2027",
            "Electronic filing; 1 July 2027 on paper",
          ],
          [
            "Limited company, financial year ending January–April 2027: INK2",
            "1 December 2027",
            "Electronic filing",
          ],
          [
            "Shareholder in a closely held company: K10",
            "With the owner's Inkomstdeklaration 1",
            "New 3:12 rules from income year 2026",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Limited companies that file electronically get one month more than on paper. There is no byråanstånd (the extension for accounting firms) for Inkomstdeklaration 2, as Skatteverket stated in a letter dated 3 November 2025, and an individual extension requires exceptional reasons (synnerliga skäl). In 2026 the deadline for Inkomstdeklaration 1 was 4 May, or 15 June with byråanstånd.",
      },
      { type: "heading", level: 2, text: "Late filing fees" },
      {
        type: "paragraph",
        text: "If the return arrives after the deadline, Skatteverket charges a late filing fee (förseningsavgift). For limited companies and economic associations it is SEK 6,250, rising to a total of SEK 12,500 after three months and SEK 18,750 after five months. For sole traders and others the amounts are SEK 1,250, 2,500 and 3,750. For limited companies the three months are counted from the paper deadline, not the later electronic one.",
      },
      {
        type: "heading",
        level: 2,
        text: "New 3:12 rules and K10 from income year 2026",
      },
      {
        type: "paragraph",
        text: "The rules on dividends from closely held companies have been rewritten. Most changes apply from income year 2026, meaning the return filed in 2027:",
      },
      {
        type: "list",
        items: [
          "A basic amount (grundbelopp) of SEK 322,400 (four income base amounts) replaces the simplification rule. It is shared equally across all shares in the company, and each person gets at most one basic amount, however many companies they own.",
          "Salary-based allowance = (wage base × your ownership share − SEK 644,800) × 50%. The wage base is cash pay in the company in the year before the income year. The allowance is capped at 50 times your own or a related person's cash pay.",
          "The minimum-salary requirement and the requirement to own at least 4% of the capital have been removed.",
          "Interest is calculated only on the part of the cost basis above SEK 100,000, at 11.55% for 2026.",
          "Saved dividend allowance is carried forward but no longer uplifted with interest.",
          "Dividends within the gränsbelopp are taxed at 20%. You must own the shares at the start of the year to get a gränsbelopp.",
          "For income year 2027 the basic amount is SEK 333,600.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Worked example: a limited company with one owner",
      },
      {
        type: "paragraph",
        text: "A limited company uses the calendar year as its financial year and has been 100% owned by one person for several years. Its taxable profit for 2026 is SEK 400,000. Corporate tax is 400,000 × 20.6% = SEK 82,400, and the INK2 must be filed electronically by 2 August 2027.",
      },
      {
        type: "paragraph",
        text: "In 2025 the company paid SEK 900,000 in cash wages, of which SEK 480,000 to the owner, so the cap of 50 times the owner's pay has no effect. The cost basis of the shares is SEK 25,000. The owner's gränsbelopp for 2026 is:",
      },
      {
        type: "list",
        items: [
          "Basic amount: SEK 322,400",
          "Salary-based allowance: (900,000 − 644,800) × 50% = SEK 127,600",
          "Interest on the cost basis: SEK 0, since 25,000 is below 100,000",
          "Gränsbelopp: 322,400 + 127,600 = SEK 450,000",
        ],
      },
      {
        type: "paragraph",
        text: "A dividend of SEK 450,000 paid during 2026 is therefore taxed at 20%, which is SEK 90,000. It is reported on K10 in the owner's return in 2027.",
      },
      { type: "heading", level: 2, text: "Sole traders and the NE-bilaga" },
      {
        type: "paragraph",
        text: "In a sole trader business the profit is taxed on you as a person. The result from the [annual accounts](service:annual-closing) is carried over to the NE-bilaga. If you were born in 1959 or later and run an active business, self-employment contributions (egenavgifter) are 28.97% for 2026, and in the return you can make a standard deduction of 25% for estimated contributions.",
      },
      { type: "heading", level: 2, text: "Common mistakes" },
      {
        type: "list",
        items: [
          "Counting on byråanstånd for a limited company. It does not exist for INK2, so a calendar-year company must file electronically by 2 August 2027.",
          "Using last year's 3:12 rules. The simplification rule and the minimum-salary requirement no longer apply from income year 2026.",
          "Paying a dividend from a company formed during the year. You must own the shares at the start of the year to get a gränsbelopp.",
          "Mixing private and business expenses, so the taxable result is wrong.",
          "Assuming a late return costs little. A limited company can pay up to SEK 18,750 in late fees.",
        ],
      },
      { type: "heading", level: 2, text: "How we work on your tax return" },
      {
        type: "paragraph",
        text: "We work from your books in Fortnox, our sister company's software [Boknova](boknova:software) or the one you already use, and you send documents digitally. You deal directly with Hadi Al Maani, an authorized accounting consultant (auktoriserad redovisningskonsult), in English, Swedish or Arabic. We have offices in Trollhättan and Mellerud and help businesses all over Sweden digitally. All recurring dates are collected in our article on [business tax deadlines in Sweden](article:sweden-business-tax-deadlines). The forms are explained step by step in our guides to [the NE-bilaga](article:ne-bilaga-sole-trader) and [K10 and the 3:12 rules](article:k10-3-12-rules). [Contact us about your tax return](contact:tax-reporting).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "الإقرار الضريبي للشركات: أي نموذج ينطبق عليك؟",
      },
      {
        type: "paragraph",
        text: "تُصرِّح كل شركة بنتيجتها السنوية لدى مصلحة الضرائب (Skatteverket)، ويختلف النموذج بحسب شكل الشركة. صاحب الشركة الفردية (enskild firma) يُصرِّح بنشاطه في ملحق NE (NE-bilaga)، ويقدّمه مع إقراره الضريبي الشخصي (Inkomstdeklaration 1). أما الشركة المحدودة (aktiebolag, AB) والجمعية الاقتصادية (ekonomisk förening) فتقدّمان إقرار الشركات (INK2)، وفيه تُحسب ضريبة الشركات: 20.6% لعامي 2025 و2026. وإذا كنت تملك أسهمًا في شركة مغلقة (fåmansföretag)، فتقدّم أيضًا نموذج K10 مع إقرارك الشخصي، وفيه يُحسب الحد المسموح لتوزيع الأرباح (utdelning).",
      },
      {
        type: "paragraph",
        text: "تُصرَّح ضريبة القيمة المضافة (moms) بشكل منفصل، ونساعد فيها ضمن خدمة [إقرار ضريبة القيمة المضافة](service:vat-reporting).",
      },
      { type: "heading", level: 2, text: "المواعيد النهائية للإقرار في 2027" },
      {
        type: "table",
        caption: "آخر موعد لتقديم الإقرار الضريبي في 2027",
        head: ["من وأي نموذج", "آخر موعد", "ملاحظة"],
        rows: [
          [
            "الشركة الفردية: الإقرار رقم 1 مع ملحق NE",
            "أول يوم عمل في 2 مايو 2027 أو بعده",
            "الموعد نفسه إلكترونيًا وورقيًا",
          ],
          [
            "الشركة الفردية عبر مكتب محاسبة لديه مهلة المكاتب (byråanstånd)",
            "15 يونيو 2027",
            "تشمل الإقرار رقم 1 إلكترونيًا وورقيًا",
          ],
          [
            "شركة محدودة تنتهي سنتها المالية في مايو–يونيو 2026: INK2",
            "15 يناير 2027",
            "تقديم إلكتروني",
          ],
          [
            "شركة محدودة تنتهي سنتها المالية في يوليو–أغسطس 2026: INK2",
            "1 أبريل 2027",
            "تقديم إلكتروني",
          ],
          [
            "شركة محدودة تنتهي سنتها المالية في سبتمبر–ديسمبر 2026: INK2",
            "2 أغسطس 2027",
            "تقديم إلكتروني؛ وورقيًا 1 يوليو 2027",
          ],
          [
            "شركة محدودة تنتهي سنتها المالية في يناير–أبريل 2027: INK2",
            "1 ديسمبر 2027",
            "تقديم إلكتروني",
          ],
          [
            "شريك في شركة مغلقة: نموذج K10",
            "مع الإقرار رقم 1 للمالك",
            "قواعد 3:12 الجديدة من سنة الدخل 2026",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "تحصل الشركة المحدودة التي تقدّم إقرارها إلكترونيًا على شهر إضافي مقارنة بالتقديم الورقي. ولا توجد مهلة المكاتب لإقرار الشركات (INK2)، كما ذكرت مصلحة الضرائب في رسالتها المؤرخة 3 نوفمبر 2025، والمهلة الفردية تتطلب أسبابًا استثنائية. وفي 2026 كان آخر موعد للإقرار رقم 1 هو 4 مايو، أو 15 يونيو مع مهلة المكاتب.",
      },
      {
        type: "heading",
        level: 2,
        text: "رسوم التأخير عند تقديم الإقرار متأخرًا",
      },
      {
        type: "paragraph",
        text: "إذا وصل الإقرار بعد الموعد، تفرض مصلحة الضرائب رسوم تأخير (förseningsavgift). للشركة المحدودة والجمعية الاقتصادية تبلغ 6,250 كرونة، ويصل المجموع إلى 12,500 كرونة بعد ثلاثة أشهر و18,750 كرونة بعد خمسة أشهر. وللشركة الفردية وغيرها تبلغ المبالغ 1,250 و2,500 و3,750 كرونة. وبالنسبة للشركة المحدودة تُحسب الأشهر الثلاثة من موعد التقديم الورقي، لا من الموعد الإلكتروني اللاحق.",
      },
      {
        type: "heading",
        level: 2,
        text: "قواعد 3:12 الجديدة ونموذج K10 من سنة الدخل 2026",
      },
      {
        type: "paragraph",
        text: "أُعيدت صياغة قواعد توزيع الأرباح في الشركات المغلقة. ومعظم التغييرات تسري من سنة الدخل 2026، أي على الإقرار الذي يُقدَّم في 2027:",
      },
      {
        type: "list",
        items: [
          "مبلغ أساسي (grundbelopp) قدره 322,400 كرونة (أربعة أضعاف مبلغ أساس الدخل) يحل محل القاعدة المبسطة. يُوزَّع بالتساوي على جميع أسهم الشركة، ولا يحصل الشخص إلا على مبلغ أساسي واحد مهما كان عدد شركاته.",
          "الحصة المبنية على الرواتب = (مجموع الرواتب × نسبة ملكيتك − 644,800 كرونة) × 50%. ومجموع الرواتب هو الرواتب النقدية في الشركة في السنة السابقة لسنة الدخل. ولا تتجاوز الحصة 50 ضعف راتبك النقدي أو راتب أحد أقاربك.",
          "أُلغي شرط الحد الأدنى لراتب المالك وشرط امتلاك 4% على الأقل من رأس المال.",
          "تُحسب الفائدة فقط على الجزء من تكلفة الأسهم الذي يزيد على 100,000 كرونة، بنسبة 11.55% لعام 2026.",
          "يُرحَّل الحد غير المستخدم من السنوات السابقة، لكن دون زيادته بفائدة.",
          "تُفرض ضريبة 20% على الأرباح الموزعة ضمن الحد المسموح (gränsbelopp). ويجب أن تملك الأسهم في بداية السنة لتحصل على هذا الحد.",
          "لسنة الدخل 2027 يبلغ المبلغ الأساسي 333,600 كرونة.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "مثال حسابي: شركة محدودة لها مالك واحد",
      },
      {
        type: "paragraph",
        text: "شركة محدودة سنتها المالية هي السنة الميلادية، ويملكها شخص واحد بنسبة 100% منذ سنوات. ربحها الخاضع للضريبة لعام 2026 هو 400,000 كرونة. ضريبة الشركات = 400,000 × 20.6% = 82,400 كرونة، ويجب تقديم إقرار INK2 إلكترونيًا في موعد أقصاه 2 أغسطس 2027.",
      },
      {
        type: "paragraph",
        text: "في 2025 دفعت الشركة 900,000 كرونة رواتب نقدية، منها 480,000 كرونة للمالك، فلا يؤثر سقف الخمسين ضعفًا هنا. وتكلفة الأسهم 25,000 كرونة. فيكون الحد المسموح للمالك لعام 2026:",
      },
      {
        type: "list",
        items: [
          "المبلغ الأساسي: 322,400 كرونة",
          "الحصة المبنية على الرواتب: (900,000 − 644,800) × 50% = 127,600 كرونة",
          "الفائدة على تكلفة الأسهم: صفر، لأن 25,000 أقل من 100,000",
          "الحد المسموح: 322,400 + 127,600 = 450,000 كرونة",
        ],
      },
      {
        type: "paragraph",
        text: "إذا وُزِّعت أرباح قدرها 450,000 كرونة خلال 2026، فالضريبة عليها 20%، أي 90,000 كرونة. وتُصرَّح في نموذج K10 مع إقرار المالك في 2027.",
      },
      { type: "heading", level: 2, text: "الشركة الفردية وملحق NE" },
      {
        type: "paragraph",
        text: "في الشركة الفردية تُفرض الضريبة على الربح باسمك شخصيًا. وتُنقل النتيجة من [الحسابات الختامية](service:annual-closing) إلى ملحق NE. وإذا كنت مولودًا في 1959 أو بعده وتمارس نشاطًا فعليًا، فإن الاشتراكات الذاتية (egenavgifter) تبلغ 28.97% لعام 2026، ويمكنك في الإقرار خصم 25% تقديريًا مقابل هذه الاشتراكات.",
      },
      { type: "heading", level: 2, text: "أخطاء شائعة" },
      {
        type: "list",
        items: [
          "الاعتماد على مهلة المكاتب للشركة المحدودة. هذه المهلة غير موجودة لإقرار INK2، فالشركة التي تتبع السنة الميلادية تقدّم إقرارها إلكترونيًا في موعد أقصاه 2 أغسطس 2027.",
          "تطبيق قواعد 3:12 القديمة. القاعدة المبسطة وشرط الحد الأدنى للراتب لم يعودا ساريين من سنة الدخل 2026.",
          "توزيع أرباح من شركة تأسست خلال السنة نفسها. يجب أن تملك الأسهم في بداية السنة لتحصل على حد مسموح.",
          "خلط المصاريف الشخصية بمصاريف الشركة، فتصبح النتيجة الخاضعة للضريبة غير صحيحة.",
          "الظن بأن التأخير لا يكلف كثيرًا. قد تدفع الشركة المحدودة حتى 18,750 كرونة رسوم تأخير.",
        ],
      },
      { type: "heading", level: 2, text: "كيف نعمل على إقرارك الضريبي" },
      {
        type: "paragraph",
        text: "نعمل انطلاقًا من دفاترك في Fortnox أو في برنامج [Boknova](boknova:software) من شركتنا الشقيقة أو في البرنامج الذي تستخدمه حاليًا، وترسل المستندات رقميًا. تتواصل مباشرة مع هادي المعاني، مستشار المحاسبة المعتمد (Srf)، بالعربية أو السويدية أو الإنجليزية. لدينا مكتبان في ترولهتان وميلرود، ونخدم الشركات في كل السويد رقميًا. وتجد جميع المواعيد المتكررة في مقالنا عن [المواعيد الضريبية للشركات في السويد](article:sweden-business-tax-deadlines). ونشرح النماذج خطوة بخطوة في دليلَي [ملحق NE](article:ne-bilaga-sole-trader) و[قواعد 3:12 ونموذج K10](article:k10-3-12-rules). [تواصل معنا بشأن إقرارك الضريبي](contact:tax-reporting).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-tax-general",
    "faq-tax-deadlines",
    "faq-tax-ink2-deadline",
    "faq-tax-ne-bilaga",
    "faq-tax-k10",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label:
        "Skatteverket: Deklarera för ett aktiebolag eller en ekonomisk förening",
      url: "https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraatettaktiebolagellerenekonomiskforening.4.46ae6b26141980f1e2d1261.html",
    },
    {
      label: "Skatteverket: Byråanstånd",
      url: "https://www.skatteverket.se/foretag/inkomstdeklaration/forredovisningsbyraer/byraanstand.4.5c1163881590be297b51a80.html",
    },
    {
      label: "Skatteverket: Skrivelse om byråanstånd (2025-11-03)",
      url: "https://www.skatteverket.se/omoss/varverksamhet/rapporterremissvarochskrivelser/skrivelser/2025/skrivelser2025/83505772025.5.16f588619a39f2c14a3f9.html",
    },
    {
      label: "Skatteverket: Belopp och procentsatser för fåmansföretag",
      url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/beloppochprocentsatser.4.34f3b0b713e2cf5455b7288.html",
    },
    {
      label: "Skatteverket: Belopp och procent 2026",
      url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
    },
  ],
};

export const taxReportingFaqs: Faq[] = [
  {
    id: "faq-tax-general",
    scope: { serviceKey: "tax-reporting" },
    question: {
      sv: "Vilken deklaration ska mitt företag lämna?",
      en: "Which tax return does my business need to file in Sweden?",
      ar: "ما الإقرار الضريبي الذي يجب أن تقدّمه شركتي في السويد؟",
    },
    answer: {
      sv: "Det beror på företagsformen. En enskild firma redovisar verksamheten på NE-bilagan, som lämnas med ägarens Inkomstdeklaration 1. Aktiebolag och ekonomiska föreningar lämnar Inkomstdeklaration 2 (INK2), där bolagsskatten på 20,6 procent räknas fram. Delägare i fåmansföretag lämnar dessutom blankett K10 med sin egen deklaration för att räkna fram gränsbeloppet för utdelning. Momsen redovisas i en separat momsdeklaration.",
      en: "It depends on the company type. A sole trader reports the business on the NE-bilaga, filed with the owner's Inkomstdeklaration 1. Limited companies and economic associations file Inkomstdeklaration 2 (INK2), where corporate tax of 20.6% is calculated. Shareholders in closely held companies also file form K10 with their own return to calculate their dividend allowance (gränsbelopp). VAT is reported separately in a VAT return (momsdeklaration).",
      ar: "يعتمد ذلك على شكل الشركة. صاحب الشركة الفردية (enskild firma) يُصرِّح بنشاطه في ملحق NE (NE-bilaga) مع إقراره الضريبي الشخصي (Inkomstdeklaration 1). والشركة المحدودة (AB) والجمعية الاقتصادية تقدّمان إقرار الشركات (INK2)، وفيه تُحسب ضريبة الشركات بنسبة 20.6%. ويقدّم الشركاء في الشركات المغلقة أيضًا نموذج K10 مع إقرارهم الشخصي لحساب الحد المسموح لتوزيع الأرباح. أما ضريبة القيمة المضافة (moms) فتُصرَّح في إقرار منفصل.",
    },
  },
  {
    id: "faq-tax-deadlines",
    scope: { serviceKey: "tax-reporting" },
    question: {
      sv: "Vad händer om jag missar sista dagen för deklarationen?",
      en: "What happens if I miss the tax return deadline?",
      ar: "ماذا يحدث إذا فاتني آخر موعد لتقديم الإقرار الضريبي؟",
    },
    answer: {
      sv: "Då tar Skatteverket ut en förseningsavgift. För aktiebolag och ekonomiska föreningar är den 6 250 kronor och blir totalt 12 500 kronor efter tre månader och 18 750 kronor efter fem månader. För enskild firma och andra är beloppen 1 250, 2 500 och 3 750 kronor. Aktiebolag kan inte få byråanstånd för INK2, så planera bokslutet i god tid före sista dagen.",
      en: "Skatteverket charges a late filing fee (förseningsavgift). For limited companies and economic associations it is SEK 6,250, rising to a total of SEK 12,500 after three months and SEK 18,750 after five months. For sole traders and others the amounts are SEK 1,250, 2,500 and 3,750. Limited companies cannot get byråanstånd for INK2, so plan the annual accounts well before the deadline.",
      ar: "تفرض مصلحة الضرائب (Skatteverket) رسوم تأخير (förseningsavgift). للشركة المحدودة والجمعية الاقتصادية تبلغ 6,250 كرونة، ويصل المجموع إلى 12,500 كرونة بعد ثلاثة أشهر و18,750 كرونة بعد خمسة أشهر. وللشركة الفردية وغيرها تبلغ 1,250 و2,500 و3,750 كرونة. ولا تحصل الشركة المحدودة على مهلة المكاتب (byråanstånd) لإقرار INK2، لذا خطّط للحسابات الختامية قبل الموعد بوقت كافٍ.",
    },
  },
  {
    id: "faq-tax-ink2-deadline",
    scope: { serviceKey: "tax-reporting" },
    question: {
      sv: "När ska ett aktiebolag lämna INK2?",
      en: "When does a limited company file its INK2 return?",
      ar: "متى تقدّم الشركة المحدودة إقرار INK2؟",
    },
    answer: {
      sv: "Det beror på när räkenskapsåret slutar. Ett aktiebolag med kalenderår som räkenskapsår ska lämna INK2 för 2026 digitalt senast 2 augusti 2027. Slutar räkenskapsåret i maj–juni 2026 är sista dagen 15 januari 2027, i juli–augusti 2026 är den 1 april 2027 och i januari–april 2027 är den 1 december 2027. På papper gäller en månad tidigare, och byråanstånd finns inte för INK2.",
      en: "It depends on when the financial year ends. A company whose financial year is the calendar year files INK2 for 2026 electronically by 2 August 2027. If the year ends in May–June 2026, the deadline is 15 January 2027; in July–August 2026, 1 April 2027; in January–April 2027, 1 December 2027. Paper returns are due one month earlier, and there is no byråanstånd for INK2.",
      ar: "يعتمد ذلك على تاريخ انتهاء السنة المالية (räkenskapsår). الشركة التي تتبع السنة الميلادية تقدّم إقرار INK2 لعام 2026 إلكترونيًا في موعد أقصاه 2 أغسطس 2027. وإذا انتهت السنة المالية في مايو–يونيو 2026 فالموعد 15 يناير 2027، وفي يوليو–أغسطس 2026 فهو 1 أبريل 2027، وفي يناير–أبريل 2027 فهو 1 ديسمبر 2027. والتقديم الورقي قبل ذلك بشهر، ولا توجد مهلة المكاتب لإقرار INK2.",
    },
  },
  {
    id: "faq-tax-ne-bilaga",
    scope: { serviceKey: "tax-reporting" },
    question: {
      sv: "När ska NE-bilagan för en enskild firma lämnas?",
      en: "When is the NE-bilaga for a sole trader due?",
      ar: "متى يجب تقديم ملحق NE للشركة الفردية؟",
    },
    answer: {
      sv: "NE-bilagan lämnas tillsammans med din Inkomstdeklaration 1. Enligt lagen är sista dagen 2 maj, och infaller den på en helg flyttas den till nästa vardag: 2026 blev det 4 maj. Samma dag gäller digitalt och på papper. Lämnas deklarationen genom en redovisningsbyrå med byråanstånd är sista dagen 15 juni 2027. Kommer den in för sent är förseningsavgiften 1 250 kronor.",
      en: "The NE-bilaga is filed with your Inkomstdeklaration 1. By law the deadline is 2 May, moved to the next weekday when it falls on a weekend or public holiday: in 2026 it was 4 May. The same date applies online and on paper. If the return is filed through an accounting firm with byråanstånd, the deadline is 15 June 2027. Filing late costs a fee of SEK 1,250.",
      ar: "يُقدَّم ملحق NE (NE-bilaga) مع إقرارك الضريبي الشخصي (Inkomstdeklaration 1). ينص القانون على أن آخر موعد هو 2 مايو، وإذا صادف عطلة ينتقل إلى يوم العمل التالي: في 2026 كان 4 مايو. والموعد نفسه للتقديم الإلكتروني والورقي. وإذا قُدِّم الإقرار عبر مكتب محاسبة لديه مهلة المكاتب (byråanstånd) فآخر موعد هو 15 يونيو 2027. والتأخير يكلّف رسومًا قدرها 1,250 كرونة.",
    },
  },
  {
    id: "faq-tax-k10",
    scope: { serviceKey: "tax-reporting" },
    question: {
      sv: "Vad ändras i 3:12-reglerna och K10 från 2026?",
      en: "What changes in the 3:12 rules and K10 from 2026?",
      ar: "ما الذي يتغير في قواعد 3:12 ونموذج K10 من 2026؟",
    },
    answer: {
      sv: "Från inkomstår 2026, alltså deklarationen 2027, ersätts förenklingsregeln av ett grundbelopp på 322 400 kronor. Det lönebaserade utrymmet blir 50 procent av din andel av lönerna över 644 800 kronor, och kraven på eget löneuttag och 4 procents ägande tas bort. Ränta räknas bara på omkostnadsbelopp över 100 000 kronor, och sparat utrymme räknas inte längre upp. Utdelning inom gränsbeloppet beskattas fortfarande med 20 procent.",
      en: "From income year 2026, the return filed in 2027, the simplification rule is replaced by a basic amount of SEK 322,400. The salary-based allowance becomes 50% of your share of wages above SEK 644,800, and the minimum-salary and 4% ownership requirements are removed. Interest is calculated only on a cost basis above SEK 100,000, and saved allowance is no longer uplifted. Dividends within the gränsbelopp are still taxed at 20%.",
      ar: "من سنة الدخل 2026، أي الإقرار المقدَّم في 2027، يحل مبلغ أساسي قدره 322,400 كرونة محل القاعدة المبسطة. وتصبح الحصة المبنية على الرواتب 50% من حصتك من الرواتب فيما يزيد على 644,800 كرونة، ويُلغى شرط الحد الأدنى للراتب وشرط ملكية 4%. وتُحسب الفائدة فقط على تكلفة الأسهم التي تزيد على 100,000 كرونة، ولم يعد الحد غير المستخدم يزداد بفائدة. وتبقى ضريبة الأرباح الموزعة ضمن الحد المسموح 20%.",
    },
  },
];
