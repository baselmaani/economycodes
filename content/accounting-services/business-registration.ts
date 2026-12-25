import type { Faq, Service } from "../types";
import { TAX_LEGAL_DISCLAIMER } from "../disclaimers";

export const businessRegistration: Service = {
  key: "business-registration",
  order: 4,
  slug: {
    sv: "foretagsregistrering",
    en: "company-registration",
    ar: "تسجيل-الشركات",
  },
  name: {
    sv: "Företagsregistrering",
    en: "Company registration",
    ar: "تسجيل الشركات",
  },
  summary: {
    sv: "Vi hjälper dig att starta företag i Sverige: välja bolagsform, starta aktiebolag, enskild firma eller handelsbolag, registrera företaget hos Bolagsverket och söka F-skatt, moms och arbetsgivarregistrering hos Skatteverket. Economy Codes AB är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud. Vi hjälper företagare i hela Sverige digitalt, på svenska, engelska och arabiska.",
    en: "We help with company registration in Sweden: choosing a company form, starting a limited company (aktiebolag), sole trader business or trading partnership, registering with Bolagsverket and applying for F-skatt, VAT and employer registration at Skatteverket. Economy Codes AB is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud, serving business owners across Sweden digitally in English, Swedish and Arabic.",
    ar: "نساعدك على فتح شركة في السويد خطوة بخطوة: نختار معك الشكل المناسب، ونسجّل شركتك المحدودة (aktiebolag, AB) أو شركتك الفردية (enskild firma) أو شركة التضامن، ثم نتقدّم بطلب شهادة الضريبة F (F-skatt) والتسجيل في ضريبة القيمة المضافة (moms) وكصاحب عمل. Economy Codes AB مكتب محاسبة معتمد من Srf، له مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud)، ويخدم العملاء في كل السويد رقميًا بالعربية والسويدية والإنجليزية.",
  },
  teaser: {
    sv: "Starta aktiebolag, enskild firma eller handelsbolag och registrera rätt hos Bolagsverket och Skatteverket.",
    en: "Start a limited company, sole trader business or partnership and register it correctly.",
    ar: "افتح شركتك في السويد وسجّلها بالشكل الصحيح لدى Bolagsverket وSkatteverket من اليوم الأول.",
  },
  whoItsFor: {
    sv: [
      "Dig som ska starta ditt första företag och vill välja rätt bolagsform",
      "Dig som har enskild firma och funderar på att starta aktiebolag",
      "Delägare som vill driva verksamhet tillsammans i ett handelsbolag",
      "Grundare som är nya i Sverige och vill ha hjälp på arabiska eller engelska",
    ],
    en: [
      "First-time founders who want to choose the right company form",
      "Sole traders thinking about moving to a limited company",
      "Partners who want to run a business together in a trading partnership",
      "Founders new to Sweden who prefer to work in English or Arabic",
    ],
    ar: [
      "من يفتح شركته الأولى ويريد اختيار الشكل المناسب",
      "أصحاب الشركات الفردية الذين يفكرون في الانتقال إلى شركة محدودة",
      "الشركاء الذين يريدون إدارة نشاط مشترك في شركة تضامن",
      "المؤسسون الجدد في السويد الذين يفضّلون التعامل بالعربية أو الإنجليزية",
    ],
  },
  whatsIncluded: {
    sv: [
      "Jämförelse av aktiebolag, enskild firma och handelsbolag utifrån din verksamhet",
      "Hjälp att ta fram uppgifterna till anmälan hos Bolagsverket: styrelse, firmatecknare och verksamhet",
      "Ansökan om F-skatt, momsregistrering och arbetsgivarregistrering hos Skatteverket",
      "Kontroll av reglerna om styrelsens bosättning och om delgivningsmottagare",
      "En plan för bokföring, moms och deklarationer från första dagen",
    ],
    en: [
      "A comparison of limited company, sole trader and trading partnership for your business",
      "Help preparing the details for Bolagsverket: board, signatories and business description",
      "The application for F-skatt, VAT registration and employer registration at Skatteverket",
      "A check of the board residence rules and the rules on a person authorised to receive service",
      "A plan for bookkeeping, VAT and tax returns from the first day",
    ],
    ar: [
      "مقارنة بين الشركة المحدودة والشركة الفردية وشركة التضامن حسب نشاطك",
      "تجهيز بيانات الطلب لهيئة تسجيل الشركات: مجلس الإدارة والمفوّضون بالتوقيع ووصف النشاط",
      "طلب شهادة الضريبة F والتسجيل في ضريبة القيمة المضافة وكصاحب عمل لدى مصلحة الضرائب",
      "التحقق من شروط إقامة أعضاء مجلس الإدارة ومن قاعدة مستلم التبليغات الرسمية (delgivningsmottagare)",
      "خطة لمسك الدفاتر وضريبة القيمة المضافة والإقرارات من اليوم الأول",
    ],
  },
  process: {
    sv: [
      "Vi går igenom din affärsidé, dina delägare och dina planer",
      "Vi väljer bolagsform tillsammans och går igenom vad den innebär",
      "Vi förbereder anmälan till Bolagsverket, när den behövs, och du skriver under",
      "Vi ansöker om F-skatt, moms och arbetsgivarregistrering hos Skatteverket",
      "Vi lägger upp bokföringen så att företaget är redo när registreringen är klar",
    ],
    en: [
      "We go through your business idea, your co-owners and your plans",
      "We choose the company form together and explain what it involves",
      "We prepare the Bolagsverket application where one is needed, and you sign it",
      "We apply for F-skatt, VAT and employer registration at Skatteverket",
      "We set up the bookkeeping so the company is ready once it is registered",
    ],
    ar: [
      "نراجع معك فكرة مشروعك وشركاءك وخططك",
      "نختار معًا شكل الشركة ونشرح لك ما يترتب عليه",
      "نجهّز طلب التسجيل لدى هيئة تسجيل الشركات عند الحاجة، وأنت توقّعه",
      "نتقدّم بطلب شهادة الضريبة F والتسجيل في ضريبة القيمة المضافة وكصاحب عمل",
      "نجهّز مسك الدفاتر حتى تكون الشركة جاهزة فور اكتمال التسجيل",
    ],
  },
  whatToPrepare: {
    sv: [
      "Personnummer eller samordningsnummer för dig och övriga delägare",
      "En kort beskrivning av verksamheten och väntad omsättning det första året",
      "Förslag på företagsnamn, gärna med ett par alternativ",
      "Uppgifter om styrelse och suppleant om du startar aktiebolag",
      "Pengarna till aktiekapitalet, minst 25 000 kr, om du startar aktiebolag",
    ],
    en: [
      "Personal identity numbers (personnummer) or coordination numbers for you and any co-owners",
      "A short description of the business and expected turnover in the first year",
      "A proposed company name, ideally with a couple of alternatives",
      "Board members and a deputy if you are starting a limited company",
      "The share capital, at least SEK 25,000, if you are starting a limited company",
    ],
    ar: [
      "الرقم الشخصي (personnummer) أو رقم التنسيق (samordningsnummer) لك ولشركائك",
      "وصف قصير للنشاط والمبيعات المتوقعة في السنة الأولى",
      "اسم مقترح للشركة، ويفضَّل معه اسمان بديلان",
      "أسماء أعضاء مجلس الإدارة والعضو الاحتياطي إذا كانت شركة محدودة",
      "مبلغ رأس المال، 25 000 كرونة على الأقل، إذا كانت شركة محدودة",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Starta företag i Sverige: det här hjälper vi till med",
      },
      {
        type: "paragraph",
        text: "När du startar företag har du två myndigheter att göra med. Bolagsverket registrerar aktiebolag och handelsbolag, och enskilda firmor som väljer att registrera sig. Skatteverket godkänner F-skatt och registrerar företaget för moms och som arbetsgivare. Vi hjälper dig att välja bolagsform, ta fram uppgifterna till anmälan och lämna in den rätt, så att företaget kan fakturera och bokföra korrekt från början.",
      },
      {
        type: "paragraph",
        text: "Ordningen spelar roll. Ett aktiebolag eller handelsbolag måste vara registrerat hos Bolagsverket innan det kan söka F-skatt. En enskild firma kan börja direkt med en ansökan om F-skatt, eftersom ditt personnummer är företagets organisationsnummer.",
      },
      { type: "heading", level: 2, text: "Registrering och avgifter 2026" },
      {
        type: "table",
        caption:
          "Starta företag: registrering och avgifter som gäller 2026 (avgifterna gäller sedan 19 juni 2025)",
        head: ["Steg", "Aktiebolag", "Enskild firma", "Handelsbolag"],
        rows: [
          [
            "Registrering hos Bolagsverket",
            "Krävs",
            "Frivillig i de flesta fall",
            "Krävs för att få organisationsnummer",
          ],
          [
            "Avgift, e-tjänst / blankett",
            "2 400 kr / 2 700 kr",
            "1 800 kr / 2 100 kr",
            "1 800 kr / 2 100 kr",
          ],
          ["Aktiekapital", "Minst 25 000 kr", "Gäller inte", "Gäller inte"],
          [
            "F-skatt, moms och arbetsgivare hos Skatteverket",
            "Kostnadsfritt",
            "Kostnadsfritt",
            "Kostnadsfritt",
          ],
          [
            "Skatteverkets handläggning",
            "Upp till sex veckor",
            "Upp till sex veckor",
            "Upp till sex veckor",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Bolagsverkets avgifter är momsfria. Bolagsverket publicerar sin aktuella handläggningstid på sin webbplats och uppdaterar den varje måndag. Tiden räknas från den dag myndigheten har fått både dina uppgifter och din betalning. Skatteverket kan behöva mer än sex veckor om ansökan måste kompletteras.",
      },
      {
        type: "heading",
        level: 2,
        text: "Exempel: Samira startar aktiebolag",
      },
      {
        type: "paragraph",
        text: "Samira ska starta ett konsultföretag och väljer aktiebolag. Hon sätter in 25 000 kr i aktiekapital och registrerar bolaget i e-tjänsten på verksamt.se för 2 400 kr. Med pappersblanketten hade avgiften varit 2 700 kr, alltså 300 kr mer. Ansökan om F-skatt, moms och arbetsgivarregistrering kostar ingenting. Vid starten behöver hon 25 000 + 2 400 = 27 400 kr. Av det är 2 400 kr en avgift, medan 25 000 kr är bolagets eget kapital.",
      },
      {
        type: "paragraph",
        text: "Samira är ensam ledamot i styrelsen. När styrelsen har färre än tre ledamöter krävs minst en suppleant, så hon utser sin bror. Ett privat aktiebolag behöver ingen VD. Hade hon valt enskild firma i stället hade hon kunnat börja med en kostnadsfri F-skatteansökan, och betalat 1 800 kr till Bolagsverket bara om hon ville skydda företagsnamnet i länet.",
      },
      { type: "heading", level: 2, text: "Vad som skiljer bolagsformerna åt" },
      {
        type: "list",
        items: [
          "Aktiebolag: bolaget är en egen juridisk person med minst 25 000 kr i aktiekapital. Vinsten beskattas med 20,6 % bolagsskatt (2026). Varje år ska en årsredovisning in till Bolagsverket, senast sju månader efter räkenskapsårets slut.",
          "Enskild firma: ditt personnummer är organisationsnumret och överskottet deklareras i din egen inkomstdeklaration. Är du född 1959 eller senare och driver aktiv verksamhet betalar du normalt egenavgifter på 28,97 % (2026).",
          "Handelsbolag: ni driver verksamheten tillsammans som delägare. Bolaget registreras hos Bolagsverket för att få organisationsnummer och företagsnamn.",
        ],
      },
      {
        type: "paragraph",
        text: "Vilken form som passar beror på risk, förväntad vinst, om ni är flera och om du vill ta in fler ägare senare. Vi går igenom det med dig och kan ta fram en [budget och kalkyl](service:feasibility-budget) som visar hur siffrorna ser ut i varje form.",
      },
      {
        type: "heading",
        level: 2,
        text: "Vanliga misstag när man startar företag",
      },
      {
        type: "list",
        items: [
          "Att ta uppdrag innan F-skatten är godkänd. En kund som betalar ett aktiebolag utan F-skatt ska dra av 30 % skatt på arbetsersättningen.",
          "Att utse en styrelse som inte uppfyller bosättningskravet. Minst hälften av ledamöterna och hälften av suppleanterna ska vara bosatta inom EES, annars krävs dispens från Bolagsverket.",
          "Att glömma momsregistreringen eller arbetsgivarregistreringen när verksamheten växer. Båda görs hos Skatteverket och kostar ingenting.",
          "Att välja pappersblanketten av vana. E-tjänsten på verksamt.se är 300 kr billigare för aktiebolag, men du behöver svensk e-legitimation för att logga in.",
        ],
      },
      { type: "heading", level: 2, text: "Så arbetar vi med dig" },
      {
        type: "paragraph",
        text: "Vi har kontor i Trollhättan och Mellerud och tar emot underlag digitalt från hela Sverige. Du pratar med Hadi Al Maani, Srf-auktoriserad redovisningskonsult och lönekonsult, på svenska, engelska eller arabiska. När företaget är registrerat kan vi ta över den [löpande bokföringen](service:bookkeeping) i Fortnox, vårt systerbolags program [Boknova](boknova:software) eller det program du redan använder.",
      },
      {
        type: "paragraph",
        text: "Bor du utomlands eller ska du flytta till Sverige? Läs då om [att etablera företag i Sverige från utlandet](service:investment-establishment) och vår artikel om [att registrera aktiebolag som utländsk grundare](article:register-aktiebolag-sweden-foreigner). Väljer du mellan formerna, läs [enskild firma eller aktiebolag](article:sole-trader-or-aktiebolag), guiden om att [starta enskild firma](article:start-sole-trader-sweden) och om [F-skatt](article:f-skatt-sweden). Vill du komma igång, [kontakta oss om att starta företag](contact:business-registration).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Company registration in Sweden: what we help with",
      },
      {
        type: "paragraph",
        text: "Starting a company in Sweden means dealing with two authorities. Bolagsverket registers limited companies and trading partnerships, and sole traders who choose to register. Skatteverket approves F-skatt, the tax registration that lets you invoice as a business, and registers the company for VAT (moms) and as an employer. We help you choose the company form, prepare the details and file the application correctly, so the company can invoice and keep its books properly from the start.",
      },
      {
        type: "paragraph",
        text: "The order matters. A limited company or trading partnership must be registered with Bolagsverket before it can apply for F-skatt. A sole trader can start straight away with an F-skatt application, because your personal identity number (personnummer) is also the business's organisation number.",
      },
      { type: "heading", level: 2, text: "Registration and fees in 2026" },
      {
        type: "table",
        caption:
          "Starting a company: registration and fees in 2026 (fees in force since 19 June 2025)",
        head: [
          "Step",
          "Limited company (AB)",
          "Sole trader",
          "Trading partnership (HB)",
        ],
        rows: [
          [
            "Registration with Bolagsverket",
            "Required",
            "Voluntary in most cases",
            "Required to get an organisation number",
          ],
          [
            "Fee, e-service / paper form",
            "SEK 2,400 / SEK 2,700",
            "SEK 1,800 / SEK 2,100",
            "SEK 1,800 / SEK 2,100",
          ],
          [
            "Share capital",
            "At least SEK 25,000",
            "Not applicable",
            "Not applicable",
          ],
          [
            "F-skatt, VAT and employer registration at Skatteverket",
            "Free",
            "Free",
            "Free",
          ],
          [
            "Skatteverket's handling time",
            "Up to six weeks",
            "Up to six weeks",
            "Up to six weeks",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Bolagsverket's fees carry no VAT. Bolagsverket publishes its current handling time on its website and updates it every Monday; the time counts from the day it has both your details and your payment. Skatteverket may need more than six weeks if it asks you to add information.",
      },
      {
        type: "heading",
        level: 2,
        text: "Example: Samira starts a limited company",
      },
      {
        type: "paragraph",
        text: "Samira is starting a consultancy and chooses a limited company. She pays in SEK 25,000 of share capital and registers the company through the e-service on verksamt.se for SEK 2,400. The paper form would have cost SEK 2,700, so SEK 300 more. Applying for F-skatt, VAT and employer registration costs nothing. At the start she needs 25,000 + 2,400 = SEK 27,400. Of that, SEK 2,400 is a fee, while SEK 25,000 is the company's own equity.",
      },
      {
        type: "paragraph",
        text: "Samira is the only board member. A board with fewer than three members must have at least one deputy, so she appoints her brother. A private limited company does not need a managing director (VD). Had she chosen a sole trader business instead, she could have started with a free F-skatt application and paid SEK 1,800 to Bolagsverket only if she wanted to protect the business name in her county.",
      },
      {
        type: "heading",
        level: 2,
        text: "How the company forms differ",
      },
      {
        type: "list",
        items: [
          "Limited company (aktiebolag): the company is a separate legal person with at least SEK 25,000 in share capital. Its profit is taxed at 20.6% corporate tax (2026). Each year an annual report goes to Bolagsverket, no later than seven months after the end of the financial year.",
          "Sole trader (enskild firma): your personnummer is the organisation number and the profit goes into your own income tax return. If you were born in 1959 or later and run an active business, you normally pay self-employment contributions (egenavgifter) of 28.97% (2026).",
          "Trading partnership (handelsbolag): you run the business together as partners. The partnership is registered with Bolagsverket to get an organisation number and a business name.",
        ],
      },
      {
        type: "paragraph",
        text: "The right form depends on risk, expected profit, whether there are several of you and whether you want to bring in more owners later. We go through this with you and can prepare a [budget and calculation](service:feasibility-budget) that shows the numbers for each form.",
      },
      {
        type: "heading",
        level: 2,
        text: "Common mistakes when starting a company",
      },
      {
        type: "list",
        items: [
          "Taking on work before F-skatt is approved. A customer paying a limited company without F-skatt must withhold 30% tax on the payment for work.",
          "Appointing a board that does not meet the residence rule. At least half of the board members and half of the deputies must live in the EEA, or Bolagsverket must grant an exemption.",
          "Forgetting VAT or employer registration as the business grows. Both are done at Skatteverket and are free.",
          "Using the paper form out of habit. The e-service on verksamt.se is SEK 300 cheaper for a limited company, but you need a Swedish e-ID to log in.",
        ],
      },
      { type: "heading", level: 2, text: "How we work with you" },
      {
        type: "paragraph",
        text: "We have offices in Trollhättan and Mellerud and receive documents digitally from all over Sweden. You talk to Hadi Al Maani, an Srf-authorized accounting and payroll consultant, in English, Swedish or Arabic. Once the company is registered, we can take over the [ongoing bookkeeping](service:bookkeeping) in Fortnox, our sister company's software [Boknova](boknova:software) or the one you already use.",
      },
      {
        type: "paragraph",
        text: "Living abroad or moving to Sweden? Read about [starting a company in Sweden from abroad](service:investment-establishment) and our article on [registering a limited company as a foreign founder](article:register-aktiebolag-sweden-foreigner). Still choosing a form? Read [sole trader or limited company](article:sole-trader-or-aktiebolag), our guide to [starting a sole trader business](article:start-sole-trader-sweden) and the one on [F-tax](article:f-skatt-sweden). Ready to start? [Contact us about registering your company](contact:business-registration).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "فتح شركة في السويد: كيف نساعدك",
      },
      {
        type: "paragraph",
        text: "عندما تفتح شركة في السويد تتعامل مع جهتين. هيئة تسجيل الشركات (Bolagsverket) تسجّل الشركات المحدودة (aktiebolag, AB) وشركات التضامن (handelsbolag, HB)، وكذلك الشركات الفردية (enskild firma) التي تختار التسجيل. أما مصلحة الضرائب (Skatteverket) فتمنح شهادة الضريبة F (F-skatt)، وتسجّل الشركة في ضريبة القيمة المضافة (moms) وكصاحب عمل. نساعدك على اختيار شكل الشركة، وتجهيز البيانات، وتقديم الطلب بشكل صحيح، حتى تبدأ الفوترة ومسك الدفاتر بلا أخطاء.",
      },
      {
        type: "paragraph",
        text: "الترتيب مهم. الشركة المحدودة وشركة التضامن تُسجَّلان أولًا لدى هيئة تسجيل الشركات، ثم تطلبان شهادة الضريبة F. أما الشركة الفردية فتبدأ مباشرة بطلب الشهادة، لأن رقمك الشخصي (personnummer) هو نفسه الرقم التنظيمي (organisationsnummer) للشركة.",
      },
      { type: "heading", level: 2, text: "التسجيل والرسوم في 2026" },
      {
        type: "table",
        caption:
          "فتح شركة: التسجيل والرسوم المعمول بها في 2026 (الرسوم سارية منذ 19 يونيو 2025)",
        head: ["الخطوة", "شركة محدودة", "شركة فردية", "شركة تضامن"],
        rows: [
          [
            "التسجيل لدى هيئة تسجيل الشركات",
            "إلزامي",
            "اختياري في أغلب الحالات",
            "إلزامي للحصول على رقم تنظيمي",
          ],
          [
            "الرسوم: خدمة إلكترونية / نموذج ورقي",
            "2 400 / 2 700 كرونة",
            "1 800 / 2 100 كرونة",
            "1 800 / 2 100 كرونة",
          ],
          ["رأس المال", "25 000 كرونة على الأقل", "لا ينطبق", "لا ينطبق"],
          [
            "شهادة الضريبة F وضريبة القيمة المضافة وتسجيل صاحب العمل",
            "مجانًا",
            "مجانًا",
            "مجانًا",
          ],
          [
            "مدة المعالجة لدى مصلحة الضرائب",
            "حتى ستة أسابيع",
            "حتى ستة أسابيع",
            "حتى ستة أسابيع",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "لا تُضاف ضريبة القيمة المضافة إلى رسوم هيئة تسجيل الشركات. وتنشر الهيئة مدة المعالجة الحالية على موقعها وتحدّثها كل يوم اثنين، وتُحسب المدة من يوم استلامها بياناتك والدفعة معًا. وقد تحتاج مصلحة الضرائب إلى أكثر من ستة أسابيع إذا طلبت منك معلومات إضافية.",
      },
      {
        type: "heading",
        level: 2,
        text: "مثال: سميرة تفتح شركة محدودة",
      },
      {
        type: "paragraph",
        text: "تريد سميرة فتح شركة استشارات، واختارت الشركة المحدودة. أودعت 25 000 كرونة رأسمالًا، وسجّلت الشركة عبر الخدمة الإلكترونية في verksamt.se برسوم 2 400 كرونة. لو استخدمت النموذج الورقي لدفعت 2 700 كرونة، أي 300 كرونة أكثر. أما طلب شهادة الضريبة F والتسجيل في ضريبة القيمة المضافة وكصاحب عمل فمجاني. تحتاج سميرة عند البداية إلى 25 000 + 2 400 = 27 400 كرونة. منها 2 400 كرونة رسوم، و25 000 كرونة تبقى رأس مال للشركة نفسها.",
      },
      {
        type: "paragraph",
        text: "سميرة هي العضو الوحيد في مجلس الإدارة. وإذا كان المجلس أقل من ثلاثة أعضاء فلا بد من عضو احتياطي واحد على الأقل، فعيّنت أخاها. ولا تحتاج الشركة المحدودة الخاصة إلى مدير تنفيذي (VD). ولو اختارت الشركة الفردية لبدأت بطلب مجاني لشهادة الضريبة F، ولدفعت 1 800 كرونة لهيئة تسجيل الشركات فقط إذا أرادت حماية اسم شركتها في المقاطعة.",
      },
      { type: "heading", level: 2, text: "الفرق بين أشكال الشركات" },
      {
        type: "list",
        items: [
          "الشركة المحدودة: شخصية قانونية مستقلة برأس مال لا يقل عن 25 000 كرونة. تُفرض على أرباحها ضريبة الشركات بنسبة 20.6% (2026). وكل سنة يُقدَّم التقرير السنوي (årsredovisning) إلى هيئة تسجيل الشركات خلال سبعة أشهر من نهاية السنة المالية.",
          "الشركة الفردية: رقمك الشخصي هو الرقم التنظيمي، والربح يدخل في إقرارك الضريبي الشخصي. إذا كنت مولودًا في 1959 أو بعدها وتمارس نشاطًا فعليًا، تدفع عادةً اشتراكات اجتماعية ذاتية (egenavgifter) بنسبة 28.97% (2026).",
          "شركة التضامن: تديرون النشاط معًا كشركاء. وتُسجَّل الشركة لدى هيئة تسجيل الشركات للحصول على رقم تنظيمي واسم تجاري.",
        ],
      },
      {
        type: "paragraph",
        text: "الشكل المناسب يعتمد على المخاطرة والربح المتوقع وعدد الشركاء، وعلى رغبتك في إدخال مالكين جدد لاحقًا. نراجع ذلك معك، ويمكننا إعداد [ميزانية وحساب تقديري](service:feasibility-budget) يوضح الأرقام في كل شكل.",
      },
      { type: "heading", level: 2, text: "أخطاء شائعة عند فتح شركة" },
      {
        type: "list",
        items: [
          "قبول أعمال قبل الموافقة على شهادة الضريبة F. فالعميل الذي يدفع لشركة محدودة بلا شهادة F يقتطع 30% ضريبة من أجر العمل.",
          "اختيار مجلس إدارة لا يستوفي شرط الإقامة. يجب أن يقيم نصف الأعضاء على الأقل ونصف الأعضاء الاحتياطيين داخل المنطقة الاقتصادية الأوروبية (EES)، وإلا لزم الحصول على استثناء من هيئة تسجيل الشركات.",
          "نسيان التسجيل في ضريبة القيمة المضافة أو كصاحب عمل عندما يكبر النشاط. كلاهما يتم لدى مصلحة الضرائب ومجانًا.",
          "استخدام النموذج الورقي بحكم العادة. الخدمة الإلكترونية في verksamt.se أرخص بـ300 كرونة للشركة المحدودة، لكنها تتطلب هوية إلكترونية سويدية (e-legitimation).",
        ],
      },
      { type: "heading", level: 2, text: "كيف نعمل معك" },
      {
        type: "paragraph",
        text: "لدينا مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud)، ونستلم المستندات رقميًا من كل أنحاء السويد. تتحدث مباشرة مع هادي المعاني، مستشار المحاسبة المعتمد ومستشار الرواتب المعتمد من Srf، بالعربية أو السويدية أو الإنجليزية. وبعد تسجيل الشركة يمكننا تولّي [مسك الدفاتر (bokföring) بشكل مستمر](service:bookkeeping) في Fortnox أو برنامج [Boknova](boknova:software) من شركتنا الشقيقة أو البرنامج الذي تستخدمه حاليًا.",
      },
      {
        type: "paragraph",
        text: "هل تقيم خارج السويد أو تنوي الانتقال إليها؟ اقرأ عن [تأسيس شركة في السويد من الخارج](service:investment-establishment)، ومقالنا عن [تسجيل شركة محدودة كمؤسس أجنبي](article:register-aktiebolag-sweden-foreigner). وإذا كنت تقارن بين الأشكال، فاقرأ [شركة فردية أم شركة محدودة](article:sole-trader-or-aktiebolag)، ودليل [فتح شركة فردية](article:start-sole-trader-sweden)، ودليل [شهادة الضريبة F](article:f-skatt-sweden). وإذا كنت جاهزًا للبدء، [تواصل معنا بشأن فتح شركتك](contact:business-registration).",
      },
      { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-registration-time",
    "faq-registration-form",
    "faq-registration-cost",
    "faq-registration-sole-trader",
    "faq-registration-fskatt",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Bolagsverket: Starta aktiebolag",
      url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag",
    },
    {
      label: "Bolagsverket: Avgifter för aktiebolag",
      url: "https://bolagsverket.se/sjalvservice/avgifter/avgifterforaktiebolag.4358.html",
    },
    {
      label: "Bolagsverket: Registrera enskild näringsverksamhet eller inte",
      url: "https://bolagsverket.se/foretag/enskildnaringsverksamhet/startaenskildnaringsverksamhet/registreraenskildnaringsverksamhetellerinte.835.html",
    },
    {
      label: "Bolagsverket: Våra handläggningstider",
      url: "https://bolagsverket.se/omoss/varverksamhet/varservice/varahandlaggningstider.2081.html",
    },
    {
      label: "Skatteverket: För dig som vill starta företag",
      url: "https://www.skatteverket.se/foretag/drivaforetag/startaochregistrera/fordigsomvillstartaforetag.4.6e8a1495181dad540842251.html",
    },
  ],
};

export const businessRegistrationFaqs: Faq[] = [
  {
    id: "faq-registration-time",
    scope: { serviceKey: "business-registration" },
    question: {
      sv: "Hur lång tid tar det att starta och registrera ett företag?",
      en: "How long does company registration in Sweden take?",
      ar: "كم يستغرق فتح شركة في السويد وتسجيلها؟",
    },
    answer: {
      sv: "Skatteverket anger att registrering för F-skatt, moms och arbetsgivare kan ta upp till sex veckor, och längre om ansökan behöver kompletteras. För aktiebolag och handelsbolag kommer Bolagsverkets handläggning först. Bolagsverket publicerar sin aktuella handläggningstid på sin webbplats och uppdaterar den varje måndag. Det du själv kan påverka mest är att ansökan är komplett från början.",
      en: "Skatteverket says registration for F-skatt, VAT and as an employer can take up to six weeks, and longer if it needs more information. For limited companies and trading partnerships, Bolagsverket's handling comes first. Bolagsverket publishes its current handling time on its website and updates it every Monday. What you can influence most is sending a complete application from the start.",
      ar: "تقول مصلحة الضرائب (Skatteverket) إن التسجيل لشهادة الضريبة F وضريبة القيمة المضافة وكصاحب عمل قد يستغرق حتى ستة أسابيع، وأكثر إذا احتاج الطلب إلى استكمال. وفي الشركة المحدودة وشركة التضامن تأتي معالجة هيئة تسجيل الشركات (Bolagsverket) أولًا، وهي تنشر مدة المعالجة الحالية على موقعها وتحدّثها كل يوم اثنين. وأهم ما بيدك هو تقديم طلب مكتمل من البداية.",
    },
  },
  {
    id: "faq-registration-form",
    scope: { serviceKey: "business-registration" },
    question: {
      sv: "Ska jag starta aktiebolag eller enskild firma?",
      en: "Should I start a limited company or a sole trader business?",
      ar: "هل أفتح شركة محدودة أم شركة فردية؟",
    },
    answer: {
      sv: "Det beror på risk, förväntad vinst och dina planer. Ett aktiebolag kräver minst 25 000 kr i aktiekapital och 2 400 kr i registreringsavgift, och vinsten beskattas med 20,6 % bolagsskatt (2026). En enskild firma kan starta med en kostnadsfri F-skatteansökan, och överskottet beskattas hos dig med egenavgifter på 28,97 % (2026, född 1959 eller senare). Vi jämför formerna utifrån dina siffror.",
      en: "It depends on risk, expected profit and your plans. A limited company needs at least SEK 25,000 in share capital and a SEK 2,400 registration fee, and its profit is taxed at 20.6% corporate tax (2026). A sole trader business can start with a free F-skatt application, and the profit is taxed in your hands with self-employment contributions of 28.97% (2026, born 1959 or later). We compare both using your numbers.",
      ar: "يعتمد ذلك على المخاطرة والربح المتوقع وخططك. الشركة المحدودة تحتاج إلى رأس مال لا يقل عن 25 000 كرونة ورسوم تسجيل قدرها 2 400 كرونة، وتُفرض على أرباحها ضريبة شركات بنسبة 20.6% (2026). أما الشركة الفردية فتبدأ بطلب مجاني لشهادة الضريبة F، ويُضاف ربحها إلى دخلك مع اشتراكات ذاتية بنسبة 28.97% (2026، لمن وُلد في 1959 أو بعدها). نقارن بين الشكلين بأرقامك أنت.",
    },
  },
  {
    id: "faq-registration-cost",
    scope: { serviceKey: "business-registration" },
    question: {
      sv: "Vad kostar det att starta aktiebolag?",
      en: "What does it cost to register a limited company in Sweden?",
      ar: "كم تكلفة فتح شركة محدودة في السويد؟",
    },
    answer: {
      sv: "Bolagsverkets avgift för att registrera ett aktiebolag är 2 400 kr i e-tjänsten på verksamt.se och 2 700 kr på pappersblankett, utan moms. Bolaget behöver också minst 25 000 kr i aktiekapital, som är bolagets eget kapital och inte en avgift. Ansökan om F-skatt, moms och arbetsgivarregistrering hos Skatteverket är kostnadsfri. Avgifterna har gällt sedan 19 juni 2025.",
      en: "Bolagsverket charges SEK 2,400 to register a limited company through the e-service on verksamt.se and SEK 2,700 on the paper form, with no VAT. The company also needs at least SEK 25,000 in share capital, which is the company's own equity rather than a fee. Applying for F-skatt, VAT and employer registration at Skatteverket is free. These fees have applied since 19 June 2025.",
      ar: "رسوم تسجيل الشركة المحدودة لدى هيئة تسجيل الشركات 2 400 كرونة عبر الخدمة الإلكترونية في verksamt.se، و2 700 كرونة بالنموذج الورقي، دون ضريبة قيمة مضافة. وتحتاج الشركة أيضًا إلى رأس مال لا يقل عن 25 000 كرونة، وهو مال الشركة نفسها وليس رسومًا. أما طلب شهادة الضريبة F والتسجيل في ضريبة القيمة المضافة وكصاحب عمل فمجاني. وهذه الرسوم سارية منذ 19 يونيو 2025.",
    },
  },
  {
    id: "faq-registration-sole-trader",
    scope: { serviceKey: "business-registration" },
    question: {
      sv: "Måste en enskild firma registreras hos Bolagsverket?",
      en: "Does a sole trader business have to register with Bolagsverket?",
      ar: "هل يجب تسجيل الشركة الفردية لدى هيئة تسجيل الشركات؟",
    },
    answer: {
      sv: "Nej, i de flesta fall är det frivilligt. Registreringen skyddar företagsnamnet i länet och kostar 1 800 kr i e-tjänsten eller 2 100 kr på blankett. Den blir obligatorisk först om verksamheten under vart och ett av de två senaste räkenskapsåren har passerat två av tre gränser: fler än 50 anställda, mer än 40 miljoner kr i balansomslutning eller mer än 80 miljoner kr i nettoomsättning.",
      en: "No, in most cases it is voluntary. Registration protects the business name in your county and costs SEK 1,800 through the e-service or SEK 2,100 on paper. It only becomes mandatory if, in each of the last two financial years, the business has passed two of three limits: more than 50 employees, more than SEK 40 million in total assets, or more than SEK 80 million in net turnover.",
      ar: "لا، فهو اختياري في أغلب الحالات. يحمي التسجيل اسم شركتك في المقاطعة، ورسومه 1 800 كرونة عبر الخدمة الإلكترونية أو 2 100 كرونة بالنموذج الورقي. ولا يصبح إلزاميًا إلا إذا تجاوز النشاط في كل من آخر سنتين ماليتين حدّين من ثلاثة: أكثر من 50 موظفًا، أو أكثر من 40 مليون كرونة مجموع الميزانية، أو أكثر من 80 مليون كرونة صافي المبيعات.",
    },
  },
  {
    id: "faq-registration-fskatt",
    scope: { serviceKey: "business-registration" },
    question: {
      sv: "Hur ansöker jag om F-skatt när jag startar enskild firma?",
      en: "How do I apply for F-skatt when I start a business?",
      ar: "كيف أطلب شهادة الضريبة F عند فتح شركة؟",
    },
    answer: {
      sv: "Du ansöker i tjänsten för företagsregistrering på verksamt.se eller på blanketten Företagsregistrering (SKV 4620). Ansökan är kostnadsfri och kan kombineras med momsregistrering och arbetsgivarregistrering. Har du också en anställning söker du FA-skatt. Aktiebolag och handelsbolag måste först vara registrerade hos Bolagsverket. Skatteverket kan behöva upp till sex veckor för att hantera registreringen.",
      en: "You apply through the company registration service on verksamt.se or on the form Företagsregistrering (SKV 4620). The application is free and can be combined with VAT and employer registration. If you also have a job, you apply for FA-skatt instead. Limited companies and trading partnerships must first be registered with Bolagsverket. Skatteverket can take up to six weeks to handle the registration.",
      ar: "تقدّم الطلب عبر خدمة تسجيل الشركات في verksamt.se، أو بالنموذج الورقي Företagsregistrering (SKV 4620). الطلب مجاني، ويمكن أن يشمل معه التسجيل في ضريبة القيمة المضافة وكصاحب عمل. وإذا كنت موظفًا أيضًا فتطلب شهادة FA بدلًا منها. ويجب أن تكون الشركة المحدودة وشركة التضامن مسجّلتين أولًا لدى هيئة تسجيل الشركات. وقد تحتاج مصلحة الضرائب حتى ستة أسابيع لمعالجة الطلب.",
    },
  },
];
