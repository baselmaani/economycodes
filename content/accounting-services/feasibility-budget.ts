import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const feasibilityBudget: Service = {
  key: "feasibility-budget",
  order: 6,
  slug: {
    sv: "affarsplan-och-budget",
    en: "business-plan-and-budget",
    ar: "خطة-العمل-والميزانية",
  },
  name: {
    sv: "Affärsplan och budget",
    en: "Business plan and budget",
    ar: "خطة العمل والميزانية",
  },
  summary: {
    sv: "Vi hjälper dig att ta fram affärsplan, budget och kalkyl för ett nytt företag eller en ny satsning: resultatbudget, likviditetsbudget och prissättning, med de skatter och avgifter som gäller 2026. Underlaget kan du använda själv eller visa för bank och finansiärer. Economy Codes AB är en Srf-auktoriserad redovisningsbyrå i Trollhättan och Mellerud som hjälper företagare i hela Sverige digitalt, på svenska, engelska och arabiska.",
    en: "We help you prepare a business plan, budget and calculations for a new company or project in Sweden: income budget, cash flow budget and pricing, using the taxes and contributions that apply in 2026. You can use the result yourself or show it to a bank or investor. Economy Codes AB is an Srf-authorized accounting firm in Trollhättan and Mellerud, serving clients across Sweden digitally in English, Swedish and Arabic.",
    ar: "نساعدك على إعداد دراسة جدوى وخطة عمل لشركة جديدة أو مشروع جديد: ميزانية الأرباح، وميزانية السيولة، وحساب الأسعار، بالضرائب والرسوم المعمول بها في 2026. يمكنك استخدامها لنفسك أو تقديمها إلى البنك أو الممولين. Economy Codes AB مكتب محاسبة معتمد من Srf في ترولهتان (Trollhättan) وميلرود (Mellerud)، يخدم العملاء في كل السويد رقميًا بالعربية والسويدية والإنجليزية.",
  },
  teaser: {
    sv: "Affärsplan, budget och kalkyl som visar om idén bär sig, med 2026 års skattesatser.",
    en: "A business plan and budget that show whether your idea works, with 2026 tax rates.",
    ar: "دراسة جدوى وخطة عمل وميزانية توضّح إن كانت فكرتك مجدية، بنسب ضرائب 2026.",
  },
  whoItsFor: {
    sv: [
      "Dig som ska starta företag och vill veta om idén bär sig",
      "Företagare som behöver underlag inför ett banklån eller en investering",
      "Befintliga företag som planerar att anställa, växa eller starta något nytt",
      "Dig som söker uppehållstillstånd som egen företagare och ska visa en trovärdig budget",
    ],
    en: [
      "People starting a business who want to know whether the idea works",
      "Business owners who need documents for a bank loan or an investment",
      "Existing companies planning to hire, grow or start something new",
      "Self-employed residence permit applicants who need to show a credible budget",
    ],
    ar: [
      "من يريد فتح شركة ويحتاج أن يعرف هل فكرته مجدية",
      "أصحاب الأعمال الذين يحتاجون إلى مستندات لقرض بنكي أو استثمار",
      "الشركات القائمة التي تخطط للتوظيف أو التوسع أو بدء نشاط جديد",
      "المتقدمون لتصريح إقامة كأصحاب أعمال ممن يحتاجون إلى ميزانية مقنعة",
    ],
  },
  whatsIncluded: {
    sv: [
      "Affärsplan: affärsidé, kunder, konkurrenter, prissättning och organisation",
      "Resultatbudget för första året, med bolagsskatt eller egenavgifter",
      "Likviditetsbudget månad för månad, med skatter, moms och löner",
      "Kalkyl för prissättning och nollpunkt",
      "Jämförelse mellan aktiebolag och enskild firma när det är aktuellt",
    ],
    en: [
      "Business plan: idea, customers, competitors, pricing and organisation",
      "Income budget for the first year, including corporate tax or self-employment contributions",
      "Month-by-month cash flow budget, including taxes, VAT and salaries",
      "Pricing and break-even calculations",
      "A comparison of limited company and sole trader where relevant",
    ],
    ar: [
      "خطة العمل: الفكرة والعملاء والمنافسون والتسعير والتنظيم",
      "ميزانية الأرباح للسنة الأولى، مع ضريبة الشركات أو الاشتراكات الذاتية",
      "ميزانية السيولة شهرًا بشهر، مع الضرائب وضريبة القيمة المضافة والرواتب",
      "حساب الأسعار ونقطة التعادل",
      "مقارنة بين الشركة المحدودة والشركة الفردية عند الحاجة",
    ],
  },
  process: {
    sv: [
      "Vi går igenom din idé, dina mål och vad underlaget ska användas till",
      "Du lämnar dina antaganden om försäljning, priser och kostnader",
      "Vi bygger resultatbudget, likviditetsbudget och kalkyler",
      "Vi går igenom siffrorna tillsammans och justerar antagandena",
      "Du får ett färdigt underlag att använda själv eller visa för banken",
    ],
    en: [
      "We go through your idea, your goals and what the document will be used for",
      "You give us your assumptions about sales, prices and costs",
      "We build the income budget, cash flow budget and calculations",
      "We go through the numbers together and adjust the assumptions",
      "You receive a finished document to use yourself or show to the bank",
    ],
    ar: [
      "نراجع فكرتك وأهدافك والغرض من الدراسة",
      "تزوّدنا بتوقعاتك للمبيعات والأسعار والتكاليف",
      "نبني ميزانية الأرباح وميزانية السيولة والحسابات",
      "نراجع الأرقام معًا ونعدّل التوقعات",
      "تحصل على دراسة جاهزة تستخدمها بنفسك أو تقدّمها للبنك",
    ],
  },
  whatToPrepare: {
    sv: [
      "En beskrivning av affärsidén och vilka kunderna är",
      "Dina antaganden om priser och hur mycket du räknar med att sälja",
      "Kända kostnader, till exempel lokal, utrustning, försäkringar och program",
      "Planer på anställningar och vilken lön du själv behöver",
      "Eget kapital och eventuella lån du planerar",
    ],
    en: [
      "A description of the business idea and who the customers are",
      "Your assumptions about prices and how much you expect to sell",
      "Known costs, such as premises, equipment, insurance and software",
      "Hiring plans and the salary you need yourself",
      "Your own capital and any loans you plan to take",
    ],
    ar: [
      "وصف لفكرة المشروع ومن هم العملاء",
      "توقعاتك للأسعار وحجم المبيعات",
      "التكاليف المعروفة، مثل المقر والمعدات والتأمين والبرامج",
      "خطط التوظيف والراتب الذي تحتاجه لنفسك",
      "رأس مالك الخاص وأي قروض تخطط لها",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Affärsplan, budget och kalkyl: vad som ingår",
      },
      {
        type: "paragraph",
        text: "En affärsplan beskriver vad företaget ska sälja, till vem, till vilket pris och hur det ska nå kunderna. Budgeten översätter planen till siffror. Vi arbetar med tre delar: en resultatbudget som visar om verksamheten går med vinst, en likviditetsbudget som visar om pengarna räcker varje månad, och kalkyler för pris och nollpunkt. Ett företag kan vara lönsamt över året och ändå sakna pengar en enskild månad, så båda budgetarna behövs.",
      },
      {
        type: "paragraph",
        text: "Vi räknar med de skatter och avgifter som gäller det år budgeten avser. Det gör stor skillnad om du driver enskild firma eller aktiebolag, och om du anställer personal.",
      },
      {
        type: "heading",
        level: 2,
        text: "Skatter och avgifter att räkna med 2026",
      },
      {
        type: "table",
        caption: "Satser och förfallodagar att räkna med i en budget för 2026",
        head: ["Post", "Sats eller belopp", "Gäller"],
        rows: [
          ["Bolagsskatt", "20,6 % av vinsten", "Aktiebolag, 2026"],
          [
            "Egenavgifter",
            "28,97 %",
            "Enskild firma, född 1959 eller senare, aktiv verksamhet, 2026",
          ],
          [
            "Schablonavdrag för egenavgifter",
            "25 %",
            "Född 1959 eller senare, 2026",
          ],
          [
            "Arbetsgivaravgifter",
            "31,42 % av bruttolönen",
            "Full avgift 2026, samma sats beslutad för 2027",
          ],
          [
            "Preliminärskatt (F-skatt)",
            "Samma belopp varje månad",
            "Förfaller den 12:e, i januari och augusti den 17:e",
          ],
          [
            "Registrering av aktiebolag",
            "2 400 kr",
            "Bolagsverkets e-tjänst, sedan 19 juni 2025",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "För anställda som vid årets ingång har fyllt 67 år betalar arbetsgivaren 2026 bara ålderspensionsavgiften, 10,21 %. För unga födda 2003–2007 gäller 20,81 % på lön upp till 25 000 kr i månaden, för ersättning som betalas ut från 1 april 2026. Nedsättningen upphör 30 september 2027.",
      },
      {
        type: "heading",
        level: 2,
        text: "Exempel: budget för en enskild firma",
      },
      {
        type: "paragraph",
        text: "Lina, född 1990, startar en enskild firma som grafisk formgivare. Hon räknar med att fakturera 45 000 kr i månaden exklusive moms, alltså 540 000 kr per år. Kostnaderna för lokal, dator, program och försäkringar budgeterar hon till 120 000 kr. Överskottet blir 540 000 − 120 000 = 420 000 kr.",
      },
      {
        type: "paragraph",
        text: "I budgeten drar vi först av schablonavdraget på 25 %: 420 000 × 0,25 = 105 000 kr. Egenavgifterna blir ungefär (420 000 − 105 000) × 28,97 % = 315 000 × 0,2897 ≈ 91 256 kr. Kvar före inkomstskatt är 420 000 − 91 256 = 328 744 kr. Inkomstskatten beror på kommunen och räknas in när vi tar fram den preliminärskatt hon ska betala varje månad.",
      },
      {
        type: "paragraph",
        text: "Samma verksamhet i ett aktiebolag ger en annan budget. Tar Lina ut 25 000 kr i månadslön kostar lönen bolaget 25 000 × 1,3142 = 32 855 kr i månaden med arbetsgivaravgifter, eller 394 260 kr per år. Vinsten som blir kvar, 420 000 − 394 260 = 25 740 kr, beskattas med 20,6 %, vilket ger cirka 5 302 kr i bolagsskatt.",
      },
      {
        type: "heading",
        level: 2,
        text: "Likviditetsbudget: när pengarna kommer och går",
      },
      {
        type: "paragraph",
        text: "Likviditetsbudgeten följer pengarna månad för månad. Preliminärskatten ska finnas på skattekontot den 12:e varje månad, men den 17:e i januari och augusti. Arbetsgivaravgifter och avdragen skatt betalas för de flesta företag senast den 12:e månaden efter lönen, men den 17 augusti för julilöner och den 17 januari för decemberlöner. Ett nytt företag kan få den första betalningen av F-skatt uppskjuten tre månader. Det ger andrum i början, men skatten ska ändå betalas, så den finns med i budgeten.",
      },
      { type: "heading", level: 2, text: "Vanliga misstag i en budget" },
      {
        type: "list",
        items: [
          "Att räkna med full försäljning från första månaden, utan tid för att hitta kunder.",
          "Att glömma egenavgifterna (28,97 %) eller arbetsgivaravgifterna (31,42 %).",
          "Att räkna in momsen i intäkterna. Budgetera försäljningen exklusive moms.",
          "Att blanda ihop vinst och likviditet: ett år med vinst kan ändå ha månader med tomt konto.",
          "Att aldrig jämföra budgeten med bokföringen när verkliga siffror finns.",
        ],
      },
      { type: "heading", level: 2, text: "Så arbetar vi med dig" },
      {
        type: "paragraph",
        text: "Du skickar dina siffror och antaganden digitalt och vi går igenom dem tillsammans. Du pratar med Hadi Al Maani, Srf-auktoriserad redovisningskonsult, på svenska, engelska eller arabiska. Vi har kontor i Trollhättan och Mellerud och hjälper företagare i hela Sverige. När företaget är igång kan budgeten bli grunden för löpande [ekonomisk rådgivning](service:advisory).",
      },
      {
        type: "paragraph",
        text: "Ska du starta? Läs om [att starta och registrera företag](service:business-registration) eller [att etablera företag från utlandet](service:investment-establishment), eller [kontakta oss om din affärsplan och budget](contact:feasibility-budget).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Business plan, budget and calculations: what is included",
      },
      {
        type: "paragraph",
        text: "A business plan describes what the company will sell, to whom, at what price and how it will reach its customers. The budget turns the plan into numbers. We work with three parts: an income budget that shows whether the business makes a profit, a cash flow budget that shows whether the money lasts each month, and calculations for pricing and break-even. A company can be profitable over the year and still run out of cash in a single month, so you need both budgets.",
      },
      {
        type: "paragraph",
        text: "We use the taxes and contributions that apply in the year the budget covers. It makes a big difference whether you run a sole trader business or a limited company, and whether you hire staff.",
      },
      {
        type: "heading",
        level: 2,
        text: "Taxes and contributions to budget for in 2026",
      },
      {
        type: "table",
        caption: "Rates and due dates to use in a 2026 budget",
        head: ["Item", "Rate or amount", "Applies to"],
        rows: [
          ["Corporate tax", "20.6% of profit", "Limited companies, 2026"],
          [
            "Self-employment contributions (egenavgifter)",
            "28.97%",
            "Sole traders born 1959 or later with an active business, 2026",
          ],
          [
            "Standard deduction for egenavgifter",
            "25%",
            "Born 1959 or later, 2026",
          ],
          [
            "Employer contributions (arbetsgivaravgifter)",
            "31.42% of gross salary",
            "Full rate in 2026, same rate decided for 2027",
          ],
          [
            "Preliminary tax (F-skatt)",
            "The same amount every month",
            "Due on the 12th, on the 17th in January and August",
          ],
          [
            "Registering a limited company",
            "SEK 2,400",
            "Bolagsverket's e-service, since 19 June 2025",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "For employees who have turned 67 by the start of the year, the employer pays only the retirement pension contribution in 2026, 10.21%. For young people born 2003–2007, the rate is 20.81% on pay up to SEK 25,000 a month, for pay made from 1 April 2026. The reduction ends on 30 September 2027.",
      },
      {
        type: "heading",
        level: 2,
        text: "Example: a budget for a sole trader",
      },
      {
        type: "paragraph",
        text: "Lina, born in 1990, starts a sole trader business as a graphic designer. She expects to invoice SEK 45,000 a month excluding VAT, which is SEK 540,000 a year. She budgets SEK 120,000 for premises, computer, software and insurance. Her profit is 540,000 − 120,000 = SEK 420,000.",
      },
      {
        type: "paragraph",
        text: "In the budget we first take off the 25% standard deduction: 420,000 × 0.25 = SEK 105,000. The self-employment contributions are then roughly (420,000 − 105,000) × 28.97% = 315,000 × 0.2897 ≈ SEK 91,256. What remains before income tax is 420,000 − 91,256 = SEK 328,744. Income tax depends on the municipality and is included when we work out the preliminary tax she pays each month.",
      },
      {
        type: "paragraph",
        text: "The same business in a limited company gives a different budget. If Lina takes a salary of SEK 25,000 a month, it costs the company 25,000 × 1.3142 = SEK 32,855 a month with employer contributions, or SEK 394,260 a year. The remaining profit, 420,000 − 394,260 = SEK 25,740, is taxed at 20.6%, giving about SEK 5,302 in corporate tax.",
      },
      {
        type: "heading",
        level: 2,
        text: "Cash flow budget: when money comes in and goes out",
      },
      {
        type: "paragraph",
        text: "The cash flow budget follows the money month by month. Preliminary tax must be on the tax account on the 12th of each month, but on the 17th in January and August. Employer contributions and tax withheld are paid by most companies on the 12th of the month after the salary, but on 17 August for July salaries and 17 January for December salaries. A new business can have its first F-skatt payment deferred by three months. That gives breathing room at the start, but the tax still has to be paid, so it stays in the budget.",
      },
      { type: "heading", level: 2, text: "Common budgeting mistakes" },
      {
        type: "list",
        items: [
          "Expecting full sales from the first month, with no time to find customers.",
          "Forgetting the self-employment contributions (28.97%) or employer contributions (31.42%).",
          "Counting VAT as income. Budget sales excluding VAT.",
          "Confusing profit with cash: a profitable year can still have months with an empty account.",
          "Never comparing the budget with the bookkeeping once real numbers exist.",
        ],
      },
      { type: "heading", level: 2, text: "How we work with you" },
      {
        type: "paragraph",
        text: "You send us your figures and assumptions digitally and we go through them together. You talk to Hadi Al Maani, an Srf-authorized accounting consultant, in English, Swedish or Arabic. We have offices in Trollhättan and Mellerud and help business owners all over Sweden. Once the company is running, the budget can be the basis for ongoing [financial advice](service:advisory).",
      },
      {
        type: "paragraph",
        text: "About to start? Read about [starting and registering a company](service:business-registration) or [starting a company in Sweden from abroad](service:investment-establishment), or [contact us about your business plan and budget](contact:feasibility-budget).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "دراسة الجدوى وخطة العمل والميزانية: ماذا تتضمن",
      },
      {
        type: "paragraph",
        text: "خطة العمل تشرح ماذا ستبيع الشركة، ولمن، وبأي سعر، وكيف ستصل إلى عملائها. والميزانية تحوّل الخطة إلى أرقام. نعمل على ثلاثة أجزاء: ميزانية الأرباح التي تبيّن هل يحقق النشاط ربحًا، وميزانية السيولة التي تبيّن هل يكفي المال كل شهر، وحسابات السعر ونقطة التعادل. فقد تربح الشركة على مدار السنة ثم ينفد مالها في شهر واحد، ولذلك تحتاج إلى الميزانيتين معًا.",
      },
      {
        type: "paragraph",
        text: "نحسب الضرائب والرسوم المعمول بها في سنة الميزانية. ويختلف الأمر كثيرًا بين الشركة الفردية (enskild firma) والشركة المحدودة (aktiebolag, AB)، وبين وجود موظفين أو عدمه.",
      },
      {
        type: "heading",
        level: 2,
        text: "الضرائب والرسوم التي تدخل في ميزانية 2026",
      },
      {
        type: "table",
        caption: "النسب ومواعيد الدفع المعتمدة في ميزانية 2026",
        head: ["البند", "النسبة أو المبلغ", "ينطبق على"],
        rows: [
          ["ضريبة الشركات", "20.6% من الربح", "الشركة المحدودة، 2026"],
          [
            "الاشتراكات الذاتية (egenavgifter)",
            "28.97%",
            "الشركة الفردية، لمن وُلد في 1959 أو بعدها ويمارس نشاطًا فعليًا، 2026",
          ],
          [
            "الخصم المعياري للاشتراكات الذاتية",
            "25%",
            "لمن وُلد في 1959 أو بعدها، 2026",
          ],
          [
            "رسوم صاحب العمل (arbetsgivaravgifter)",
            "31.42% من الراتب الإجمالي",
            "النسبة الكاملة في 2026، والنسبة نفسها مقرّرة لعام 2027",
          ],
          [
            "الضريبة المسبقة (F-skatt)",
            "المبلغ نفسه كل شهر",
            "تُستحق يوم 12، ويوم 17 في يناير وأغسطس",
          ],
          [
            "تسجيل شركة محدودة",
            "2 400 كرونة",
            "الخدمة الإلكترونية لهيئة تسجيل الشركات (Bolagsverket)، منذ 19 يونيو 2025",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "وللموظفين الذين أتمّوا 67 عامًا في بداية السنة، يدفع صاحب العمل في 2026 اشتراك التقاعد فقط، أي 10.21%. وللشباب المولودين بين 2003 و2007 تكون النسبة 20.81% على الراتب حتى 25 000 كرونة شهريًا، للرواتب المدفوعة منذ 1 أبريل 2026. وينتهي هذا التخفيض في 30 سبتمبر 2027.",
      },
      {
        type: "heading",
        level: 2,
        text: "مثال: ميزانية شركة فردية",
      },
      {
        type: "paragraph",
        text: "لينا، المولودة في 1990، تفتح شركة فردية في التصميم الجرافيكي. تتوقع أن تصدر فواتير بـ45 000 كرونة شهريًا دون ضريبة القيمة المضافة (moms)، أي 540 000 كرونة في السنة. وتقدّر تكاليف المقر والحاسوب والبرامج والتأمين بـ120 000 كرونة. فيكون الربح 540 000 − 120 000 = 420 000 كرونة.",
      },
      {
        type: "paragraph",
        text: "في الميزانية نطرح أولًا الخصم المعياري بنسبة 25%: 420 000 × 0.25 = 105 000 كرونة. فتصبح الاشتراكات الذاتية تقريبًا (420 000 − 105 000) × 28.97% = 315 000 × 0.2897 ≈ 91 256 كرونة. ويبقى قبل ضريبة الدخل 420 000 − 91 256 = 328 744 كرونة. وتعتمد ضريبة الدخل على البلدية، ونحسبها عند تحديد الضريبة المسبقة التي تدفعها لينا كل شهر.",
      },
      {
        type: "paragraph",
        text: "والنشاط نفسه في شركة محدودة يعطي ميزانية مختلفة. إذا أخذت لينا راتبًا شهريًا قدره 25 000 كرونة، فيكلّف الشركة 25 000 × 1.3142 = 32 855 كرونة شهريًا مع رسوم صاحب العمل، أي 394 260 كرونة في السنة. والربح المتبقي 420 000 − 394 260 = 25 740 كرونة تُفرض عليه ضريبة 20.6%، أي نحو 5 302 كرونة ضريبة شركات.",
      },
      {
        type: "heading",
        level: 2,
        text: "ميزانية السيولة: متى يدخل المال ومتى يخرج",
      },
      {
        type: "paragraph",
        text: "ميزانية السيولة تتبع المال شهرًا بشهر. يجب أن تكون الضريبة المسبقة في حساب الضرائب يوم 12 من كل شهر، ويوم 17 في يناير وأغسطس. وتدفع معظم الشركات رسوم صاحب العمل والضريبة المقتطعة من الرواتب يوم 12 من الشهر التالي للراتب، لكن يوم 17 أغسطس لرواتب يوليو ويوم 17 يناير لرواتب ديسمبر. ويمكن للشركة الجديدة تأجيل أول دفعة من الضريبة المسبقة ثلاثة أشهر. هذا يمنحك متنفسًا في البداية، لكن الضريبة تبقى مستحقة، فنُدخلها في الميزانية.",
      },
      { type: "heading", level: 2, text: "أخطاء شائعة في الميزانية" },
      {
        type: "list",
        items: [
          "توقّع مبيعات كاملة من الشهر الأول، دون وقت للعثور على العملاء.",
          "نسيان الاشتراكات الذاتية (28.97%) أو رسوم صاحب العمل (31.42%).",
          "احتساب ضريبة القيمة المضافة ضمن الإيرادات. احسب المبيعات دونها.",
          "الخلط بين الربح والسيولة: سنة رابحة قد تمرّ فيها أشهر بحساب فارغ.",
          "عدم مقارنة الميزانية بمسك الدفاتر (bokföring) بعد ظهور الأرقام الفعلية.",
        ],
      },
      { type: "heading", level: 2, text: "كيف نعمل معك" },
      {
        type: "paragraph",
        text: "ترسل إلينا أرقامك وتوقعاتك رقميًا، ونراجعها معًا. تتحدث مباشرة مع هادي المعاني، مستشار المحاسبة المعتمد من Srf، بالعربية أو السويدية أو الإنجليزية. لدينا مكتبان في ترولهتان وميلرود، ونخدم أصحاب الأعمال في كل السويد. وبعد انطلاق الشركة يمكن أن تصبح الميزانية أساسًا لـ[الاستشارات المالية](service:advisory) المستمرة.",
      },
      {
        type: "paragraph",
        text: "هل أنت على وشك البدء؟ اقرأ عن [فتح شركة وتسجيلها في السويد](service:business-registration) أو [تأسيس شركة في السويد من الخارج](service:investment-establishment)، أو [تواصل معنا بشأن دراسة الجدوى وخطة العمل](contact:feasibility-budget).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-budget-purpose",
    "faq-budget-bank",
    "faq-budget-liquidity",
    "faq-budget-content",
    "faq-budget-tax",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Skatteverket: Belopp och procent 2026",
      url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
    },
    {
      label: "Skatteverket: Arbetsgivaravgifter",
      url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/arbetsgivaravgifter.4.233f91f71260075abe8800020817.html",
    },
    {
      label: "Skatteverket: Preliminärskatt för företag och föreningar",
      url: "https://www.skatteverket.se/foretag/skatterochavdrag/skattekontobetalaochfatillbaka/preliminarskattforforetagochforeningar.4.233f91f71260075abe8800010616.html",
    },
    {
      label: "Skatteverket: När ska jag lämna arbetsgivardeklaration",
      url: "https://www.skatteverket.se/foretag/arbetsgivare/lamnaarbetsgivardeklaration/narskajaglamnaarbetsgivardeklaration.4.361dc8c15312eff6fd13c11.html",
    },
  ],
};

export const feasibilityBudgetFaqs: Faq[] = [
  {
    id: "faq-budget-purpose",
    scope: { serviceKey: "feasibility-budget" },
    question: {
      sv: "Varför behöver jag en budget innan jag startar företag?",
      en: "Why do I need a budget before I start a business?",
      ar: "لماذا أحتاج إلى ميزانية قبل فتح شركة؟",
    },
    answer: {
      sv: "Budgeten visar om idén bär sig innan du binder upp tid och pengar. En resultatbudget visar om verksamheten går med vinst efter kostnader, skatter och avgifter, och en likviditetsbudget visar om pengarna räcker varje månad. Den visar också hur mycket eget kapital eller lån du behöver, och vilken lön verksamheten klarar av att betala dig.",
      en: "A budget shows whether the idea works before you commit time and money. An income budget shows whether the business makes a profit after costs, taxes and contributions, and a cash flow budget shows whether the money lasts each month. It also shows how much of your own capital or borrowing you need, and what salary the business can afford to pay you.",
      ar: "الميزانية تبيّن هل فكرتك مجدية قبل أن تلتزم بالوقت والمال. ميزانية الأرباح توضّح هل يحقق النشاط ربحًا بعد التكاليف والضرائب والرسوم، وميزانية السيولة توضّح هل يكفي المال كل شهر. كما تبيّن مقدار رأس المال الخاص أو القرض الذي تحتاجه، والراتب الذي يستطيع النشاط أن يدفعه لك.",
    },
  },
  {
    id: "faq-budget-bank",
    scope: { serviceKey: "feasibility-budget" },
    question: {
      sv: "Kan jag använda affärsplanen och budgeten i kontakt med banken?",
      en: "Can I use the business plan and budget with my bank?",
      ar: "هل يمكنني تقديم خطة العمل والميزانية إلى البنك؟",
    },
    answer: {
      sv: "Ja, det är ett vanligt syfte. Vi strukturerar affärsplanen, resultatbudgeten och likviditetsbudgeten så att en bank eller annan finansiär kan följa antagandena bakom siffrorna. Ett budgetunderlag behövs också i andra sammanhang: Migrationsverket kräver till exempel en trovärdig budget av den som söker uppehållstillstånd som egen företagare. Vi kan däremot inte lova att en bank beviljar lån.",
      en: "Yes, that is a common purpose. We structure the business plan, income budget and cash flow budget so that a bank or other lender can follow the assumptions behind the numbers. A budget is also needed elsewhere: Migrationsverket, for example, requires a credible budget from self-employed residence permit applicants. We cannot, however, promise that a bank will grant a loan.",
      ar: "نعم، وهذا غرض شائع. ننظّم خطة العمل وميزانية الأرباح وميزانية السيولة بحيث يستطيع البنك أو أي ممول آخر فهم التوقعات التي بُنيت عليها الأرقام. وتُطلب الميزانية أيضًا في سياقات أخرى، فمصلحة الهجرة (Migrationsverket) مثلًا تشترط ميزانية مقنعة ممن يطلب تصريح إقامة كصاحب عمل. لكننا لا نستطيع أن نعد بموافقة البنك على القرض.",
    },
  },
  {
    id: "faq-budget-liquidity",
    scope: { serviceKey: "feasibility-budget" },
    question: {
      sv: "Vad är skillnaden mellan resultatbudget och likviditetsbudget?",
      en: "What is the difference between an income budget and a cash flow budget?",
      ar: "ما الفرق بين ميزانية الأرباح وميزانية السيولة؟",
    },
    answer: {
      sv: "Resultatbudgeten visar intäkter, kostnader och vinst för en period, oftast ett år. Likviditetsbudgeten visar när pengarna faktiskt kommer in och går ut, månad för månad, inklusive moms, preliminärskatt och arbetsgivaravgifter. Ett företag kan gå med vinst över året och ändå sakna pengar en viss månad, till exempel när en stor kund betalar sent.",
      en: "The income budget shows revenue, costs and profit for a period, usually a year. The cash flow budget shows when money actually comes in and goes out, month by month, including VAT, preliminary tax and employer contributions. A company can make a profit over the year and still be short of cash in a particular month, for example when a large customer pays late.",
      ar: "ميزانية الأرباح تبيّن الإيرادات والتكاليف والربح لفترة معيّنة، غالبًا سنة. أما ميزانية السيولة فتبيّن متى يدخل المال فعلًا ومتى يخرج، شهرًا بشهر، بما في ذلك ضريبة القيمة المضافة والضريبة المسبقة ورسوم صاحب العمل. وقد تربح الشركة على مدار السنة ثم ينقصها المال في شهر معيّن، مثلًا حين يتأخر عميل كبير في الدفع.",
    },
  },
  {
    id: "faq-budget-content",
    scope: { serviceKey: "feasibility-budget" },
    question: {
      sv: "Vad ska en affärsplan innehålla?",
      en: "What should a business plan in Sweden contain?",
      ar: "ماذا تتضمن دراسة الجدوى وخطة العمل؟",
    },
    answer: {
      sv: "En affärsplan beskriver affärsidén, kunderna och marknaden, konkurrenterna, prissättningen, hur du når kunderna och vem som gör vad i företaget. Till planen hör en budget som visar intäkter, kostnader, skatter och finansiering. Den behöver inte vara lång, men antagandena ska gå att följa. Vi anpassar planen efter vem som ska läsa den: du själv, en bank eller en delägare.",
      en: "A business plan describes the business idea, customers and market, competitors, pricing, how you reach customers and who does what in the company. It comes with a budget showing revenue, costs, taxes and financing. It does not need to be long, but the assumptions must be easy to follow. We adapt the plan to its reader: you, a bank or a co-owner.",
      ar: "خطة العمل تشرح فكرة المشروع، والعملاء والسوق، والمنافسين، والتسعير، وطريقة الوصول إلى العملاء، ومن يتولى ماذا في الشركة. وترافقها ميزانية تبيّن الإيرادات والتكاليف والضرائب والتمويل. لا يلزم أن تكون طويلة، لكن يجب أن تكون توقعاتها واضحة. ونكيّف الخطة حسب قارئها: أنت، أو البنك، أو شريك.",
    },
  },
  {
    id: "faq-budget-tax",
    scope: { serviceKey: "feasibility-budget" },
    question: {
      sv: "Hur mycket skatt ska jag räkna med i budgeten för en enskild firma?",
      en: "How much tax should I budget for as a sole trader?",
      ar: "كم ضريبة أحسب في ميزانية الشركة الفردية؟",
    },
    answer: {
      sv: "Räkna med egenavgifter på 28,97 % (2026) om du är född 1959 eller senare och driver aktiv verksamhet. I budgeten drar man först av ett schablonavdrag på 25 %, så avgifterna blir ungefär 21,7 % av överskottet. På det som blir kvar betalar du inkomstskatt, som beror på din kommun. Skatten betalas som preliminärskatt varje månad.",
      en: "Budget for self-employment contributions of 28.97% (2026) if you were born in 1959 or later and run an active business. In the budget you first take off a 25% standard deduction, so the contributions come to roughly 21.7% of the profit. On what remains you pay income tax, which depends on your municipality. The tax is paid as preliminary tax every month.",
      ar: "احسب اشتراكات ذاتية (egenavgifter) بنسبة 28.97% (2026) إذا كنت مولودًا في 1959 أو بعدها وتمارس نشاطًا فعليًا. وفي الميزانية يُطرح أولًا خصم معياري بنسبة 25%، فتصبح الاشتراكات نحو 21.7% من الربح. وعلى ما يتبقى تدفع ضريبة الدخل، وهي تختلف حسب البلدية. وتُدفع الضريبة كضريبة مسبقة كل شهر.",
    },
  },
];
