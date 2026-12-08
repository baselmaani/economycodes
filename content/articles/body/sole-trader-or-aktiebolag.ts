import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "Enskild firma eller aktiebolag? En enskild firma startar du kostnadsfritt med F-skatt, men du ansvarar personligen för skulderna och betalar inkomstskatt och egenavgifter, 28,97 procent 2026, på hela överskottet. Ett aktiebolag kräver 25 000 kronor i aktiekapital och 2 400 kronor i registreringsavgift. Vinsten beskattas med 20,6 procent bolagsskatt, och du tar ut pengar som lön eller utdelning enligt 3:12-reglerna.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad är skillnaden mellan enskild firma och aktiebolag?",
    },
    {
      type: "paragraph",
      text: "Tabellen jämför de två formerna med reglerna och beloppen för 2026. Uppgifterna om aktiebolag gäller ett privat aktiebolag, och datumen gäller räkenskapsår och inkomstår 2026 med kalenderår.",
    },
    {
      type: "table",
      caption: "Enskild firma och aktiebolag jämförda, regler och belopp 2026",
      head: ["Område", "Enskild firma", "Aktiebolag"],
      rows: [
        [
          "Kapital vid start",
          "Inget krav",
          "Minst 25 000 kr i [aktiekapital](term:aktiekapital)",
        ],
        [
          "Registrering",
          "F-skatt hos Skatteverket, kostnadsfritt. Bolagsverket är frivilligt i de flesta fall",
          "Först Bolagsverket, sedan F-skatt hos Skatteverket, kostnadsfritt",
        ],
        [
          "Avgift till Bolagsverket",
          "1 800 kr i e-tjänsten eller 2 100 kr på blankett, om du registrerar dig",
          "2 400 kr i e-tjänsten eller 2 700 kr på blankett",
        ],
        [
          "Ansvar för skulder",
          "Obegränsat personligt ansvar",
          "Ägarna ansvarar normalt inte personligen. Styrelsen kan bli personligt ansvarig i vissa fall",
        ],
        [
          "Skatt på vinsten",
          "Inkomstskatt och egenavgifter (28,97 %) på hela överskottet hos ägaren",
          "Bolagsskatt 20,6 % på bolagets vinst",
        ],
        [
          "Pengar till ägaren",
          "Egna uttag, som inte beskattas i sig",
          "Lön med arbetsgivaravgifter 31,42 %, eller utdelning med 20 % skatt inom gränsbeloppet",
        ],
        [
          "Bokslut",
          "Förenklat årsbokslut vid högst 3 miljoner kr i nettoomsättning, annars årsbokslut",
          "Årsredovisning, som skickas in till Bolagsverket",
        ],
        [
          "Revisor",
          "Revisionsplikten i aktiebolagslagen gäller inte",
          "Krävs om bolaget två år i rad passerat mer än en av gränserna 3 anställda, 1,5 miljoner kr i balansomslutning och 3 miljoner kr i nettoomsättning",
        ],
        [
          "Deklaration för 2026",
          "NE-bilaga med Inkomstdeklaration 1 senast 3 maj 2027, 15 juni 2027 med byråanstånd",
          "INK2 digitalt senast 2 augusti 2027, byråanstånd finns inte",
        ],
        [
          "Bolagsverket efter året",
          "Inga inlämningar",
          "Årsstämma senast 30 juni 2027 och årsredovisningen senast 31 juli 2027",
        ],
        [
          "Förseningsavgift",
          "1 250 kr för sen inkomstdeklaration",
          "6 250 kr för sen INK2 och 7 500 kr för sen årsredovisning",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Revisorsgränserna gör att kravet på revisor på grund av storleken tidigast kan gälla från aktiebolagets tredje räkenskapsår. Styrelsen i ett aktiebolag kan bli personligt betalningsansvarig bland annat om årsredovisningen inte har kommit in inom 15 månader efter räkenskapsårets slut, om reglerna om kontrollbalansräkning inte följs, eller för obetalda skatter om styrelsen har varit oförsiktig.",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur beskattas vinsten i enskild firma och i aktiebolag?",
    },
    {
      type: "paragraph",
      text: "I en enskild firma beskattas hela överskottet hos dig, oavsett hur mycket du tar ut. Du betalar inkomstskatt och egenavgifter på överskottet, och egenavgifterna är 28,97 procent 2026 om du är född 1959 eller senare. I deklarationen gör du ett schablonavdrag på 25 procent för egenavgifterna, som stäms av året efter. Hur det räknas visas i guiden om att [starta enskild firma](article:start-sole-trader-sweden).",
    },
    {
      type: "paragraph",
      text: "I ett aktiebolag betalar bolaget 20,6 procent bolagsskatt på vinsten, samma sats 2025 och 2026. Du som ägare beskattas när pengarna går till dig. Tar du ut lön betalar bolaget arbetsgivaravgifter på 31,42 procent, både 2026 och 2027, och du betalar inkomstskatt på lönen. Utdelning betalas av vinst som redan har beskattats i bolaget, och inom ditt gränsbelopp enligt [3:12-reglerna](article:k10-3-12-rules) är skatten 20 procent. Utdelning över gränsbeloppet beskattas i stället som inkomst av tjänst, upp till ett tak.",
    },
    {
      type: "paragraph",
      text: "Från inkomstår 2026 gäller nya 3:12-regler. Grundbeloppet är 322 400 kronor för 2026 och 333 600 kronor för 2027, och för att få räkna fram ett gränsbelopp måste du ha ägt aktierna vid ingången av året. Ett bolag som startas under 2026 ger alltså inget gränsbelopp för 2026, men det gör det för 2027 om du äger aktierna den 1 januari 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: 400 000 kronor i vinst i båda formerna",
    },
    {
      type: "paragraph",
      text: "Verksamheten går med 400 000 kronor i vinst före skatt och avgifter. Ägaren är född efter 1959 och tar ingen lön ur aktiebolaget, utan hela vinsten efter skatt delas ut 2027. Siffrorna är påhittade och exemplet är förenklat: det visar bara de skatter och avgifter som har fasta procentsatser. Inkomstskatten beror på din skattesats och dina avdrag och räknas inte här.",
    },
    {
      type: "table",
      caption:
        "Samma vinst på 400 000 kr i enskild firma och aktiebolag, förenklat (satser 2026 och 2027)",
      head: ["Steg", "Enskild firma", "Aktiebolag"],
      rows: [
        ["Vinst före skatt och avgifter", "400 000 kr", "400 000 kr"],
        [
          "Första ledet",
          "Schablonavdrag 400 000 × 25 % = 100 000 kr",
          "Bolagsskatt 400 000 × 20,6 % = 82 400 kr",
        ],
        [
          "Sociala avgifter",
          "Egenavgifter 300 000 × 28,97 % ≈ 86 910 kr",
          "Inga, eftersom ingen lön betalas ut",
        ],
        [
          "Kvar att beskatta eller dela ut",
          "300 000 kr beskattas med inkomstskatt, som inte räknas här",
          "400 000 − 82 400 = 317 600 kr kan delas ut",
        ],
        [
          "Skatt när pengarna når ägaren",
          "Ingen skatt på egna uttag",
          "Utdelning inom gränsbeloppet: 317 600 × 20 % = 63 520 kr",
        ],
        [
          "Räknat hittills",
          "86 910 kr plus inkomstskatt",
          "82 400 + 63 520 = 145 920 kr",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Utdelningen ryms inom 2027 års grundbelopp på 333 600 kronor om du äger alla aktier vid ingången av 2027 och inte använder grundbeloppet i ett annat bolag. Kvar till ägaren blir 317 600 − 63 520 = 254 080 kronor. I den enskilda firman ska inkomstskatten på 300 000 kronor dras från de 400 000 − 86 910 = 313 090 kronor som återstår, och året efter stäms schablonavdraget av mot de faktiska egenavgifterna. Tabellen avgör därför inte vilken form som blir billigast. Det beror på inkomstskatten, på hur mycket du behöver ta ut och på om pengarna kan ligga kvar i bolaget.",
    },
    {
      type: "heading",
      level: 2,
      text: "När passar enskild firma och när passar aktiebolag?",
    },
    {
      type: "paragraph",
      text: "Ingen form är bäst för alla. Några tumregler utifrån reglerna ovan:",
    },
    {
      type: "list",
      items: [
        "Enskild firma passar ofta när du vill testa en idé, har små risker och investeringar och ändå tänker ta ut det mesta av vinsten. Starten är kostnadsfri och bokslutet kan vara förenklat.",
        "Aktiebolag passar ofta när verksamheten tar större risker, som lån, långa avtal eller anställda, eftersom ägarna normalt inte ansvarar personligen för bolagets skulder.",
        "Aktiebolag kan också passa när vinsten är större än du behöver ta ut, eftersom vinst som stannar i bolaget beskattas med 20,6 procent bolagsskatt och inte med din inkomstskatt och egenavgifter.",
        "Räkna med mer administration i ett aktiebolag: [årsredovisning](service:annual-closing) till Bolagsverket, årsstämma, ofta löneadministration och ibland revisor.",
      ],
    },
    {
      type: "paragraph",
      text: "Vill du jämföra med dina egna siffror kan vi räkna på det inom [ekonomisk rådgivning](service:advisory).",
    },
    {
      type: "heading",
      level: 2,
      text: "Kan man byta från enskild firma till aktiebolag senare?",
    },
    {
      type: "paragraph",
      text: "Ja. Du bildar då ett aktiebolag, som ska vara registrerat hos Bolagsverket innan du byter företagsform, och överlåter tillgångarna och skulderna i den enskilda firman till bolaget. Att bolaget tar över skulderna räknas som en del av betalningen för tillgångarna. Mellanskillnaden, ditt eget kapital i firman, blir oftast en fordran på bolaget, och då bör du skriva en revers. Säljer du tillgångarna under marknadsvärdet beskattas du i regel ändå inte för eget uttag om:",
    },
    {
      type: "list",
      items: [
        "aktiebolaget ska betala skatt i Sverige för inkomst av näringsverksamhet",
        "hela verksamheten eller en hel verksamhetsgren går över till bolaget",
        "samtliga aktier är kvalificerade",
        "aktiebolaget inte har något underskott från tidigare år",
      ],
    },
    {
      type: "paragraph",
      text: "Du ska inte ta ut moms på överlåtelsen om du fortsätter att driva verksamheten i aktiebolaget. Din preliminärskatt stämmer troligen inte längre när den enskilda firman avslutas, så lämna en ny preliminär inkomstdeklaration. Hur själva aktiebolaget registreras går guiden om att [starta aktiebolag i Sverige](article:register-aktiebolag-sweden-foreigner) igenom steg för steg.",
    },
    { type: "heading", level: 2, text: "Så kan vi hjälpa till" },
    {
      type: "paragraph",
      text: "Economy Codes AB är en Srf Auktoriserad Redovisningsbyrå med kontor i Trollhättan och Mellerud och kunder i hela Sverige, på svenska, engelska och arabiska. Vi kan hjälpa dig att jämföra formerna och att [registrera företaget](service:business-registration), och senare med bokslut och deklaration. [Kontakta oss](contact:business-registration) så går vi igenom vad som passar din verksamhet.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "Sole trader or limited company in Sweden? A sole trader business (enskild firma) starts free with F-skatt, but you are personally liable for its debts and pay income tax and self-employment contributions (28.97 percent in 2026) on all profit. A limited company (aktiebolag) needs SEK 25,000 in share capital and a SEK 2,400 fee. Profit is taxed at 20.6 percent, and you take money out as salary or dividends.",
    },
    {
      type: "heading",
      level: 2,
      text: "What is the difference between a sole trader and a limited company?",
    },
    {
      type: "paragraph",
      text: "The table compares the two forms using the rules and amounts for 2026. The limited company figures are for a private limited company, and the dates assume financial year and income year 2026 follow the calendar year.",
    },
    {
      type: "table",
      caption:
        "Sole trader and limited company compared, rules and amounts for 2026",
      head: [
        "Area",
        "Sole trader (enskild firma)",
        "Limited company (aktiebolag)",
      ],
      rows: [
        [
          "Starting capital",
          "None required",
          "At least SEK 25,000 in [share capital (aktiekapital)](term:aktiekapital)",
        ],
        [
          "Registration",
          "F-skatt with Skatteverket, free. Bolagsverket is optional in most cases",
          "Bolagsverket first, then F-skatt with Skatteverket, free",
        ],
        [
          "Bolagsverket fee",
          "SEK 1,800 online or SEK 2,100 on paper, if you register",
          "SEK 2,400 online or SEK 2,700 on paper",
        ],
        [
          "Liability for debts",
          "Unlimited personal liability",
          "Owners are normally not personally liable. The board can become liable in some cases",
        ],
        [
          "Tax on profit",
          "Income tax and self-employment contributions (28.97%) on the whole profit, paid by the owner",
          "Corporate tax of 20.6% on the company's profit",
        ],
        [
          "Money to the owner",
          "Own withdrawals, not taxed in themselves",
          "Salary with employer contributions of 31.42%, or dividends taxed at 20% within the threshold amount",
        ],
        [
          "Year-end accounts",
          "Simplified year-end accounts up to SEK 3 million net turnover, otherwise full year-end accounts",
          "Annual report (årsredovisning), filed with Bolagsverket",
        ],
        [
          "Auditor",
          "The audit rules of the Companies Act do not apply",
          "Required if the company has exceeded more than one of these limits two years running: 3 employees, SEK 1.5 million total assets, SEK 3 million net turnover",
        ],
        [
          "Tax return for 2026",
          "NE-bilaga with Inkomstdeklaration 1 by 3 May 2027, 15 June 2027 with an agent extension",
          "INK2 online by 2 August 2027, no agent extension available",
        ],
        [
          "Bolagsverket after the year",
          "Nothing to file",
          "Annual general meeting by 30 June 2027 and annual report by 31 July 2027",
        ],
        [
          "Late fee",
          "SEK 1,250 for a late income tax return",
          "SEK 6,250 for a late INK2 and SEK 7,500 for a late annual report",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Because of the audit thresholds, a size-based auditor requirement can apply at the earliest from a company's third financial year. The board of a limited company can become personally liable, for example if the annual report has not reached Bolagsverket within 15 months of the year end, if the rules on a balance sheet for liquidation purposes (kontrollbalansräkning) are not followed, or for unpaid taxes if the board has been careless.",
    },
    {
      type: "heading",
      level: 2,
      text: "How is the profit taxed in each form?",
    },
    {
      type: "paragraph",
      text: "In a sole trader business the whole profit is taxed in your hands, however much you take out. You pay income tax and self-employment contributions (egenavgifter) on the profit, at 28.97 percent in 2026 if you were born in 1959 or later. In the tax return you take a 25 percent standard deduction for the contributions, reconciled the following year. Our guide to [starting a sole trader business](article:start-sole-trader-sweden) shows the calculation.",
    },
    {
      type: "paragraph",
      text: "In a limited company the company pays 20.6 percent corporate tax on its profit, the same rate in 2025 and 2026. You as the owner are taxed when money reaches you. If you take a salary, the company pays employer contributions of 31.42 percent in both 2026 and 2027, and you pay income tax on the salary. Dividends are paid from profit that has already been taxed in the company, and within your threshold amount (gränsbelopp) under the [3:12 rules](article:k10-3-12-rules) the tax is 20 percent. Dividends above the threshold are taxed as employment income instead, up to a cap.",
    },
    {
      type: "paragraph",
      text: "New 3:12 rules apply from income year 2026. The basic amount (grundbelopp) is SEK 322,400 for 2026 and SEK 333,600 for 2027, and to calculate a threshold amount you must have owned the shares at the start of the year. A company started during 2026 therefore gives no threshold amount for 2026, but it does for 2027 if you own the shares on 1 January 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "Example: SEK 400,000 of profit in both forms",
    },
    {
      type: "paragraph",
      text: "The business makes SEK 400,000 of profit before tax and contributions. The owner was born after 1959 and takes no salary from the limited company; the whole profit after tax is paid out as a dividend in 2027. The figures are made up and the example is simplified: it only shows the taxes and contributions that have fixed rates. Income tax depends on your tax rate and deductions and is not calculated here.",
    },
    {
      type: "table",
      caption:
        "The same SEK 400,000 profit as a sole trader and a limited company, simplified (2026 and 2027 rates)",
      head: ["Step", "Sole trader", "Limited company"],
      rows: [
        ["Profit before tax and contributions", "SEK 400,000", "SEK 400,000"],
        [
          "First layer",
          "Standard deduction 400,000 × 25% = SEK 100,000",
          "Corporate tax 400,000 × 20.6% = SEK 82,400",
        ],
        [
          "Social contributions",
          "Self-employment contributions 300,000 × 28.97% ≈ SEK 86,910",
          "None, since no salary is paid",
        ],
        [
          "Left to tax or distribute",
          "SEK 300,000 subject to income tax, not calculated here",
          "400,000 − 82,400 = SEK 317,600 can be distributed",
        ],
        [
          "Tax when money reaches the owner",
          "No tax on own withdrawals",
          "Dividend within the threshold: 317,600 × 20% = SEK 63,520",
        ],
        [
          "Calculated so far",
          "SEK 86,910 plus income tax",
          "82,400 + 63,520 = SEK 145,920",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "The dividend fits within the 2027 basic amount of SEK 333,600 if you own all the shares at the start of 2027 and do not use the basic amount in another company. The owner keeps 317,600 − 63,520 = SEK 254,080. In the sole trader business, income tax on SEK 300,000 still has to come out of the 400,000 − 86,910 = SEK 313,090 that remains, and the standard deduction is reconciled against the actual contributions the following year. So the table does not tell you which form is cheaper. That depends on your income tax, how much you need to take out and whether money can stay in the company.",
    },
    {
      type: "heading",
      level: 2,
      text: "When does each form fit?",
    },
    {
      type: "paragraph",
      text: "No form is best for everyone. Some rules of thumb based on the rules above:",
    },
    {
      type: "list",
      items: [
        "A sole trader business often fits when you want to test an idea, have small risks and investments, and plan to take out most of the profit anyway. Starting is free and the year-end accounts can be simplified.",
        "A limited company often fits when the business takes bigger risks, such as loans, long contracts or employees, because owners are normally not personally liable for the company's debts.",
        "A limited company can also fit when the profit is larger than you need to take out, because profit left in the company is taxed at 20.6 percent corporate tax rather than your income tax and contributions.",
        "Expect more administration in a limited company: an [annual report](service:annual-closing) to Bolagsverket, an annual general meeting, often payroll and sometimes an auditor.",
      ],
    },
    {
      type: "paragraph",
      text: "If you want to compare with your own figures, we can work through them as part of our [financial advisory](service:advisory).",
    },
    {
      type: "heading",
      level: 2,
      text: "Can you switch from a sole trader business to a limited company later?",
    },
    {
      type: "paragraph",
      text: "Yes. You form a limited company, which must be registered with Bolagsverket before you change company form, and transfer the sole trader business's assets and debts to it. The company taking over the debts counts as part of the payment for the assets. The difference, your equity in the business, usually becomes a claim on the company, in which case you should draw up a promissory note (revers). Even if you sell the assets below market value, you are usually not taxed for a private withdrawal (eget uttag) if:",
    },
    {
      type: "list",
      items: [
        "the limited company will pay tax in Sweden on business income",
        "the whole business, or a whole branch of it, moves to the company",
        "all shares are qualified shares",
        "the limited company has no deficit from earlier years",
      ],
    },
    {
      type: "paragraph",
      text: "You do not charge VAT on the transfer if you continue running the business in the limited company. Your preliminary tax will probably no longer be right once the sole trader business closes, so file a new preliminary income tax return. Our guide to [starting a limited company in Sweden](article:register-aktiebolag-sweden-foreigner) walks through registering the company step by step.",
    },
    { type: "heading", level: 2, text: "How we can help" },
    {
      type: "paragraph",
      text: "Economy Codes AB is an Srf-authorized accounting firm (Srf Auktoriserad Redovisningsbyrå) with offices in Trollhättan and Mellerud and clients across Sweden, in Swedish, English and Arabic. We can help you compare the forms, [register the business](service:business-registration), and later with year-end accounts and tax returns. [Contact us](contact:business-registration) and we will go through what suits your business.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "شركة فردية أم شركة محدودة؟ تبدأ الشركة الفردية (enskild firma) مجانًا بشهادة الضريبة F (F-skatt)، لكنك مسؤول شخصيًا عن ديونها وتدفع ضريبة الدخل والرسوم الذاتية، 28,97 بالمئة في 2026، على كامل الربح. أما الشركة المحدودة (aktiebolag, AB) فتحتاج إلى رأس مال قدره 25 000 كرونة ورسم تسجيل قدره 2 400 كرونة. ويُفرض على ربحها 20,6 بالمئة ضريبة شركات، وتسحب المال راتبًا أو توزيع أرباح وفق قواعد 3:12.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما الفرق بين الشركة الفردية والشركة المحدودة؟",
    },
    {
      type: "paragraph",
      text: "يقارن الجدول بين الشكلين وفق قواعد ومبالغ 2026. وتخص بيانات الشركة المحدودة الشركة المحدودة الخاصة، وتفترض المواعيد أن السنة المالية وسنة الدخل 2026 هي السنة الميلادية.",
    },
    {
      type: "table",
      caption:
        "مقارنة بين الشركة الفردية والشركة المحدودة، القواعد والمبالغ في 2026",
      head: ["المجال", "الشركة الفردية", "الشركة المحدودة"],
      rows: [
        [
          "رأس المال عند البدء",
          "لا يُشترط",
          "[رأس مال أسهم (aktiekapital)](term:aktiekapital) لا يقل عن 25 000 كرونة",
        ],
        [
          "التسجيل",
          "شهادة الضريبة F لدى مصلحة الضرائب (Skatteverket) مجانًا. والتسجيل لدى هيئة تسجيل الشركات اختياري في معظم الحالات",
          "أولًا لدى هيئة تسجيل الشركات (Bolagsverket)، ثم شهادة الضريبة F لدى مصلحة الضرائب مجانًا",
        ],
        [
          "رسم هيئة تسجيل الشركات",
          "1 800 كرونة إلكترونيًا أو 2 100 كرونة ورقيًا، إذا اخترت التسجيل",
          "2 400 كرونة إلكترونيًا أو 2 700 كرونة ورقيًا",
        ],
        [
          "المسؤولية عن الديون",
          "مسؤولية شخصية غير محدودة",
          "المالكون غير مسؤولين شخصيًا عادةً. وقد يصبح مجلس الإدارة مسؤولًا في حالات معينة",
        ],
        [
          "الضريبة على الربح",
          "ضريبة الدخل والرسوم الذاتية (28,97 %) على كامل الربح يدفعها المالك",
          "ضريبة شركات 20,6 % على ربح الشركة",
        ],
        [
          "المال إلى المالك",
          "سحوبات خاصة لا تُفرض عليها ضريبة بحد ذاتها",
          "راتب مع رسوم صاحب العمل (arbetsgivaravgifter) 31,42 %، أو توزيع الأرباح (utdelning) بضريبة 20 % ضمن الحد المسموح",
        ],
        [
          "الحسابات الختامية",
          "الحسابات الختامية المبسطة (förenklat årsbokslut) حتى 3 ملايين كرونة من صافي المبيعات، وإلا فالحسابات الختامية الكاملة",
          "التقرير السنوي (årsredovisning) ويُرسل إلى هيئة تسجيل الشركات",
        ],
        [
          "مدقق الحسابات (revisor)",
          "قواعد التدقيق في قانون الشركات المساهمة لا تنطبق",
          "يلزم إذا تجاوزت الشركة سنتين متتاليتين أكثر من حد واحد من: 3 موظفين، و1,5 مليون كرونة مجموع الميزانية، و3 ملايين كرونة صافي المبيعات",
        ],
        [
          "الإقرار عن 2026",
          "ملحق NE (NE-bilaga) مع Inkomstdeklaration 1 حتى 3 مايو 2027، و15 يونيو 2027 بمهلة المكتب",
          "إقرار الشركات (INK2) إلكترونيًا حتى 2 أغسطس 2027، دون مهلة مكتب",
        ],
        [
          "هيئة تسجيل الشركات بعد السنة",
          "لا شيء يُقدَّم",
          "الجمعية العامة السنوية حتى 30 يونيو 2027 والتقرير السنوي حتى 31 يوليو 2027",
        ],
        [
          "رسوم التأخير (förseningsavgift)",
          "1 250 كرونة لتأخر الإقرار الضريبي",
          "6 250 كرونة لتأخر إقرار INK2 و7 500 كرونة لتأخر التقرير السنوي",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "بسبب حدود التدقيق لا يمكن أن يسري شرط المدقق المرتبط بالحجم قبل السنة المالية الثالثة للشركة. وقد يصبح مجلس إدارة الشركة المحدودة مسؤولًا شخصيًا عن الدفع، مثلًا إذا لم يصل التقرير السنوي خلال 15 شهرًا من نهاية السنة المالية، أو إذا لم تُتَّبع قواعد ميزانية المراقبة (kontrollbalansräkning)، أو عن الضرائب غير المدفوعة إذا كان المجلس مهملًا.",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تُفرض الضريبة على الربح في كل شكل؟",
    },
    {
      type: "paragraph",
      text: "في الشركة الفردية تُفرض الضريبة على كامل الربح باسمك، مهما كان ما تسحبه. فتدفع ضريبة الدخل والرسوم الذاتية (egenavgifter) على الربح، وهي 28,97 بالمئة في 2026 إذا كنت مولودًا في 1959 أو بعدها. وفي الإقرار الضريبي تخصم خصمًا تقديريًا قدره 25 بالمئة للرسوم، ثم تسوّيه في السنة التالية. ويشرح دليل [فتح شركة فردية في السويد](article:start-sole-trader-sweden) طريقة الحساب.",
    },
    {
      type: "paragraph",
      text: "في الشركة المحدودة تدفع الشركة ضريبة شركات بنسبة 20,6 بالمئة على ربحها، وهي النسبة نفسها في 2025 و2026. أما أنت كمالك فتُفرض عليك الضريبة عندما يصل المال إليك. فإذا أخذت راتبًا تدفع الشركة رسوم صاحب العمل بنسبة 31,42 بالمئة في 2026 و2027، وتدفع أنت ضريبة الدخل على الراتب. ويُدفع توزيع الأرباح من ربح سبق أن فُرضت عليه الضريبة في الشركة، وضمن الحد المسموح (gränsbelopp) وفق [قواعد 3:12 ونموذج K10](article:k10-3-12-rules) تكون الضريبة 20 بالمئة. وما يتجاوز الحد يُعامل كدخل من العمل حتى سقف معين.",
    },
    {
      type: "paragraph",
      text: "تسري قواعد 3:12 جديدة من سنة الدخل 2026. فالمبلغ الأساسي (grundbelopp) هو 322 400 كرونة لعام 2026 و333 600 كرونة لعام 2027، ولحساب الحد المسموح يجب أن تكون مالكًا للأسهم في بداية السنة. لذلك لا تمنح شركة تأسست خلال 2026 حدًا مسموحًا عن 2026، لكنها تمنحه عن 2027 إذا كنت تملك الأسهم في 1 يناير 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: ربح قدره 400 000 كرونة في الشكلين",
    },
    {
      type: "paragraph",
      text: "يحقق النشاط ربحًا قدره 400 000 كرونة قبل الضرائب والرسوم. المالك مولود بعد 1959 ولا يأخذ راتبًا من الشركة المحدودة، بل يوزَّع كامل الربح بعد الضريبة في 2027. الأرقام افتراضية والمثال مبسّط: فهو يعرض فقط الضرائب والرسوم ذات النسب الثابتة. أما ضريبة الدخل فتتوقف على نسبة ضريبتك وخصوماتك ولا نحسبها هنا.",
    },
    {
      type: "table",
      caption:
        "الربح نفسه 400 000 كرونة في شركة فردية وشركة محدودة، مثال مبسّط (نسب 2026 و2027)",
      head: ["الخطوة", "الشركة الفردية", "الشركة المحدودة"],
      rows: [
        ["الربح قبل الضرائب والرسوم", "400 000 كرونة", "400 000 كرونة"],
        [
          "المرحلة الأولى",
          "خصم تقديري 400 000 × 25 % = 100 000 كرونة",
          "ضريبة الشركات 400 000 × 20,6 % = 82 400 كرونة",
        ],
        [
          "الرسوم الاجتماعية",
          "رسوم ذاتية 300 000 × 28,97 % ≈ 86 910 كرونة",
          "لا شيء، لعدم دفع راتب",
        ],
        [
          "المتبقي للضريبة أو التوزيع",
          "300 000 كرونة تخضع لضريبة الدخل، لا نحسبها هنا",
          "400 000 − 82 400 = 317 600 كرونة يمكن توزيعها",
        ],
        [
          "الضريبة عند وصول المال إلى المالك",
          "لا ضريبة على السحوبات الخاصة",
          "توزيع أرباح ضمن الحد المسموح: 317 600 × 20 % = 63 520 كرونة",
        ],
        [
          "المحسوب حتى الآن",
          "86 910 كرونة إضافة إلى ضريبة الدخل",
          "82 400 + 63 520 = 145 920 كرونة",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "يقع توزيع الأرباح ضمن المبلغ الأساسي لعام 2027 البالغ 333 600 كرونة إذا كنت تملك كل الأسهم في بداية 2027 ولم تستخدم المبلغ الأساسي في شركة أخرى. فيبقى للمالك 317 600 − 63 520 = 254 080 كرونة. أما في الشركة الفردية فما زالت ضريبة الدخل على 300 000 كرونة ستُقتطع من المبلغ المتبقي 400 000 − 86 910 = 313 090 كرونة، ويُسوّى الخصم التقديري مع الرسوم الفعلية في السنة التالية. لذلك لا يحسم الجدول أي الشكلين أرخص، فذلك يتوقف على ضريبة دخلك وعلى ما تحتاج إلى سحبه وعلى إمكانية إبقاء المال في الشركة.",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يناسب كل شكل؟",
    },
    {
      type: "paragraph",
      text: "لا يوجد شكل هو الأفضل للجميع. وهذه قواعد عامة مبنية على ما سبق:",
    },
    {
      type: "list",
      items: [
        "تناسب الشركة الفردية غالبًا عندما تريد تجربة فكرة، ومخاطرك واستثماراتك صغيرة، وتنوي سحب معظم الربح على أي حال. فالبدء مجاني والحسابات الختامية قد تكون مبسطة.",
        "تناسب الشركة المحدودة غالبًا عندما يتحمل النشاط مخاطر أكبر، مثل القروض أو العقود الطويلة أو الموظفين، لأن المالكين لا يكونون عادةً مسؤولين شخصيًا عن ديون الشركة.",
        "وقد تناسب الشركة المحدودة أيضًا عندما يكون الربح أكبر مما تحتاج إلى سحبه، لأن الربح الذي يبقى في الشركة تُفرض عليه ضريبة الشركات 20,6 بالمئة لا ضريبة دخلك ورسومك الذاتية.",
        "توقّع عملًا إداريًا أكثر في الشركة المحدودة: [التقرير السنوي](service:annual-closing) إلى هيئة تسجيل الشركات، والجمعية العامة السنوية، وغالبًا إدارة الرواتب (löneadministration)، وأحيانًا مدقق حسابات.",
      ],
    },
    {
      type: "paragraph",
      text: "إذا أردت المقارنة بأرقامك الخاصة يمكننا حسابها ضمن [الاستشارات المالية](service:advisory).",
    },
    {
      type: "heading",
      level: 2,
      text: "هل يمكن التحول من شركة فردية إلى شركة محدودة لاحقًا؟",
    },
    {
      type: "paragraph",
      text: "نعم. تؤسس شركة محدودة يجب أن تكون مسجلة لدى هيئة تسجيل الشركات قبل تغيير شكل الشركة، ثم تنقل إليها أصول الشركة الفردية وديونها. ويُعد تولي الشركة للديون جزءًا من ثمن الأصول. والفرق، أي رأس مالك الخاص في الشركة الفردية، يصبح غالبًا دينًا لك على الشركة، وعندها يُستحسن كتابة سند دين (revers). وحتى إن بعت الأصول بأقل من قيمتها السوقية فلا تُفرض عليك عادةً ضريبة السحب الخاص (eget uttag) إذا:",
    },
    {
      type: "list",
      items: [
        "كانت الشركة المحدودة ستدفع الضريبة في السويد على دخل النشاط التجاري",
        "انتقل النشاط كله، أو فرع كامل منه، إلى الشركة",
        "كانت جميع الأسهم أسهمًا مؤهلة (kvalificerade)",
        "لم يكن لدى الشركة المحدودة عجز من سنوات سابقة",
      ],
    },
    {
      type: "paragraph",
      text: "لا تضيف ضريبة القيمة المضافة (moms) على النقل إذا واصلت النشاط في الشركة المحدودة. ولن تكون ضريبتك المسبقة صحيحة على الأرجح بعد إغلاق الشركة الفردية، لذا قدّم إقرار دخل مبدئيًا جديدًا. ويشرح دليل [تأسيس شركة محدودة في السويد](article:register-aktiebolag-sweden-foreigner) تسجيل الشركة خطوة بخطوة.",
    },
    { type: "heading", level: 2, text: "كيف يمكننا مساعدتك" },
    {
      type: "paragraph",
      text: "Economy Codes AB مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، له مكتبان في ترولهتان وميلرود ويخدم العملاء في كل السويد بالسويدية والإنجليزية والعربية. يمكننا مساعدتك في المقارنة بين الشكلين و[تسجيل الشركة](service:business-registration)، ولاحقًا في الحسابات الختامية والإقرارات. [تواصل معنا](contact:business-registration) لنراجع معك ما يناسب نشاطك.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
