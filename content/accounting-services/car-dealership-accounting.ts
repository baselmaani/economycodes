import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const carDealershipAccounting: Service = {
  key: "car-dealership-accounting",
  order: 14,
  slug: {
    sv: "bokforing-bilhandel-vmb",
    en: "car-dealership-accounting",
    ar: "محاسبة-تجار-السيارات",
  },
  name: {
    sv: "Bokföring för bilhandel och VMB",
    en: "Accounting for car dealerships",
    ar: "محاسبة تجار السيارات",
  },
  summary: {
    sv: "Bokföring för bilhandlare som köper och säljer begagnade bilar, med vinstmarginalbeskattning (VMB) räknad bil för bil. Momsen med VMB är 20 procent av vinstmarginalen. Vi hjälper dig med lagerregister per fordon, VMB-beräkning, momsdeklaration och bokslut. Economy Codes AB är en Srf Auktoriserad Redovisningsbyrå med kontor i Trollhättan och Mellerud och arbetar digitalt med bilhandlare i hela Sverige.",
    en: "Car dealer accounting for businesses that buy and sell used cars, with VMB (the margin scheme) calculated car by car. VAT under VMB is 20 percent of the profit margin. We help with stock records per vehicle, margin calculations, VAT returns and year-end accounts. Economy Codes AB is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud, working digitally with dealers across Sweden.",
    ar: "محاسبة تجار السيارات الذين يشترون السيارات المستعملة ويبيعونها، مع حساب ضريبة هامش الربح (VMB) لكل سيارة على حدة. ضريبة القيمة المضافة (moms) في نظام VMB تساوي 20 في المئة من هامش الربح. نساعدك في سجل المخزون لكل مركبة وحساب الهامش وإقرار ضريبة القيمة المضافة (momsdeklaration) والحسابات الختامية (bokslut). وEconomy Codes AB مكتب محاسبة معتمد من Srf konsulterna، له مكتبان في ترولهتان وميلرود، ويخدم تجار السيارات رقميًا في كل السويد.",
  },
  teaser: {
    sv: "Bokföring för bilhandlare med VMB räknad korrekt för varje begagnad bil.",
    en: "Car dealer bookkeeping with VMB calculated correctly for every used car.",
    ar: "محاسبة لتجار السيارات مع حساب ضريبة هامش الربح (VMB) بدقة لكل سيارة مستعملة.",
  },
  whoItsFor: {
    sv: [
      "Bilhandlare som köper begagnade bilar av privatpersoner och säljer dem vidare",
      "Handlare som har både VMB-bilar och bilar köpta med moms från företag",
      "Mindre bilfirmor, enskild firma eller aktiebolag, som vill ha ordning på lagret",
      "Företag som köper fordon för skrotning och säljer delarna",
    ],
    en: [
      "Car dealers who buy used cars from private individuals and resell them",
      "Dealers with both VMB cars and cars bought with VAT from businesses",
      "Smaller car businesses, sole traders or limited companies, that want their stock in order",
      "Businesses that buy vehicles for scrapping and sell the parts",
    ],
    ar: [
      "تجار السيارات الذين يشترون سيارات مستعملة من أفراد ثم يعيدون بيعها",
      "التجار الذين لديهم سيارات تخضع لنظام VMB وسيارات اشتروها من شركات مع ضريبة القيمة المضافة",
      "محلات السيارات الصغيرة، شركة فردية (enskild firma) أو شركة محدودة (aktiebolag)، التي تريد تنظيم مخزونها",
      "الشركات التي تشتري المركبات لتفكيكها وتبيع قطعها",
    ],
  },
  whatsIncluded: {
    sv: [
      "Lagerregister per fordon: inköpspris, säljare, datum och underlag för varje bil",
      "VMB-beräkning för varje försäljning, och kontroll av att VMB får användas",
      "Bokföring av bilar köpta med moms, som säljs med vanlig moms",
      "Underlag till momsdeklarationen och avstämning av momskontona",
      "Genomgång av lagret bil för bil inför bokslutet",
    ],
    en: [
      "A stock register per vehicle: purchase price, seller, date and documents for each car",
      "A VMB calculation for each sale, and a check that VMB may be used",
      "Bookkeeping for cars bought with VAT, which are sold with normal VAT",
      "Figures for the VAT return and reconciliation of the VAT accounts",
      "A car-by-car review of the stock before the year-end accounts",
    ],
    ar: [
      "سجل مخزون لكل مركبة: سعر الشراء والبائع والتاريخ والمستندات لكل سيارة",
      "حساب ضريبة هامش الربح لكل عملية بيع، والتحقق من جواز استخدام نظام VMB",
      "تسجيل السيارات المشتراة مع الضريبة، والتي تُباع بالضريبة العادية",
      "بيانات إقرار ضريبة القيمة المضافة ومطابقة حسابات الضريبة",
      "مراجعة المخزون سيارةً سيارةً قبل الحسابات الختامية",
    ],
  },
  process: {
    sv: [
      "Vi går igenom hur du köper in bilar i dag och vilka underlag du har för varje affär",
      "Vi lägger upp ett lagerregister per fordon och en rutin för köpe- och säljavtal",
      "Vi bokför löpande, räknar VMB per bil och stämmer av lager, bank och moms",
      "Vi tar fram underlaget till momsdeklarationen och går igenom lagret vid bokslutet",
    ],
    en: [
      "We review how you buy cars today and what documents you have for each deal",
      "We set up a stock register per vehicle and a routine for purchase and sales contracts",
      "We book continuously, calculate VMB per car and reconcile stock, bank and VAT",
      "We prepare the figures for the VAT return and review the stock at year-end",
    ],
    ar: [
      "نراجع طريقة شرائك للسيارات حاليًا والمستندات المتوفرة لكل صفقة",
      "ننشئ سجل مخزون لكل مركبة ونضع آلية لعقود الشراء والبيع",
      "نسجّل القيود باستمرار، ونحسب ضريبة هامش الربح لكل سيارة، ونطابق المخزون والبنك والضريبة",
      "نُعدّ بيانات إقرار ضريبة القيمة المضافة ونراجع المخزون عند الحسابات الختامية",
    ],
  },
  whatToPrepare: {
    sv: [
      "Köpeavtal eller kvitto för varje bil, med säljarens namn och om moms debiterades",
      "Fakturor och avtal för sålda bilar",
      "Kostnader för reparationer, transport och annat, per bil",
      "En lista över bilarna i lager i dag, med registreringsnummer",
    ],
    en: [
      "A purchase contract or receipt for each car, with the seller's name and whether VAT was charged",
      "Invoices and contracts for cars sold",
      "Costs for repairs, transport and other items, per car",
      "A list of the cars in stock today, with registration numbers",
    ],
    ar: [
      "عقد شراء أو إيصال لكل سيارة، فيه اسم البائع وهل احتُسبت ضريبة القيمة المضافة",
      "فواتير وعقود السيارات المباعة",
      "تكاليف الإصلاح والنقل وغيرها لكل سيارة",
      "قائمة بالسيارات الموجودة في المخزون حاليًا مع أرقام لوحاتها",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Bokföring för bilhandlare: varje bil är en egen affär",
      },
      {
        type: "paragraph",
        text: "En bilhandel skiljer sig från de flesta andra företag i bokföringen. Varje bil har ett eget inköpspris, en egen säljare och ofta en egen momsregel. Säljer du begagnade bilar som du köpt av privatpersoner kan du använda vinstmarginalbeskattning, VMB. Då betalar du moms bara på skillnaden mellan försäljningspriset och inköpspriset. För att det ska hålla vid en granskning måste varje bil gå att följa i bokföringen från inköp till försäljning. Det är just det vi hjälper bilhandlare med: ett lagerregister per fordon, rätt momsregel på varje affär och underlag till momsdeklarationen som stämmer.",
      },
      {
        type: "heading",
        level: 2,
        text: "Så fungerar VMB för begagnade bilar",
      },
      {
        type: "paragraph",
        text: "Med VMB beräknas momsen på vinstmarginalen. Vid momssatsen 25 procent är beskattningsunderlaget 80 procent av marginalen, vilket betyder att momsen blir 20 procent av marginalen. Marginalen räknas per bil. Reparationer, räntor och transport som du betalar till ett fristående transportföretag räknas inte in i inköpspriset. VMB får bara användas om du köpt bilen av någon som inte hade rätt att dra av moms: en privatperson, ett företag som inte är momsregistrerat eller en annan handlare som sålt med VMB. Har säljaren tagit ut moms på fakturan får du inte använda VMB när du säljer bilen vidare. VMB är frivilligt, och du kan alltid välja vanlig moms på hela priset.",
      },
      {
        type: "heading",
        level: 2,
        text: "Regler som styr momsen i en bilhandel",
      },
      {
        type: "table",
        caption: "Momsregler för handel med begagnade bilar, 2026 och 2027",
        head: ["Situation", "Regel", "Gäller"],
        rows: [
          [
            "Bil köpt av privatperson och såld med VMB",
            "Moms 20 procent av vinstmarginalen (80 procent av marginalen × 25 procent)",
            "2026 och 2027",
          ],
          [
            "Försäljning med förlust",
            "Ingen moms på affären; förlusten får inte räknas av mot vinst på andra bilar",
            "2026 och 2027",
          ],
          [
            "Faktura vid VMB",
            "Inget momsbelopp eller momsunderlag, texten ”vinstmarginalbeskattning för begagnade varor”, och köparen får inte dra av moms",
            "2026 och 2027",
          ],
          [
            "Bil köpt med avdragen moms",
            "Full moms på hela försäljningspriset, inte VMB",
            "2026 och 2027",
          ],
          [
            "Förenklad VMB (per period)",
            "Får inte användas för motorfordon, utom fordon köpta för att skrotas och säljas i delar",
            "2026 och 2027",
          ],
          [
            "Personbil för företagets eget bruk",
            "Normalt inget momsavdrag vid köp; 50 procent av momsen vid hyra eller leasing",
            "2026 och 2027",
          ],
          [
            "Momsperiod",
            "Kvartal vid beskattningsunderlag upp till 40 miljoner kronor (eller månad om du vill), månad över 40 miljoner kronor",
            "2026 och 2027",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Räkneexempel: tre bilar under ett kvartal",
      },
      {
        type: "paragraph",
        text: "Ett räkneexempel med påhittade siffror. En bilhandlare säljer tre bilar under ett kvartal:",
      },
      {
        type: "list",
        items: [
          "Bil A är köpt av en privatperson för 100 000 kronor och säljs för 130 000 kronor. Marginalen är 30 000 kronor och momsen 20 procent av den, alltså 6 000 kronor. Kontroll: 80 procent av 30 000 är 24 000, och 25 procent av 24 000 är 6 000.",
          "Bil B är köpt av en privatperson för 90 000 kronor och säljs för 85 000 kronor. Marginalen är negativ, så affären ger ingen moms. Förlusten på 5 000 kronor får inte dras av från marginalen på bil A.",
          "Bil C är köpt av ett momsregistrerat företag för 160 000 kronor plus 40 000 kronor i moms, och handlaren har dragit av momsen. Den säljs för 190 000 kronor plus 25 procent moms, 47 500 kronor. Här gäller vanlig moms, inte VMB.",
        ],
      },
      {
        type: "paragraph",
        text: "Kvartalets utgående moms på bilförsäljningen blir 6 000 + 47 500 = 53 500 kronor, och de 40 000 kronorna i ingående moms på bil C dras av. Att betala för bilarna: 13 500 kronor. Hade förlusten på bil B felaktigt räknats av mot bil A hade VMB-momsen blivit 5 000 kronor i stället för 6 000, och momsdeklarationen hade varit 1 000 kronor för låg.",
      },
      {
        type: "heading",
        level: 2,
        text: "Lagret: varje bil för sig",
      },
      {
        type: "paragraph",
        text: "Eftersom marginalen räknas per bil behöver varje fordon en egen rad i lagerregistret: registreringsnummer, säljare, inköpsdatum, inköpspris, om moms debiterades vid köpet och vilken momsregel som ska gälla vid försäljningen. Reparationer och andra kostnader bokförs för sig och ändrar inte VMB-marginalen. Vid bokslutet går vi igenom lagret bil för bil och stämmer av det mot bokföringen. Räkenskapsinformationen ska sparas till och med sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades, och det gäller även köpeavtal och kvitton för bilarna.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vanliga fel i en bilhandels bokföring",
      },
      {
        type: "list",
        items: [
          "VMB på en bil som köpts med moms på fakturan. Då gäller vanlig moms på hela priset.",
          "Förluster som kvittas mot vinster. Varje bil räknas för sig, och en negativ marginal ger noll i moms, inte ett avdrag.",
          "Fakturor som visar ett momsbelopp vid VMB. Fakturan ska i stället ha texten om vinstmarginalbeskattning, och köparen får inte dra av någon moms.",
          "Reparationer som läggs på inköpspriset. De ingår inte i VMB-marginalen.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Så arbetar vi med din bilhandel",
      },
      {
        type: "paragraph",
        text: "Du skickar köpeavtal, fakturor och kvitton digitalt, och vi bokför i Fortnox, vårt systerbolags program [Boknova](boknova:carDealers) eller det program du redan använder. Hadi Al Maani, auktoriserad redovisningskonsult (Srf), är din kontakt, på svenska, engelska eller arabiska. Vi hjälper dig med [den löpande bokföringen](service:bookkeeping), underlaget till [momsdeklarationen](service:vat-reporting) och [bokslutet](service:annual-closing). Vilka underlag som ska sparas beskriver vi i [vår guide om bokföringsunderlag](article:bookkeeping-records-sweden). [Kontakta oss](contact:car-dealership-accounting) och berätta hur din bilhandel ser ut.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Car dealer accounting: every car is its own deal",
      },
      {
        type: "paragraph",
        text: "A car dealership is different from most businesses when it comes to bookkeeping. Each car has its own purchase price, its own seller and often its own VAT rule. If you sell used cars that you bought from private individuals, you can use the margin scheme, VMB (vinstmarginalbeskattning). You then pay VAT only on the difference between the selling price and the purchase price. For that to hold up in an audit, every car must be traceable in the books from purchase to sale. That is what we help car dealers with: a stock register per vehicle, the right VAT rule on every deal and VAT return figures that add up.",
      },
      {
        type: "heading",
        level: 2,
        text: "How VMB works for used cars",
      },
      {
        type: "paragraph",
        text: "Under VMB the VAT is calculated on the profit margin. At the 25 percent rate, the taxable amount is 80 percent of the margin, so the VAT comes to 20 percent of the margin. The margin is calculated per car. Repairs, interest and transport paid to a separate carrier are not added to the purchase price. VMB may only be used if you bought the car from someone who had no right to deduct VAT: a private individual, a business not registered for VAT, or another dealer who sold it under VMB. If the seller charged VAT on the invoice, you may not use VMB when you resell the car. VMB is optional, and you can always charge normal VAT on the full price instead.",
      },
      {
        type: "heading",
        level: 2,
        text: "The rules that govern VAT in a car dealership",
      },
      {
        type: "table",
        caption: "VAT rules for trading in used cars, 2026 and 2027",
        head: ["Situation", "Rule", "Applies"],
        rows: [
          [
            "Car bought from a private individual and sold under VMB",
            "VAT is 20 percent of the profit margin (80 percent of the margin × 25 percent)",
            "2026 and 2027",
          ],
          [
            "Sale at a loss",
            "No VAT on the deal; the loss may not be offset against profit on other cars",
            "2026 and 2027",
          ],
          [
            "Invoice under VMB",
            "No VAT amount or VAT base, the wording “vinstmarginalbeskattning för begagnade varor”, and the buyer may not deduct VAT",
            "2026 and 2027",
          ],
          [
            "Car bought with the VAT deducted",
            "Full VAT on the whole selling price, not VMB",
            "2026 and 2027",
          ],
          [
            "Simplified VMB (per period)",
            "May not be used for motor vehicles, except vehicles bought to be scrapped and sold as parts",
            "2026 and 2027",
          ],
          [
            "Passenger car for the company's own use",
            "Normally no VAT deduction on purchase; 50 percent of the VAT when renting or leasing",
            "2026 and 2027",
          ],
          [
            "VAT period",
            "Quarterly for taxable turnover up to 40 million kronor (or monthly if you prefer), monthly above 40 million kronor",
            "2026 and 2027",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Worked example: three cars in one quarter",
      },
      {
        type: "paragraph",
        text: "An example with made-up figures. A dealer sells three cars in one quarter:",
      },
      {
        type: "list",
        items: [
          "Car A was bought from a private individual for 100,000 kronor and sold for 130,000 kronor. The margin is 30,000 kronor and the VAT is 20 percent of it, 6,000 kronor. Check: 80 percent of 30,000 is 24,000, and 25 percent of 24,000 is 6,000.",
          "Car B was bought from a private individual for 90,000 kronor and sold for 85,000 kronor. The margin is negative, so the sale carries no VAT. The 5,000 kronor loss may not be deducted from the margin on car A.",
          "Car C was bought from a VAT-registered company for 160,000 kronor plus 40,000 kronor VAT, and the dealer deducted the VAT. It is sold for 190,000 kronor plus 25 percent VAT, 47,500 kronor. Normal VAT applies here, not VMB.",
        ],
      },
      {
        type: "paragraph",
        text: "The quarter's output VAT on the car sales is 6,000 + 47,500 = 53,500 kronor, and the 40,000 kronor of input VAT on car C is deducted. VAT to pay for the cars: 13,500 kronor. Had the loss on car B been wrongly offset against car A, the VMB VAT would have been 5,000 kronor instead of 6,000, and the VAT return would have been 1,000 kronor too low.",
      },
      {
        type: "heading",
        level: 2,
        text: "Stock: each car on its own",
      },
      {
        type: "paragraph",
        text: "Because the margin is calculated per car, each vehicle needs its own line in the stock register: registration number, seller, purchase date, purchase price, whether VAT was charged on the purchase, and which VAT rule will apply on sale. Repairs and other costs are booked separately and do not change the VMB margin. At year-end we go through the stock car by car and reconcile it with the books. Accounting records must be kept until the end of the seventh year after the calendar year in which the financial year ended, and that includes the purchase contracts and receipts for the cars.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes in a car dealer's books",
      },
      {
        type: "list",
        items: [
          "VMB on a car bought with VAT on the invoice. Normal VAT on the full price applies instead.",
          "Losses offset against profits. Each car is calculated on its own, and a negative margin gives zero VAT, not a deduction.",
          "Invoices that show a VAT amount under VMB. The invoice must instead carry the margin scheme wording, and the buyer may not deduct any VAT.",
          "Repairs added to the purchase price. They are not part of the VMB margin.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "How we work with your dealership",
      },
      {
        type: "paragraph",
        text: "You send purchase contracts, invoices and receipts digitally, and we keep the books in Fortnox, our sister company's software [Boknova](boknova:carDealers) or the program you already use. Hadi Al Maani, authorized accounting consultant (Srf), is your contact, in Swedish, English or Arabic. We help with [the ongoing bookkeeping](service:bookkeeping), the figures for [your VAT return](service:vat-reporting) and [the year-end accounts](service:annual-closing). Our [guide to bookkeeping records](article:bookkeeping-records-sweden) explains which documents to keep. [Contact us](contact:car-dealership-accounting) and tell us about your dealership.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "محاسبة تجار السيارات: كل سيارة صفقة مستقلة",
      },
      {
        type: "paragraph",
        text: "تختلف تجارة السيارات عن معظم الأنشطة الأخرى في مسك الدفاتر (bokföring). فلكل سيارة سعر شراء خاص بها وبائع خاص بها، وغالبًا قاعدة ضريبية خاصة بها. وإذا كنت تبيع سيارات مستعملة اشتريتها من أفراد، يمكنك استخدام ضريبة هامش الربح (VMB)، فتدفع ضريبة القيمة المضافة (moms) على الفرق بين سعر البيع وسعر الشراء فقط. ولكي يصمد ذلك أمام أي تدقيق، يجب أن تكون كل سيارة قابلة للتتبع في الدفاتر من الشراء إلى البيع. وهذا ما نساعد فيه تجار السيارات: سجل مخزون لكل مركبة، والقاعدة الضريبية الصحيحة لكل صفقة، وأرقام صحيحة لإقرار ضريبة القيمة المضافة (momsdeklaration).",
      },
      {
        type: "heading",
        level: 2,
        text: "كيف يعمل نظام VMB في السيارات المستعملة",
      },
      {
        type: "paragraph",
        text: "في نظام VMB تُحسب الضريبة على هامش الربح. وبنسبة 25 في المئة يكون الوعاء الضريبي 80 في المئة من الهامش، أي أن الضريبة تساوي 20 في المئة من الهامش. ويُحسب الهامش لكل سيارة على حدة. ولا تُضاف تكاليف الإصلاح والفوائد والنقل المدفوع لشركة نقل مستقلة إلى سعر الشراء. ولا يجوز استخدام VMB إلا إذا اشتريت السيارة ممن لم يكن له حق خصم الضريبة: فرد عادي، أو شركة غير مسجلة في ضريبة القيمة المضافة، أو تاجر آخر باعها بنظام VMB. وإذا أضاف البائع الضريبة على الفاتورة فلا يجوز لك استخدام VMB عند إعادة البيع. ونظام VMB اختياري، إذ يمكنك دائمًا احتساب الضريبة العادية على كامل السعر.",
      },
      {
        type: "heading",
        level: 2,
        text: "القواعد التي تحكم الضريبة في تجارة السيارات",
      },
      {
        type: "table",
        caption:
          "قواعد ضريبة القيمة المضافة في تجارة السيارات المستعملة، 2026 و2027",
        head: ["الحالة", "القاعدة", "السنة"],
        rows: [
          [
            "سيارة مشتراة من فرد ومباعة بنظام VMB",
            "الضريبة 20 في المئة من هامش الربح (80 في المئة من الهامش × 25 في المئة)",
            "2026 و2027",
          ],
          [
            "البيع بخسارة",
            "لا ضريبة على الصفقة، ولا يجوز خصم الخسارة من ربح سيارات أخرى",
            "2026 و2027",
          ],
          [
            "الفاتورة في نظام VMB",
            "دون مبلغ ضريبة أو وعاء ضريبي، مع عبارة «vinstmarginalbeskattning för begagnade varor»، ولا يحق للمشتري خصم الضريبة",
            "2026 و2027",
          ],
          [
            "سيارة مشتراة مع خصم الضريبة",
            "ضريبة كاملة على كامل سعر البيع، لا نظام VMB",
            "2026 و2027",
          ],
          [
            "نظام VMB المبسّط (لكل فترة)",
            "لا يجوز استخدامه للمركبات، إلا المركبات المشتراة لتفكيكها وبيعها قطعًا",
            "2026 و2027",
          ],
          [
            "سيارة ركاب لاستخدام الشركة نفسها",
            "لا خصم للضريبة عادةً عند الشراء، و50 في المئة من الضريبة عند الاستئجار أو التأجير التمويلي",
            "2026 و2027",
          ],
          [
            "فترة الإقرار",
            "ربع سنوية إذا كان الوعاء الضريبي حتى 40 مليون كرونة (أو شهرية إن رغبت)، وشهرية فوق 40 مليون كرونة",
            "2026 و2027",
          ],
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "مثال محسوب: ثلاث سيارات في ربع سنة",
      },
      {
        type: "paragraph",
        text: "مثال بأرقام افتراضية. يبيع تاجر ثلاث سيارات خلال ربع سنة:",
      },
      {
        type: "list",
        items: [
          "السيارة A اشتُريت من فرد بمبلغ 100 000 كرونة وبيعت بمبلغ 130 000 كرونة. الهامش 30 000 كرونة، والضريبة 20 في المئة منه، أي 6 000 كرونة. للتحقق: 80 في المئة من 30 000 تساوي 24 000، و25 في المئة من 24 000 تساوي 6 000.",
          "السيارة B اشتُريت من فرد بمبلغ 90 000 كرونة وبيعت بمبلغ 85 000 كرونة. الهامش سالب، فلا ضريبة على هذه الصفقة، ولا يجوز خصم الخسارة البالغة 5 000 كرونة من هامش السيارة A.",
          "السيارة C اشتُريت من شركة مسجلة في الضريبة بمبلغ 160 000 كرونة إضافة إلى 40 000 كرونة ضريبة، وخصم التاجر هذه الضريبة. وبيعت بمبلغ 190 000 كرونة إضافة إلى ضريبة 25 في المئة، أي 47 500 كرونة. هنا تنطبق الضريبة العادية لا نظام VMB.",
        ],
      },
      {
        type: "paragraph",
        text: "ضريبة المبيعات (utgående moms) عن السيارات في هذا الربع: 6 000 + 47 500 = 53 500 كرونة، ويُخصم منها 40 000 كرونة ضريبة مشتريات (ingående moms) عن السيارة C. المستحق عن السيارات: 13 500 كرونة. ولو خُصمت خسارة السيارة B خطأً من ربح السيارة A لأصبحت ضريبة VMB 5 000 كرونة بدلًا من 6 000، ولجاء الإقرار أقل من الواجب بمبلغ 1 000 كرونة.",
      },
      {
        type: "heading",
        level: 2,
        text: "المخزون: كل سيارة على حدة",
      },
      {
        type: "paragraph",
        text: "لأن الهامش يُحسب لكل سيارة، تحتاج كل مركبة إلى سطر مستقل في سجل المخزون: رقم اللوحة، والبائع، وتاريخ الشراء، وسعر الشراء، وهل احتُسبت ضريبة عند الشراء، وأي قاعدة ضريبية ستنطبق عند البيع. وتُسجَّل تكاليف الإصلاح وغيرها بشكل منفصل، ولا تغيّر هامش VMB. وعند الحسابات الختامية (bokslut) نراجع المخزون سيارةً سيارةً ونطابقه مع الدفاتر. ويجب حفظ السجلات المحاسبية حتى نهاية السنة السابعة بعد انتهاء السنة الميلادية التي انتهت فيها السنة المالية (räkenskapsår)، ويشمل ذلك عقود الشراء وإيصالات السيارات.",
      },
      {
        type: "heading",
        level: 2,
        text: "أخطاء شائعة في دفاتر تجار السيارات",
      },
      {
        type: "list",
        items: [
          "استخدام VMB لسيارة اشتُريت بفاتورة تتضمن الضريبة. في هذه الحالة تنطبق الضريبة العادية على كامل السعر.",
          "خصم الخسائر من الأرباح. كل سيارة تُحسب وحدها، والهامش السالب يعني ضريبة صفرًا، لا خصمًا.",
          "فواتير تُظهر مبلغ الضريبة في نظام VMB. يجب أن تتضمن الفاتورة بدلًا من ذلك عبارة ضريبة هامش الربح، ولا يحق للمشتري خصم أي ضريبة.",
          "إضافة تكاليف الإصلاح إلى سعر الشراء. فهي ليست جزءًا من هامش VMB.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "كيف نعمل مع معرض سياراتك",
      },
      {
        type: "paragraph",
        text: "ترسل عقود الشراء والفواتير والإيصالات إلكترونيًا، ونمسك الدفاتر على Fortnox أو على برنامج [Boknova](boknova:carDealers) من شركتنا الشقيقة أو على البرنامج الذي تستخدمه حاليًا. هادي المعاني، مستشار محاسبة معتمد (Srf)، هو جهة تواصلك بالسويدية أو الإنجليزية أو العربية. نساعدك في [مسك الدفاتر المستمر](service:bookkeeping)، وبيانات [إقرار ضريبة القيمة المضافة](service:vat-reporting)، و[الحسابات الختامية](service:annual-closing). ويشرح [دليلنا عن المستندات المحاسبية](article:bookkeeping-records-sweden) ما يجب حفظه. [تواصل معنا](contact:car-dealership-accounting) وأخبرنا عن نشاطك.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-cardealer-vmb",
    "faq-cardealer-who",
    "faq-cardealer-loss",
    "faq-cardealer-invoice",
    "faq-cardealer-vat-car",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label:
        "Skatteverket: Vinstmarginalbeskattning av begagnade varor med mera",
      url: "https://www.skatteverket.se/foretag/moms/sarskildamomsregler/vinstmarginalbeskattningavbegagnadevarormedmera.4.58d555751259e4d6616800010756.html",
    },
    {
      label: "Skatteverket: Bilar och moms",
      url: "https://www.skatteverket.se/foretag/moms/sarskildamomsregler/bilarochmoms.4.58d555751259e4d6616800010628.html",
    },
    {
      label: "Skatteverket: När ska jag deklarera moms?",
      url: "https://www.skatteverket.se/foretag/moms/deklareramoms/narskajagdeklareramoms.4.6d02084411db6e252fe80008988.html",
    },
    {
      label: "Riksdagen: Bokföringslag (1999:1078)",
      url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/",
    },
  ],
};

export const carDealershipAccountingFaqs: Faq[] = [
  {
    id: "faq-cardealer-vmb",
    scope: { serviceKey: "car-dealership-accounting" },
    question: {
      sv: "Hur fungerar VMB för begagnade bilar?",
      en: "How does VMB work for used cars?",
      ar: "كيف يعمل نظام ضريبة هامش الربح (VMB) في السيارات المستعملة؟",
    },
    answer: {
      sv: "Med VMB betalar du moms bara på vinstmarginalen, alltså försäljningspriset minus inköpspriset, och momsen är 20 procent av marginalen. Köper du en bil av en privatperson för 100 000 kronor och säljer den för 130 000 kronor blir marginalen 30 000 kronor och momsen 6 000 kronor. VMB kräver att bilen är köpt av någon som inte hade rätt att dra av moms, till exempel en privatperson.",
      en: "Under VMB you pay VAT only on the profit margin, the selling price minus the purchase price, and the VAT is 20 percent of the margin. If you buy a car from a private individual for 100,000 kronor and sell it for 130,000 kronor, the margin is 30,000 kronor and the VAT 6,000 kronor. VMB requires the car to have been bought from someone with no right to deduct VAT, such as a private individual.",
      ar: "في نظام VMB تدفع ضريبة القيمة المضافة (moms) على هامش الربح فقط، أي سعر البيع ناقص سعر الشراء، والضريبة تساوي 20 في المئة من الهامش. فإذا اشتريت سيارة من فرد بمبلغ 100 000 كرونة وبعتها بمبلغ 130 000 كرونة، يكون الهامش 30 000 كرونة والضريبة 6 000 كرونة. ويشترط النظام أن تكون السيارة مشتراة ممن لا يحق له خصم الضريبة، كفرد عادي.",
    },
  },
  {
    id: "faq-cardealer-who",
    scope: { serviceKey: "car-dealership-accounting" },
    question: {
      sv: "Vilka bilhandlare hjälper ni med bokföringen?",
      en: "Which car dealers do you help with bookkeeping?",
      ar: "أي تجار سيارات تساعدونهم في المحاسبة؟",
    },
    answer: {
      sv: "Vi hjälper bilhandlare med enskild firma eller aktiebolag som köper och säljer begagnade bilar, oavsett om de säljer med VMB, med vanlig moms eller båda. Vi arbetar digitalt med bilhandlare i hela Sverige och har kontor i Trollhättan och Mellerud. Economy Codes AB är en Srf Auktoriserad Redovisningsbyrå, och du har kontakt med Hadi Al Maani på svenska, engelska eller arabiska.",
      en: "We help car dealers, sole traders or limited companies, that buy and sell used cars, whether they sell under VMB, with normal VAT or both. We work digitally with dealers all over Sweden and have offices in Trollhättan and Mellerud. Economy Codes AB is an Srf-authorized accounting firm, and you deal with Hadi Al Maani in Swedish, English or Arabic.",
      ar: "نساعد تجار السيارات، سواء كانت لديهم شركة فردية (enskild firma) أو شركة محدودة (aktiebolag)، ممن يشترون السيارات المستعملة ويبيعونها، بنظام VMB أو بالضريبة العادية أو بكليهما. نعمل رقميًا مع التجار في كل أنحاء السويد، ولدينا مكتبان في ترولهتان وميلرود. وEconomy Codes AB مكتب محاسبة معتمد من Srf konsulterna، وتتواصل مع هادي المعاني بالسويدية أو الإنجليزية أو العربية.",
    },
  },
  {
    id: "faq-cardealer-loss",
    scope: { serviceKey: "car-dealership-accounting" },
    question: {
      sv: "Kan jag kvitta en förlust på en bil mot vinsten på en annan med VMB?",
      en: "Can I offset a loss on one car against the profit on another under VMB?",
      ar: "هل يمكنني خصم خسارة سيارة من ربح سيارة أخرى في نظام VMB؟",
    },
    answer: {
      sv: "Nej. Säljer du en bil med VMB för mindre än du betalade blir det ingen moms på den affären, men förlusten får inte räknas av mot vinsten på andra bilar. Köper du en bil för 90 000 kronor och säljer den för 85 000 kronor blir momsen noll, och de 5 000 kronorna minskar inte momsen på nästa bil. Förenklad VMB, där marginalen räknas per period, får inte användas för motorfordon.",
      en: "No. If you sell a car under VMB for less than you paid, that sale carries no VAT, but the loss may not be offset against the profit on other cars. Buy a car for 90,000 kronor and sell it for 85,000 kronor, and the VAT is zero; the 5,000 kronor does not reduce the VAT on the next car. Simplified VMB, where the margin is calculated per period, may not be used for motor vehicles.",
      ar: "لا. إذا بعت سيارة بنظام VMB بأقل مما دفعت فلا ضريبة على هذه الصفقة، لكن لا يجوز خصم الخسارة من ربح سيارات أخرى. فإذا اشتريت سيارة بمبلغ 90 000 كرونة وبعتها بمبلغ 85 000 كرونة تكون الضريبة صفرًا، ولا تُخفِّض الـ5 000 كرونة الضريبة على السيارة التالية. أما نظام VMB المبسّط، الذي يُحسب فيه الهامش لكل فترة، فلا يجوز استخدامه للمركبات.",
    },
  },
  {
    id: "faq-cardealer-invoice",
    scope: { serviceKey: "car-dealership-accounting" },
    question: {
      sv: "Vad ska stå på fakturan när jag säljer en bil med VMB?",
      en: "What must the invoice say when I sell a car under VMB?",
      ar: "ماذا يجب أن تتضمن الفاتورة عند بيع سيارة بنظام VMB؟",
    },
    answer: {
      sv: "Fakturan ska ha texten ”vinstmarginalbeskattning för begagnade varor” och får inte visa något momsbelopp eller underlag för momsen. Köparen får inte dra av någon moms på en bil som säljs med VMB. Spara också köpeavtalet som visar att du köpte bilen av någon utan rätt att dra av moms, till exempel en privatperson, eftersom det är villkoret för att VMB får användas.",
      en: "The invoice must carry the wording “vinstmarginalbeskattning för begagnade varor” (margin scheme for second-hand goods) and must not show any VAT amount or VAT base. The buyer may not deduct any VAT on a car sold under VMB. Also keep the purchase contract showing that you bought the car from someone with no right to deduct VAT, such as a private individual, because that is the condition for using VMB.",
      ar: "يجب أن تتضمن الفاتورة عبارة «vinstmarginalbeskattning för begagnade varor»، أي ضريبة هامش الربح للسلع المستعملة، وألا تُظهر أي مبلغ ضريبة أو وعاء ضريبي. ولا يحق للمشتري خصم أي ضريبة على سيارة بيعت بنظام VMB. واحتفظ أيضًا بعقد الشراء الذي يثبت أنك اشتريت السيارة ممن لا يحق له خصم الضريبة، كفرد عادي، لأن هذا هو شرط استخدام النظام.",
    },
  },
  {
    id: "faq-cardealer-vat-car",
    scope: { serviceKey: "car-dealership-accounting" },
    question: {
      sv: "Får jag sälja en bil som jag köpt med moms med VMB?",
      en: "Can I sell a car I bought with VAT under VMB?",
      ar: "هل يجوز لي بيع سيارة اشتريتها مع الضريبة بنظام VMB؟",
    },
    answer: {
      sv: "Nej. Har säljaren tagit ut moms på fakturan får du inte använda VMB när du säljer bilen vidare. Har du dragit av momsen vid inköpet ska du ta ut moms på hela försäljningspriset, med 25 procent. Har du däremot inte fått dra av momsen vid köpet ska du inte heller ta ut moms när du säljer bilen. Därför behöver varje bil i lagret märkas med hur den köptes.",
      en: "No. If the seller charged VAT on the invoice, you may not use VMB when you resell the car. If you deducted the VAT on the purchase, you charge VAT on the whole selling price, at 25 percent. If, on the other hand, you were not allowed to deduct the VAT on the purchase, you do not charge VAT when you sell the car either. That is why every car in stock needs a note of how it was bought.",
      ar: "لا. إذا أضاف البائع الضريبة على الفاتورة فلا يجوز لك استخدام VMB عند إعادة بيع السيارة. وإذا خصمت الضريبة عند الشراء فعليك احتساب الضريبة على كامل سعر البيع بنسبة 25 في المئة. أما إذا لم يُسمح لك بخصم الضريبة عند الشراء فلا تحتسب ضريبة عند بيع السيارة أيضًا. لذلك يجب أن يُسجَّل لكل سيارة في المخزون كيف اشتُريت.",
    },
  },
];
