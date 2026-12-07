import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "Kvitton, fakturor och andra verifikationer ska sparas till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades. Slutar räkenskapsåret 31 december 2026 ska underlagen sparas till och med 31 december 2033. Sedan 1 juli 2024 får papperskvittot slängas så snart det har digitaliserats på ett säkert sätt. Då är det den digitala kopian som sparas i sju år.",
    },
    { type: "heading", level: 2, text: "Hur länge ska kvitton sparas?" },
    {
      type: "paragraph",
      text: "Kvitton, fakturor, kontoutdrag och annan dokumentation som ingår i bokföringen kallas räkenskapsinformation. Enligt 7 kap. 2 § bokföringslagen ska den bevaras till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades. Den ska förvaras i ordnat skick och på ett betryggande sätt, på medier som är varaktiga och lätt åtkomliga, och huvudregeln är att den förvaras i Sverige. Tiden räknas från räkenskapsårets slut, inte från kvittots datum. Med kalenderår sparas ett kvitto från januari 2026 därför lika länge som ett från december 2026.",
    },
    {
      type: "heading",
      level: 2,
      text: "Får jag slänga papperskvittot när det är skannat?",
    },
    {
      type: "paragraph",
      text: "Ja, sedan 1 juli 2024. Tidigare krävde bokföringslagen att originalet sparades i tre år efter att det förts över till en annan form. Det kravet är borttaget. Nu får en pappershandling eller elektronisk handling förstöras så snart uppgifterna har förts över till en annan handling, om överföringen inte innebär risk för att informationen förändras eller försvinner. Enligt Skatteverket gäller regeln även material som digitaliserades före 1 juli 2024. Sjuårsfristen är oförändrad och gäller nu den digitala kopian. Bokföringsnämnden ger exempel på vad du bör kontrollera innan originalet slängs:",
    },
    {
      type: "list",
      items: [
        "Alla uppgifter på kvittot eller fakturan har kommit med i kopian.",
        "Bilden eller filen är läsbar och tydlig efter överföringen.",
        "Alla sidor har förts över.",
        "Går överföringen inte att säkra ska originalet sparas. Vissa original kan också behöva sparas av andra skäl, till exempel tullregler.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Vad ska en verifikation innehålla?",
    },
    {
      type: "paragraph",
      text: "Varje affärshändelse ska ha en verifikation, alltså det underlag som visar vad som har hänt. Typiska verifikationer är kund- och leverantörsfakturor, kvitton för inköp och utlägg, kontoutdrag och underlag för löner. Enligt 5 kap. 7 § bokföringslagen ska verifikationen innehålla:",
    },
    {
      type: "list",
      items: [
        "när verifikationen sammanställdes",
        "när affärshändelsen inträffade",
        "vad affärshändelsen avser",
        "vilket belopp den gäller",
        "vilken motpart den berör",
        "ett verifikationsnummer eller annat identifieringstecken, och vid behov en hänvisning till avtal eller andra handlingar som ligger bakom affärshändelsen och var de finns",
      ],
    },
    {
      type: "paragraph",
      text: "Enligt Bokföringsnämnden ska uppgifterna vara varaktiga och får inte raderas eller göras oläsliga. Ett kvitto på termopapper som bleknar bör därför digitaliseras tidigt.",
    },
    {
      type: "heading",
      level: 2,
      text: "När ska affärshändelserna bokföras?",
    },
    {
      type: "paragraph",
      text: "Kontanta in- och utbetalningar ska bokföras senast påföljande arbetsdag. Andra affärshändelser ska bokföras så snart det kan ske, och enligt Bokföringsnämndens allmänna råd senast 50 dagar efter utgången av den månad då de inträffade. Med en nettoomsättning som normalt är högst 3 miljoner kronor räcker det med 50 dagar efter kvartalets slut. Samma gräns gäller kontantmetoden, där fakturor bokförs först när de betalas. Vid räkenskapsårets slut ska ändå alla obetalda fordringar och skulder bokföras. Bokföringen behöver också vara klar i tid till [momsdeklarationen och de andra deklarationsdatumen](article:sweden-business-tax-deadlines).",
    },
    {
      type: "table",
      caption: "Regler för bokföring och arkivering 2026–2027",
      head: ["Regel", "Vad som gäller", "Lagrum"],
      rows: [
        [
          "Kontanta betalningar",
          "Bokförs senast påföljande arbetsdag",
          "5 kap. 2 § BFL",
        ],
        [
          "Andra affärshändelser",
          "Så snart det kan ske, senast 50 dagar efter månadens slut",
          "5 kap. 2 § BFL, BFNAR 2013:2 punkt 3.6",
        ],
        [
          "Nettoomsättning normalt högst 3 miljoner kronor",
          "Senast 50 dagar efter kvartalets slut",
          "BFNAR 2013:2 punkt 3.7",
        ],
        [
          "Högst 50 verifikationer, 250 affärshändelser och 1 miljon kronor i omsättning per år",
          "Senast 60 dagar efter räkenskapsårets slut",
          "BFNAR 2013:2 punkt 3.8",
        ],
        [
          "Kontantmetoden",
          "Nettoomsättning normalt högst 3 miljoner kronor, obetalda fakturor bokförs vid årets slut",
          "5 kap. 2 § BFL",
        ],
        [
          "Verifikationens innehåll",
          "Datum, vad det avser, belopp, motpart och verifikationsnummer",
          "5 kap. 7 § BFL",
        ],
        [
          "Arkivering",
          "Till och med sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades",
          "7 kap. 2 § BFL",
        ],
        [
          "Förstöra originalet efter digitalisering",
          "Tillåtet sedan 1 juli 2024 om överföringen inte riskerar att uppgifter ändras eller försvinner",
          "7 kap. 6 § BFL, SFS 2024:342",
        ],
        [
          "Bokföringsbrott",
          "Fängelse i högst två år, vid grovt brott sex månader till sex år",
          "11 kap. 5 § brottsbalken",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: när ska kvittot bokföras och hur länge sparas det?",
    },
    {
      type: "paragraph",
      text: "Ett aktiebolag med kalenderår som räkenskapsår har en nettoomsättning på 2,4 miljoner kronor. Det får ett kvitto daterat 10 januari 2027. Enligt månadsregeln ska kvittot vara bokfört senast 31 januari + 50 dagar = 22 mars 2027. Eftersom 2,4 miljoner kronor är högst 3 miljoner får bolaget i stället följa kvartalsregeln: 31 mars + 50 dagar = 20 maj 2027. Räkenskapsåret slutar 31 december 2027, så kvittot sparas till och med 2027 + 7 = 31 december 2034. Fotograferas kvittot i bokföringsprogrammet och bilden är komplett och läsbar får papperet slängas direkt, men bilden sparas till och med 2034. Ett bolag med räkenskapsår 1 maj 2026–30 april 2027 avslutar året under 2027 och sparar också till och med 31 december 2034.",
    },
    { type: "heading", level: 2, text: "Vad händer om underlag saknas?" },
    {
      type: "paragraph",
      text: "Den som uppsåtligen eller av oaktsamhet åsidosätter bokföringsskyldigheten så att verksamhetens förlopp, ekonomiska resultat eller ställning inte i huvudsak kan bedömas kan dömas för bokföringsbrott till fängelse i högst två år. Är brottet ringa blir straffet böter eller fängelse i högst sex månader, och är det grovt fängelse i lägst sex månader och högst sex år. För aktiebolag kan det också vara bokföringsbrott att inte upprätta årsredovisningen inom sex månader från räkenskapsårets slut.",
    },
    {
      type: "paragraph",
      text: "Saknas ett enstaka kvitto, be säljaren om en kopia. Går det inte upprättar företaget en egen verifikation med de uppgifter lagen kräver och sparar det som styrker köpet, till exempel kontoutdraget. Saknas underlag för många poster bör perioden gås igenom och [bokföringen rättas](service:bookkeeping-correction) innan nästa deklaration.",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur sparar man kvitton digitalt?",
    },
    {
      type: "paragraph",
      text: "De flesta småföretag fotograferar eller laddar upp kvitton direkt i bokföringsprogrammet, till exempel Fortnox, [vårt eget bokföringsprogram](page:/bokforingsprogram) eller det program de redan använder. Kontrollera att programmet sparar bilderna så att de går att läsa och ta fram i hela sjuårsperioden, även om du byter program. Gör en enkel rutin: kvittot fotograferas samma dag, kontrolleras mot bilden och kopplas till rätt verifikation.",
    },
    {
      type: "paragraph",
      text: "Economy Codes är en Srf-auktoriserad redovisningsbyrå som hjälper företag i hela Sverige med [löpande bokföring](service:bookkeeping), digital hantering av underlag och [stöd i Fortnox](service:fortnox-support). [Kontakta oss](contact:bookkeeping) om du vill gå igenom hur ditt företag sparar och bokför sina underlag.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "In Sweden, receipts, invoices and other vouchers must be kept until the end of the seventh year after the calendar year in which the financial year ended. If the financial year ends on 31 December 2026, keep the records until 31 December 2033. Since 1 July 2024 you may throw away a paper receipt once it has been digitised safely. The digital copy is then kept for seven years.",
    },
    {
      type: "heading",
      level: 2,
      text: "How long must you keep receipts in Sweden?",
    },
    {
      type: "paragraph",
      text: "Receipts, invoices, bank statements and other documents that form part of the books are called accounting information (räkenskapsinformation). Under chapter 7, section 2 of the Bookkeeping Act (bokföringslagen, BFL) it must be kept until the end of the seventh year after the calendar year in which the financial year ended. It must be stored in good order and securely, on media that are durable and easy to access, and the main rule is that it is kept in Sweden. The period runs from the end of the financial year, not from the date on the receipt. With a calendar financial year, a receipt from January 2026 is kept as long as one from December 2026.",
    },
    {
      type: "heading",
      level: 2,
      text: "Can you throw away the paper receipt once it is scanned?",
    },
    {
      type: "paragraph",
      text: "Yes, since 1 July 2024. The Bookkeeping Act used to require the original to be kept for three years after it had been transferred to another form. That rule is gone. A paper or electronic document may now be destroyed as soon as its information has been transferred to another document, provided the transfer carries no risk of the information being changed or lost. According to Skatteverket, the rule also covers material digitised before 1 July 2024. The seven-year period is unchanged and now applies to the digital copy. The Swedish Accounting Standards Board (Bokföringsnämnden, BFN) gives examples of what to check before the original goes:",
    },
    {
      type: "list",
      items: [
        "Every detail on the receipt or invoice was captured in the copy.",
        "The image or file is readable and clear after the transfer.",
        "All pages were transferred.",
        "If the transfer cannot be secured, keep the original. Some originals may also need keeping for other reasons, such as customs rules.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "What must a voucher (verifikation) contain?",
    },
    {
      type: "paragraph",
      text: "Every business transaction needs a voucher, the document that shows what happened. Typical vouchers are customer and supplier invoices, receipts for purchases and expenses, bank statements and payroll records. Under chapter 5, section 7 BFL, the voucher must state:",
    },
    {
      type: "list",
      items: [
        "when the voucher was compiled",
        "when the transaction took place",
        "what the transaction concerns",
        "the amount",
        "the counterparty",
        "a voucher number or other identifier and, where relevant, a reference to the contracts or other documents behind the transaction and where they are kept",
      ],
    },
    {
      type: "paragraph",
      text: "According to BFN the information must be durable and must not be erased or made unreadable. A thermal-paper receipt that fades should therefore be digitised early.",
    },
    {
      type: "heading",
      level: 2,
      text: "When must transactions be booked?",
    },
    {
      type: "paragraph",
      text: "Cash receipts and payments must be booked by the next working day. Other transactions must be booked as soon as possible, and under BFN's general guidance no later than 50 days after the end of the month in which they occurred. With net turnover normally at most SEK 3 million, 50 days after the end of the quarter is enough. The same limit applies to the cash method (kontantmetoden), where invoices are booked only when paid. At the end of the financial year, all unpaid receivables and payables must still be booked. The books also need to be ready in time for [the VAT return and the other filing dates](article:sweden-business-tax-deadlines).",
    },
    {
      type: "table",
      caption: "Bookkeeping and record-keeping rules in Sweden, 2026–2027",
      head: ["Rule", "What applies", "Legal basis"],
      rows: [
        ["Cash payments", "Booked by the next working day", "Ch. 5 s. 2 BFL"],
        [
          "Other transactions",
          "As soon as possible, at the latest 50 days after the end of the month",
          "Ch. 5 s. 2 BFL, BFNAR 2013:2 point 3.6",
        ],
        [
          "Net turnover normally at most SEK 3 million",
          "At the latest 50 days after the end of the quarter",
          "BFNAR 2013:2 point 3.7",
        ],
        [
          "At most 50 vouchers, 250 transactions and SEK 1 million in turnover a year",
          "At the latest 60 days after the end of the financial year",
          "BFNAR 2013:2 point 3.8",
        ],
        [
          "Cash method",
          "Net turnover normally at most SEK 3 million; unpaid invoices are booked at year end",
          "Ch. 5 s. 2 BFL",
        ],
        [
          "Voucher contents",
          "Dates, what it concerns, amount, counterparty and voucher number",
          "Ch. 5 s. 7 BFL",
        ],
        [
          "Retention",
          "Until the end of the seventh year after the calendar year in which the financial year ended",
          "Ch. 7 s. 2 BFL",
        ],
        [
          "Destroying the original after digitising",
          "Allowed since 1 July 2024 if the transfer carries no risk of information being changed or lost",
          "Ch. 7 s. 6 BFL, SFS 2024:342",
        ],
        [
          "Accounting offence (bokföringsbrott)",
          "Up to two years in prison; six months to six years if gross",
          "Ch. 11 s. 5 Penal Code (brottsbalken)",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Example: when must a receipt be booked and how long is it kept?",
    },
    {
      type: "paragraph",
      text: "A limited company with a calendar financial year has net turnover of SEK 2.4 million. It receives a receipt dated 10 January 2027. Under the monthly rule the receipt must be booked by 31 January + 50 days = 22 March 2027. Since SEK 2.4 million is at most SEK 3 million, the company may follow the quarterly rule instead: 31 March + 50 days = 20 May 2027. The financial year ends on 31 December 2027, so the receipt is kept until 2027 + 7 = 31 December 2034. If the receipt is photographed in the accounting software and the image is complete and readable, the paper may go straight away, but the image is kept until the end of 2034. A company whose financial year runs 1 May 2026 to 30 April 2027 closes its year in 2027 and also keeps records until 31 December 2034.",
    },
    {
      type: "heading",
      level: 2,
      text: "What happens if records are missing?",
    },
    {
      type: "paragraph",
      text: "Anyone who intentionally or negligently neglects the bookkeeping obligation, so that the course, result or position of the business cannot essentially be assessed, can be convicted of an accounting offence (bokföringsbrott) and sentenced to up to two years in prison. A minor offence carries a fine or up to six months, and a gross offence at least six months and at most six years. For a limited company, failing to prepare the annual report within six months of the financial year end can also be an accounting offence.",
    },
    {
      type: "paragraph",
      text: "If a single receipt is missing, ask the seller for a copy. If that is not possible, the company prepares its own voucher with the details the law requires and keeps what supports the purchase, such as the bank statement. If records are missing for many entries, go through the period and [correct the bookkeeping](service:bookkeeping-correction) before the next return.",
    },
    {
      type: "heading",
      level: 2,
      text: "How do you keep receipts digitally?",
    },
    {
      type: "paragraph",
      text: "Most small businesses photograph or upload receipts straight into their accounting software, such as Fortnox, [our own accounting program](page:/bokforingsprogram) or the program they already use. Check that the software stores the images so they can be read and retrieved for the whole seven years, even if you change programs. Keep a simple routine: photograph the receipt the same day, check it against the image and attach it to the right voucher.",
    },
    {
      type: "paragraph",
      text: "Economy Codes is an Srf-authorized accounting firm that helps businesses across Sweden with [ongoing bookkeeping](service:bookkeeping), digital handling of records and [Fortnox support](service:fortnox-support). [Contact us](contact:bookkeeping) if you want to go through how your business keeps and books its records.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "في السويد يجب الاحتفاظ بالإيصالات والفواتير وسائر المستندات المحاسبية (verifikation) حتى نهاية السنة السابعة بعد السنة الميلادية التي انتهت فيها السنة المالية. فإذا انتهت السنة المالية في 31 ديسمبر 2026 تُحفظ حتى 31 ديسمبر 2033. ومنذ 1 يوليو 2024 يجوز التخلص من الإيصال الورقي بعد رقمنته بطريقة آمنة، وتُحفظ النسخة الرقمية سبع سنوات.",
    },
    {
      type: "heading",
      level: 2,
      text: "كم سنة يجب الاحتفاظ بالإيصالات في السويد؟",
    },
    {
      type: "paragraph",
      text: "الإيصالات والفواتير وكشوف الحساب وغيرها من الوثائق التي تدخل في مسك الدفاتر (bokföring) تُسمى المعلومات المحاسبية (räkenskapsinformation). ووفق الفصل 7 المادة 2 من قانون المحاسبة (bokföringslagen) يجب حفظها حتى نهاية السنة السابعة بعد السنة الميلادية التي انتهت فيها السنة المالية (räkenskapsår). وتُحفظ بشكل منظم وآمن، على وسائط دائمة وسهلة الوصول، والقاعدة الأساسية أن تُحفظ في السويد. وتُحسب المدة من نهاية السنة المالية لا من تاريخ الإيصال، لذلك يُحفظ إيصال يناير 2026 المدة نفسها التي يُحفظ بها إيصال ديسمبر 2026 إذا كانت السنة المالية ميلادية.",
    },
    {
      type: "heading",
      level: 2,
      text: "هل يجوز رمي الإيصال الورقي بعد مسحه ضوئيًا؟",
    },
    {
      type: "paragraph",
      text: "نعم، منذ 1 يوليو 2024. كان القانون يشترط سابقًا حفظ الأصل ثلاث سنوات بعد نقله إلى شكل آخر، وقد أُلغي هذا الشرط. والآن يجوز إتلاف المستند الورقي أو الإلكتروني فور نقل معلوماته إلى مستند آخر، بشرط ألا يعرّض النقل المعلومات لخطر التغيير أو الضياع. وبحسب مصلحة الضرائب (Skatteverket) تسري القاعدة أيضًا على ما رُقمن قبل 1 يوليو 2024. ومدة السبع سنوات لم تتغير وتنطبق الآن على النسخة الرقمية. ويعطي مجلس المعايير المحاسبية (BFN) أمثلة على ما يجب التحقق منه قبل التخلص من الأصل:",
    },
    {
      type: "list",
      items: [
        "نُقلت كل بيانات الإيصال أو الفاتورة إلى النسخة.",
        "الصورة أو الملف مقروء وواضح بعد النقل.",
        "نُقلت كل الصفحات.",
        "إذا تعذّر تأمين النقل يجب حفظ الأصل. وقد يلزم حفظ بعض الأصول لأسباب أخرى، مثل قواعد الجمارك.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "ماذا يجب أن يتضمن المستند المحاسبي؟",
    },
    {
      type: "paragraph",
      text: "لكل معاملة تجارية مستند محاسبي يثبت ما حدث. ومن أمثلته فواتير العملاء والموردين، وإيصالات المشتريات والنفقات، وكشوف الحساب البنكي، ومستندات الرواتب. ووفق الفصل 5 المادة 7 من قانون المحاسبة يجب أن يتضمن المستند:",
    },
    {
      type: "list",
      items: [
        "تاريخ إعداد المستند",
        "تاريخ وقوع المعاملة",
        "موضوع المعاملة",
        "المبلغ",
        "الطرف الآخر في المعاملة",
        "رقم المستند أو علامة تعريف أخرى، وعند الحاجة إشارة إلى العقود أو الوثائق التي تستند إليها المعاملة ومكان حفظها",
      ],
    },
    {
      type: "paragraph",
      text: "ووفق مجلس المعايير المحاسبية يجب أن تكون البيانات دائمة، ولا يجوز محوها أو جعلها غير مقروءة. لذلك يُستحسن رقمنة الإيصال المطبوع على الورق الحراري مبكرًا لأنه يبهت مع الوقت.",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يجب تسجيل المعاملات في الدفاتر؟",
    },
    {
      type: "paragraph",
      text: "المقبوضات والمدفوعات النقدية تُسجَّل في موعد أقصاه يوم العمل التالي. والمعاملات الأخرى تُسجَّل في أقرب وقت ممكن، ووفق توصيات مجلس المعايير المحاسبية خلال 50 يومًا بعد نهاية الشهر الذي وقعت فيه. وإذا كان صافي المبيعات عادةً 3 ملايين كرونة أو أقل فتكفي 50 يومًا بعد نهاية الربع. والحد نفسه ينطبق على الطريقة النقدية (kontantmetoden)، حيث تُسجَّل الفواتير عند دفعها فقط، لكن يجب تسجيل كل المستحقات والديون غير المدفوعة في نهاية السنة المالية. ويجب أن تكون الدفاتر جاهزة في الوقت المناسب [لإقرار ضريبة القيمة المضافة وبقية المواعيد الضريبية](article:sweden-business-tax-deadlines).",
    },
    {
      type: "table",
      caption: "قواعد مسك الدفاتر وحفظ المستندات في السويد 2026–2027",
      head: ["القاعدة", "ما ينطبق", "المرجع القانوني"],
      rows: [
        [
          "المدفوعات النقدية",
          "تُسجَّل حتى يوم العمل التالي",
          "الفصل 5 المادة 2 من BFL",
        ],
        [
          "المعاملات الأخرى",
          "في أقرب وقت ممكن، وخلال 50 يومًا بعد نهاية الشهر كحد أقصى",
          "الفصل 5 المادة 2 من BFL، وBFNAR 2013:2 البند 3.6",
        ],
        [
          "صافي مبيعات عادةً 3 ملايين كرونة أو أقل",
          "خلال 50 يومًا بعد نهاية الربع",
          "BFNAR 2013:2 البند 3.7",
        ],
        [
          "50 مستندًا و250 معاملة ومليون كرونة مبيعات سنويًا كحد أقصى",
          "خلال 60 يومًا بعد نهاية السنة المالية",
          "BFNAR 2013:2 البند 3.8",
        ],
        [
          "الطريقة النقدية",
          "صافي مبيعات عادةً 3 ملايين كرونة أو أقل، وتُسجَّل الفواتير غير المدفوعة في نهاية السنة",
          "الفصل 5 المادة 2 من BFL",
        ],
        [
          "محتوى المستند المحاسبي",
          "التواريخ والموضوع والمبلغ والطرف الآخر ورقم المستند",
          "الفصل 5 المادة 7 من BFL",
        ],
        [
          "مدة الحفظ",
          "حتى نهاية السنة السابعة بعد السنة الميلادية التي انتهت فيها السنة المالية",
          "الفصل 7 المادة 2 من BFL",
        ],
        [
          "إتلاف الأصل بعد الرقمنة",
          "مسموح منذ 1 يوليو 2024 إذا لم يعرّض النقل المعلومات لخطر التغيير أو الضياع",
          "الفصل 7 المادة 6 من BFL، وSFS 2024:342",
        ],
        [
          "جريمة محاسبية (bokföringsbrott)",
          "السجن حتى سنتين، ومن ستة أشهر إلى ست سنوات في الحالات الجسيمة",
          "الفصل 11 المادة 5 من قانون العقوبات (brottsbalken)",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: متى يُسجَّل الإيصال وكم مدة حفظه؟",
    },
    {
      type: "paragraph",
      text: "شركة محدودة (aktiebolag, AB) سنتها المالية ميلادية وصافي مبيعاتها 2,4 مليون كرونة. وصلها إيصال بتاريخ 10 يناير 2027. وفق قاعدة الشهر يجب تسجيله حتى 31 يناير + 50 يومًا = 22 مارس 2027. ولأن 2,4 مليون كرونة لا تتجاوز 3 ملايين، يجوز للشركة اتباع قاعدة الربع: 31 مارس + 50 يومًا = 20 مايو 2027. تنتهي السنة المالية في 31 ديسمبر 2027، فيُحفظ الإيصال حتى 2027 + 7 = 31 ديسمبر 2034. وإذا صُوِّر الإيصال في برنامج المحاسبة وكانت الصورة كاملة ومقروءة فيجوز رمي الورقة فورًا، لكن الصورة تُحفظ حتى نهاية 2034. والشركة التي تمتد سنتها المالية من 1 مايو 2026 إلى 30 أبريل 2027 تُنهي سنتها في 2027، فتحفظ مستنداتها أيضًا حتى 31 ديسمبر 2034.",
    },
    {
      type: "heading",
      level: 2,
      text: "ماذا يحدث إذا كانت المستندات ناقصة؟",
    },
    {
      type: "paragraph",
      text: "من يُهمل التزام مسك الدفاتر عمدًا أو بإهمال، بحيث لا يمكن تقييم سير النشاط أو نتيجته أو وضعه المالي في جوهره، يمكن إدانته بجريمة محاسبية والحكم عليه بالسجن حتى سنتين. وفي الحالات البسيطة تكون العقوبة غرامة أو السجن حتى ستة أشهر، وفي الحالات الجسيمة السجن من ستة أشهر إلى ست سنوات. وبالنسبة للشركة المحدودة قد يُعد عدم إعداد التقرير السنوي (årsredovisning) خلال ستة أشهر من نهاية السنة المالية جريمة محاسبية أيضًا.",
    },
    {
      type: "paragraph",
      text: "إذا فُقد إيصال واحد فاطلب نسخة من البائع. وإذا تعذّر ذلك تُعدّ الشركة مستندًا محاسبيًا بنفسها يتضمن البيانات التي يشترطها القانون، وتحفظ ما يثبت الشراء مثل كشف الحساب البنكي. وإذا كانت المستندات ناقصة لقيود كثيرة فيُستحسن مراجعة الفترة و[تصحيح أخطاء المحاسبة](service:bookkeeping-correction) قبل الإقرار التالي.",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تحفظ الإيصالات رقميًا؟",
    },
    {
      type: "paragraph",
      text: "تصوّر معظم الشركات الصغيرة إيصالاتها أو ترفعها مباشرة إلى برنامج المحاسبة، مثل Fortnox أو [برنامج المحاسبة الخاص بنا](page:/bokforingsprogram) أو البرنامج الذي تستخدمه أصلًا. تأكد أن البرنامج يحفظ الصور بحيث يمكن قراءتها واسترجاعها طوال السنوات السبع، حتى لو غيّرت البرنامج. واتبع روتينًا بسيطًا: صوّر الإيصال في اليوم نفسه، وطابقه مع الصورة، واربطه بالمستند المحاسبي الصحيح.",
    },
    {
      type: "paragraph",
      text: "Economy Codes مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، يساعد الشركات في كل السويد في [مسك الدفاتر المستمر](service:bookkeeping) والتعامل الرقمي مع المستندات و[دعم Fortnox](service:fortnox-support). [تواصل معنا](contact:bookkeeping) إذا أردت مراجعة طريقة حفظ مستندات شركتك وتسجيلها.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
