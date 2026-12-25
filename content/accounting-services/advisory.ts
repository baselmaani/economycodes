import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const advisory: Service = {
  key: "advisory",
  order: 11,
  slug: {
    sv: "ekonomisk-radgivning",
    en: "financial-advisory",
    ar: "الاستشارات-المالية",
  },
  name: {
    sv: "Ekonomisk rådgivning",
    en: "Business advisory",
    ar: "الاستشارات المالية",
  },
  summary: {
    sv: "Vi ger ekonomisk rådgivning till småföretag: val av bolagsform, lön eller utdelning i aktiebolag enligt de nya 3:12-reglerna från inkomstår 2026, planering av skatteinbetalningar och vad styrelsen ska göra om eget kapital sjunker under hälften av aktiekapitalet. Economy Codes AB är en Srf-auktoriserad redovisningsbyrå i Trollhättan och Mellerud som hjälper företag i hela Sverige digitalt, på svenska, engelska och arabiska.",
    en: "We give financial advice to small businesses in Sweden: choosing a company form, salary or dividends in a limited company under the new 3:12 rules from income year 2026, planning tax payments, and what the board must do if equity falls below half the share capital. Economy Codes AB is an Srf-authorized accounting firm in Trollhättan and Mellerud, serving companies across Sweden digitally in English, Swedish and Arabic.",
    ar: "نقدّم استشارات مالية للشركات الصغيرة: اختيار شكل الشركة، والمفاضلة بين الراتب وتوزيع الأرباح (utdelning) في الشركة المحدودة وفق قواعد 3:12 الجديدة من سنة الدخل 2026، وتخطيط دفعات الضرائب، وما يجب على مجلس الإدارة فعله إذا انخفضت حقوق الملكية عن نصف رأس المال. Economy Codes AB مكتب محاسبة معتمد من Srf في ترولهتان (Trollhättan) وميلرود (Mellerud)، يخدم الشركات في كل السويد رقميًا بالعربية والسويدية والإنجليزية.",
  },
  teaser: {
    sv: "Råd om bolagsform, lön och utdelning, skatteinbetalningar och kontrollbalansräkning.",
    en: "Advice on company form, salary and dividends, tax payments and capital shortfalls.",
    ar: "استشارات في شكل الشركة والراتب وتوزيع الأرباح ودفعات الضرائب.",
  },
  whoItsFor: {
    sv: [
      "Ägare av fåmansaktiebolag som vill planera lön och utdelning",
      "Enskilda näringsidkare som funderar på att gå över till aktiebolag",
      "Företag med växande vinst som vill planera sina skatteinbetalningar",
      "Styrelser i aktiebolag där förluster har ätit upp en stor del av aktiekapitalet",
      "Företagare som vill ha ett bollplank på arabiska eller engelska",
    ],
    en: [
      "Owners of closely held limited companies who want to plan salary and dividends",
      "Sole traders thinking about moving to a limited company",
      "Companies with growing profits that want to plan their tax payments",
      "Boards of limited companies where losses have used up much of the share capital",
      "Business owners who want a sounding board in English or Arabic",
    ],
    ar: [
      "مالكو الشركات المحدودة الصغيرة الذين يريدون تخطيط الراتب وتوزيع الأرباح",
      "أصحاب الشركات الفردية الذين يفكرون في الانتقال إلى شركة محدودة",
      "الشركات التي تنمو أرباحها وتريد تخطيط دفعات الضرائب",
      "مجالس إدارة الشركات المحدودة التي استنزفت الخسائر جزءًا كبيرًا من رأس مالها",
      "أصحاب الأعمال الذين يريدون مستشارًا يناقشهم بالعربية أو الإنجليزية",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av resultat, likviditet och nyckeltal utifrån din bokföring",
      "Beräkning av gränsbelopp och fördelning mellan lön och utdelning (K10)",
      "Jämförelse mellan enskild firma och aktiebolag med dina siffror",
      "Plan för preliminärskatten och när den behöver ändras",
      "Kontroll av eget kapital mot aktiekapitalet och stöd vid kontrollbalansräkning",
    ],
    en: [
      "A review of results, cash flow and key figures based on your bookkeeping",
      "Calculating your dividend allowance and the split between salary and dividends (K10)",
      "A comparison of sole trader and limited company using your numbers",
      "A plan for preliminary tax and when it needs changing",
      "A check of equity against share capital and support with a kontrollbalansräkning",
    ],
    ar: [
      "مراجعة النتائج والسيولة والمؤشرات الرئيسية من واقع دفاترك",
      "حساب الحد المسموح (gränsbelopp) وتوزيع الدخل بين الراتب والأرباح (K10)",
      "مقارنة بين الشركة الفردية والشركة المحدودة بأرقامك",
      "خطة للضريبة المسبقة ومتى يلزم تعديلها",
      "مقارنة حقوق الملكية برأس المال، والدعم عند إعداد الميزانية الرقابية",
    ],
  },
  process: {
    sv: [
      "Vi går igenom din bokföring, ditt senaste bokslut och dina frågor",
      "Vi räknar på alternativen med dina egna siffror och årets regler",
      "Vi går igenom beräkningarna och vad de betyder för dig",
      "Vi följer upp när bokslutet är klart eller förutsättningarna ändras",
    ],
    en: [
      "We go through your bookkeeping, your latest year-end accounts and your questions",
      "We calculate the options with your own numbers and this year's rules",
      "We go through the calculations and what they mean for you",
      "We follow up when the year-end accounts are done or circumstances change",
    ],
    ar: [
      "نراجع دفاترك وآخر حسابات ختامية وأسئلتك",
      "نحسب الخيارات بأرقامك أنت وبقواعد السنة الحالية",
      "نشرح لك الحسابات وما تعنيه بالنسبة إليك",
      "نتابع معك بعد إغلاق الحسابات أو عند تغيّر الظروف",
    ],
  },
  whatToPrepare: {
    sv: [
      "Senaste bokslut eller årsredovisning",
      "Aktuell resultat- och balansrapport",
      "Kontanta löner som bolaget betalade ut föregående år",
      "Ägarförhållanden och när du förvärvade aktierna",
      "Dina frågor och planer för de närmaste åren",
    ],
    en: [
      "Your latest year-end accounts or annual report",
      "A current income statement and balance sheet",
      "Cash salaries the company paid in the previous year",
      "Ownership details and when you acquired your shares",
      "Your questions and plans for the coming years",
    ],
    ar: [
      "آخر حسابات ختامية أو تقرير سنوي",
      "قائمة دخل وميزانية حديثتان",
      "الرواتب النقدية التي دفعتها الشركة في السنة السابقة",
      "بيانات الملكية وتاريخ امتلاكك للأسهم",
      "أسئلتك وخططك للسنوات القادمة",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Ekonomisk rådgivning för småföretag",
      },
      {
        type: "paragraph",
        text: "Många viktiga beslut i ett litet företag handlar om pengar som ska ut ur företaget eller in till Skatteverket: hur mycket lön ägaren ska ta, om det är dags för utdelning, hur stor preliminärskatten ska vara och om bolagsformen fortfarande passar. Vi utgår från din bokföring och räknar på alternativen med de regler som gäller det aktuella året. Det som står på den här sidan är allmän information; vad som passar dig beror på dina siffror.",
      },
      {
        type: "heading",
        level: 2,
        text: "Lön eller utdelning: 3:12-reglerna från inkomstår 2026",
      },
      {
        type: "paragraph",
        text: "Ägare av fåmansaktiebolag beskattas för utdelning enligt 3:12-reglerna och redovisar dem på blankett K10. Från inkomstår 2026, alltså deklarationen som lämnas 2027, gäller nya regler. Förenklingsregeln ersätts av ett grundbelopp, kraven på eget löneuttag och på minst 4 % ägande för lönebaserat utrymme tas bort, och sparat utdelningsutrymme räknas inte längre upp med ränta.",
      },
      {
        type: "table",
        caption:
          "3:12-reglerna: inkomstår 2025 jämfört med inkomstår 2026 (K10 som lämnas 2027)",
        head: ["Regel", "Inkomstår 2025", "Inkomstår 2026"],
        rows: [
          [
            "Schablon eller grundbelopp",
            "Förenklingsregeln: 209 550 kr",
            "Grundbelopp: 322 400 kr (4 × 80 600), fördelat på bolagets aktier",
          ],
          [
            "Lönebaserat utrymme",
            "50 % av lönerna; krav på eget löneuttag och minst 4 % ägande",
            "(löneunderlag × ägarandel − 644 800 kr) × 50 %; inget lönekrav",
          ],
          [
            "Ränta på omkostnadsbelopp",
            "10,96 % på hela beloppet",
            "11,55 % på den del som överstiger 100 000 kr",
          ],
          [
            "Sparat utdelningsutrymme",
            "Räknas upp med 4,96 %",
            "Ingen uppräkning",
          ],
          ["Skatt på utdelning inom gränsbeloppet", "20 %", "20 %"],
        ],
      },
      {
        type: "paragraph",
        text: "För inkomstår 2027 är grundbeloppet 333 600 kr. Du måste äga aktierna vid årets ingång för att få räkna fram ett gränsbelopp, så ett bolag som bildas under 2026 ger inget gränsbelopp för 2026.",
      },
      {
        type: "heading",
        level: 2,
        text: "Exempel: Ali planerar lön och utdelning",
      },
      {
        type: "paragraph",
        text: "Ali äger alla aktier i sitt aktiebolag sedan 2023. Under 2025 betalade bolaget ut 900 000 kr i kontant lön till Ali och en anställd. Aktiekapitalet är 25 000 kr, så omkostnadsbeloppet ger ingen ränta. Gränsbeloppet för inkomstår 2026 blir:",
      },
      {
        type: "list",
        items: [
          "Grundbelopp: 322 400 kr.",
          "Lönebaserat utrymme: (900 000 × 100 % − 644 800) × 50 % = 127 600 kr.",
          "Gränsbelopp: 322 400 + 127 600 = 450 000 kr.",
        ],
      },
      {
        type: "paragraph",
        text: "Delar bolaget ut 450 000 kr blir Alis skatt 450 000 × 20 % = 90 000 kr. Utdelningen betalas ur vinst som redan beskattats med 20,6 % bolagsskatt, så bolaget behöver ha tjänat ungefär 450 000 / 0,794 ≈ 566 750 kr före skatt. Lön kostar i stället bolaget 31,42 % i arbetsgivaravgifter ovanpå bruttolönen, men lönerna ett år bygger lönebaserat utrymme för nästa år. Vi räknar på den kombination som passar dig.",
      },
      {
        type: "heading",
        level: 2,
        text: "Kontrollbalansräkning när eget kapital sjunker",
      },
      {
        type: "paragraph",
        text: "Finns det skäl att anta att bolagets eget kapital är mindre än hälften av det registrerade aktiekapitalet ska styrelsen genast upprätta en kontrollbalansräkning och låta revisorn granska den. Med 25 000 kr i aktiekapital går gränsen vid 12 500 kr. Enligt praxis betyder genast ungefär en månad i ett enmansbolag och två månader i större bolag. Bekräftas bristen kallas till en första kontrollstämma, och bolaget har sedan åtta månader på sig att återställa kapitalet innan en andra kontrollstämma måste besluta om likvidation.",
      },
      {
        type: "paragraph",
        text: "Gör styrelsen inte detta blir ledamöterna solidariskt ansvariga för de förpliktelser som uppkommer under tiden. Ett bolag med 25 000 kr i aktiekapital som har förlorat 15 000 kr har 10 000 kr kvar i eget kapital. Det är under 12 500 kr, så styrelsen ska agera direkt. Vi hjälper dig att upptäcka det i tid i bokföringen och att ta fram underlaget.",
      },
      {
        type: "heading",
        level: 2,
        text: "Planera skatteinbetalningarna",
      },
      {
        type: "paragraph",
        text: "Företag med F-skatt betalar preliminärskatt med lika stora belopp varje månad, senast den 12:e och den 17:e i januari och augusti. Skiljer sig den beräknade skatten med omkring 30 % och minst ett prisbasbelopp, 59 200 kr för 2026, ska du lämna en ny preliminär inkomstdeklaration. Det går fram till sex månader efter årets slut. Har du kalenderår som räkenskapsår lämnar du den senast 30 november året innan för att undvika ett schablonbeslut. Se även vår översikt över [skattedeadlines för företag](article:sweden-business-tax-deadlines).",
      },
      { type: "heading", level: 2, text: "Vanliga misstag" },
      {
        type: "list",
        items: [
          "Att räkna med förenklingsregeln för inkomstår 2026. Den är ersatt av grundbeloppet på 322 400 kr.",
          "Att dela ut mer än gränsbeloppet utan att räkna på det. Utdelning över gränsbeloppet beskattas som inkomst av tjänst, upp till 7 506 000 kr för inkomstår 2026.",
          "Att inte följa det egna kapitalet under året och upptäcka en kapitalbrist först i bokslutet.",
          "Att låta preliminärskatten ligga kvar när vinsten har ändrats kraftigt.",
        ],
      },
      { type: "heading", level: 2, text: "Så arbetar vi med dig" },
      {
        type: "paragraph",
        text: "Rådgivningen bygger på din bokföring, oavsett om den finns i Fortnox, vårt systerbolags program [Boknova](boknova:software) eller det program du redan använder. Du pratar med Hadi Al Maani, Srf-auktoriserad redovisningskonsult och lönekonsult, på svenska, engelska eller arabiska. Vi har kontor i Trollhättan och Mellerud och arbetar digitalt med företag i hela Sverige. Rådgivningen hänger ofta ihop med [bokslut och årsredovisning](service:annual-closing) och [lönerna](service:payroll), och inför en ny satsning tar vi fram [affärsplan och budget](service:feasibility-budget). [Kontakta oss om ekonomisk rådgivning](contact:advisory).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Financial advice for small businesses in Sweden",
      },
      {
        type: "paragraph",
        text: "Many important decisions in a small company are about money leaving the business or going to Skatteverket: how much salary the owner should take, whether it is time for a dividend, how high the preliminary tax should be and whether the company form still fits. We start from your bookkeeping and calculate the options using the rules for the year in question. What this page says is general information; what suits you depends on your numbers.",
      },
      {
        type: "heading",
        level: 2,
        text: "Salary or dividends: the 3:12 rules from income year 2026",
      },
      {
        type: "paragraph",
        text: "Owners of closely held limited companies (fåmansföretag) are taxed on dividends under the 3:12 rules and report them on form K10. New rules apply from income year 2026, meaning the tax return filed in 2027. The simplification rule is replaced by a basic amount (grundbelopp), the requirements to take a minimum salary and to own at least 4% for the salary-based allowance are removed, and saved dividend allowance is no longer uplifted with interest.",
      },
      {
        type: "table",
        caption:
          "The 3:12 rules: income year 2025 compared with income year 2026 (K10 filed in 2027)",
        head: ["Rule", "Income year 2025", "Income year 2026"],
        rows: [
          [
            "Standard or basic amount",
            "Simplification rule: SEK 209,550",
            "Basic amount: SEK 322,400 (4 × 80,600), spread over the company's shares",
          ],
          [
            "Salary-based allowance",
            "50% of wages; minimum own salary and at least 4% ownership required",
            "(wage base × ownership share − SEK 644,800) × 50%; no salary requirement",
          ],
          [
            "Interest on acquisition cost",
            "10.96% on the whole amount",
            "11.55% on the part above SEK 100,000",
          ],
          ["Saved dividend allowance", "Uplifted by 4.96%", "No uplift"],
          ["Tax on dividends within the allowance", "20%", "20%"],
        ],
      },
      {
        type: "paragraph",
        text: "For income year 2027 the basic amount is SEK 333,600. You must own the shares at the start of the year to calculate a dividend allowance (gränsbelopp), so a company formed during 2026 gives no allowance for 2026.",
      },
      {
        type: "heading",
        level: 2,
        text: "Example: Ali plans salary and dividends",
      },
      {
        type: "paragraph",
        text: "Ali has owned all the shares in his limited company since 2023. In 2025 the company paid SEK 900,000 in cash salaries to Ali and one employee. The share capital is SEK 25,000, so the acquisition cost gives no interest. His dividend allowance for income year 2026 is:",
      },
      {
        type: "list",
        items: [
          "Basic amount: SEK 322,400.",
          "Salary-based allowance: (900,000 × 100% − 644,800) × 50% = SEK 127,600.",
          "Dividend allowance: 322,400 + 127,600 = SEK 450,000.",
        ],
      },
      {
        type: "paragraph",
        text: "If the company pays out SEK 450,000, Ali's tax is 450,000 × 20% = SEK 90,000. The dividend comes from profit already taxed at 20.6% corporate tax, so the company needs to have earned about 450,000 / 0.794 ≈ SEK 566,750 before tax. Salary instead costs the company 31.42% in employer contributions on top of gross pay, but one year's salaries build the salary-based allowance for the next. We work out the combination that suits you.",
      },
      {
        type: "heading",
        level: 2,
        text: "Kontrollbalansräkning when equity falls",
      },
      {
        type: "paragraph",
        text: "If there is reason to believe the company's equity is less than half of its registered share capital, the board must immediately prepare a balance sheet for liquidation purposes (kontrollbalansräkning) and have the auditor review it. With SEK 25,000 in share capital, the limit is SEK 12,500. In practice, immediately means about one month in a one-person company and two months in larger ones. If the shortfall is confirmed, a first control meeting is called, and the company then has eight months to restore its capital before a second control meeting must decide on liquidation.",
      },
      {
        type: "paragraph",
        text: "If the board fails to do this, its members become jointly and severally liable for obligations that arise in the meantime. A company with SEK 25,000 in share capital that has lost SEK 15,000 has SEK 10,000 of equity left. That is below SEK 12,500, so the board must act straight away. We help you spot this in the bookkeeping in time and prepare the documents.",
      },
      {
        type: "heading",
        level: 2,
        text: "Planning tax payments",
      },
      {
        type: "paragraph",
        text: "Businesses with F-skatt pay preliminary tax in equal monthly amounts, due on the 12th and on the 17th in January and August. If the estimated tax differs by around 30% and at least one price base amount, SEK 59,200 for 2026, you must file a new preliminary income tax return. You can do so until six months after the year ends. With a calendar financial year, file it by 30 November of the year before to avoid a standard assessment. See also our overview of [business tax deadlines](article:sweden-business-tax-deadlines).",
      },
      { type: "heading", level: 2, text: "Common mistakes" },
      {
        type: "list",
        items: [
          "Counting on the simplification rule for income year 2026. It has been replaced by the SEK 322,400 basic amount.",
          "Paying out more than the allowance without running the numbers. Dividends above the allowance are taxed as employment income, up to SEK 7,506,000 for income year 2026.",
          "Not following equity during the year and finding a capital shortfall only at year-end.",
          "Leaving preliminary tax unchanged when profit has changed sharply.",
        ],
      },
      { type: "heading", level: 2, text: "How we work with you" },
      {
        type: "paragraph",
        text: "Our advice is based on your bookkeeping, whether it is in Fortnox, our sister company's software [Boknova](boknova:software) or the one you already use. You talk to Hadi Al Maani, an Srf-authorized accounting and payroll consultant, in English, Swedish or Arabic. We have offices in Trollhättan and Mellerud and work digitally with companies all over Sweden. Advice often goes hand in hand with [year-end accounts and annual reports](service:annual-closing) and [payroll](service:payroll), and before a new venture we prepare a [business plan and budget](service:feasibility-budget). [Contact us about financial advice](contact:advisory).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "استشارات مالية للشركات الصغيرة",
      },
      {
        type: "paragraph",
        text: "كثير من القرارات المهمة في الشركة الصغيرة تتعلق بمال يخرج من الشركة أو يذهب إلى مصلحة الضرائب (Skatteverket): كم راتبًا يأخذ المالك، وهل حان وقت توزيع الأرباح، وكم يجب أن تكون الضريبة المسبقة (preliminärskatt)، وهل ما زال شكل الشركة مناسبًا. ننطلق من دفاترك ونحسب الخيارات بقواعد السنة المعنية. وما في هذه الصفحة معلومات عامة، أما ما يناسبك فيعتمد على أرقامك.",
      },
      {
        type: "heading",
        level: 2,
        text: "الراتب أم توزيع الأرباح: قواعد 3:12 من سنة الدخل 2026",
      },
      {
        type: "paragraph",
        text: "مالكو الشركات المحدودة (aktiebolag, AB) ذات الملكية المحدودة تُفرض الضريبة على أرباحهم الموزعة وفق قواعد 3:12، ويصرّحون بها في نموذج K10. ومن سنة الدخل 2026، أي الإقرار الذي يُقدَّم في 2027، تسري قواعد جديدة: يحلّ مبلغ أساسي (grundbelopp) محل قاعدة التبسيط، ويُلغى شرط الحد الأدنى للراتب وشرط ملكية 4% للحصة المبنية على الرواتب، ولم تعد الحصة غير المستخدمة تُرفع بفائدة.",
      },
      {
        type: "table",
        caption:
          "قواعد 3:12: سنة الدخل 2025 مقارنة بسنة الدخل 2026 (نموذج K10 المقدَّم في 2027)",
        head: ["القاعدة", "سنة الدخل 2025", "سنة الدخل 2026"],
        rows: [
          [
            "المبلغ المعياري أو الأساسي",
            "قاعدة التبسيط: 209 550 كرونة",
            "المبلغ الأساسي: 322 400 كرونة (4 × 80 600)، موزّع على أسهم الشركة",
          ],
          [
            "الحصة المبنية على الرواتب",
            "50% من الرواتب؛ بشرط حد أدنى لراتب المالك وملكية 4% على الأقل",
            "(أساس الرواتب × نسبة الملكية − 644 800 كرونة) × 50%؛ دون شرط راتب",
          ],
          [
            "فائدة تكلفة اقتناء الأسهم",
            "10.96% على كامل المبلغ",
            "11.55% على ما يزيد عن 100 000 كرونة",
          ],
          ["الحصة غير المستخدمة المرحّلة", "تُرفع بنسبة 4.96%", "لا تُرفع"],
          ["الضريبة على الأرباح ضمن الحد المسموح", "20%", "20%"],
        ],
      },
      {
        type: "paragraph",
        text: "وفي سنة الدخل 2027 يبلغ المبلغ الأساسي 333 600 كرونة. ويجب أن تملك الأسهم في بداية السنة لتحسب الحد المسموح (gränsbelopp)، فالشركة التي تُؤسَّس خلال 2026 لا تعطي حدًا مسموحًا لعام 2026.",
      },
      {
        type: "heading",
        level: 2,
        text: "مثال: علي يخطط للراتب وتوزيع الأرباح",
      },
      {
        type: "paragraph",
        text: "يملك علي كل أسهم شركته المحدودة منذ 2023. في 2025 دفعت الشركة 900 000 كرونة رواتب نقدية لعلي ولموظف واحد. ورأس المال 25 000 كرونة، فلا تنتج عنه فائدة. ويكون الحد المسموح لسنة الدخل 2026:",
      },
      {
        type: "list",
        items: [
          "المبلغ الأساسي: 322 400 كرونة.",
          "الحصة المبنية على الرواتب: (900 000 × 100% − 644 800) × 50% = 127 600 كرونة.",
          "الحد المسموح: 322 400 + 127 600 = 450 000 كرونة.",
        ],
      },
      {
        type: "paragraph",
        text: "إذا وزّعت الشركة 450 000 كرونة فضريبة علي 450 000 × 20% = 90 000 كرونة. وتُدفع الأرباح من ربح خضع أصلًا لضريبة الشركات بنسبة 20.6%، فتحتاج الشركة إلى ربح قبل الضريبة يقارب 450 000 / 0.794 ≈ 566 750 كرونة. أما الراتب فيكلّف الشركة رسوم صاحب العمل (arbetsgivaravgifter) بنسبة 31.42% فوق الراتب الإجمالي، لكن رواتب كل سنة تبني الحصة المبنية على الرواتب للسنة التالية. ونحسب معك المزيج الأنسب.",
      },
      {
        type: "heading",
        level: 2,
        text: "الميزانية الرقابية عند انخفاض حقوق الملكية",
      },
      {
        type: "paragraph",
        text: "إذا وُجد سبب للاعتقاد بأن حقوق ملكية الشركة أقل من نصف رأس المال المسجّل، فعلى مجلس الإدارة أن يعدّ فورًا ميزانية رقابية (kontrollbalansräkning) ويعرضها على مدقق الحسابات (revisor). ومع رأس مال 25 000 كرونة يكون الحد 12 500 كرونة. وفي الممارسة يعني «فورًا» نحو شهر في شركة الشخص الواحد، وشهرين في الشركات الأكبر. وإذا تأكد النقص تُدعى جمعية عمومية رقابية أولى، ثم أمام الشركة ثمانية أشهر لاستعادة رأس مالها قبل أن تقرر جمعية رقابية ثانية التصفية.",
      },
      {
        type: "paragraph",
        text: "وإذا قصّر المجلس في ذلك يصبح أعضاؤه مسؤولين بالتضامن عن الالتزامات التي تنشأ خلال تلك الفترة. فشركة رأس مالها 25 000 كرونة خسرت 15 000 كرونة تبقى لديها حقوق ملكية قدرها 10 000 كرونة. هذا أقل من 12 500 كرونة، فيجب على المجلس أن يتحرك فورًا. نساعدك على اكتشاف ذلك مبكرًا في الدفاتر وعلى تجهيز المستندات.",
      },
      {
        type: "heading",
        level: 2,
        text: "تخطيط دفعات الضرائب",
      },
      {
        type: "paragraph",
        text: "الشركات الحاصلة على شهادة الضريبة F (F-skatt) تدفع الضريبة المسبقة بمبالغ متساوية كل شهر، يوم 12، ويوم 17 في يناير وأغسطس. وإذا اختلفت الضريبة المقدّرة بنحو 30% وبمبلغ أساسي للأسعار (prisbasbelopp) على الأقل، أي 59 200 كرونة في 2026، فعليك تقديم إقرار مبدئي جديد. ويمكن ذلك حتى ستة أشهر بعد نهاية السنة. وإذا كانت سنتك المالية سنة تقويمية فقدّمه قبل 30 نوفمبر من السنة السابقة لتتجنب القرار المعياري. واطّلع أيضًا على مقالنا عن [المواعيد الضريبية للشركات](article:sweden-business-tax-deadlines).",
      },
      { type: "heading", level: 2, text: "أخطاء شائعة" },
      {
        type: "list",
        items: [
          "الاعتماد على قاعدة التبسيط في سنة الدخل 2026، وقد حلّ محلها المبلغ الأساسي 322 400 كرونة.",
          "توزيع أرباح تتجاوز الحد المسموح دون حساب. فالجزء الزائد يُعامل كدخل عمل، حتى 7 506 000 كرونة في سنة الدخل 2026.",
          "عدم متابعة حقوق الملكية خلال السنة، واكتشاف نقص رأس المال عند الإغلاق فقط.",
          "ترك الضريبة المسبقة دون تعديل رغم تغيّر الربح بشكل كبير.",
        ],
      },
      { type: "heading", level: 2, text: "كيف نعمل معك" },
      {
        type: "paragraph",
        text: "تقوم استشاراتنا على دفاترك، سواء كانت في Fortnox أو برنامج [Boknova](boknova:software) من شركتنا الشقيقة أو البرنامج الذي تستخدمه. تتحدث مباشرة مع هادي المعاني، مستشار المحاسبة المعتمد ومستشار الرواتب المعتمد من Srf، بالعربية أو السويدية أو الإنجليزية. لدينا مكتبان في ترولهتان وميلرود، ونعمل رقميًا مع الشركات في كل السويد. وكثيرًا ما ترتبط الاستشارة بـ[الحسابات الختامية (bokslut) والتقرير السنوي](service:annual-closing) و[إدارة الرواتب](service:payroll)، وقبل أي مشروع جديد نعدّ [خطة العمل والميزانية](service:feasibility-budget). [تواصل معنا بشأن الاستشارات المالية](contact:advisory).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-advisory-scope",
    "faq-advisory-difference",
    "faq-advisory-312",
    "faq-advisory-kontrollbalans",
    "faq-advisory-preliminary",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Skatteverket: Belopp och procentsatser för fåmansföretag",
      url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/beloppochprocentsatser.4.34f3b0b713e2cf5455b7288.html",
    },
    {
      label: "Skatteverket: Beräkna ditt gränsbelopp",
      url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/beraknadittgransbelopp.4.4a54dc8b19aa6175a152359.html",
    },
    {
      label: "Bolagsverket: Kontrollbalansräkning",
      url: "https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag/kontrollbalansrakningvidmisstankeomatthalftenavdetregistreradeaktiekapitaletarforbrukat.3074.html",
    },
    {
      label: "Skatteverket: Preliminärskatt för företag och föreningar",
      url: "https://www.skatteverket.se/foretag/skatterochavdrag/skattekontobetalaochfatillbaka/preliminarskattforforetagochforeningar.4.233f91f71260075abe8800010616.html",
    },
    {
      label: "Skatteverket: Belopp och procent 2026",
      url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
    },
  ],
};

export const advisoryFaqs: Faq[] = [
  {
    id: "faq-advisory-scope",
    scope: { serviceKey: "advisory" },
    question: {
      sv: "Vad kan jag få ekonomisk rådgivning om som småföretagare?",
      en: "What can I get financial advice on as a small business in Sweden?",
      ar: "في أي أمور تقدّمون استشارات مالية للشركات الصغيرة؟",
    },
    answer: {
      sv: "Vanliga frågor är val av bolagsform, hur mycket lön och utdelning ägaren ska ta ut i ett aktiebolag, hur stor preliminärskatten ska vara och vad som gäller när eget kapital har sjunkit under hälften av aktiekapitalet. Vi utgår från din bokföring och räknar med de regler som gäller året, till exempel grundbeloppet på 322 400 kr för inkomstår 2026.",
      en: "Common questions are the choice of company form, how much salary and dividend the owner should take from a limited company, how high the preliminary tax should be, and what applies when equity has fallen below half the share capital. We start from your bookkeeping and use the rules for the year, such as the SEK 322,400 basic amount for income year 2026.",
      ar: "من الأسئلة الشائعة: اختيار شكل الشركة، وكم يأخذ المالك راتبًا وأرباحًا من الشركة المحدودة، وكم يجب أن تكون الضريبة المسبقة، وماذا يجب حين تنخفض حقوق الملكية عن نصف رأس المال. ننطلق من دفاترك ونطبّق قواعد السنة المعنية، مثل المبلغ الأساسي 322 400 كرونة لسنة الدخل 2026.",
    },
  },
  {
    id: "faq-advisory-difference",
    scope: { serviceKey: "advisory" },
    question: {
      sv: "Skiljer sig ekonomisk rådgivning från affärsplan och budget?",
      en: "Is financial advice different from a business plan and budget?",
      ar: "هل تختلف الاستشارات المالية عن خطة العمل والميزانية؟",
    },
    answer: {
      sv: "Ja. Affärsplan och budget tas fram inför en start eller en ny satsning och bygger på antaganden. Rådgivningen gäller ett företag som redan är igång och utgår från verkliga siffror i bokföringen: lön och utdelning, skatteinbetalningar, lönsamhet och kapital. Ofta blir budgeten utgångspunkten, och sedan följer vi upp den med rådgivning när de verkliga siffrorna finns.",
      en: "Yes. A business plan and budget are prepared before a launch or a new venture and are built on assumptions. Advice is for a company that is already running and starts from real figures in the bookkeeping: salary and dividends, tax payments, profitability and capital. Often the budget is the starting point, and we follow it up with advice once the real numbers are in.",
      ar: "نعم. خطة العمل والميزانية تُعدّان قبل الانطلاق أو قبل مشروع جديد، وتقومان على توقعات. أما الاستشارة فهي لشركة قائمة، وتنطلق من الأرقام الفعلية في الدفاتر: الراتب وتوزيع الأرباح، ودفعات الضرائب، والربحية، ورأس المال. وغالبًا تكون الميزانية نقطة البداية، ثم نتابعها بالاستشارة حين تظهر الأرقام الفعلية.",
    },
  },
  {
    id: "faq-advisory-312",
    scope: { serviceKey: "advisory" },
    question: {
      sv: "Vad ändras i 3:12-reglerna från 2026?",
      en: "What changes in the 3:12 rules from 2026?",
      ar: "ما الذي تغيّر في قواعد 3:12 منذ 2026؟",
    },
    answer: {
      sv: "Från inkomstår 2026, deklarationen 2027, ersätts förenklingsregeln av ett grundbelopp på 322 400 kr som fördelas på bolagets aktier. Lönebaserat utrymme blir 50 % av din andel av lönerna över 644 800 kr, och kraven på eget löneuttag och 4 % ägande tas bort. Sparat utdelningsutrymme räknas inte längre upp. Utdelning inom gränsbeloppet beskattas fortfarande med 20 %.",
      en: "From income year 2026, the return filed in 2027, the simplification rule is replaced by a basic amount of SEK 322,400 spread over the company's shares. The salary-based allowance becomes 50% of your share of wages above SEK 644,800, and the minimum salary and 4% ownership requirements are removed. Saved allowance is no longer uplifted. Dividends within the allowance are still taxed at 20%.",
      ar: "من سنة الدخل 2026، أي الإقرار المقدَّم في 2027، حلّ محل قاعدة التبسيط مبلغ أساسي قدره 322 400 كرونة يُوزَّع على أسهم الشركة. وأصبحت الحصة المبنية على الرواتب 50% من حصتك في الرواتب فوق 644 800 كرونة، وأُلغي شرط الحد الأدنى للراتب وشرط ملكية 4%. ولم تعد الحصة غير المستخدمة تُرفع. وتبقى الضريبة على الأرباح ضمن الحد المسموح 20%.",
    },
  },
  {
    id: "faq-advisory-kontrollbalans",
    scope: { serviceKey: "advisory" },
    question: {
      sv: "När måste ett aktiebolag upprätta kontrollbalansräkning?",
      en: "When must a limited company prepare a kontrollbalansräkning?",
      ar: "متى يجب على الشركة المحدودة إعداد ميزانية رقابية؟",
    },
    answer: {
      sv: "När det finns skäl att anta att eget kapital är mindre än hälften av det registrerade aktiekapitalet, till exempel under 12 500 kr i ett bolag med 25 000 kr i aktiekapital. Styrelsen ska då genast upprätta en kontrollbalansräkning och låta revisorn granska den. Enligt praxis är genast ungefär en månad i ett enmansbolag. Annars kan styrelseledamöterna bli personligt ansvariga för nya förpliktelser.",
      en: "When there is reason to believe equity is less than half of the registered share capital, for example below SEK 12,500 in a company with SEK 25,000 in share capital. The board must then immediately prepare a kontrollbalansräkning and have the auditor review it. In practice, immediately means about one month in a one-person company. Otherwise the board members can become personally liable for new obligations.",
      ar: "عندما يوجد سبب للاعتقاد بأن حقوق الملكية أقل من نصف رأس المال المسجّل، مثلًا أقل من 12 500 كرونة في شركة رأس مالها 25 000 كرونة. وعندها يجب على مجلس الإدارة إعداد ميزانية رقابية فورًا وعرضها على مدقق الحسابات. وفي الممارسة يعني «فورًا» نحو شهر في شركة الشخص الواحد. وإلا فقد يصبح أعضاء المجلس مسؤولين شخصيًا عن الالتزامات الجديدة.",
    },
  },
  {
    id: "faq-advisory-preliminary",
    scope: { serviceKey: "advisory" },
    question: {
      sv: "När ska jag ändra min preliminärskatt?",
      en: "When should I change my preliminary tax?",
      ar: "متى يجب أن أعدّل ضريبتي المسبقة؟",
    },
    answer: {
      sv: "Du ska lämna en ny preliminär inkomstdeklaration om den beräknade skatten skiljer sig med omkring 30 % och minst ett prisbasbelopp, 59 200 kr för 2026. Du kan ändra fram till sex månader efter årets slut. Preliminärskatten betalas varje månad senast den 12:e, men den 17:e i januari och augusti. Att justera i tid minskar risken för en stor kvarskatt.",
      en: "You must file a new preliminary income tax return if the estimated tax differs by around 30% and at least one price base amount, SEK 59,200 for 2026. You can change it until six months after the year ends. Preliminary tax is paid every month by the 12th, but by the 17th in January and August. Adjusting in time reduces the risk of a large amount to pay later.",
      ar: "عليك تقديم إقرار مبدئي جديد إذا اختلفت الضريبة المقدّرة بنحو 30% وبمبلغ أساسي للأسعار على الأقل، أي 59 200 كرونة في 2026. ويمكنك التعديل حتى ستة أشهر بعد نهاية السنة. وتُدفع الضريبة المسبقة كل شهر يوم 12، ويوم 17 في يناير وأغسطس. والتعديل في الوقت المناسب يقلّل خطر مبلغ كبير مستحق لاحقًا.",
    },
  },
];
