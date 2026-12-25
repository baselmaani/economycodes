import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const vatReporting: Service = {
  key: "vat-reporting",
  order: 2,
  slug: {
    sv: "momsdeklaration",
    en: "vat-returns",
    ar: "ضريبة-القيمة-المضافة",
  },
  name: {
    sv: "Momsdeklaration",
    en: "VAT returns",
    ar: "إقرار ضريبة القيمة المضافة",
  },
  summary: {
    sv: "Hjälp med momsdeklaration och momsredovisning för aktiebolag, enskilda firmor och handelsbolag i hela Sverige. Vi stämmer av momskontona mot bokföringen, kontrollerar momssatser och EU-affärer och tar fram deklarationen för månad, kvartal eller år. Economy Codes är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud och arbetar digitalt med kunder i hela landet, på svenska, engelska och arabiska.",
    en: "VAT return help in Sweden for limited companies, sole traders and trading partnerships. We reconcile your VAT accounts against the books, check VAT rates and EU transactions, and prepare your VAT return (momsdeklaration) for the month, quarter or year. Economy Codes is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud, working digitally with clients all over Sweden in Swedish, English and Arabic.",
    ar: "مساعدة في إقرار ضريبة القيمة المضافة (momsdeklaration) في السويد للشركات المحدودة والشركات الفردية وشركات التضامن. نطابق حسابات ضريبة القيمة المضافة (moms) مع الدفاتر، ونراجع نسب الضريبة ومعاملات الاتحاد الأوروبي، ونجهز الإقرار عن الشهر أو الربع أو السنة. Economy Codes مكتب محاسبة (redovisningsbyrå) معتمد من Srf، له مكتبان في ترولهتان وميلرود، ويعمل رقميًا مع العملاء في كل أنحاء السويد بالعربية والسويدية والإنجليزية.",
  },
  teaser: {
    sv: "Momsdeklaration per månad, kvartal eller år, med avstämda momskonton och rätt momssats.",
    en: "VAT returns for the month, quarter or year, with reconciled accounts and the right rates.",
    ar: "إقرار ضريبة القيمة المضافة شهريًا أو ربع سنويًا أو سنويًا، بحسابات مطابَقة ونسب صحيحة.",
  },
  whoItsFor: {
    sv: [
      "Aktiebolag och handelsbolag som redovisar moms per månad eller kvartal",
      "Enskilda firmor med årsmoms som vill ha hjälp inför deklarationen",
      "Butiker, kaféer och restauranger som säljer med olika momssatser",
      "Företag som köper tjänster från andra EU-länder eller säljer till företag där",
    ],
    en: [
      "Limited companies and partnerships that report VAT monthly or quarterly",
      "Sole traders with yearly VAT who want help with the return",
      "Shops, cafés and restaurants that sell at different VAT rates",
      "Businesses that buy services from other EU countries or sell to businesses there",
    ],
    ar: [
      "الشركات المحدودة وشركات التضامن التي تقدم الإقرار شهريًا أو كل ربع سنة",
      "الشركات الفردية ذات الإقرار السنوي التي تريد مساعدة في إعداده",
      "المتاجر والمقاهي والمطاعم التي تبيع بنسب ضريبية مختلفة",
      "الشركات التي تشتري خدمات من دول أخرى في الاتحاد الأوروبي أو تبيع لشركات فيها",
    ],
  },
  whatsIncluded: {
    sv: [
      "Avstämning av momskontona mot bokföringen före varje deklaration",
      "Kontroll av momssatser, till exempel 6 procent på livsmedel och 12 procent på restaurangtjänster",
      "Omvänd betalningsskyldighet vid köp av tjänster från andra EU-länder",
      "Periodisk sammanställning vid försäljning till företag i andra EU-länder",
      "Hjälp att rätta en momsdeklaration som redan är inlämnad",
    ],
    en: [
      "Reconciling the VAT accounts against the books before every return",
      "Checking VAT rates, for example 6% on food and 12% on restaurant services",
      "Reverse charge on services bought from other EU countries",
      "The EC sales list (periodisk sammanställning) for sales to businesses in other EU countries",
      "Help correcting a VAT return that has already been filed",
    ],
    ar: [
      "مطابقة حسابات ضريبة القيمة المضافة مع الدفاتر قبل كل إقرار",
      "التحقق من نسب الضريبة، مثل 6% على المواد الغذائية و12% على خدمات المطاعم",
      "آلية الاحتساب العكسي عند شراء خدمات من دول أخرى في الاتحاد الأوروبي",
      "الكشف الدوري (periodisk sammanställning) عند البيع لشركات في دول أخرى في الاتحاد الأوروبي",
      "المساعدة في تصحيح إقرار سبق تقديمه",
    ],
  },
  process: {
    sv: [
      "Vi går igenom momsregistreringen, redovisningsperioden och hur du bokför i dag",
      "Bokföringen för perioden görs klar och momskontona stäms av",
      "Vi tar fram momsdeklarationen och går igenom beloppen med dig",
      "Deklarationen lämnas och momsen betalas till skattekontot senast på förfallodagen",
    ],
    en: [
      "We go through your VAT registration, reporting period and how you keep your books today",
      "The bookkeeping for the period is completed and the VAT accounts are reconciled",
      "We prepare the VAT return and go through the figures with you",
      "The return is filed and the VAT paid to the tax account by the due date",
    ],
    ar: [
      "نراجع تسجيلك في ضريبة القيمة المضافة وفترة الإقرار وطريقة مسك دفاترك حاليًا",
      "نُكمل تسجيل قيود الفترة ونطابق حسابات الضريبة",
      "نجهز الإقرار ونراجع المبالغ معك",
      "يُقدَّم الإقرار وتُدفع الضريبة إلى الحساب الضريبي في موعد أقصاه تاريخ الاستحقاق",
    ],
  },
  whatToPrepare: {
    sv: [
      "Momsregistreringsnummer och vilken redovisningsperiod du har",
      "Försäljnings- och inköpsunderlag för perioden, inklusive kassarapporter",
      "Fakturor från utländska leverantörer och kunders VAT-nummer",
      "Tidigare momsdeklarationer om du byter till oss",
    ],
    en: [
      "Your VAT registration number and current reporting period",
      "Sales and purchase records for the period, including till reports",
      "Invoices from foreign suppliers and your customers' VAT numbers",
      "Previous VAT returns if you are switching to us",
    ],
    ar: [
      "رقم التسجيل في ضريبة القيمة المضافة وفترة الإقرار الحالية",
      "مستندات المبيعات والمشتريات للفترة، بما فيها تقارير جهاز الكاشير",
      "فواتير الموردين الأجانب وأرقام ضريبة القيمة المضافة (VAT) لعملائك",
      "الإقرارات السابقة إذا كنت تنتقل إلينا",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Momsdeklaration: vad den visar och vem som ska lämna den",
      },
      {
        type: "paragraph",
        text: "I momsdeklarationen redovisar ett momsregistrerat företag utgående moms på försäljningen och ingående moms på inköpen. Skillnaden betalas till skattekontot eller tillgodoräknas där. Deklaration och betalning har samma sista dag: momsen ska finnas på Skatteverkets konto senast på förfallodagen.",
      },
      {
        type: "paragraph",
        text: "Sedan 1 januari 2025 kan ett företag med säte i Sverige vara befriat från moms om årsomsättningen i Sverige är högst 120 000 kronor exklusive moms och inte har varit högre något av de två föregående kalenderåren. Tidigare var gränsen 80 000 kronor. Passeras gränsen ska moms tas ut från den försäljning som gör att den överskrids, och företaget ska momsregistreras.",
      },
      { type: "heading", level: 2, text: "Momssatser 2026 och 2027" },
      {
        type: "table",
        caption: "Momssatser och exempel på vad de gäller",
        head: ["Momssats", "Gäller till exempel", "Period"],
        rows: [
          [
            "25 %",
            "De flesta varor och tjänster, alkoholdrycker starkare än folköl",
            "2026 och 2027",
          ],
          [
            "12 %",
            "Hotell-, restaurang- och cateringtjänster",
            "2026 och 2027",
          ],
          [
            "6 %",
            "Böcker, dagstidningar och persontransporter",
            "2026 och 2027",
          ],
          [
            "6 % (tillfälligt)",
            "Livsmedel, även färdiglagad mat som säljs utan stödtjänster, till exempel avhämtning",
            "1 april 2026 – 31 december 2027",
          ],
          [
            "12 %",
            "Livsmedel",
            "Till och med 31 mars 2026 och från 1 januari 2028",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Vilken sats som gäller avgörs av när den beskattningsgrundande händelsen inträffar. Restauranger och cateringföretag tar fortfarande ut 12 procent på serveringen, medan avhämtning utan stödtjänster har 6 procent.",
      },
      {
        type: "heading",
        level: 2,
        text: "Redovisningsperiod och sista dag",
      },
      {
        type: "paragraph",
        text: "Perioden beror på beskattningsunderlaget för beskattningsåret. Med högst 1 miljon kronor är årsmoms huvudregeln, men du kan välja kvartal eller månad. Med högst 40 miljoner kronor är kvartal huvudregeln och månad ett alternativ. Över 40 miljoner kronor, exklusive unionsinterna förvärv och import, är månadsmoms obligatoriskt. Byter du till en tätare period kan du gå tillbaka till en glesare först efter 24 månader.",
      },
      {
        type: "table",
        caption: "Sista dag för momsdeklaration och betalning",
        head: ["Redovisning", "Sista dag", "Gäller"],
        rows: [
          [
            "Månadsmoms, högst 40 miljoner kr",
            "Den 12:e i andra månaden efter perioden (den 17:e i januari och augusti)",
            "2026 och 2027",
          ],
          [
            "Månadsmoms, över 40 miljoner kr",
            "Den 26:e i månaden efter perioden (den 27:e i december)",
            "2026 och 2027",
          ],
          [
            "Kvartalsmoms",
            "12 maj, 17 augusti, 12 november och 12 februari",
            "2026 och 2027",
          ],
          [
            "Årsmoms, enskild firma utan EU-handel",
            "12 maj året efter, eller 26 juni med byråanstånd (28 juni 2027, eftersom 26 juni är en lördag)",
            "2026 och 2027",
          ],
          [
            "Årsmoms, enskild firma med EU-handel",
            "26 februari året efter, utan byråanstånd",
            "2026 och 2027",
          ],
          [
            "Periodisk sammanställning",
            "Den 25:e i månaden efter perioden i e-tjänsten, den 20:e på papper",
            "2026 och 2027",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Infaller sista dagen för momsen på en lördag, söndag eller helgdag gäller nästa vardag. För beskattningsåret 2026 har Skatteverket därför angett 28 juni 2027 som sista dag med byråanstånd. För aktiebolag med årsmoms beror dagen på när räkenskapsåret slutar.",
      },
      {
        type: "heading",
        level: 2,
        text: "Förseningsavgift och kostnadsränta",
      },
      {
        type: "paragraph",
        text: "Kommer momsdeklarationen in för sent tar Skatteverket normalt ut en förseningsavgift på 625 kronor, i vissa fall 1 250 kronor (belopp för 2026). Betalas momsen för sent beräknas hög kostnadsränta, basräntan plus 15 procentenheter, för varje dag underskottet ligger kvar efter förfallodagen. Kostnadsräntan är inte avdragsgill.",
      },
      {
        type: "heading",
        level: 2,
        text: "Exempel: kvartalsmoms i en livsmedelsbutik",
      },
      {
        type: "paragraph",
        text: "En livsmedelsbutik som drivs som aktiebolag och har kvartalsmoms har dessa siffror för juli–september 2026, exklusive moms:",
      },
      {
        type: "list",
        items: [
          "Försäljning av livsmedel: 400 000 × 6 % = 24 000 kr i utgående moms.",
          "Andra varor, till exempel rengöringsmedel: 40 000 × 25 % = 10 000 kr i utgående moms.",
          "Inköp av livsmedel för vidareförsäljning: 300 000 × 6 % = 18 000 kr i ingående moms.",
          "Övriga inköp: 20 000 × 25 % = 5 000 kr i ingående moms.",
          "Ett kassasystem köpt som tjänst från ett annat EU-land, 2 000 kr: 2 000 × 25 % = 500 kr i utgående moms, som också dras av som ingående moms.",
        ],
      },
      {
        type: "paragraph",
        text: "Utgående moms: 24 000 + 10 000 + 500 = 34 500 kr. Ingående moms: 18 000 + 5 000 + 500 = 23 500 kr. Att betala: 34 500 − 23 500 = 11 000 kr, senast 12 november. Före 1 april 2026 hade livsmedlen gett 48 000 kr i utgående moms.",
      },
      { type: "heading", level: 2, text: "Köp och försäljning inom EU" },
      {
        type: "paragraph",
        text: "Köper företaget tjänster av ett företag i ett annat EU-land gäller normalt omvänd betalningsskyldighet: du som köpare räknar ut och redovisar svensk moms. Inköpet redovisas i ruta 21, den utgående momsen i ruta 30–32 och den ingående i ruta 48, och säljaren ska få ditt VAT-nummer. Säljer du momsfritt till företag i andra EU-länder lämnar du en periodisk sammanställning; kommer den in för sent är förseningsavgiften 1 250 kronor.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vanliga fel i momsredovisningen",
      },
      {
        type: "list",
        items: [
          "Livsmedel säljs med 12 procent efter 1 april 2026, eller avhämtning och servering blandas ihop.",
          "Omvänd betalningsskyldighet missas på EU-tjänster som programvara och annonser.",
          "Moms dras av vid köp av personbil, trots att avdrag normalt inte är tillåtet.",
          "Med bokslutsmetoden glöms momsen på obetalda fakturor i årets sista deklaration.",
          "Omsättningen passerar 120 000 kronor utan att företaget momsregistreras.",
        ],
      },
      {
        type: "paragraph",
        text: "Har ett fel kommit med i en inlämnad deklaration görs hela momsdeklarationen om och lämnas på nytt, se [rätta fel i bokföringen](service:bookkeeping-correction).",
      },
      { type: "heading", level: 2, text: "Så arbetar vi med din moms" },
      {
        type: "paragraph",
        text: "Momsdeklarationen bygger på [den löpande bokföringen](service:bookkeeping), som stäms av före varje deklaration. Vi arbetar i vårt systerbolags program [Boknova](boknova:moms), i Fortnox eller i det program du redan använder. Du talar med Hadi Al Maani, auktoriserad redovisningskonsult (Srf), på svenska, engelska eller arabiska. Vi har kontor i Trollhättan och Mellerud och arbetar digitalt med företag i hela Sverige. Fler datum finns i [guiden till skattedatum för företag](article:sweden-business-tax-deadlines), och vad som har 25, 12 eller 6 procent står i guiden om [momssatser](article:vat-rates-sweden).",
      },
      {
        type: "paragraph",
        text: "[Kontakta oss om din momsdeklaration](contact:vat-reporting) så går vi igenom period, momssatser och underlag.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "The VAT return in Sweden: what it shows and who files it",
      },
      {
        type: "paragraph",
        text: "In the VAT return (momsdeklaration), a VAT-registered business reports output VAT on its sales and input VAT on its purchases. The difference is paid to the tax account or credited to it. Filing and payment share the same deadline: the VAT must be in Skatteverket's account by the due date.",
      },
      {
        type: "paragraph",
        text: "Since 1 January 2025, a business based in Sweden can be exempt from VAT if its annual turnover in Sweden is no more than SEK 120,000 excluding VAT and was not higher in either of the two previous calendar years. The earlier limit was SEK 80,000. Once turnover goes over the limit, VAT must be charged from the sale that takes it over, and the business must register for VAT.",
      },
      { type: "heading", level: 2, text: "VAT rates in 2026 and 2027" },
      {
        type: "table",
        caption: "Swedish VAT rates and examples of what they cover",
        head: ["Rate", "Applies to, for example", "Period"],
        rows: [
          [
            "25%",
            "Most goods and services, alcoholic drinks stronger than folköl",
            "2026 and 2027",
          ],
          ["12%", "Hotel, restaurant and catering services", "2026 and 2027"],
          ["6%", "Books, newspapers and passenger transport", "2026 and 2027"],
          [
            "6% (temporary)",
            "Food, including ready-made food sold without support services, such as takeaway",
            "1 April 2026 – 31 December 2027",
          ],
          ["12%", "Food", "Until 31 March 2026 and from 1 January 2028"],
        ],
      },
      {
        type: "paragraph",
        text: "The rate depends on when the taxable event takes place. Restaurants and caterers still charge 12% on table service, while takeaway without support services carries 6%.",
      },
      {
        type: "heading",
        level: 2,
        text: "Reporting period and deadlines",
      },
      {
        type: "paragraph",
        text: "The period depends on the taxable turnover for the tax year. Up to SEK 1 million, yearly VAT is the main rule, but you can choose quarterly or monthly. Up to SEK 40 million, quarterly is the main rule and monthly an option. Above SEK 40 million, excluding intra-EU acquisitions and imports, monthly reporting is mandatory. If you switch to a more frequent period, you can only switch back after 24 months.",
      },
      {
        type: "table",
        caption: "Deadlines for filing the VAT return and paying the VAT",
        head: ["Reporting", "Deadline", "Applies"],
        rows: [
          [
            "Monthly, taxable turnover up to SEK 40 million",
            "The 12th of the second month after the period (the 17th in January and August)",
            "2026 and 2027",
          ],
          [
            "Monthly, over SEK 40 million",
            "The 26th of the month after the period (the 27th in December)",
            "2026 and 2027",
          ],
          [
            "Quarterly",
            "12 May, 17 August, 12 November and 12 February",
            "2026 and 2027",
          ],
          [
            "Yearly, sole trader without EU trade",
            "12 May the following year, or 26 June with an accounting-firm extension (byråanstånd); 28 June in 2027, as 26 June is a Saturday",
            "2026 and 2027",
          ],
          [
            "Yearly, sole trader with EU trade",
            "26 February the following year, no extension",
            "2026 and 2027",
          ],
          [
            "EC sales list (periodisk sammanställning)",
            "The 25th of the month after the period via the e-service, the 20th on paper",
            "2026 and 2027",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "If the VAT deadline falls on a Saturday, Sunday or public holiday, the next weekday applies. That is why Skatteverket has set 28 June 2027 as the extended deadline for the 2026 tax year. For limited companies with yearly VAT, the date depends on when the financial year ends.",
      },
      {
        type: "heading",
        level: 2,
        text: "Late-filing fee and interest",
      },
      {
        type: "paragraph",
        text: "If the VAT return arrives late, Skatteverket normally charges a late-filing fee (förseningsavgift) of SEK 625, and SEK 1,250 in some cases (2026 amounts). If the VAT is paid late, high cost interest (the base rate plus 15 percentage points) is charged for each day the deficit remains after the due date. This interest is not tax-deductible.",
      },
      {
        type: "heading",
        level: 2,
        text: "Example: quarterly VAT for a grocery shop",
      },
      {
        type: "paragraph",
        text: "A grocery shop run as a limited company with quarterly VAT has these figures for July–September 2026, excluding VAT:",
      },
      {
        type: "list",
        items: [
          "Food sales: 400,000 × 6% = SEK 24,000 output VAT.",
          "Other goods, such as cleaning products: 40,000 × 25% = SEK 10,000 output VAT.",
          "Food bought for resale: 300,000 × 6% = SEK 18,000 input VAT.",
          "Other purchases: 20,000 × 25% = SEK 5,000 input VAT.",
          "A till system bought as a service from another EU country, SEK 2,000: 2,000 × 25% = SEK 500 output VAT, which is also deducted as input VAT.",
        ],
      },
      {
        type: "paragraph",
        text: "Output VAT: 24,000 + 10,000 + 500 = SEK 34,500. Input VAT: 18,000 + 5,000 + 500 = SEK 23,500. To pay: 34,500 − 23,500 = SEK 11,000, by 12 November. Before 1 April 2026, the food sales would have carried SEK 48,000 in output VAT.",
      },
      { type: "heading", level: 2, text: "Buying and selling within the EU" },
      {
        type: "paragraph",
        text: "When your business buys services from a business in another EU country, the reverse charge normally applies: you as the buyer calculate and report Swedish VAT. The purchase goes in box 21, the output VAT in boxes 30–32 and the input VAT in box 48, and the seller must have your VAT number. If you sell VAT-free to businesses in other EU countries, you file an EC sales list; the late-filing fee for it is SEK 1,250.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common VAT mistakes",
      },
      {
        type: "list",
        items: [
          "Food sold at 12% after 1 April 2026, or takeaway and table service mixed up.",
          "Missing the reverse charge on EU services such as software and advertising.",
          "Deducting VAT on the purchase of a passenger car, which is normally not allowed.",
          "Reporting VAT when payments are made (bokslutsmetoden) and forgetting VAT on unpaid invoices in the last return of the year.",
          "Turnover passing SEK 120,000 without the business registering for VAT.",
        ],
      },
      {
        type: "paragraph",
        text: "If an error has gone into a filed return, the whole VAT return is redone and filed again; see [correcting bookkeeping errors](service:bookkeeping-correction).",
      },
      { type: "heading", level: 2, text: "How we work with your VAT" },
      {
        type: "paragraph",
        text: "The VAT return is built on [your ongoing bookkeeping](service:bookkeeping), which is reconciled before every return. We work in our sister company's software [Boknova](boknova:moms), in Fortnox or in the program you already use. You talk to Hadi Al Maani, authorized accounting consultant (Srf), in Swedish, English or Arabic. We have offices in Trollhättan and Mellerud and work digitally with businesses all over Sweden. More dates are in our [guide to business tax deadlines](article:sweden-business-tax-deadlines), and what carries 25, 12 or 6 percent is in our guide to [Swedish VAT rates](article:vat-rates-sweden).",
      },
      {
        type: "paragraph",
        text: "[Contact us about your VAT return](contact:vat-reporting) and we will go through your period, rates and records.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "إقرار ضريبة القيمة المضافة: ماذا يتضمن ومن يقدمه",
      },
      {
        type: "paragraph",
        text: "في إقرار ضريبة القيمة المضافة (momsdeklaration) تصرّح الشركة المسجلة في ضريبة القيمة المضافة (moms) بالضريبة المحصّلة على مبيعاتها والضريبة المدفوعة على مشترياتها. ويُدفع الفرق إلى الحساب الضريبي أو يُضاف إلى رصيده. وموعد تقديم الإقرار وموعد الدفع واحد: يجب أن تكون الضريبة في حساب مصلحة الضرائب (Skatteverket) في موعد أقصاه تاريخ الاستحقاق.",
      },
      {
        type: "paragraph",
        text: "منذ 1 يناير 2025 يمكن إعفاء الشركة التي مقرها في السويد من ضريبة القيمة المضافة إذا كانت مبيعاتها السنوية في السويد لا تتجاوز 120,000 كرونة دون الضريبة، ولم تتجاوز هذا الحد في أي من السنتين الميلاديتين السابقتين. وكان الحد قبل ذلك 80,000 كرونة. وإذا تجاوزت المبيعات الحد، وجب احتساب الضريبة ابتداءً من عملية البيع التي أدت إلى التجاوز، وتسجيل الشركة في ضريبة القيمة المضافة.",
      },
      {
        type: "heading",
        level: 2,
        text: "نسب ضريبة القيمة المضافة في 2026 و2027",
      },
      {
        type: "table",
        caption: "نسب ضريبة القيمة المضافة وأمثلة على ما تشمله",
        head: ["النسبة", "تشمل مثلًا", "الفترة"],
        rows: [
          [
            "25%",
            "معظم السلع والخدمات، والمشروبات الكحولية الأقوى من البيرة الخفيفة (folköl)",
            "2026 و2027",
          ],
          ["12%", "خدمات الفنادق والمطاعم والتموين", "2026 و2027"],
          ["6%", "الكتب والصحف ونقل الركاب", "2026 و2027"],
          [
            "6% (مؤقتًا)",
            "المواد الغذائية، ومنها الطعام الجاهز المبيع دون خدمات مرافقة، مثل الطلبات الخارجية",
            "1 أبريل 2026 – 31 ديسمبر 2027",
          ],
          ["12%", "المواد الغذائية", "حتى 31 مارس 2026 ومن 1 يناير 2028"],
        ],
      },
      {
        type: "paragraph",
        text: "تتحدد النسبة بحسب توقيت الحدث الخاضع للضريبة. لذلك تبقى المطاعم وشركات التموين على 12% في خدمة الجلوس، بينما تخضع الطلبات الخارجية دون خدمات مرافقة لنسبة 6%.",
      },
      {
        type: "heading",
        level: 2,
        text: "فترة الإقرار والمواعيد النهائية",
      },
      {
        type: "paragraph",
        text: "تتوقف الفترة على قيمة المبيعات الخاضعة للضريبة خلال السنة الضريبية. إذا لم تتجاوز مليون كرونة فالقاعدة الأساسية إقرار سنوي، ويمكنك اختيار الإقرار الربع سنوي أو الشهري. وإذا لم تتجاوز 40 مليون كرونة فالقاعدة إقرار ربع سنوي، والشهري خيار متاح. وفوق 40 مليون كرونة، دون احتساب المشتريات من داخل الاتحاد الأوروبي والاستيراد، يكون الإقرار الشهري إلزاميًا. وإذا انتقلت إلى فترة أقصر فلا يمكنك العودة إلى فترة أطول إلا بعد 24 شهرًا.",
      },
      {
        type: "table",
        caption: "آخر موعد لتقديم الإقرار ودفع ضريبة القيمة المضافة",
        head: ["نوع الإقرار", "آخر موعد", "السريان"],
        rows: [
          [
            "شهري، مبيعات خاضعة للضريبة حتى 40 مليون كرونة",
            "اليوم 12 من الشهر الثاني بعد الفترة (اليوم 17 في يناير وأغسطس)",
            "2026 و2027",
          ],
          [
            "شهري، أكثر من 40 مليون كرونة",
            "اليوم 26 من الشهر التالي للفترة (اليوم 27 في ديسمبر)",
            "2026 و2027",
          ],
          ["ربع سنوي", "12 مايو و17 أغسطس و12 نوفمبر و12 فبراير", "2026 و2027"],
          [
            "سنوي، شركة فردية (enskild firma) دون تجارة مع الاتحاد الأوروبي",
            "12 مايو من السنة التالية، أو 26 يونيو مع مهلة المكاتب المحاسبية (byråanstånd)، و28 يونيو في 2027 لأن 26 يونيو يوم سبت",
            "2026 و2027",
          ],
          [
            "سنوي، شركة فردية لها تجارة مع الاتحاد الأوروبي",
            "26 فبراير من السنة التالية، دون مهلة إضافية",
            "2026 و2027",
          ],
          [
            "الكشف الدوري (periodisk sammanställning)",
            "اليوم 25 من الشهر التالي للفترة عبر الخدمة الإلكترونية، واليوم 20 على الورق",
            "2026 و2027",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "إذا وقع آخر موعد للضريبة يوم سبت أو أحد أو عطلة رسمية، ينتقل إلى يوم العمل التالي. ولهذا حددت مصلحة الضرائب 28 يونيو 2027 موعدًا نهائيًا مع المهلة الإضافية عن السنة الضريبية 2026. أما الشركات المحدودة ذات الإقرار السنوي فيتوقف موعدها على تاريخ انتهاء السنة المالية.",
      },
      {
        type: "heading",
        level: 2,
        text: "رسوم التأخير والفائدة",
      },
      {
        type: "paragraph",
        text: "إذا وصل الإقرار متأخرًا تفرض مصلحة الضرائب عادةً رسوم تأخير (förseningsavgift) قدرها 625 كرونة، وفي بعض الحالات 1,250 كرونة (مبالغ عام 2026). وإذا تأخر دفع الضريبة تُحسب فائدة مرتفعة، وهي سعر الفائدة الأساسي مضافًا إليه 15 نقطة مئوية، عن كل يوم يبقى فيه العجز بعد تاريخ الاستحقاق. ولا يجوز خصم هذه الفائدة ضريبيًا.",
      },
      {
        type: "heading",
        level: 2,
        text: "مثال: إقرار ربع سنوي لمتجر مواد غذائية",
      },
      {
        type: "paragraph",
        text: "متجر مواد غذائية يعمل كشركة محدودة (aktiebolag) ويقدم الإقرار كل ربع سنة، وهذه أرقامه عن يوليو إلى سبتمبر 2026 دون الضريبة:",
      },
      {
        type: "list",
        items: [
          "مبيعات المواد الغذائية: 400,000 × 6% = 24,000 كرونة ضريبة على المبيعات.",
          "مبيعات سلع أخرى مثل مواد التنظيف: 40,000 × 25% = 10,000 كرونة ضريبة على المبيعات.",
          "شراء مواد غذائية لإعادة البيع: 300,000 × 6% = 18,000 كرونة ضريبة على المشتريات.",
          "مشتريات أخرى: 20,000 × 25% = 5,000 كرونة ضريبة على المشتريات.",
          "نظام كاشير يُشترى كخدمة من دولة أخرى في الاتحاد الأوروبي بمبلغ 2,000 كرونة: 2,000 × 25% = 500 كرونة ضريبة على المبيعات، تُخصم أيضًا كضريبة على المشتريات.",
        ],
      },
      {
        type: "paragraph",
        text: "الضريبة على المبيعات: 24,000 + 10,000 + 500 = 34,500 كرونة. الضريبة على المشتريات: 18,000 + 5,000 + 500 = 23,500 كرونة. المبلغ المستحق: 34,500 − 23,500 = 11,000 كرونة، تُدفع في موعد أقصاه 12 نوفمبر. وقبل 1 أبريل 2026 كانت ضريبة المواد الغذائية ستبلغ 48,000 كرونة.",
      },
      {
        type: "heading",
        level: 2,
        text: "الشراء والبيع داخل الاتحاد الأوروبي",
      },
      {
        type: "paragraph",
        text: "عندما تشتري شركتك خدمات من شركة في دولة أخرى في الاتحاد الأوروبي، تنطبق عادةً آلية الاحتساب العكسي (omvänd betalningsskyldighet): أنت كمشترٍ تحسب ضريبة القيمة المضافة السويدية وتصرّح بها. يُدرج مبلغ الشراء في الخانة 21، والضريبة على المبيعات في الخانات 30–32، والضريبة على المشتريات في الخانة 48، ويجب أن تعطي البائع رقمك الضريبي (VAT). وإذا كنت تبيع معفى من الضريبة لشركات في دول أخرى في الاتحاد الأوروبي فعليك تقديم الكشف الدوري، ورسوم التأخير عنه 1,250 كرونة.",
      },
      {
        type: "heading",
        level: 2,
        text: "أخطاء شائعة في ضريبة القيمة المضافة",
      },
      {
        type: "list",
        items: [
          "بيع المواد الغذائية بنسبة 12% بعد 1 أبريل 2026، أو الخلط بين الطلبات الخارجية وخدمة الجلوس.",
          "إغفال الاحتساب العكسي على خدمات من الاتحاد الأوروبي مثل البرامج والإعلانات.",
          "خصم الضريبة عند شراء سيارة ركاب، مع أن الخصم غير مسموح عادةً.",
          "نسيان الضريبة على الفواتير غير المدفوعة في آخر إقرار للسنة عند استخدام طريقة التسجيل عند الدفع (bokslutsmetoden).",
          "تجاوز المبيعات 120,000 كرونة دون تسجيل الشركة في الضريبة.",
        ],
      },
      {
        type: "paragraph",
        text: "إذا دخل خطأ في إقرار سبق تقديمه، يُعاد إعداد الإقرار كاملًا ويُقدَّم من جديد، راجع [تصحيح أخطاء المحاسبة](service:bookkeeping-correction).",
      },
      {
        type: "heading",
        level: 2,
        text: "كيف نعمل على ضريبة القيمة المضافة لشركتك",
      },
      {
        type: "paragraph",
        text: "يُبنى الإقرار على [مسك الدفاتر المستمر](service:bookkeeping)، الذي نطابقه قبل كل إقرار. نعمل في برنامج [Boknova](boknova:moms) من شركتنا الشقيقة أو في Fortnox أو في البرنامج الذي تستخدمه حاليًا. تتحدث مع هادي المعاني، مستشار محاسبة معتمد (Srf)، بالعربية أو السويدية أو الإنجليزية. لدينا مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud)، ونعمل رقميًا مع الشركات في كل أنحاء السويد. ومزيد من المواعيد في [دليلنا للمواعيد الضريبية للشركات](article:sweden-business-tax-deadlines)، وما يخضع لنسبة 25 أو 12 أو 6 بالمئة في [دليل نسب ضريبة القيمة المضافة](article:vat-rates-sweden).",
      },
      {
        type: "paragraph",
        text: "[تواصل معنا بخصوص إقرار ضريبة القيمة المضافة](contact:vat-reporting) لنراجع معك الفترة والنسب والمستندات.",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-vat-deadline",
    "faq-vat-food",
    "faq-vat-threshold",
    "faq-vat-period",
    "faq-vat-late",
    "faq-vat-eu-services",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Skatteverket: Momssatser och undantag från moms",
      url: "https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/momssatserochundantagfranmoms.4.58d555751259e4d66168000409.html",
    },
    {
      label: "Sveriges riksdag: Tillfälligt sänkt mervärdesskatt på livsmedel",
      url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/tillfalligt-sankt-mervardesskatt-pa-livsmedel_hd01sku9/",
    },
    {
      label:
        "Skatteverket: Momsbefrielse för försäljning på högst 120 000 kronor",
      url: "https://www.skatteverket.se/foretag/moms/momsregistrering/momsbefrielseforforsaljningpahogst80000kr.4.3152d9ac158968eb8fd1efe.html",
    },
    {
      label: "Skatteverket: När ska jag deklarera moms?",
      url: "https://www.skatteverket.se/foretag/moms/deklareramoms/narskajagdeklareramoms.4.6d02084411db6e252fe80008988.html",
    },
    {
      label: "Skatteverket: Deklarera moms",
      url: "https://www.skatteverket.se/foretag/moms/deklareramoms.4.7459477810df5bccdd480006935.html",
    },
  ],
};

export const vatReportingFaqs: Faq[] = [
  {
    id: "faq-vat-deadline",
    scope: { serviceKey: "vat-reporting" },
    question: {
      sv: "När ska momsdeklarationen lämnas?",
      en: "When is the VAT return due in Sweden?",
      ar: "متى يجب تقديم إقرار ضريبة القيمة المضافة؟",
    },
    answer: {
      sv: "Det beror på redovisningsperioden. Med månadsmoms och ett beskattningsunderlag på högst 40 miljoner kronor är sista dagen den 12:e i andra månaden efter perioden, den 17:e i januari och augusti. Kvartalsmoms ska lämnas senast 12 maj, 17 augusti, 12 november och 12 februari. Enskilda firmor med årsmoms lämnar senast 12 maj året efter, eller 26 juni med byråanstånd (28 juni 2027). Momsen betalas samma dag, och faller dagen på en helg gäller nästa vardag.",
      en: "It depends on the reporting period. With monthly VAT and taxable turnover up to SEK 40 million, the deadline is the 12th of the second month after the period, or the 17th in January and August. Quarterly returns are due by 12 May, 17 August, 12 November and 12 February. Sole traders with yearly VAT file by 12 May the following year, or 26 June with an accounting-firm extension (28 June in 2027). The VAT is paid the same day, and a deadline falling on a weekend moves to the next weekday.",
      ar: "يتوقف ذلك على فترة الإقرار. في الإقرار الشهري مع مبيعات خاضعة للضريبة لا تتجاوز 40 مليون كرونة، يكون آخر موعد اليوم 12 من الشهر الثاني بعد الفترة، واليوم 17 في يناير وأغسطس. والإقرار الربع سنوي موعده 12 مايو و17 أغسطس و12 نوفمبر و12 فبراير. والشركات الفردية ذات الإقرار السنوي تقدمه في موعد أقصاه 12 مايو من السنة التالية، أو 26 يونيو مع مهلة المكاتب المحاسبية (byråanstånd)، أي 28 يونيو في 2027. تُدفع الضريبة في اليوم نفسه، وإذا وقع الموعد في عطلة نهاية الأسبوع ينتقل إلى يوم العمل التالي.",
    },
  },
  {
    id: "faq-vat-food",
    scope: { serviceKey: "vat-reporting" },
    question: {
      sv: "Vilken moms gäller på livsmedel 2026 och 2027?",
      en: "What is the VAT rate on food in Sweden in 2026 and 2027?",
      ar: "ما نسبة ضريبة القيمة المضافة على المواد الغذائية في 2026 و2027؟",
    },
    answer: {
      sv: "Från 1 april 2026 till och med 31 december 2027 är momsen på livsmedel tillfälligt 6 procent i stället för 12 procent. Det gäller också färdiglagad mat som säljs utan stödtjänster, till exempel avhämtning. Restaurang- och cateringtjänster ligger kvar på 12 procent, och alkoholdrycker starkare än folköl har 25 procent. Enligt det beslut som gäller i dag går livsmedel tillbaka till 12 procent den 1 januari 2028.",
      en: "From 1 April 2026 to 31 December 2027, VAT on food is temporarily 6% instead of 12%. This also covers ready-made food sold without support services, such as takeaway. Restaurant and catering services stay at 12%, and alcoholic drinks stronger than folköl carry 25%. Under the decision in force today, food goes back to 12% on 1 January 2028, so tills and price lists need to be checked again then.",
      ar: "من 1 أبريل 2026 حتى 31 ديسمبر 2027 تكون ضريبة القيمة المضافة على المواد الغذائية 6% مؤقتًا بدل 12%. ويشمل ذلك الطعام الجاهز المبيع دون خدمات مرافقة، مثل الطلبات الخارجية. أما خدمات المطاعم والتموين فتبقى على 12%، والمشروبات الكحولية الأقوى من البيرة الخفيفة (folköl) على 25%. ووفق القرار الساري اليوم تعود المواد الغذائية إلى 12% في 1 يناير 2028، فيلزم عندها مراجعة أجهزة الكاشير وقوائم الأسعار من جديد.",
    },
  },
  {
    id: "faq-vat-threshold",
    scope: { serviceKey: "vat-reporting" },
    question: {
      sv: "När måste mitt företag momsregistreras?",
      en: "When does my business have to register for VAT in Sweden?",
      ar: "متى يجب تسجيل شركتي في ضريبة القيمة المضافة؟",
    },
    answer: {
      sv: "Sedan 1 januari 2025 kan ett företag med säte i Sverige vara befriat från moms om årsomsättningen i Sverige är högst 120 000 kronor exklusive moms och inte har varit högre något av de två föregående kalenderåren. Tidigare var gränsen 80 000 kronor. Passerar omsättningen gränsen ska du ta ut moms från den försäljning som gör att gränsen överskrids och momsregistrera företaget. Köper du tjänster från ett annat EU-land kan du behöva registrera dig ändå.",
      en: "Since 1 January 2025, a business based in Sweden can be exempt from VAT if its annual turnover in Sweden is no more than SEK 120,000 excluding VAT and was not higher in either of the two previous calendar years. The earlier limit was SEK 80,000. Once turnover passes the limit, you must charge VAT from the sale that takes it over and register the business for VAT. If you buy services from another EU country, you may need to register anyway.",
      ar: "منذ 1 يناير 2025 يمكن إعفاء الشركة التي مقرها في السويد من ضريبة القيمة المضافة إذا كانت مبيعاتها السنوية في السويد لا تتجاوز 120,000 كرونة دون الضريبة، ولم تتجاوز ذلك في أي من السنتين الميلاديتين السابقتين. وكان الحد سابقًا 80,000 كرونة. وإذا تجاوزت المبيعات الحد، عليك احتساب الضريبة من عملية البيع التي أدت إلى التجاوز وتسجيل الشركة. وإذا كنت تشتري خدمات من دولة أخرى في الاتحاد الأوروبي فقد يلزمك التسجيل في كل الأحوال.",
    },
  },
  {
    id: "faq-vat-period",
    scope: { serviceKey: "vat-reporting" },
    question: {
      sv: "Kan jag välja att redovisa moms per månad, kvartal eller år?",
      en: "Can I choose to report VAT monthly, quarterly or yearly?",
      ar: "هل يمكنني اختيار تقديم الإقرار شهريًا أو ربع سنويًا أو سنويًا؟",
    },
    answer: {
      sv: "Ja, inom vissa gränser. Med ett beskattningsunderlag på högst 1 miljon kronor är årsmoms huvudregeln, men kvartal eller månad går att välja. Med högst 40 miljoner kronor är kvartal huvudregeln och månad ett alternativ. Över 40 miljoner kronor gäller alltid månadsmoms. Byter du till en tätare period kan du gå tillbaka till en glesare först efter 24 månader, så det är värt att tänka igenom valet.",
      en: "Yes, within limits. With taxable turnover up to SEK 1 million, yearly VAT is the main rule, but you can choose quarterly or monthly. Up to SEK 40 million, quarterly is the main rule and monthly an option. Above SEK 40 million, monthly reporting always applies. If you switch to a more frequent period, you can only switch back to a less frequent one after 24 months, so the choice is worth thinking through.",
      ar: "نعم، ضمن حدود معينة. إذا لم تتجاوز المبيعات الخاضعة للضريبة مليون كرونة فالقاعدة الأساسية إقرار سنوي، ويمكن اختيار الربع سنوي أو الشهري. وحتى 40 مليون كرونة تكون القاعدة إقرارًا ربع سنوي، والشهري خيار متاح. وفوق 40 مليون كرونة يكون الإقرار شهريًا دائمًا. وإذا انتقلت إلى فترة أقصر فلا يمكنك العودة إلى فترة أطول إلا بعد 24 شهرًا، لذا يستحق القرار تفكيرًا مسبقًا.",
    },
  },
  {
    id: "faq-vat-late",
    scope: { serviceKey: "vat-reporting" },
    question: {
      sv: "Vad händer om momsdeklarationen lämnas för sent?",
      en: "What happens if my VAT return is late?",
      ar: "ماذا يحدث إذا تأخر تقديم إقرار ضريبة القيمة المضافة؟",
    },
    answer: {
      sv: "Skatteverket tar normalt ut en förseningsavgift på 625 kronor, i vissa fall 1 250 kronor (belopp för 2026). Du får först ett förslag till beslut som du kan svara på. Är momsen inte betald på förfallodagen beräknas dessutom hög kostnadsränta, basräntan plus 15 procentenheter, för varje dag underskottet ligger kvar på skattekontot. Kostnadsräntan är inte avdragsgill. Har en deadline passerat är det bäst att lämna deklarationen så snart som möjligt.",
      en: "Skatteverket normally charges a late-filing fee of SEK 625, and SEK 1,250 in some cases (2026 amounts). You first receive a proposed decision that you can respond to. If the VAT is not paid by the due date, high cost interest, the base rate plus 15 percentage points, is also charged for each day the deficit remains on the tax account. This interest is not deductible. If a deadline has passed, it is best to file the return as soon as possible.",
      ar: "تفرض مصلحة الضرائب (Skatteverket) عادةً رسوم تأخير (förseningsavgift) قدرها 625 كرونة، وفي بعض الحالات 1,250 كرونة (مبالغ عام 2026). وتصلك أولًا مسودة قرار يمكنك الرد عليها. وإذا لم تُدفع الضريبة في تاريخ الاستحقاق تُحسب أيضًا فائدة مرتفعة، هي سعر الفائدة الأساسي مضافًا إليه 15 نقطة مئوية، عن كل يوم يبقى فيه العجز في الحساب الضريبي. ولا يجوز خصم هذه الفائدة. وإذا فات الموعد فالأفضل تقديم الإقرار في أسرع وقت ممكن.",
    },
  },
  {
    id: "faq-vat-eu-services",
    scope: { serviceKey: "vat-reporting" },
    question: {
      sv: "Hur redovisar jag moms när jag köper tjänster från ett annat EU-land?",
      en: "How do I report VAT on services bought from another EU country?",
      ar: "كيف أصرّح بضريبة القيمة المضافة عند شراء خدمات من دولة أخرى في الاتحاد الأوروبي؟",
    },
    answer: {
      sv: "Köper ditt företag en tjänst av ett företag i ett annat EU-land räknar du normalt själv ut svensk moms, så kallad omvänd betalningsskyldighet. Inköpet redovisas i ruta 21, den utgående momsen i ruta 30–32 och avdraget för ingående moms i ruta 48. Ge säljaren ditt VAT-nummer. Är företaget inte momsregistrerat, till exempel för att omsättningen är under 120 000 kronor, måste det registreras och redovisa momsen utan att få dra av den.",
      en: "When your business buys a service from a business in another EU country, you normally calculate the Swedish VAT yourself under the reverse charge. The purchase goes in box 21, the output VAT in boxes 30–32 and the deduction for input VAT in box 48. Give the seller your VAT number. If your business is not VAT-registered, for example because turnover is under SEK 120,000, it must register and report the VAT without being able to deduct it.",
      ar: "عندما تشتري شركتك خدمة من شركة في دولة أخرى في الاتحاد الأوروبي، تحسب عادةً ضريبة القيمة المضافة السويدية بنفسك وفق آلية الاحتساب العكسي (omvänd betalningsskyldighet). يُدرج مبلغ الشراء في الخانة 21، والضريبة على المبيعات في الخانات 30–32، وخصم الضريبة على المشتريات في الخانة 48. أعطِ البائع رقمك الضريبي (VAT). وإذا لم تكن شركتك مسجلة في الضريبة، مثلًا لأن مبيعاتها أقل من 120,000 كرونة، فيجب تسجيلها والتصريح بالضريبة دون أن يحق لها خصمها.",
    },
  },
];
