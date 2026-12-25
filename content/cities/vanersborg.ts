import type { CityPage } from "../city-pages";

const SCB_RATES_2026 =
  "https://www.scb.se/hitta-statistik/statistik-efter-amne/offentlig-ekonomi/finanser-for-den-kommunala-sektorn/kommunalskatterna/pong/tabell-och-diagram/totala-kommunala-skattesatser-2026-kommunvis/";

export const vanersborg: CityPage = {
  id: "vanersborg",
  municipalityCode: "1487",
  status: "pending",
  nearestOfficeId: "trollhattan",
  slug: { sv: "vanersborg", en: "vanersborg", ar: "فينرسبوري" },
  cityName: { sv: "Vänersborg", en: "Vänersborg", ar: "فينرسبوري" },
  metaTitle: {
    sv: "Redovisningsbyrå för företag i Vänersborg",
    en: "Accountant for businesses in Vänersborg",
    ar: "مكتب محاسبة لشركات فينرسبوري",
  },
  metaDescription: {
    sv: "Srf-auktoriserad redovisningsbyrå för företag i Vänersborg: digital bokföring, moms och lön, möten i Trollhättan. Kommunalskatten 2026 förklarad.",
    en: "Srf-authorized accountant for businesses in Vänersborg: online bookkeeping, VAT and payroll, meetings in Trollhättan, and the 2026 local tax rate explained.",
    ar: "مكتب محاسبة معتمد من Srf لشركات فينرسبوري: مسك الدفاتر والرواتب وضريبة القيمة المضافة عن بُعد، ولقاءات في ترولهتان، مع شرح الضريبة البلدية لعام 2026.",
  },
  title: {
    sv: "Redovisningsbyrå för företag i Vänersborg",
    en: "Accounting for businesses in Vänersborg",
    ar: "مكتب محاسبة لشركات فينرسبوري",
  },
  intro: {
    sv: "Economy Codes AB är en Srf-auktoriserad redovisningsbyrå som arbetar digitalt med företag i Vänersborg. Vi har inget kontor i Vänersborg; närmast ligger vårt kontor i Trollhättan, där du kan träffa oss när det behövs. Bokföring, moms, lön, bokslut och deklaration sköter vi på distans, och du väljer själv mellan svenska, engelska och arabiska.",
    en: "Economy Codes AB is an Srf-authorized accounting firm that works online with businesses in Vänersborg. We have no office in Vänersborg; our nearest office is in Trollhättan, where you can meet us when needed. We handle bookkeeping, VAT, payroll, annual accounts and tax returns remotely, in Swedish, English or Arabic.",
    ar: "Economy Codes AB مكتب محاسبة معتمد من Srf، ويعمل إلكترونيًا مع الشركات في فينرسبوري. ليس لدينا مكتب في فينرسبوري، وأقرب مكاتبنا في ترولهتان حيث يمكنك مقابلتنا عند الحاجة. نتولى مسك الدفاتر (bokföring) وضريبة القيمة المضافة (moms) والرواتب والحسابات الختامية (bokslut) والإقرار الضريبي عن بُعد، بالعربية أو السويدية أو الإنجليزية.",
  },
  localContacts: [
    {
      name: "Vänersborgs kommun, avdelningen för näringsliv och strategisk samhällsplanering",
      role: {
        sv: "Hjälper dig hitta rätt kontakter i kommunen, samordnar ärenden, stöttar nyetableringar och ordnar FrukostForum för näringslivet en gång i månaden.",
        en: "Helps you find the right people at the municipality, coordinates cases, supports new establishments and runs a monthly business breakfast (FrukostForum).",
        ar: "تساعدك على الوصول إلى الجهة المناسبة في البلدية، وتنسّق الملفات، وتدعم الشركات الجديدة، وتنظم لقاء فطور شهريًا لأصحاب الأعمال (FrukostForum).",
      },
      url: "https://www.vanersborg.se/naringsliv-och-arbete/avdelningen-for-naringsliv-och-strategisk-samhallsplanering",
    },
    {
      name: "Statens servicecenter, Vänersborg servicekontor",
      role: {
        sv: "Personlig hjälp på Residensgatan 17 i ärenden hos Skatteverket, Försäkringskassan, Pensionsmyndigheten och Arbetsförmedlingen.",
        en: "In-person help at Residensgatan 17 with matters at Skatteverket, Försäkringskassan, Pensionsmyndigheten and Arbetsförmedlingen.",
        ar: "مساعدة شخصية في Residensgatan 17 في المعاملات مع مصلحة الضرائب (Skatteverket) وصندوق التأمينات (Försäkringskassan) وهيئة التقاعد ومكتب العمل.",
      },
      url: "https://www.statenssc.se/besok-servicekontor/vanersborg-servicekontor",
    },
    {
      name: "Almi Företagspartner Väst, Trollhättan",
      role: {
        sv: "Lån, affärsutveckling och mentorskap för företag i regionen, med kontor på Nohabgatan 14 i Trollhättan.",
        en: "Loans, business development and mentoring for companies in the region, with an office at Nohabgatan 14 in Trollhättan.",
        ar: "قروض وتطوير أعمال وإرشاد للشركات في المنطقة، ولها مكتب في Nohabgatan 14 في ترولهتان.",
      },
      url: "https://www.almi.se/kontaktcenter/hitta-kontor/?region=22",
    },
  ],
  localFacts: [
    {
      text: {
        sv: "Den totala kommunala skattesatsen i Vänersborg är 33,69 procent 2026 (kommun 22,21 + region 11,48), oförändrad mot 2025. Den avgör skatten på en enskild firmas överskott och skatteavdraget på lön till den som är folkbokförd i kommunen.",
        en: "Vänersborg's total local income tax rate is 33.69% in 2026 (municipality 22.21 + region 11.48), unchanged from 2025. It sets the tax on a sole trader's profit and the tax withheld from the pay of employees registered in the municipality.",
        ar: "إجمالي الضريبة البلدية في فينرسبوري 33.69 في المئة لعام 2026 (البلدية 22.21 + المنطقة 11.48)، دون تغيير عن 2025. وهي تحدد الضريبة على ربح الشركة الفردية، والضريبة المقتطعة من رواتب المسجلين سكانيًا في البلدية.",
      },
      source: {
        label: "SCB: Totala kommunala skattesatser 2026, kommunvis",
        url: SCB_RATES_2026,
      },
    },
    {
      text: {
        sv: "Skatteverkets skattetabell väljs genom att skattesatsen avrundas till heltal: 33,69 procent ger tabell 34.",
        en: "Skatteverket's tax table (skattetabell) is chosen by rounding the rate to a whole number: 33.69% gives table 34.",
        ar: "يُختار جدول الضريبة (skattetabell) لدى مصلحة الضرائب بتقريب النسبة إلى عدد صحيح: 33.69 في المئة تعني الجدول 34.",
      },
      source: {
        label: "Skatteverket: Skattetabeller",
        url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/skattetabeller",
      },
    },
  ],
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Redovisningsbyrå för företag i Vänersborg",
      },
      {
        type: "paragraph",
        text: "Ett företag i Vänersborg behöver ingen byrå i samma stad för att få ordning på ekonomin. Hos oss sker nästan allt via nätet: du fotograferar eller laddar upp kvitton och leverantörsfakturor, kopplar bankens kontoutdrag och tar frågorna per mejl, telefon eller videomöte. Vi arbetar i Fortnox, i [bokföringsprogrammet Boknova](page:/bokforingsprogram) eller i det program du redan har. Vill du hellre sitta ner tillsammans, till exempel när bokslutet ska gås igenom, bokar vi ett möte på [kontoret i Trollhättan](office:trollhattan).",
      },
      {
        type: "heading",
        level: 2,
        text: "Kommunalskatten 2026 och vad den gör med din vinst",
      },
      {
        type: "paragraph",
        text: "Den totala kommunala skattesatsen i Vänersborg är 33,69 procent 2026: 22,21 procent går till kommunen och 11,48 procent till Västra Götalandsregionen, samma nivå som 2025. Satsen märks på två ställen i ekonomin. För en enskild firma är det procenten som tas ut på överskottet i deklarationen. För ett företag med anställda styr den skatteavdraget på lönen, men bara för dem som var folkbokförda i Vänersborg den 1 november året före. Tabellen följer alltså den anställdes hemkommun, inte företagets adress.",
      },
      {
        type: "paragraph",
        text: "Ett förenklat räkneexempel: en enskild näringsidkare i Vänersborg har en beskattningsbar förvärvsinkomst på 300 000 kronor för 2026. Kommunalskatten blir 300 000 × 33,69 % = 101 070 kronor. Statlig inkomstskatt tillkommer inte, eftersom skiktgränsen för 2026 är 643 000 kronor. Exemplet bortser från egenavgifter, begravningsavgift och kyrkoavgift och visar bara hur skattesatsen slår igenom. När en arbetsgivare väljer skattetabell avrundas satsen till heltal, så 33,69 procent ger tabell 34. Kontrollera ändå den anställdes uppgifter, eftersom kyrkoavgiften också ingår i beräkningen av tabellerna.",
      },
      {
        type: "heading",
        level: 2,
        text: "Här får du hjälp lokalt",
      },
      {
        type: "list",
        items: [
          "Kommunens avdelning för näringsliv och strategisk samhällsplanering hjälper dig hitta rätt kontakter i kommunen och samordnar ärenden. Den ordnar också FrukostForum för näringslivet en gång i månaden.",
          "Kommunens sida om att starta företag hänvisar till Nyföretagarcentrum Väst för frågor i uppstarten och till Almi Väst, som har kontor på Nohabgatan i Trollhättan.",
          "Statens servicecenter har ett servicekontor på Residensgatan 17, där du kan få hjälp i ärenden hos bland annat Skatteverket.",
          "Skatteverket håller kostnadsfria webbseminarier om skatter och avgifter för den som driver företag.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Gröna näringar, besöksnäring och industri",
      },
      {
        type: "paragraph",
        text: "Kommunens egen förteckning över stöd till företag pekar ut några branscher: LRF och Gröna Klustret på Nuntorp för de gröna näringarna i Fyrbodal, IUC Väst för industriföretag och Visit Trollhättan Vänersborg för besöksnäringen. I Brålanda finns en egen företagarförening med omkring hundra medlemsföretag.",
      },
      {
        type: "paragraph",
        text: "Branscherna ställer olika krav på redovisningen. Ett hotell eller en restaurang tar ut 12 procent moms på sina tjänster, medan livsmedel har 6 procent från 1 april 2026 till 31 december 2027. Då måste kassan och [momsdeklarationen](service:vat-reporting) hålla isär satserna. En gård eller verkstad med anställda behöver fungerande [löneadministration](service:payroll), och varje aktiebolag ska till sist ha ett [bokslut med årsredovisning](service:annual-closing). Grunden är densamma för alla: en [löpande bokföring](service:bookkeeping) som hålls uppdaterad.",
      },
      {
        type: "heading",
        level: 2,
        text: "Nästa steg",
      },
      {
        type: "paragraph",
        text: "Berätta kort om företaget i [kontaktformuläret](contact:bookkeeping): företagsform, ungefär hur många verifikationer det blir i månaden och vilket program du använder. Hadi Al Maani, auktoriserad redovisningskonsult och lönekonsult genom Srf konsulterna, går sedan igenom hur ett samarbete kan se ut, på svenska, engelska eller arabiska.",
      },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "An accounting firm for businesses in Vänersborg",
      },
      {
        type: "paragraph",
        text: "A business in Vänersborg doesn't need an accountant in the same town to keep its finances in order. Almost everything we do happens online: you photograph or upload receipts and supplier invoices, connect your bank statements and ask questions by email, phone or video call. We work in Fortnox, in the [Boknova accounting software](page:/bokforingsprogram) or in the program you already have. If you would rather sit down together, for example to go through the annual accounts, we book a meeting at [our Trollhättan office](office:trollhattan).",
      },
      {
        type: "heading",
        level: 2,
        text: "The 2026 local tax rate and what it does to your profit",
      },
      {
        type: "paragraph",
        text: "Vänersborg's total local income tax rate is 33.69% in 2026: 22.21% goes to the municipality and 11.48% to the Västra Götaland region, the same as in 2025. You notice it in two places. For a sole trader (enskild firma), it is the rate charged on the profit in the tax return. For an employer, it decides the tax withheld from pay, but only for employees who were registered in Vänersborg (folkbokförda) on 1 November of the previous year. The table follows where the employee lives, not where the company is based.",
      },
      {
        type: "paragraph",
        text: "A simplified example: a sole trader in Vänersborg has taxable earned income of SEK 300,000 for 2026. The local tax is 300,000 × 33.69% = SEK 101,070. No state income tax is added, because the 2026 threshold (skiktgräns) is SEK 643,000. The example leaves out self-employment contributions (egenavgifter), the burial fee and church fee, and only shows how the rate works. When an employer picks a tax table, the rate is rounded to a whole number, so 33.69% gives table 34. Still check each employee's details, because the church fee is also part of how the tables are calculated.",
      },
      {
        type: "heading",
        level: 2,
        text: "Where to get help locally",
      },
      {
        type: "list",
        items: [
          "The municipality's business and strategic planning department helps you find the right contacts at the municipality and coordinates cases. It also runs FrukostForum, a business breakfast held once a month.",
          "The municipality's start-up page refers new founders to Nyföretagarcentrum Väst and to Almi Väst, which has an office on Nohabgatan in Trollhättan.",
          "Statens servicecenter has a service office at Residensgatan 17, where you can get help with matters at Skatteverket and other agencies.",
          "Skatteverket holds free webinars on taxes and fees for people who run a business.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Farming, tourism and industry",
      },
      {
        type: "paragraph",
        text: "The municipality's own list of business support points to a few sectors: LRF and Gröna Klustret at Nuntorp for farming and forestry across Fyrbodal, IUC Väst for industrial companies, and Visit Trollhättan Vänersborg for tourism businesses. Brålanda has its own business association with around a hundred member companies.",
      },
      {
        type: "paragraph",
        text: "Each sector puts different demands on the accounts. A hotel or restaurant charges 12% VAT on its services, while food is taxed at 6% from 1 April 2026 to 31 December 2027, so the till and the [VAT return](service:vat-reporting) must keep the rates apart. A farm or workshop with staff needs reliable [payroll](service:payroll), and every limited company eventually needs [annual accounts and an annual report](service:annual-closing). The foundation is the same for everyone: [bookkeeping](service:bookkeeping) that is kept up to date.",
      },
      {
        type: "heading",
        level: 2,
        text: "Next step",
      },
      {
        type: "paragraph",
        text: "Tell us briefly about your business in the [contact form](contact:bookkeeping): the type of company, roughly how many vouchers you have a month and which program you use. Hadi Al Maani, authorized accounting and payroll consultant through Srf konsulterna, then goes through how working together could look, in Swedish, English or Arabic.",
      },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "مكتب محاسبة (redovisningsbyrå) لشركات فينرسبوري",
      },
      {
        type: "paragraph",
        text: "لا تحتاج شركتك في فينرسبوري إلى مكتب محاسبة في المدينة نفسها كي تنظم أمورها المالية. معنا يتم كل شيء تقريبًا عبر الإنترنت: تصوّر الإيصالات وفواتير الموردين أو ترفعها، وتربط كشوف الحساب البنكية، وتطرح أسئلتك بالبريد الإلكتروني أو الهاتف أو مكالمة الفيديو. نعمل في Fortnox، أو في [برنامج المحاسبة Boknova](page:/bokforingsprogram)، أو في البرنامج الذي تستخدمه. وإذا فضّلت اللقاء وجهًا لوجه، مثلًا لمراجعة الحسابات الختامية (bokslut)، نحدد موعدًا في [مكتبنا في ترولهتان](office:trollhattan).",
      },
      {
        type: "heading",
        level: 2,
        text: "الضريبة البلدية لعام 2026 وأثرها على ربحك",
      },
      {
        type: "paragraph",
        text: "إجمالي الضريبة البلدية (kommunalskatt) في فينرسبوري 33.69 في المئة لعام 2026: منها 22.21 في المئة للبلدية و11.48 في المئة لمنطقة Västra Götaland، وهي النسبة نفسها في 2025. تظهر هذه النسبة في موضعين. في الشركة الفردية (enskild firma) هي النسبة التي تُفرض على الربح في الإقرار الضريبي (deklaration). وعند صاحب العمل تحدد الضريبة المقتطعة من الراتب، لكن فقط للموظفين المسجلين سكانيًا (folkbokförda) في فينرسبوري يوم 1 نوفمبر من السنة السابقة. أي أن الجدول يتبع بلدية سكن الموظف، لا عنوان الشركة.",
      },
      {
        type: "paragraph",
        text: "مثال مبسّط: صاحب شركة فردية في فينرسبوري دخله الخاضع للضريبة من العمل 300000 كرونة لعام 2026. الضريبة البلدية = 300000 × 33.69% = 101070 كرونة. ولا تُضاف ضريبة الدولة، لأن حدّها لعام 2026 هو 643000 كرونة. لا يشمل المثال الاشتراكات الذاتية (egenavgifter) ولا رسوم الدفن ولا رسوم الكنيسة، بل يوضح أثر النسبة فقط. وعندما يختار صاحب العمل جدول الضريبة (skattetabell) تُقرَّب النسبة إلى عدد صحيح، فتعطي 33.69 في المئة الجدول 34. ومع ذلك راجع بيانات كل موظف، لأن رسوم الكنيسة تدخل أيضًا في حساب الجداول.",
      },
      {
        type: "heading",
        level: 2,
        text: "أين تجد المساعدة محليًا",
      },
      {
        type: "list",
        items: [
          "قسم التنمية الاقتصادية والتخطيط الاستراتيجي في البلدية يساعدك على الوصول إلى الجهة المناسبة وينسّق الملفات، وينظم أيضًا لقاء فطور شهريًا لأصحاب الأعمال (FrukostForum).",
          "صفحة البلدية عن فتح الشركات تحيل المؤسسين الجدد إلى Nyföretagarcentrum Väst وإلى Almi Väst التي لها مكتب في شارع Nohabgatan في ترولهتان.",
          "لدى Statens servicecenter مكتب خدمة في Residensgatan 17، حيث تحصل على مساعدة في معاملاتك مع مصلحة الضرائب (Skatteverket) وجهات أخرى.",
          "تقدّم مصلحة الضرائب ندوات مجانية عبر الإنترنت عن الضرائب والرسوم لأصحاب الشركات.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "الزراعة والسياحة والصناعة",
      },
      {
        type: "paragraph",
        text: "تشير قائمة البلدية لجهات دعم الشركات إلى عدة قطاعات: LRF و Gröna Klustret في Nuntorp للقطاعات الزراعية والحرجية في Fyrbodal، و IUC Väst للشركات الصناعية، و Visit Trollhättan Vänersborg لشركات السياحة. وفي Brålanda جمعية لأصحاب الأعمال تضم نحو مئة شركة.",
      },
      {
        type: "paragraph",
        text: "لكل قطاع متطلباته المحاسبية. الفندق أو المطعم يفرض 12 في المئة ضريبة القيمة المضافة على خدماته، بينما تخضع المواد الغذائية لنسبة 6 في المئة من 1 أبريل 2026 حتى 31 ديسمبر 2027، لذا يجب أن يفصل جهاز البيع و[إقرار ضريبة القيمة المضافة (momsdeklaration)](service:vat-reporting) بين النسبتين. والمزرعة أو الورشة التي لديها موظفون تحتاج إلى [إدارة رواتب (löneadministration)](service:payroll) منظمة، وكل شركة محدودة (aktiebolag) تحتاج في النهاية إلى [الحسابات الختامية والتقرير السنوي (årsredovisning)](service:annual-closing). والأساس واحد للجميع: [مسك دفاتر](service:bookkeeping) محدَّث باستمرار.",
      },
      {
        type: "heading",
        level: 2,
        text: "الخطوة التالية",
      },
      {
        type: "paragraph",
        text: "أخبرنا باختصار عن شركتك في [نموذج التواصل](contact:bookkeeping): نوع الشركة، وعدد المستندات المحاسبية (verifikationer) شهريًا تقريبًا، والبرنامج الذي تستخدمه. بعدها يراجع معك هادي المعاني، مستشار المحاسبة ومستشار الرواتب المعتمد من Srf konsulterna، كيف يمكن أن يكون التعاون، بالعربية أو السويدية أو الإنجليزية.",
      },
    ],
  },
  faqs: [
    {
      id: "faq-city-vanersborg-tax",
      question: {
        sv: "Vad är kommunalskatten i Vänersborg 2026?",
        en: "What is the local income tax rate in Vänersborg in 2026?",
        ar: "كم تبلغ الضريبة البلدية في فينرسبوري لعام 2026؟",
      },
      answer: {
        sv: "Den totala kommunala skattesatsen i Vänersborg är 33,69 procent för 2026, enligt SCB. Av den går 22,21 procent till kommunen och 11,48 procent till Västra Götalandsregionen, och nivån är densamma som 2025. Vilken kommuns skattesats som gäller för dig avgörs av var du var folkbokförd den 1 november 2025. Satsen styr både skatten på en enskild firmas överskott och skatteavdraget på lön.",
        en: "Vänersborg's total local income tax rate is 33.69% for 2026, according to SCB. Of that, 22.21% goes to the municipality and 11.48% to the Västra Götaland region, the same as in 2025. Which municipality's rate applies to you depends on where you were registered (folkbokförd) on 1 November 2025. The rate drives both the tax on a sole trader's profit and the tax withheld from salaries.",
        ar: "إجمالي الضريبة البلدية في فينرسبوري 33.69 في المئة لعام 2026 بحسب هيئة الإحصاء (SCB). منها 22.21 في المئة للبلدية و11.48 في المئة لمنطقة Västra Götaland، وهي النسبة نفسها في 2025. وتحدد البلدية المعنية بحسب مكان تسجيلك السكاني (folkbokföring) يوم 1 نوفمبر 2025. وتؤثر هذه النسبة في ضريبة ربح الشركة الفردية وفي الضريبة المقتطعة من الرواتب.",
      },
    },
    {
      id: "faq-city-vanersborg-office",
      question: {
        sv: "Har ni kontor i Vänersborg?",
        en: "Do you have an office in Vänersborg?",
        ar: "هل لديكم مكتب في فينرسبوري؟",
      },
      answer: {
        sv: "Nej, vi har inget kontor i Vänersborg. Företag i Vänersborg kan ändå anlita oss digitalt: underlagen skickas elektroniskt och frågor tar vi per telefon, mejl eller video. Vill du träffas på plats sker det på vårt kontor på Åkerssjövägen 10 i Trollhättan, och vi har även ett kontor i Mellerud. Hör av dig innan, så bokar vi en tid.",
        en: "No, we have no office in Vänersborg. Businesses there can still work with us online: documents are sent electronically and we take questions by phone, email or video. If you want to meet in person, we do that at our office at Åkerssjövägen 10 in Trollhättan, and we also have an office in Mellerud. Get in touch first and we'll book a time.",
        ar: "لا، ليس لدينا مكتب في فينرسبوري. لكن يمكن للشركات هناك التعامل معنا إلكترونيًا: تُرسل المستندات إلكترونيًا ونجيب عن الأسئلة بالهاتف أو البريد الإلكتروني أو الفيديو. وإذا أردت لقاءً شخصيًا فيكون في مكتبنا في Åkerssjövägen 10 في ترولهتان، ولدينا أيضًا مكتب في ميلرود. تواصل معنا أولًا لنحدد موعدًا.",
      },
    },
    {
      id: "faq-city-vanersborg-arabic",
      question: {
        sv: "Finns det en redovisningsbyrå i Vänersborg som talar arabiska?",
        en: "Is there an Arabic-speaking accountant for businesses in Vänersborg?",
        ar: "هل يوجد مكتب محاسبة يتحدث العربية لشركات فينرسبوري؟",
      },
      answer: {
        sv: "Vi har inget kontor i Vänersborg, men vi hjälper företag där på arabiska. Hadi Al Maani talar arabiska, svenska och engelska och är auktoriserad redovisningskonsult genom Srf konsulterna. Han förklarar bokföring, moms och skatt på arabiska och använder de svenska termerna, så att du känner igen dem i brev från Skatteverket. Möten sker digitalt eller på kontoret i Trollhättan.",
        en: "We have no office in Vänersborg, but we help businesses there in Arabic. Hadi Al Maani speaks Arabic, Swedish and English and is an authorized accounting consultant through Srf konsulterna. He explains bookkeeping, VAT and tax in Arabic and uses the Swedish terms, so you recognise them in letters from Skatteverket. Meetings take place online or at the Trollhättan office.",
        ar: "ليس لدينا مكتب في فينرسبوري، لكننا نساعد الشركات هناك بالعربية. هادي المعاني يتحدث العربية والسويدية والإنجليزية، وهو مستشار محاسبة معتمد من Srf konsulterna. يشرح لك مسك الدفاتر وضريبة القيمة المضافة والضرائب بالعربية، ويذكر المصطلحات السويدية حتى تتعرف عليها في رسائل مصلحة الضرائب. وتكون اللقاءات عبر الإنترنت أو في مكتب ترولهتان.",
      },
    },
    {
      id: "faq-city-vanersborg-start",
      question: {
        sv: "Var får jag hjälp att starta företag i Vänersborg?",
        en: "Where can I get help starting a business in Vänersborg?",
        ar: "أين أجد المساعدة لفتح شركة في فينرسبوري؟",
      },
      answer: {
        sv: "Börja hos kommunens avdelning för näringsliv och strategisk samhällsplanering, som hjälper dig hitta rätt kontakter. Kommunens sida om att starta företag hänvisar också till Nyföretagarcentrum Väst och Almi Väst. Själva registreringen gör du i företagsregistreringen på verksamt.se, och att ansöka om F-skatt och momsregistrering hos Skatteverket kostar ingenting. Vi kan hjälpa dig välja företagsform och registrera företaget.",
        en: "Start with the municipality's business and strategic planning department, which helps you find the right contacts. The municipality's start-up page also refers to Nyföretagarcentrum Väst and Almi Väst. You register the business through the company registration service on verksamt.se, and applying to Skatteverket for F-skatt and VAT registration is free. We can help you choose a company type and register the business.",
        ar: "ابدأ بقسم التنمية الاقتصادية والتخطيط الاستراتيجي في البلدية، فهو يساعدك على الوصول إلى الجهات المناسبة. وتحيل صفحة البلدية عن فتح الشركات أيضًا إلى Nyföretagarcentrum Väst و Almi Väst. يتم التسجيل عبر خدمة تسجيل الشركات في verksamt.se، وطلب شهادة الضريبة F (F-skatt) والتسجيل في ضريبة القيمة المضافة لدى مصلحة الضرائب مجاني. ويمكننا مساعدتك في اختيار نوع الشركة وتسجيلها.",
      },
    },
  ],
  lastReviewed: "2026-12-07",
};
