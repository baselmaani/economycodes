import type { CityPage } from "../city-pages";

export const stockholm: CityPage = {
  id: "stockholm",
  municipalityCode: "0180",
  status: "pending",
  nearestOfficeId: "trollhattan",
  slug: { sv: "stockholm", en: "stockholm", ar: "ستوكهولم" },
  cityName: { sv: "Stockholm", en: "Stockholm", ar: "ستوكهولم" },
  metaTitle: {
    sv: "Redovisningsbyrå Stockholm: Srf, på distans",
    en: "Stockholm accountant, remote and Srf",
    ar: "مكتب محاسبة لشركات ستوكهولم عن بُعد",
  },
  metaDescription: {
    sv: "Redovisningsbyrå för Stockholmsföretag på distans. Srf-auktoriserad. Kommunalskatt 30,55 %, begravningsavgift och skattetabell 2026 förklarade.",
    en: "Remote accountant for Stockholm businesses, Srf-authorized. Stockholm's 30.55% municipal tax, its own burial fee and the 2026 tax table explained.",
    ar: "مكتب محاسبة معتمد من Srf يخدم شركات ستوكهولم عن بُعد، مع شرح الضريبة البلدية 30,55 بالمئة ورسوم الدفن وجدول الضريبة لعام 2026.",
  },
  title: {
    sv: "Redovisningsbyrå för företag i Stockholm",
    en: "Accountant for businesses in Stockholm",
    ar: "مكتب محاسبة للشركات في ستوكهولم",
  },
  intro: {
    sv: "Economy Codes AB är en Srf-auktoriserad redovisningsbyrå, men vi har inget kontor i Stockholm. Stockholmsföretag hjälper vi helt digitalt: underlagen kommer in via programmet, och vi hörs per telefon, e-post eller video. Vill du hellre träffas personligen tar vi emot på kontoret i Trollhättan. Bokföring, moms, lön och bokslut går att sköta med oss på svenska, engelska eller arabiska.",
    en: "Economy Codes AB is an Srf-authorized accounting firm, but we have no office in Stockholm. We help Stockholm businesses entirely online: your documents reach us through the software, and we talk by phone, e-mail or video. If you would rather meet in person, we see clients at our Trollhättan office. We handle bookkeeping, VAT, payroll and annual accounts in English, Swedish or Arabic.",
    ar: "Economy Codes AB مكتب محاسبة (redovisningsbyrå) معتمد من Srf، لكن ليس لدينا مكتب في ستوكهولم. نخدم شركات ستوكهولم إلكترونيًا بالكامل: تصلنا مستنداتك عبر البرنامج، ونتواصل بالهاتف أو البريد الإلكتروني أو الفيديو. وإذا فضّلت لقاءً شخصيًا نستقبلك في مكتبنا في ترولهتان. نساعدك في مسك الدفاتر (bokföring) وضريبة القيمة المضافة (moms) والرواتب والحسابات الختامية بالعربية أو السويدية أو الإنجليزية.",
  },
  localContacts: [
    {
      name: "Entreprenör Stockholm",
      role: {
        sv: "Stockholms stads kostnadsfria startprogram för dig som är folkbokförd i staden och har fyllt 18 år: workshops om kundbehov, konkurrens och prissättning, sedan individuell rådgivning. På svenska och engelska.",
        en: "The City of Stockholm's free start-up programme for residents aged 18 or over: workshops on customer needs, competition and pricing, then one-to-one advice. Run in Swedish and English.",
        ar: "برنامج مجاني من مدينة ستوكهولم لمن هو مسجل في سجل النفوس (folkbokförd) في المدينة وبلغ 18 عامًا: ورش عمل عن احتياجات العملاء والمنافسة والتسعير، ثم استشارة فردية. باللغتين السويدية والإنجليزية.",
      },
      url: "https://foretagsservice.stockholm/starta-eget-och-utveckla-foretag/entreprenor-stockholm/",
    },
    {
      name: "NyföretagarCentrum Stockholm",
      role: {
        sv: "Kostnadsfri och oberoende rådgivning till nya företagare. Tiderna för individuell rådgivning är just nu begränsade och det finns en väntelista.",
        en: "Free, independent advice for new business owners. One-to-one appointments are currently limited and there is a waiting list.",
        ar: "استشارات مجانية ومستقلة لأصحاب الشركات الجديدة. مواعيد الاستشارة الفردية محدودة حاليًا وهناك قائمة انتظار.",
      },
      url: "https://nyforetagarcentrum.se/stockholm/",
    },
    {
      name: "Almi Stockholm",
      role: {
        sv: "Lån, riskkapital och affärsrådgivning för små och medelstora företag, med ett första digitalt möte med en finansieringsrådgivare.",
        en: "Loans, risk capital and business advice for small and medium-sized companies, starting with a short online meeting with a financing adviser.",
        ar: "قروض ورأس مال مخاطر واستشارات أعمال للشركات الصغيرة والمتوسطة، تبدأ بلقاء قصير عبر الإنترنت مع مستشار تمويل.",
      },
      url: "https://www.almi.se/regioner/stockholm/",
    },
    {
      name: "Stockholm, Odenplan servicekontor",
      role: {
        sv: "Statens servicecenter, Odengatan 54. Hjälp med Skatteverkets ärenden och e-tjänster. Staden har fler servicekontor, bland annat i Kista och Liljeholmen.",
        en: "Statens servicecenter, Odengatan 54. Help with Skatteverket matters and e-services. The city has more service offices, including in Kista and Liljeholmen.",
        ar: "مركز الخدمات الحكومية (Statens servicecenter) في Odengatan 54. مساعدة في معاملات مصلحة الضرائب (Skatteverket) وخدماتها الإلكترونية. وفي المدينة مكاتب أخرى، منها في Kista وLiljeholmen.",
      },
      url: "https://www.statenssc.se/besok-servicekontor/stockholm-odenplan-servicekontor",
    },
  ],
  localFacts: [
    {
      text: {
        sv: "Den totala kommunala skattesatsen i Stockholm är 30,55 procent 2026: 18,22 procent till kommunen och 12,33 procent till regionen. Det är 0,05 procentenheter lägre än 2025, eftersom regionskatten sänktes. Satsen styr skatten på lön och på överskottet i en enskild firma.",
        en: "Stockholm's total municipal tax rate is 30.55 percent in 2026: 18.22 to the municipality and 12.33 to the region. That is 0.05 points lower than in 2025, because the regional tax was cut. The rate drives the tax on salaries and on a sole trader's profit.",
        ar: "إجمالي الضريبة البلدية (kommunalskatt) في ستوكهولم 30,55 بالمئة لعام 2026: 18,22 للبلدية و12,33 للإقليم. وهي أقل بـ0,05 نقطة مئوية من 2025 بعد خفض ضريبة الإقليم. وتحدد هذه النسبة الضريبة على الرواتب وعلى ربح الشركة الفردية.",
      },
      source: {
        label: "SCB: Totala kommunala skattesatser 2026, kommunvis",
        url: "https://www.scb.se/hitta-statistik/statistik-efter-amne/offentlig-ekonomi/finanser-for-den-kommunala-sektorn/kommunalskatterna/pong/tabell-och-diagram/totala-kommunala-skattesatser-2026-kommunvis/",
      },
    },
    {
      text: {
        sv: "Begravningsavgiften i Stockholms stad är 0,07 procent 2026, mot 0,292 procent i de flesta andra kommuner. Med den blir summan 30,62 procent, alltså skattetabell 31. Kyrkoavgiften skiljer sig mellan stadens församlingar, så för medlemmar i Svenska kyrkan blir tabellen 31 eller 32.",
        en: "The burial fee in the City of Stockholm is 0.07 percent in 2026, against 0.292 percent in most other municipalities. With it the total is 30.62 percent, which means tax table 31. The church fee differs between the city's parishes, so for Church of Sweden members the table is 31 or 32.",
        ar: "رسوم الدفن (begravningsavgift) في مدينة ستوكهولم 0,07 بالمئة لعام 2026، مقابل 0,292 بالمئة في معظم البلديات الأخرى. وبإضافتها يصبح المجموع 30,62 بالمئة، أي جدول الضريبة (skattetabell) رقم 31. وتختلف رسوم الكنيسة بين أبرشيات المدينة، فيكون الجدول 31 أو 32 لأعضاء كنيسة السويد.",
      },
      source: {
        label: "Skatteverket: Skattesatser för kommuner 2026",
        url: "https://www.skatteverket.se/download/18.1522bf3f19aea8075ba428/1765291540367/skattesatser-kommuner-2026.txt",
      },
    },
    {
      text: {
        sv: "Skattetabellens nummer är skattesatsen avrundad till heltal: 32,50 ger tabell 32 och 32,51 ger tabell 33. Skattesatsen är kommunalskatt, regionskatt och begravningsavgift, plus kyrkoavgift för medlemmar i Svenska kyrkan.",
        en: "The tax table number is the tax rate rounded to a whole number: 32.50 gives table 32 and 32.51 gives table 33. The rate is municipal tax, regional tax and the burial fee, plus the church fee for Church of Sweden members.",
        ar: "رقم جدول الضريبة هو نسبة الضريبة مقرّبة إلى عدد صحيح: 32,50 تعطي الجدول 32، و32,51 تعطي الجدول 33. وتشمل النسبة ضريبة البلدية والإقليم ورسوم الدفن، إضافة إلى رسوم الكنيسة لأعضاء كنيسة السويد.",
      },
      source: {
        label: "Skatteverket: Skattetabeller",
        url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/skattetabeller.4.96cca41179bad4b1aa8a46.html",
      },
    },
  ],
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "En redovisningsbyrå för Stockholm som arbetar digitalt",
      },
      {
        type: "paragraph",
        text: "Vi har inget kontor i Stockholm och gör inga besök hos företag där. Samarbetet bygger i stället på att allt material finns digitalt. Kvitton och fakturor fotograferar eller laddar du upp i programmet, kontoutdragen hämtas elektroniskt, och vi sköter [den löpande bokföringen](service:bookkeeping) i Fortnox, i vårt eget program eller i det system du redan har. Frågor tar du med Hadi Al Maani, auktoriserad redovisningskonsult och lönekonsult, per telefon, e-post eller videomöte. Den som hellre vill ses kan boka ett möte på [vårt kontor i Trollhättan](office:trollhattan), men inget i samarbetet kräver att du reser dit.",
      },
      {
        type: "heading",
        level: 2,
        text: "Skatten följer bostaden, inte företagets adress",
      },
      {
        type: "paragraph",
        text: "Många som driver företag i Stockholm bor i en grannkommun, och tvärtom. För skatten spelar det roll: kommunalskatten tas ut där du var folkbokförd den 1 november året före inkomståret, för 2026 alltså den 1 november 2025. Den som bodde i Stockholms stad då betalar enligt SCB 30,55 procent, varav 18,22 procent till kommunen och 12,33 procent till regionen. Det är 0,05 procentenheter lägre än 2025, eftersom regionskatten sänktes.",
      },
      {
        type: "paragraph",
        text: "Stockholm skiljer sig på ännu en punkt. Begravningsavgiften är 0,07 procent i Stockholms stad enligt Skatteverkets förteckning för 2026, mot 0,292 procent i de flesta andra kommuner. Tillsammans blir det 30,62 procent, och eftersom [skattetabellens](term:skattetabell) nummer är satsen avrundad till heltal gäller tabell 31. Kyrkoavgiften varierar mellan stadens församlingar, så för medlemmar i Svenska kyrkan blir det tabell 31 eller 32. Som arbetsgivare utgår du från den tabell som står på den anställdes A-skattsedel.",
      },
      {
        type: "heading",
        level: 3,
        text: "Räkneexempel, förenklat: 300 000 kr i vinst i enskild firma",
      },
      {
        type: "paragraph",
        text: "Anta att du har enskild firma, var folkbokförd i Stockholm den 1 november 2025 och redovisar 300 000 kr i överskott för 2026. Kommunalskatten blir 300 000 × 0,3055 = 91 650 kr och begravningsavgiften 300 000 × 0,0007 = 210 kr. Exemplet bortser från grundavdraget, avdraget för egenavgifter, skattereduktioner och statlig inkomstskatt. Egenavgifterna på 28,97 procent för 2026 kommer dessutom till. Den exakta skatten räknar Skatteverket fram när [inkomstdeklarationen med NE-bilaga](service:tax-reporting) är inlämnad.",
      },
      {
        type: "heading",
        level: 2,
        text: "Kostnadsfritt stöd i staden att börja med",
      },
      {
        type: "paragraph",
        text: "Innan du anlitar en byrå finns offentligt finansierad hjälp att ta del av. Den ersätter inte bokföringen, men den kan göra starten enklare.",
      },
      {
        type: "list",
        items: [
          "Entreprenör Stockholm är stadens program för dig som är folkbokförd i Stockholms stad och har fyllt 18 år. Det börjar med workshops om kundbehov, konkurrens och prissättning och fortsätter med individuell rådgivning. Allt stöd är kostnadsfritt och ges på svenska och engelska.",
          "NyföretagarCentrum Stockholm ger oberoende rådgivning till nya företagare, men har just nu ett begränsat antal tider och en väntelista.",
          "Almi Stockholm erbjuder lån, riskkapital och affärsrådgivning till små och medelstora företag.",
          "Statens servicecenter har flera servicekontor i staden, till exempel vid Odenplan på Odengatan 54, i Kista och i Liljeholmen. Där får du hjälp med Skatteverkets e-tjänster och ärenden.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Vad vi kan ta över när verksamheten växer",
      },
      {
        type: "paragraph",
        text: "Behoven i ett konsultbolag på Kungsholmen och en butik i Skärholmen är olika, så upplägget formas efter verksamheten. Säljer du mycket eller till kunder i flera länder kan [momsdeklarationen](service:vat-reporting) bli det mest tidskrävande momentet. Med anställda sköter vi [lönerna och arbetsgivardeklarationen](service:payroll) varje månad. Funderar du på att gå från enskild firma till aktiebolag hjälper vi dig att [registrera den nya bolagsformen](service:business-registration), och aktiebolaget behöver sedan [bokslut och årsredovisning](service:annual-closing) varje år.",
      },
      {
        type: "paragraph",
        text: "Beskriv ditt företag i [kontaktformuläret](contact:bookkeeping), så återkommer vi med ett förslag på hur arbetet kan delas mellan dig och oss. Skriv på svenska, engelska eller arabiska.",
      },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "An accounting firm for Stockholm that works online",
      },
      {
        type: "paragraph",
        text: "We have no office in Stockholm and do not visit businesses there. Instead, the work rests on everything being digital. You photograph or upload receipts and invoices in the software, bank statements come in electronically, and we keep [your books](service:bookkeeping) in Fortnox, in our own program or in the system you already use. You take your questions to Hadi Al Maani, an authorized accounting and payroll consultant, by phone, e-mail or video call. If you prefer to meet, you can book a meeting at [our Trollhättan office](office:trollhattan), but nothing in the arrangement requires you to travel there.",
      },
      {
        type: "heading",
        level: 2,
        text: "Your tax follows your home, not your business address",
      },
      {
        type: "paragraph",
        text: "Plenty of people who run a business in Stockholm live in a neighbouring municipality, and the other way round. That matters for tax: municipal tax goes to the municipality where you were registered as resident (folkbokförd) on 1 November of the year before the income year, so for 2026 that is 1 November 2025. Someone living in the City of Stockholm on that date pays 30.55 percent according to SCB: 18.22 to the municipality and 12.33 to the region. That is 0.05 points lower than in 2025, because the regional tax was cut.",
      },
      {
        type: "paragraph",
        text: "Stockholm differs in one more way. The burial fee in the City of Stockholm is 0.07 percent in Skatteverket's 2026 list, against 0.292 percent in most other municipalities. Together that makes 30.62 percent, and since the [tax table](term:skattetabell) number is the rate rounded to a whole number, table 31 applies. The church fee varies between the city's parishes, so Church of Sweden members end up on table 31 or 32. As an employer you use the table printed on the employee's A-skattsedel.",
      },
      {
        type: "heading",
        level: 3,
        text: "Worked example, simplified: SEK 300,000 profit as a sole trader",
      },
      {
        type: "paragraph",
        text: "Say you are a sole trader (enskild firma), were registered in Stockholm on 1 November 2025 and report a profit of SEK 300,000 for 2026. Municipal tax comes to 300,000 × 0.3055 = SEK 91,650 and the burial fee to 300,000 × 0.0007 = SEK 210. The example ignores the basic allowance, the deduction for social security contributions, tax reductions and state income tax. The contributions themselves (egenavgifter, 28.97 percent in 2026) come on top. Skatteverket works out the exact tax once [the tax return with its NE-bilaga](service:tax-reporting) is filed.",
      },
      {
        type: "heading",
        level: 2,
        text: "Free support in the city to start with",
      },
      {
        type: "paragraph",
        text: "Before you hire a firm, there is publicly funded help to make use of. It does not replace bookkeeping, but it can make the start easier.",
      },
      {
        type: "list",
        items: [
          "Entreprenör Stockholm is the city's programme for residents of the City of Stockholm aged 18 or over. It starts with workshops on customer needs, competition and pricing and continues with one-to-one advice. All support is free and given in Swedish and English.",
          "NyföretagarCentrum Stockholm gives independent advice to new business owners, but currently has a limited number of appointments and a waiting list.",
          "Almi Stockholm offers loans, risk capital and business advice to small and medium-sized companies.",
          "Statens servicecenter has several service offices in the city, for example at Odenplan (Odengatan 54), in Kista and in Liljeholmen, where you get help with Skatteverket's e-services and matters.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "What we can take over as the business grows",
      },
      {
        type: "paragraph",
        text: "A consultancy on Kungsholmen and a shop in Skärholmen need different things, so the set-up follows the business. If you sell a lot, or to customers in several countries, the [VAT return (momsdeklaration)](service:vat-reporting) can become the most time-consuming task. With staff, we run [payroll and the employer declaration (AGI)](service:payroll) every month. If you are thinking of moving from sole trader to limited company, we help you [register the new company form](service:business-registration), and the limited company then needs [annual accounts and an annual report](service:annual-closing) every year.",
      },
      {
        type: "paragraph",
        text: "Describe your business in the [contact form](contact:bookkeeping), and we will come back with a suggestion for how the work could be split between you and us. Write in English, Swedish or Arabic.",
      },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "مكتب محاسبة يخدم ستوكهولم إلكترونيًا",
      },
      {
        type: "paragraph",
        text: "ليس لدينا مكتب في ستوكهولم، ولا نزور الشركات هناك. يقوم التعاون على أن تكون كل المستندات رقمية. تصوّر الإيصالات والفواتير أو ترفعها في البرنامج، وتصل كشوف الحساب إلكترونيًا، ونتولى [مسك الدفاتر (bokföring)](service:bookkeeping) في Fortnox أو في برنامجنا أو في النظام الذي تستخدمه حاليًا. وتطرح أسئلتك على هادي المعاني، مستشار المحاسبة المعتمد ومستشار الرواتب المعتمد (Srf)، بالهاتف أو البريد الإلكتروني أو مكالمة فيديو. وإذا فضّلت اللقاء يمكنك حجز موعد في [مكتبنا في ترولهتان](office:trollhattan)، لكن التعاون لا يتطلب منك السفر إليه.",
      },
      {
        type: "heading",
        level: 2,
        text: "الضريبة تتبع مكان سكنك لا عنوان شركتك",
      },
      {
        type: "paragraph",
        text: "كثير ممن يديرون شركة في ستوكهولم يسكنون في بلدية مجاورة، والعكس صحيح. وهذا مهم للضريبة: تُدفع الضريبة البلدية (kommunalskatt) للبلدية التي كنت مسجلًا فيها في سجل النفوس (folkbokförd) يوم 1 نوفمبر من السنة السابقة لسنة الدخل، أي 1 نوفمبر 2025 بالنسبة لعام 2026. ومن كان يسكن مدينة ستوكهولم في ذلك التاريخ يدفع 30,55 بالمئة حسب هيئة الإحصاء (SCB): 18,22 للبلدية و12,33 للإقليم. وهي أقل بـ0,05 نقطة مئوية من 2025 بعد خفض ضريبة الإقليم.",
      },
      {
        type: "paragraph",
        text: "وتختلف ستوكهولم في أمر آخر. فرسوم الدفن (begravningsavgift) في مدينة ستوكهولم 0,07 بالمئة في قائمة مصلحة الضرائب (Skatteverket) لعام 2026، مقابل 0,292 بالمئة في معظم البلديات الأخرى. فيصبح المجموع 30,62 بالمئة، ولأن رقم [جدول الضريبة (skattetabell)](term:skattetabell) هو النسبة مقرّبة إلى عدد صحيح، يُطبَّق الجدول 31. وتختلف رسوم الكنيسة بين أبرشيات المدينة، فيكون الجدول 31 أو 32 لأعضاء كنيسة السويد. وصاحب العمل يعتمد الجدول المذكور في البطاقة الضريبية للموظف (A-skattsedel).",
      },
      {
        type: "heading",
        level: 3,
        text: "مثال حسابي مبسّط: ربح 300 000 كرونة في شركة فردية",
      },
      {
        type: "paragraph",
        text: "لنفترض أن لديك شركة فردية (enskild firma)، وكنت مسجلًا في ستوكهولم في 1 نوفمبر 2025، وحققت ربحًا قدره 300 000 كرونة في 2026. تكون الضريبة البلدية 300 000 × 0,3055 = 91 650 كرونة، ورسوم الدفن 300 000 × 0,0007 = 210 كرونات. يتجاهل المثال الخصم الأساسي وخصم الاشتراكات الذاتية والتخفيضات الضريبية وضريبة الدخل الحكومية. وتُضاف الاشتراكات الذاتية (egenavgifter) بنسبة 28,97 بالمئة لعام 2026. وتحسب مصلحة الضرائب الضريبة الدقيقة بعد تقديم [الإقرار الضريبي (inkomstdeklaration) مع ملحق NE (NE-bilaga)](service:tax-reporting).",
      },
      {
        type: "heading",
        level: 2,
        text: "دعم مجاني في المدينة للبداية",
      },
      {
        type: "paragraph",
        text: "قبل أن تتعاقد مع مكتب محاسبة، هناك مساعدة ممولة من القطاع العام يمكنك الاستفادة منها. لا تغني عن مسك الدفاتر، لكنها تسهّل البداية.",
      },
      {
        type: "list",
        items: [
          "Entreprenör Stockholm برنامج المدينة لمن هو مسجل في مدينة ستوكهولم وبلغ 18 عامًا. يبدأ بورش عمل عن احتياجات العملاء والمنافسة والتسعير، ثم استشارة فردية. كل الدعم مجاني، ويُقدَّم بالسويدية والإنجليزية.",
          "يقدّم NyföretagarCentrum Stockholm استشارات مستقلة لأصحاب الشركات الجديدة، لكن مواعيده محدودة حاليًا ولديه قائمة انتظار.",
          "تقدّم Almi Stockholm قروضًا ورأس مال مخاطر واستشارات أعمال للشركات الصغيرة والمتوسطة.",
          "لمركز الخدمات الحكومية (Statens servicecenter) عدة مكاتب في المدينة، مثل مكتب Odenplan في Odengatan 54 ومكتبي Kista وLiljeholmen، وفيها تحصل على مساعدة في خدمات مصلحة الضرائب الإلكترونية ومعاملاتها.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "ما الذي يمكننا تولّيه مع نمو نشاطك",
      },
      {
        type: "paragraph",
        text: "تختلف احتياجات شركة استشارات في Kungsholmen عن متجر في Skärholmen، لذلك نبني الترتيب حسب نشاطك. إذا كانت مبيعاتك كبيرة أو لعملاء في عدة دول، فقد يصبح [إقرار ضريبة القيمة المضافة (momsdeklaration)](service:vat-reporting) أكثر المهام استهلاكًا للوقت. وإذا كان لديك موظفون نتولى [إدارة الرواتب (löneadministration) وإقرار صاحب العمل (AGI)](service:payroll) كل شهر. وإذا كنت تفكر في الانتقال من شركة فردية إلى شركة محدودة (aktiebolag)، نساعدك في [تسجيل الشكل الجديد للشركة](service:business-registration)، ثم تحتاج الشركة المحدودة إلى [الحسابات الختامية (bokslut) والتقرير السنوي (årsredovisning)](service:annual-closing) كل عام.",
      },
      {
        type: "paragraph",
        text: "صف لنا شركتك عبر [نموذج التواصل](contact:bookkeeping)، وسنعود إليك باقتراح لتقسيم العمل بينك وبيننا. اكتب بالعربية أو السويدية أو الإنجليزية.",
      },
    ],
  },
  faqs: [
    {
      id: "faq-city-stockholm-neighbour",
      question: {
        sv: "Jag bor utanför Stockholm men har firman i stan. Vilken kommunalskatt betalar jag?",
        en: "I live outside Stockholm but run my business in the city. Which municipal tax do I pay?",
        ar: "أسكن خارج ستوكهولم لكن شركتي في المدينة. ما الضريبة البلدية التي أدفعها؟",
      },
      answer: {
        sv: "Du betalar skattesatsen i den kommun där du var folkbokförd, inte där firman har sin adress. För inkomståret 2026 avgör folkbokföringen den 1 november 2025. Bodde du då i en grannkommun gäller dess skattesats, även för överskottet i en enskild firma. Stockholms 30,55 procent gäller bara den som var folkbokförd i Stockholms stad det datumet.",
        en: "You pay the rate of the municipality where you were registered as resident, not where the business has its address. For the 2026 income year, your registration on 1 November 2025 decides it. If you lived in a neighbouring municipality then, its rate applies, including to a sole trader's profit. Stockholm's 30.55 percent applies only to people registered in the City of Stockholm on that date.",
        ar: "تدفع نسبة البلدية التي كنت مسجلًا فيها في سجل النفوس، لا البلدية التي فيها عنوان الشركة. ولسنة الدخل 2026 يُعتمد تسجيلك في 1 نوفمبر 2025. فإذا كنت تسكن حينها في بلدية مجاورة تُطبَّق نسبتها، حتى على ربح الشركة الفردية. أما نسبة ستوكهولم البالغة 30,55 بالمئة فتنطبق فقط على من كان مسجلًا في مدينة ستوكهولم في ذلك التاريخ.",
      },
    },
    {
      id: "faq-city-stockholm-table",
      question: {
        sv: "Vilken skattetabell gäller för anställda som bor i Stockholm 2026?",
        en: "Which tax table applies in 2026 to employees who live in Stockholm?",
        ar: "ما جدول الضريبة الذي ينطبق في 2026 على الموظفين الذين يسكنون ستوكهولم؟",
      },
      answer: {
        sv: "Tabell 31 för den som inte är med i Svenska kyrkan. Kommunalskatt och regionskatt är 30,55 procent och Stockholms egen begravningsavgift 0,07 procent, sammanlagt 30,62, som avrundas till 31. För kyrkomedlemmar beror kyrkoavgiften på församlingen och tabellen blir 31 eller 32. Arbetsgivaren använder den tabell som står på den anställdes A-skattsedel.",
        en: "Table 31 for people who are not members of the Church of Sweden. Municipal and regional tax are 30.55 percent and Stockholm's own burial fee 0.07 percent, 30.62 in total, which rounds to 31. For church members the church fee depends on the parish and the table is 31 or 32. The employer uses the table on the employee's A-skattsedel.",
        ar: "الجدول 31 لمن ليس عضوًا في كنيسة السويد. ضريبة البلدية والإقليم 30,55 بالمئة، ورسوم الدفن الخاصة بستوكهولم 0,07 بالمئة، والمجموع 30,62 يُقرَّب إلى 31. ولأعضاء الكنيسة تعتمد رسوم الكنيسة على الأبرشية فيكون الجدول 31 أو 32. ويستخدم صاحب العمل الجدول المذكور في البطاقة الضريبية للموظف (A-skattsedel).",
      },
    },
    {
      id: "faq-city-stockholm-free-advice",
      question: {
        sv: "Finns det gratis starthjälp för företagare i Stockholm?",
        en: "Is there free start-up help for business owners in Stockholm?",
        ar: "هل توجد مساعدة مجانية لبدء شركة في ستوكهولم؟",
      },
      answer: {
        sv: "Ja. Stockholms stad driver Entreprenör Stockholm, ett kostnadsfritt program med workshops och individuell rådgivning för dig som är folkbokförd i staden och har fyllt 18 år. NyföretagarCentrum Stockholm ger också gratis rådgivning men har en väntelista just nu. Ingen av dem sköter bokföringen åt dig, så när företaget är igång behöver du göra den själv eller ta hjälp av en byrå.",
        en: "Yes. The City of Stockholm runs Entreprenör Stockholm, a free programme with workshops and one-to-one advice for residents aged 18 or over. NyföretagarCentrum Stockholm also gives free advice but currently has a waiting list. Neither keeps your books, so once the business is running you need to do them yourself or get help from a firm.",
        ar: "نعم. تدير مدينة ستوكهولم برنامج Entreprenör Stockholm المجاني، وفيه ورش عمل واستشارة فردية لمن هو مسجل في المدينة وبلغ 18 عامًا. ويقدّم NyföretagarCentrum Stockholm أيضًا استشارات مجانية، لكن لديه قائمة انتظار حاليًا. ولا تتولى أي منهما مسك دفاترك، فبعد بدء النشاط عليك القيام به بنفسك أو الاستعانة بمكتب محاسبة.",
      },
    },
    {
      id: "faq-city-stockholm-remote",
      question: {
        sv: "Kan en redovisningsbyrå utan kontor i Stockholm sköta mitt företag?",
        en: "Can an accounting firm without a Stockholm office look after my business?",
        ar: "هل يمكن لمكتب محاسبة ليس له مكتب في ستوكهولم أن يخدم شركتي؟",
      },
      answer: {
        sv: "Ja. Underlag, bokföring, momsdeklarationer och arbetsgivardeklarationer hanteras digitalt, och kontakten med Skatteverket och Bolagsverket sker via e-tjänster. Vi arbetar i Fortnox, i vårt eget program eller i ditt nuvarande system, och du pratar med Hadi per telefon, e-post eller video. Vill du träffas på plats bokar vi en tid på kontoret i Trollhättan.",
        en: "Yes. Documents, bookkeeping, VAT returns and employer declarations are handled digitally, and dealings with Skatteverket and Bolagsverket go through e-services. We work in Fortnox, our own program or your current system, and you talk to Hadi by phone, e-mail or video. If you want to meet in person, we book a time at the Trollhättan office.",
        ar: "نعم. تُدار المستندات ومسك الدفاتر وإقرارات ضريبة القيمة المضافة وإقرارات صاحب العمل إلكترونيًا، ويتم التعامل مع مصلحة الضرائب وهيئة تسجيل الشركات (Bolagsverket) عبر الخدمات الإلكترونية. نعمل في Fortnox أو برنامجنا أو نظامك الحالي، وتتحدث مع هادي بالهاتف أو البريد الإلكتروني أو الفيديو. وإذا أردت لقاءً شخصيًا نحدد موعدًا في مكتب ترولهتان.",
      },
    },
  ],
  lastReviewed: "2026-12-08",
};
