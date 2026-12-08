import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "Momssatserna 2026 är 25, 12 och 6 procent. 25 procent gäller nästan alla varor och tjänster, 12 procent bland annat hotell- och restaurangtjänster och 6 procent bland annat böcker, tidningar och persontransporter. Från 1 april 2026 till 31 december 2027 har livsmedel tillfälligt 6 procent i stället för 12, men restaurangtjänster ligger kvar på 12 procent. Vissa verksamheter är helt momsfria.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vilka momssatser gäller 2026 och 2027?",
    },
    {
      type: "paragraph",
      text: "Sverige har en normalskattesats och två reducerade. Inga nya ändringar av momssatserna är beslutade för 2027, så tabellen gäller båda åren. Kolumnen om andel av priset visar hur stor del av ett pris inklusive moms som är moms. Exemplen kommer från Skatteverkets genomgång av momssatser och är inte en fullständig lista.",
    },
    {
      type: "table",
      caption: "Momssatser i Sverige 2026–2027 med exempel",
      head: ["Momssats", "Andel av priset inkl. moms", "Exempel", "Giltighet"],
      rows: [
        [
          "25 %",
          "20 %",
          "Nästan alla varor och tjänster, till exempel godstransporter, glasögon, skönhetsvård, parkeringsplatser, kranvatten samt sprit, vin och öl starkare än folköl",
          "Hela 2026 och 2027",
        ],
        [
          "12 %",
          "10,71 %",
          "Hotellrum, restaurang- och cateringtjänster, campingplatser, reparation av cyklar, skor och kläder",
          "Hela 2026 och 2027. Livsmedel hade 12 % till och med 31 mars 2026",
        ],
        [
          "6 %",
          "5,66 %",
          "Böcker och tidningar, persontransporter inom Sverige, entré till konserter, teater och idrottsevenemang, styrketräning, entré till danstillställningar från 1 juli 2026",
          "Hela 2026 och 2027",
        ],
        [
          "6 % (tillfälligt)",
          "5,66 %",
          "Livsmedel, alkoholfria drycker, lättöl och folköl, färdiglagad mat som säljs utan stödtjänster, till exempel avhämtning",
          "1 april 2026–31 december 2027. Från 1 januari 2028 åter 12 %",
        ],
        [
          "Ingen moms",
          "0 %",
          "Momsfri försäljning som bank- och försäkringstjänster, försäljning och uthyrning av fastighet, tandvård och social omsorg, samt export av varor till länder utanför EU",
          "Hela 2026 och 2027",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "Du anger momsen som [utgående moms](term:utgaende-moms) på fakturan. Handlar du med begagnade varor, till exempel [begagnade bilar](service:car-dealership-accounting), kan du i stället använda vinstmarginalbeskattning. Då beräknas momsen bara på marginalen och blir 20 procent av vinstmarginalen vid 25 procents moms.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad gäller för moms på livsmedel 2026 och 2027?",
    },
    {
      type: "paragraph",
      text: "Riksdagen beslutade i februari 2026 att tillfälligt sänka momsen på livsmedel från 12 till 6 procent. Sänkningen gäller från 1 april 2026 till och med 31 december 2027, och 1 januari 2028 går livsmedel tillbaka till 12 procent. Vilken sats som gäller avgörs av när den beskattningsgrundande händelsen inträffar: inträffar den mellan 1 april 2026 och 31 december 2027 blir det 6 procent, före eller efter blir det 12 procent.",
    },
    {
      type: "paragraph",
      text: "Restaurang- och cateringtjänster omfattas inte av sänkningen. Gränsen går vid stödtjänster som servering, dukning, diskning och tillgång till bord och stolar. Så här blir det i några vanliga fall enligt Skatteverket:",
    },
    {
      type: "list",
      items: [
        "Dagens rätt som serveras i restaurangens lokal: 12 procent.",
        "Kaffe och fikabröd som kunden äter på kaféet: 12 procent. Fikabröd som kunden tar med sig: 6 procent.",
        "Lösglass i strut som kunden tar med sig, och popcorn och läsk på bio: 6 procent.",
        "Sprit, vin och starköl, även på restaurang: 25 procent.",
        "Måltider som ingår i ett konferensarrangemang: 25 procent. Logi och hotellfrukost för konferensdeltagare: 12 procent.",
      ],
    },
    {
      type: "paragraph",
      text: "Regeringen har låtit utreda differentierad moms på livsmedel för tiden efter den tillfälliga sänkningen, men inget är beslutat. Det som gäller nu är 6 procent till och med 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur räknar man ut momsen från ett pris?",
    },
    {
      type: "paragraph",
      text: "Har du ett pris utan moms multiplicerar du med 1 plus momssatsen: 1 000 kronor + 25 procent moms blir 1 000 × 1,25 = 1 250 kronor. Har du ett pris inklusive moms räknar du ut momsen så här: pris inklusive moms × momssats / (100 + momssats). Det är därifrån andelarna i tabellen kommer:",
    },
    {
      type: "list",
      items: [
        "25 procent: 25 / 125 = 20 procent av priset. Av 125 kronor är 125 × 20 % = 25 kronor moms.",
        "12 procent: 12 / 112 ≈ 10,71 procent av priset. Av 112 kronor är 112 × 12 / 112 = 12 kronor moms.",
        "6 procent: 6 / 106 ≈ 5,66 procent av priset. Av 106 kronor är 106 × 6 / 106 = 6 kronor moms.",
      ],
    },
    {
      type: "paragraph",
      text: "Andelarna 10,71 och 5,66 procent är avrundade. Räkna med bråket när beloppen är stora, så slipper du öresdifferenser.",
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: momsen på ett kafékvitto i december 2026",
    },
    {
      type: "paragraph",
      text: "Ett kafé säljer under samma dag en lunch som äts i lokalen för 112 kronor, en kanelbulle som kunden tar med sig för 53 kronor och en starköl till lunchen för 75 kronor. Alla priser är inklusive moms.",
    },
    {
      type: "table",
      caption: "Momsen på tre försäljningar på ett kafé, december 2026",
      head: ["Försäljning", "Pris inkl. moms", "Momssats", "Moms"],
      rows: [
        ["Lunch i lokalen", "112 kr", "12 %", "112 × 12 / 112 = 12 kr"],
        ["Kanelbulle att ta med", "53 kr", "6 %", "53 × 6 / 106 = 3 kr"],
        ["Starköl", "75 kr", "25 %", "75 × 25 / 125 = 15 kr"],
        ["Summa", "240 kr", "–", "12 + 3 + 15 = 30 kr"],
      ],
    },
    {
      type: "paragraph",
      text: "Kaféet redovisar 30 kronor i utgående moms och har 240 − 30 = 210 kronor i intäkt utan moms. Hade kanelbullen sålts 31 mars 2026 i stället hade satsen varit 12 procent och momsen 53 × 12 / 112 ≈ 5,68 kronor. Kassasystemet och [bokföringen](service:bookkeeping) behöver därför rätt sats per vara och datum.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vilken försäljning är momsfri?",
    },
    {
      type: "paragraph",
      text: "Viss försäljning är undantagen från moms, och då tar du inte ut någon moms alls. Det är något annat än en låg momssats. Exempel som Skatteverket anger:",
    },
    {
      type: "list",
      items: [
        "Bank och finans: in- och utlåning, betalningsförmedling, valutahandel och handel med aktier och andra värdepapper.",
        "Försäkringar: försäljning och förmedling av försäkringar.",
        "Fastigheter: försäljning och uthyrning av fastighet. Uthyrning av parkeringsplatser har däremot 25 procent.",
        "Vård och omsorg: tandvård och social omsorg. Sjukvård kan vara både momsfri och momspliktig, och till exempel skönhetsvård och friskvård har 25 procent.",
        "Utbildning som ger rätt till studiestöd, och en artists ersättning för sitt framträdande inför publik.",
      ],
    },
    {
      type: "paragraph",
      text: "Export är något annat. Säljer du varor som transporteras till ett land utanför EU tar du inte ut någon svensk moms, men försäljningen redovisas ändå i momsdeklarationen, i fält 36.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad gäller för företag som säljer för högst 120 000 kronor?",
    },
    {
      type: "paragraph",
      text: "Sedan 1 januari 2025 är ett företag med säte i Sverige undantaget från momsplikt om årsomsättningen i Sverige är högst 120 000 kronor exklusive moms och inte har överstigit det beloppet något av de två föregående kalenderåren. Tidigare var gränsen 80 000 kronor. Undantaget gäller automatiskt när villkoren är uppfyllda.",
    },
    {
      type: "list",
      items: [
        "Du tar inte ut moms, men ska skriva på fakturan att försäljningen är undantagen från momsplikt.",
        "Du kan inte dra av ingående moms på dina inköp.",
        "Går omsättningen över 120 000 kronor ska du ta ut moms från och med den försäljning som passerar gränsen och momsregistrera företaget.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Vad är omvänd betalningsskyldighet?",
    },
    {
      type: "paragraph",
      text: "Vid [omvänd betalningsskyldighet](term:omvand-betalningsskyldighet) är det köparen och inte säljaren som räknar ut och redovisar momsen. Det vanligaste fallet är när ett svenskt företag köper tjänster från ett annat EU-land: du redovisar svensk moms på inköpet och drar av den som ingående moms om inköpet görs i momspliktig verksamhet. Säljaren skriver ”omvänd betalningsskyldighet” och ditt momsregistreringsnummer på fakturan. Ett företag som använder 120 000-kronorsundantaget och köper sådana tjänster måste momsregistrera sig och redovisa momsen, men får inte dra av den.",
    },
    {
      type: "paragraph",
      text: "Den här guiden handlar om satserna. Hur ofta du lämnar [momsdeklaration](service:vat-reporting) och vilka datum som gäller finns i guiden om [deklarationsdatum för företag](article:sweden-business-tax-deadlines), och hur momsen hänger ihop med bokföring och bokslut beskrivs i [guiden om redovisning i Sverige](article:accounting-in-sweden-guide).",
    },
    { type: "heading", level: 2, text: "Hur vi kan hjälpa till" },
    {
      type: "paragraph",
      text: "Economy Codes är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud och kunder i hela Sverige. Vi kan hjälpa dig att lägga upp rätt momssatser i kassa och bokföringsprogram, med Fortnox, vårt eget program eller det du redan använder, och att redovisa momsen. [Kontakta oss](contact:vat-reporting) så går vi igenom vilka satser som gäller för din försäljning.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "The VAT rates in Sweden in 2026 are 25, 12 and 6 percent. 25 percent applies to almost all goods and services, 12 percent to hotel and restaurant services, and 6 percent to books, newspapers and passenger transport, for example. From 1 April 2026 to 31 December 2027 food is temporarily taxed at 6 percent instead of 12, but restaurant services stay at 12 percent. Some activities are exempt from VAT.",
    },
    {
      type: "heading",
      level: 2,
      text: "What are the VAT rates in Sweden in 2026 and 2027?",
    },
    {
      type: "paragraph",
      text: "Sweden has a standard rate and two reduced rates. No further changes to the rates have been decided for 2027, so the table applies to both years. The share-of-price column shows how much of a price including VAT is VAT. The examples come from Skatteverket's overview of VAT rates and are not a complete list.",
    },
    {
      type: "table",
      caption: "VAT rates in Sweden 2026–2027 with examples",
      head: ["VAT rate", "Share of price incl. VAT", "Examples", "Valid"],
      rows: [
        [
          "25%",
          "20%",
          "Almost all goods and services, for example freight transport, glasses, beauty treatments, parking spaces, tap water, and spirits, wine and beer stronger than folköl",
          "All of 2026 and 2027",
        ],
        [
          "12%",
          "10.71%",
          "Hotel rooms, restaurant and catering services, camping pitches, repairs of bicycles, shoes and clothes",
          "All of 2026 and 2027. Food was at 12% up to 31 March 2026",
        ],
        [
          "6%",
          "5.66%",
          "Books and newspapers, passenger transport within Sweden, entry to concerts, theatre and sports events, strength training, entry to dance events from 1 July 2026",
          "All of 2026 and 2027",
        ],
        [
          "6% (temporary)",
          "5.66%",
          "Food, non-alcoholic drinks, light beer and folköl, ready-made food sold without support services, such as takeaway",
          "1 April 2026–31 December 2027. Back to 12% from 1 January 2028",
        ],
        [
          "No VAT",
          "0%",
          "Exempt sales such as banking and insurance services, sale and letting of real property, dental care and social care, plus exports of goods to countries outside the EU",
          "All of 2026 and 2027",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "You show the VAT as [output VAT](term:utgaende-moms) on the invoice. If you trade in second-hand goods, such as [used cars](service:car-dealership-accounting), you can use the margin scheme (VMB) instead. VAT is then charged only on the margin, and comes to 20 percent of the profit margin at the 25 percent rate.",
    },
    {
      type: "heading",
      level: 2,
      text: "What is the VAT on food in 2026 and 2027?",
    },
    {
      type: "paragraph",
      text: "In February 2026 the Riksdag decided to cut VAT on food temporarily from 12 to 6 percent. The cut applies from 1 April 2026 up to and including 31 December 2027, and on 1 January 2028 food returns to 12 percent. The rate depends on when the taxable event (beskattningsgrundande händelse) takes place: between 1 April 2026 and 31 December 2027 it is 6 percent, before or after that 12 percent.",
    },
    {
      type: "paragraph",
      text: "Restaurant and catering services are not part of the cut. The line is drawn at support services such as table service, laying tables, washing up and access to tables and chairs. Here is how some common cases work out according to Skatteverket:",
    },
    {
      type: "list",
      items: [
        "Dish of the day served in the restaurant: 12 percent.",
        "Coffee and pastries eaten at the café: 12 percent. Pastries the customer takes away: 6 percent.",
        "Scooped ice cream in a cone to take away, and popcorn and soft drinks at the cinema: 6 percent.",
        "Spirits, wine and strong beer, also in a restaurant: 25 percent.",
        "Meals included in a conference package: 25 percent. Lodging and hotel breakfast for conference guests: 12 percent.",
      ],
    },
    {
      type: "paragraph",
      text: "The government has commissioned an inquiry into differentiated VAT on food for the period after the temporary cut, but nothing has been decided. What applies now is 6 percent through 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "How do you calculate VAT from a price?",
    },
    {
      type: "paragraph",
      text: "If you have a price excluding VAT, multiply by 1 plus the rate: SEK 1,000 + 25 percent VAT is 1,000 × 1.25 = SEK 1,250. If you have a price including VAT, the VAT is: price including VAT × rate / (100 + rate). That is where the shares in the table come from:",
    },
    {
      type: "list",
      items: [
        "25 percent: 25 / 125 = 20 percent of the price. Of SEK 125, 125 × 20% = SEK 25 is VAT.",
        "12 percent: 12 / 112 ≈ 10.71 percent of the price. Of SEK 112, 112 × 12 / 112 = SEK 12 is VAT.",
        "6 percent: 6 / 106 ≈ 5.66 percent of the price. Of SEK 106, 106 × 6 / 106 = SEK 6 is VAT.",
      ],
    },
    {
      type: "paragraph",
      text: "The shares 10.71 and 5.66 percent are rounded. Use the fraction for large amounts to avoid rounding differences.",
    },
    {
      type: "heading",
      level: 2,
      text: "Example: the VAT on a café receipt in December 2026",
    },
    {
      type: "paragraph",
      text: "On the same day a café sells a lunch eaten on the premises for SEK 112, a cinnamon bun to take away for SEK 53 and a strong beer with the lunch for SEK 75. All prices include VAT.",
    },
    {
      type: "table",
      caption: "VAT on three sales at a café, December 2026",
      head: ["Sale", "Price incl. VAT", "VAT rate", "VAT"],
      rows: [
        ["Lunch on the premises", "SEK 112", "12%", "112 × 12 / 112 = SEK 12"],
        ["Cinnamon bun to take away", "SEK 53", "6%", "53 × 6 / 106 = SEK 3"],
        ["Strong beer", "SEK 75", "25%", "75 × 25 / 125 = SEK 15"],
        ["Total", "SEK 240", "–", "12 + 3 + 15 = SEK 30"],
      ],
    },
    {
      type: "paragraph",
      text: "The café reports SEK 30 in output VAT and has 240 − 30 = SEK 210 in revenue excluding VAT. Had the bun been sold on 31 March 2026, the rate would have been 12 percent and the VAT 53 × 12 / 112 ≈ SEK 5.68. The till and the [bookkeeping](service:bookkeeping) therefore need the right rate per item and date.",
    },
    {
      type: "heading",
      level: 2,
      text: "Which sales are exempt from VAT?",
    },
    {
      type: "paragraph",
      text: "Some sales are exempt from VAT (momsfri), which means you charge no VAT at all. That is different from a low rate. Examples Skatteverket gives:",
    },
    {
      type: "list",
      items: [
        "Banking and finance: lending and borrowing, payment services, currency trading and dealing in shares and other securities.",
        "Insurance: selling and brokering insurance.",
        "Real property: selling and letting property. Letting parking spaces, however, carries 25 percent.",
        "Health and care: dental care and social care. Healthcare can be either exempt or taxable, and beauty treatments and wellness, for example, carry 25 percent.",
        "Education that qualifies for student finance, and an artist's fee for performing before an audience.",
      ],
    },
    {
      type: "paragraph",
      text: "Exports are a separate case. If you sell goods that are transported to a country outside the EU, you charge no Swedish VAT, but the sale is still reported in the VAT return, in field 36.",
    },
    {
      type: "heading",
      level: 2,
      text: "What applies to businesses selling for at most SEK 120,000?",
    },
    {
      type: "paragraph",
      text: "Since 1 January 2025, a business based in Sweden is exempt from VAT if its annual turnover in Sweden is at most SEK 120,000 excluding VAT and has not exceeded that amount in either of the two previous calendar years. The earlier limit was SEK 80,000. The exemption applies automatically when the conditions are met.",
    },
    {
      type: "list",
      items: [
        "You charge no VAT, but must state on the invoice that the sale is exempt from VAT.",
        "You cannot deduct input VAT on your purchases.",
        "If turnover goes over SEK 120,000, you must charge VAT from the sale that crosses the limit and register the business for VAT.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "What is the reverse charge?",
    },
    {
      type: "paragraph",
      text: "Under the [reverse charge](term:omvand-betalningsskyldighet) (omvänd betalningsskyldighet), the buyer, not the seller, calculates and reports the VAT. The most common case is a Swedish business buying services from another EU country: you report Swedish VAT on the purchase and deduct it as input VAT if the purchase is for VAT-liable activity. The seller writes “omvänd betalningsskyldighet” and your VAT number on the invoice. A business using the SEK 120,000 exemption that buys such services must register for VAT and report the VAT, but cannot deduct it.",
    },
    {
      type: "paragraph",
      text: "This guide covers the rates. How often you file the [VAT return (momsdeklaration)](service:vat-reporting) and which dates apply are in our guide to [tax deadlines for businesses](article:sweden-business-tax-deadlines), and how VAT fits together with bookkeeping and year-end accounts is described in our [guide to accounting in Sweden](article:accounting-in-sweden-guide).",
    },
    { type: "heading", level: 2, text: "How we can help" },
    {
      type: "paragraph",
      text: "Economy Codes is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud and clients all over Sweden. We can help you set up the right VAT rates in your till and accounting software, whether Fortnox, our own program or the one you already use, and report the VAT. [Contact us](contact:vat-reporting) and we will go through which rates apply to your sales.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "نسب ضريبة القيمة المضافة (moms) في السويد عام 2026 هي 25 و12 و6 بالمئة. تُطبَّق نسبة 25 بالمئة على معظم السلع والخدمات، و12 بالمئة على خدمات الفنادق والمطاعم وغيرها، و6 بالمئة على الكتب والصحف ونقل الركاب وغيرها. ومن 1 أبريل 2026 حتى 31 ديسمبر 2027 تخضع المواد الغذائية مؤقتًا لنسبة 6 بالمئة بدلًا من 12، أما خدمات المطاعم فتبقى عند 12 بالمئة. وبعض الأنشطة معفاة من الضريبة تمامًا.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما نسب ضريبة القيمة المضافة في السويد لعامي 2026 و2027؟",
    },
    {
      type: "paragraph",
      text: "في السويد نسبة عامة ونسبتان مخفّضتان. ولم يُقرَّر أي تغيير جديد على النسب لعام 2027، لذا يسري الجدول على العامين. ويبيّن عمود الحصة من السعر كم يشكّل مبلغ الضريبة من السعر الشامل للضريبة. والأمثلة مأخوذة من عرض مصلحة الضرائب (Skatteverket) لنسب الضريبة، وليست قائمة كاملة.",
    },
    {
      type: "table",
      caption: "نسب ضريبة القيمة المضافة في السويد 2026–2027 مع أمثلة",
      head: ["النسبة", "حصة الضريبة من السعر الشامل", "أمثلة", "مدة السريان"],
      rows: [
        [
          "25%",
          "20%",
          "معظم السلع والخدمات، مثل نقل البضائع والنظارات وخدمات التجميل ومواقف السيارات ومياه الصنبور، والمشروبات الروحية والنبيذ والبيرة الأقوى من folköl",
          "كامل 2026 و2027",
        ],
        [
          "12%",
          "10.71%",
          "غرف الفنادق، وخدمات المطاعم والتموين (catering)، وأماكن التخييم، وإصلاح الدراجات والأحذية والملابس",
          "كامل 2026 و2027. وكانت المواد الغذائية بنسبة 12% حتى 31 مارس 2026",
        ],
        [
          "6%",
          "5.66%",
          "الكتب والصحف، ونقل الركاب داخل السويد، ودخول الحفلات الموسيقية والمسرح والفعاليات الرياضية، وتمارين القوة، ودخول الحفلات الراقصة من 1 يوليو 2026",
          "كامل 2026 و2027",
        ],
        [
          "6% (مؤقتًا)",
          "5.66%",
          "المواد الغذائية، والمشروبات غير الكحولية، والبيرة الخفيفة وfolköl، والطعام الجاهز المبيع دون خدمات مساندة مثل الطلبات الخارجية",
          "1 أبريل 2026–31 ديسمبر 2027. وتعود إلى 12% من 1 يناير 2028",
        ],
        [
          "بلا ضريبة",
          "0%",
          "المبيعات المعفاة مثل الخدمات المصرفية والتأمين، وبيع العقارات وتأجيرها، وطب الأسنان والرعاية الاجتماعية، إضافة إلى تصدير السلع إلى دول خارج الاتحاد الأوروبي",
          "كامل 2026 و2027",
        ],
      ],
    },
    {
      type: "paragraph",
      text: "تُظهر الضريبة على الفاتورة بوصفها [ضريبة المخرجات (utgående moms)](term:utgaende-moms). وإذا كنت تتاجر في السلع المستعملة، مثل [السيارات المستعملة](service:car-dealership-accounting)، يمكنك بدلًا من ذلك استخدام ضريبة هامش الربح (VMB)، فتُحسب الضريبة على الهامش وحده وتساوي 20 بالمئة من هامش الربح عند نسبة 25 بالمئة.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما ضريبة القيمة المضافة على المواد الغذائية في 2026 و2027؟",
    },
    {
      type: "paragraph",
      text: "قرر البرلمان السويدي (Riksdag) في فبراير 2026 خفض الضريبة على المواد الغذائية مؤقتًا من 12 إلى 6 بالمئة. ويسري الخفض من 1 أبريل 2026 حتى 31 ديسمبر 2027 شاملًا، وفي 1 يناير 2028 تعود المواد الغذائية إلى 12 بالمئة. وتتحدد النسبة بحسب توقيت الواقعة المنشئة للضريبة (beskattningsgrundande händelse): فإذا وقعت بين 1 أبريل 2026 و31 ديسمبر 2027 تكون 6 بالمئة، وقبل ذلك أو بعده 12 بالمئة.",
    },
    {
      type: "paragraph",
      text: "لا يشمل الخفض خدمات المطاعم والتموين. والحد الفاصل هو الخدمات المساندة مثل التقديم وترتيب الطاولات وغسل الأطباق وتوفير الطاولات والكراسي. وهذه بعض الحالات الشائعة بحسب مصلحة الضرائب:",
    },
    {
      type: "list",
      items: [
        "طبق اليوم الذي يُقدَّم داخل المطعم: 12 بالمئة.",
        "القهوة والمعجنات التي يتناولها الزبون في المقهى: 12 بالمئة. والمعجنات التي يأخذها معه: 6 بالمئة.",
        "البوظة في المخروط التي يأخذها الزبون معه، والفشار والمشروبات الغازية في السينما: 6 بالمئة.",
        "المشروبات الروحية والنبيذ والبيرة القوية، حتى في المطعم: 25 بالمئة.",
        "الوجبات المشمولة في باقة مؤتمر: 25 بالمئة. والإقامة وفطور الفندق للمشاركين في المؤتمر: 12 بالمئة.",
      ],
    },
    {
      type: "paragraph",
      text: "كلّفت الحكومة لجنة بدراسة ضريبة متفاوتة على المواد الغذائية للفترة التي تلي الخفض المؤقت، لكن لم يُتخذ أي قرار بعد. والساري الآن هو 6 بالمئة حتى نهاية 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تحسب ضريبة القيمة المضافة من السعر؟",
    },
    {
      type: "paragraph",
      text: "إذا كان لديك سعر دون ضريبة فاضربه في 1 زائد النسبة: 1,000 كرونة مع ضريبة 25 بالمئة تصبح 1,000 × 1.25 = 1,250 كرونة. وإذا كان السعر شاملًا للضريبة فالضريبة = السعر الشامل × النسبة / (100 + النسبة). ومن هنا تأتي الحصص في الجدول:",
    },
    {
      type: "list",
      items: [
        "25 بالمئة: 25 / 125 = 20 بالمئة من السعر. فمن 125 كرونة تكون 125 × 20% = 25 كرونة ضريبة.",
        "12 بالمئة: 12 / 112 ≈ 10.71 بالمئة من السعر. فمن 112 كرونة تكون 112 × 12 / 112 = 12 كرونة ضريبة.",
        "6 بالمئة: 6 / 106 ≈ 5.66 بالمئة من السعر. فمن 106 كرونات تكون 106 × 6 / 106 = 6 كرونات ضريبة.",
      ],
    },
    {
      type: "paragraph",
      text: "الحصتان 10.71 و5.66 بالمئة مقرّبتان. استخدم الكسر مع المبالغ الكبيرة لتتجنب فروق التقريب.",
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: ضريبة القيمة المضافة على إيصال مقهى في ديسمبر 2026",
    },
    {
      type: "paragraph",
      text: "يبيع مقهى في اليوم نفسه وجبة غداء تؤكل في المكان بسعر 112 كرونة، وكعكة قرفة يأخذها الزبون معه بسعر 53 كرونة، وبيرة قوية مع الغداء بسعر 75 كرونة. وكل الأسعار شاملة للضريبة.",
    },
    {
      type: "table",
      caption: "ضريبة القيمة المضافة على ثلاث عمليات بيع في مقهى، ديسمبر 2026",
      head: ["البيع", "السعر الشامل", "النسبة", "الضريبة"],
      rows: [
        ["غداء داخل المقهى", "112 كرونة", "12%", "112 × 12 / 112 = 12 كرونة"],
        ["كعكة قرفة للأخذ", "53 كرونة", "6%", "53 × 6 / 106 = 3 كرونات"],
        ["بيرة قوية", "75 كرونة", "25%", "75 × 25 / 125 = 15 كرونة"],
        ["المجموع", "240 كرونة", "–", "12 + 3 + 15 = 30 كرونة"],
      ],
    },
    {
      type: "paragraph",
      text: "يصرّح المقهى بمبلغ 30 كرونة ضريبةَ مخرجات، وإيراده دون الضريبة 240 − 30 = 210 كرونات. ولو بيعت الكعكة في 31 مارس 2026 لكانت النسبة 12 بالمئة والضريبة 53 × 12 / 112 ≈ 5.68 كرونة. لذلك يحتاج نظام الصندوق و[مسك الدفاتر (bokföring)](service:bookkeeping) إلى النسبة الصحيحة لكل سلعة وتاريخ.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما المبيعات المعفاة من ضريبة القيمة المضافة؟",
    },
    {
      type: "paragraph",
      text: "بعض المبيعات معفاة من الضريبة (momsfri)، أي لا تُضاف إليها أي ضريبة على الإطلاق. وهذا يختلف عن النسبة المنخفضة. ومن الأمثلة التي تذكرها مصلحة الضرائب:",
    },
    {
      type: "list",
      items: [
        "البنوك والتمويل: الإقراض والاقتراض، وخدمات الدفع، وتداول العملات، وتداول الأسهم والأوراق المالية الأخرى.",
        "التأمين: بيع التأمين والوساطة فيه.",
        "العقارات: بيع العقار وتأجيره. أما تأجير مواقف السيارات فيخضع لنسبة 25 بالمئة.",
        "الصحة والرعاية: طب الأسنان والرعاية الاجتماعية. والخدمات الطبية قد تكون معفاة أو خاضعة للضريبة، أما خدمات التجميل والعافية مثلًا فنسبتها 25 بالمئة.",
        "التعليم الذي يمنح حق الحصول على الدعم الدراسي، وأجر الفنان عن أدائه أمام الجمهور.",
      ],
    },
    {
      type: "paragraph",
      text: "والتصدير حالة مختلفة. فإذا بعت سلعًا تُنقل إلى دولة خارج الاتحاد الأوروبي فلا تضيف ضريبة سويدية، لكنك تصرّح بالبيع مع ذلك في إقرار ضريبة القيمة المضافة (momsdeklaration)، في الحقل 36.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما القواعد للشركات التي لا تتجاوز مبيعاتها 120,000 كرونة؟",
    },
    {
      type: "paragraph",
      text: "منذ 1 يناير 2025 تُعفى الشركة التي مقرها في السويد من الضريبة إذا لم يتجاوز رقم أعمالها السنوي في السويد 120,000 كرونة دون الضريبة، ولم يتجاوز هذا المبلغ في أيٍّ من السنتين الميلاديتين السابقتين. وكان الحد سابقًا 80,000 كرونة. ويسري الإعفاء تلقائيًا عند استيفاء الشروط.",
    },
    {
      type: "list",
      items: [
        "لا تضيف الضريبة، لكن يجب أن تكتب على الفاتورة أن البيع معفى من الضريبة.",
        "لا يمكنك خصم ضريبة المدخلات (ingående moms) على مشترياتك.",
        "إذا تجاوز رقم الأعمال 120,000 كرونة فعليك إضافة الضريبة ابتداءً من عملية البيع التي تتخطى الحد، وتسجيل الشركة في ضريبة القيمة المضافة.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "ما الاحتساب العكسي للضريبة؟",
    },
    {
      type: "paragraph",
      text: "في [الاحتساب العكسي للضريبة (omvänd betalningsskyldighet)](term:omvand-betalningsskyldighet) يحسب المشتري لا البائع الضريبة ويصرّح بها. وأكثر الحالات شيوعًا أن تشتري شركة سويدية خدمات من دولة أخرى في الاتحاد الأوروبي: تصرّح بالضريبة السويدية على الشراء، وتخصمها ضريبةَ مدخلات إذا كان الشراء لنشاط خاضع للضريبة. ويكتب البائع على الفاتورة عبارة ”omvänd betalningsskyldighet“ ورقم تسجيلك الضريبي. أما الشركة التي تستفيد من إعفاء 120,000 كرونة وتشتري مثل هذه الخدمات فعليها التسجيل والتصريح بالضريبة، لكن لا يحق لها خصمها.",
    },
    {
      type: "paragraph",
      text: "يتناول هذا الدليل النسب فقط. أما عدد مرات تقديم [إقرار ضريبة القيمة المضافة](service:vat-reporting) ومواعيده ففي دليلنا عن [المواعيد الضريبية للشركات](article:sweden-business-tax-deadlines)، وكيف ترتبط الضريبة بمسك الدفاتر والحسابات الختامية (bokslut) ففي [دليل المحاسبة في السويد](article:accounting-in-sweden-guide).",
    },
    { type: "heading", level: 2, text: "كيف يمكننا المساعدة" },
    {
      type: "paragraph",
      text: "Economy Codes مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، له مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud) وعملاء في كل السويد. يمكننا مساعدتك في ضبط نسب الضريبة الصحيحة في نظام الصندوق وبرنامج المحاسبة، سواء Fortnox أو برنامجنا الخاص أو البرنامج الذي تستخدمه، وفي التصريح بالضريبة. [تواصل معنا](contact:vat-reporting) لنراجع النسب التي تنطبق على مبيعاتك.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
