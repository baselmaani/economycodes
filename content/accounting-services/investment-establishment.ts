import type { Faq, Service } from "../types";
import { INVESTMENT_DISCLAIMER } from "../disclaimers";

export const investmentEstablishment: Service = {
  key: "investment-establishment",
  order: 8,
  slug: {
    sv: "etablera-foretag-i-sverige",
    en: "start-a-company-in-sweden",
    ar: "تأسيس-شركة-في-السويد",
  },
  name: {
    sv: "Etablera företag i Sverige",
    en: "Establishing a business in Sweden from abroad",
    ar: "تأسيس شركة في السويد من الخارج",
  },
  summary: {
    sv: "Vi hjälper dig att etablera företag i Sverige från utlandet: välja bolagsform, uppfylla reglerna om styrelsens bosättning och delgivningsmottagare, registrera bolaget hos Bolagsverket och söka F-skatt hos Skatteverket. Det är inte en migrationstjänst och ger ingen garanti om uppehållstillstånd. Economy Codes AB är en Srf-auktoriserad redovisningsbyrå i Trollhättan och Mellerud som arbetar digitalt, på svenska, engelska och arabiska.",
    en: "We help you start a company in Sweden as a foreigner or from abroad: choosing the company form, meeting the board residence rules, registering with Bolagsverket and applying for F-skatt at Skatteverket. This is not a migration service and comes with no guarantee of a residence permit. Economy Codes AB is an Srf-authorized accounting firm in Trollhättan and Mellerud, working digitally in English, Swedish and Arabic.",
    ar: "نساعدك على تأسيس شركة في السويد من الخارج: اختيار شكل الشركة، واستيفاء شروط إقامة مجلس الإدارة، والتسجيل لدى هيئة تسجيل الشركات (Bolagsverket)، وطلب شهادة الضريبة F (F-skatt) من مصلحة الضرائب (Skatteverket). هذه ليست خدمة هجرة، ولا تضمن الحصول على تصريح إقامة. Economy Codes AB مكتب محاسبة معتمد من Srf في ترولهتان (Trollhättan) وميلرود (Mellerud)، ويعمل رقميًا بالعربية والسويدية والإنجليزية.",
  },
  teaser: {
    sv: "Starta svenskt företag från utlandet: bolagsform, styrelseregler, registrering och F-skatt.",
    en: "Start a Swedish company from abroad: company form, board rules, registration and F-skatt.",
    ar: "أسّس شركتك في السويد من الخارج: الشكل القانوني وقواعد المجلس والتسجيل وشهادة F.",
  },
  whoItsFor: {
    sv: [
      "Utländska grundare som vill starta aktiebolag i Sverige utan att bo här",
      "Utländska företag och investerare som vill äga ett svenskt bolag",
      "Dig som planerar att flytta till Sverige och driva eget företag",
      "Arabisktalande företagare som vill gå igenom reglerna på sitt eget språk",
    ],
    en: [
      "Foreign founders who want to start a Swedish limited company without living here",
      "Foreign companies and investors who want to own a Swedish company",
      "People planning to move to Sweden and run their own business",
      "Arabic-speaking entrepreneurs who want the rules explained in their own language",
    ],
    ar: [
      "المؤسسون الأجانب الذين يريدون فتح شركة محدودة في السويد دون الإقامة فيها",
      "الشركات والمستثمرون الأجانب الراغبون في امتلاك شركة سويدية",
      "من يخطط للانتقال إلى السويد وإدارة شركته الخاصة",
      "أصحاب الأعمال الناطقون بالعربية الذين يريدون فهم القواعد بلغتهم",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av bolagsform och ägarstruktur utifrån var ägare och styrelse bor",
      "Kontroll av styrelsens sammansättning mot bosättningskravet inom EES",
      "Förklaring av när bolaget behöver en delgivningsmottagare i Sverige",
      "Anmälan till Bolagsverket, på blankett om du saknar svensk e-legitimation",
      "Ansökan om F-skatt och moms hos Skatteverket med de intyg som krävs",
    ],
    en: [
      "A review of company form and ownership based on where owners and board live",
      "A check of the board against the EEA residence rule",
      "An explanation of when the company needs a person in Sweden to accept service",
      "The Bolagsverket application, on paper if you have no Swedish e-ID",
      "The F-skatt and VAT application at Skatteverket with the certificates required",
    ],
    ar: [
      "مراجعة شكل الشركة وهيكل الملكية حسب مكان إقامة المالكين وأعضاء المجلس",
      "التحقق من مطابقة مجلس الإدارة لشرط الإقامة في المنطقة الاقتصادية الأوروبية",
      "شرح متى تحتاج الشركة إلى مستلم للتبليغات الرسمية في السويد",
      "طلب التسجيل لدى هيئة تسجيل الشركات، ورقيًا إذا لم تكن لديك هوية إلكترونية سويدية",
      "طلب شهادة الضريبة F وضريبة القيمة المضافة مع الشهادات المطلوبة",
    ],
  },
  process: {
    sv: [
      "Vi går igenom din bakgrund, var ägare och styrelse bor och vad bolaget ska göra",
      "Vi föreslår bolagsform och en styrelse som uppfyller kraven",
      "Vi listar handlingarna som behövs, till exempel bestyrkta passkopior och skatteintyg",
      "Vi förbereder anmälan till Bolagsverket och ansökan till Skatteverket",
      "Vi tar hand om bokföring och deklarationer när verksamheten har startat",
    ],
    en: [
      "We go through your background, where owners and board live and what the company will do",
      "We propose a company form and a board that meets the requirements",
      "We list the documents needed, such as certified passport copies and tax certificates",
      "We prepare the Bolagsverket application and the Skatteverket application",
      "We handle bookkeeping and tax returns once the business is running",
    ],
    ar: [
      "نراجع خلفيتك، ومكان إقامة المالكين وأعضاء المجلس، ونشاط الشركة",
      "نقترح شكل الشركة ومجلس إدارة يستوفي الشروط",
      "نحدد المستندات المطلوبة، مثل نسخ الجوازات المصدّقة وشهادات الضرائب",
      "نجهّز طلب التسجيل لدى هيئة تسجيل الشركات والطلب لدى مصلحة الضرائب",
      "نتولّى مسك الدفاتر والإقرارات بعد أن يبدأ النشاط",
    ],
  },
  whatToPrepare: {
    sv: [
      "Pass eller nationellt id-kort för ägare och styrelseledamöter",
      "Uppgift om var varje ägare, ledamot och suppleant är bosatt",
      "Skatteintyg från länder där du bott eller drivit verksamhet de senaste två åren",
      "En beskrivning av verksamheten och en första budget",
      "Namn på en person i Sverige som kan bli delgivningsmottagare, om det behövs",
    ],
    en: [
      "Passport or national ID card for owners and board members",
      "Where each owner, board member and deputy lives",
      "Tax certificates from the countries where you lived or did business in the last two years",
      "A description of the business and a first budget",
      "A person in Sweden who can accept service on the company's behalf, if needed",
    ],
    ar: [
      "جواز السفر أو بطاقة الهوية الوطنية للمالكين وأعضاء المجلس",
      "مكان إقامة كل مالك وعضو وعضو احتياطي",
      "شهادات ضريبية من الدول التي أقمت أو عملت فيها خلال آخر سنتين",
      "وصف للنشاط وميزانية أولية",
      "شخص في السويد يمكن أن يكون مستلم التبليغات الرسمية عند الحاجة",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Etablera företag i Sverige från utlandet",
      },
      {
        type: "paragraph",
        text: "Du behöver inte bo i Sverige för att starta ett svenskt aktiebolag. Den som bildar bolaget, stiftaren, ska vara en fysisk person som är minst 18 år eller en juridisk person, till exempel ditt utländska bolag. Stiftaren får inte vara i konkurs, ha förvaltare eller ha näringsförbud. Kraven på bosättning gäller i stället styrelsen, VD och firmatecknare. Vi hjälper dig att sätta ihop en struktur som uppfyller reglerna och att registrera bolaget hos Bolagsverket och Skatteverket.",
      },
      {
        type: "paragraph",
        text: "Registreringen av ett företag och ett uppehållstillstånd är två skilda saker. Ett registrerat bolag ger ingen rätt att bo eller arbeta i Sverige. Det beslutet fattar Migrationsverket, och vi är inte en migrationstjänst.",
      },
      {
        type: "heading",
        level: 2,
        text: "Krav på bosättning i ett aktiebolag 2026",
      },
      {
        type: "table",
        caption:
          "Vem som måste bo var, och när en delgivningsmottagare krävs (gäller 2026)",
        head: ["Roll eller situation", "Vad som gäller"],
        rows: [
          ["Stiftare och aktieägare", "Inget krav på bosättning"],
          [
            "Styrelseledamöter och suppleanter",
            "Minst hälften av ledamöterna och minst hälften av suppleanterna ska vara bosatta inom EES",
          ],
          [
            "VD och vice VD",
            "Ska vara bosatta inom EES. Ett privat aktiebolag behöver ingen VD",
          ],
          ["Särskild firmatecknare", "Minst en ska vara bosatt inom EES"],
          [
            "Ingen behörig företrädare är folkbokförd i Sverige",
            "Styrelsen ska utse och anmäla en delgivningsmottagare: 1 000 kr i e-tjänsten, 1 200 kr på blankett",
          ],
          [
            "Dispens från kravet på bosättning inom EES",
            "Kan sökas hos Bolagsverket, bara på blankett: 1 000 kr",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "Delgivningsmottagaren tar emot myndigheternas handlingar för bolagets räkning. Personen ska vara minst 18 år, folkbokförd i Sverige med ett tiosiffrigt personnummer och får inte ha förvaltare. Bolagets revisor bör inte ha rollen. Från kravet på delgivningsmottagare ger Bolagsverket ingen dispens.",
      },
      {
        type: "heading",
        level: 2,
        text: "Exempel: Omar i Dubai startar aktiebolag",
      },
      {
        type: "paragraph",
        text: "Omar bor i Dubai och äger alla aktier i sitt nya bolag. Han sätter in 25 000 kr i aktiekapital. Han saknar svensk e-legitimation och registrerar därför på blankett för 2 700 kr i stället för 2 400 kr i e-tjänsten. Vid starten behöver han 25 000 + 2 700 = 27 700 kr. Bolagsverket vill ha bestyrkta passkopior för nyvalda personer som inte är folkbokförda i Sverige.",
      },
      {
        type: "paragraph",
        text: "Om Omar är ensam ledamot bor noll av en ledamot inom EES, vilket är mindre än hälften. I stället väljer han två ledamöter: sig själv och kusinen Lina, som är folkbokförd i Malmö. En av två är hälften, så kravet är uppfyllt. Styrelsen har färre än tre ledamöter och behöver därför en suppleant, som också ska bo inom EES. Eftersom Lina är folkbokförd i Sverige behövs ingen delgivningsmottagare. Läs mer i vår artikel om [att registrera aktiebolag som utländsk grundare](article:register-aktiebolag-sweden-foreigner).",
      },
      { type: "heading", level: 2, text: "F-skatt för utländska ägare" },
      {
        type: "paragraph",
        text: "När bolaget är registrerat söker det F-skatt och vid behov momsregistrering hos Skatteverket. För ett fåmansföretag vill Skatteverket se ägarstrukturen och att varje ägare med inflytande saknar skatteskulder. Vill du i stället driva enskild firma från utlandet registrerar du dig i Skatteverkets e-tjänst Registrera utländsk verksamhet i Sverige, som inte kräver svensk e-legitimation, eller på blankett SKV 4632. Skatteverket begär då:",
      },
      {
        type: "list",
        items: [
          "En färgkopia av pass eller nationellt id-kort.",
          "För medborgare i länder utanför EU: en handling som visar rätten att vistas i Sverige.",
          "För F-skatt: intyg från behöriga myndigheter om att du saknar obetalda skatter och avgifter i de länder där du bott eller drivit verksamhet de senaste två åren. Intygen får vara högst tre månader gamla.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Uppehållstillstånd som egen företagare: allmän information",
      },
      {
        type: "paragraph",
        text: "Är du medborgare i ett land utanför EU/EES och vill flytta hit för att driva ditt företag söker du uppehållstillstånd hos Migrationsverket. Migrationsverket kräver bland annat minst 200 000 kr på ett bankkonto i ditt namn, plus 100 000 kr för medföljande make eller maka och 50 000 kr per medföljande barn, och egna pengar för att driva verksamheten. Du ska äga minst 51 % av företaget, ha branscherfarenhet, kunna svenska eller engelska och visa en trovärdig budget. Avgiften är 2 000 kr.",
      },
      {
        type: "paragraph",
        text: "En sökande med make och två barn behöver alltså visa 200 000 + 100 000 + 2 × 50 000 = 400 000 kr för försörjningen, utöver kapitalet till företaget. Vi kan ta fram [affärsplan och budget](service:feasibility-budget), men vi ansöker inte om tillstånd åt dig och beslutet är alltid Migrationsverkets. Läs också vår artikel om [att starta företag utan uppehållstillstånd](article:start-business-sweden-without-residence-permit).",
      },
      { type: "heading", level: 2, text: "Vanliga misstag" },
      {
        type: "list",
        items: [
          "Att tro att ett registrerat bolag ger rätt att bo i Sverige.",
          "Att utse en styrelse där alla bor utanför EES utan att söka dispens.",
          "Att glömma delgivningsmottagaren när ingen företrädare är folkbokförd i Sverige.",
          "Att skicka F-skatteansökan utan skatteintyg från hemlandet, eller med intyg som är äldre än tre månader.",
        ],
      },
      { type: "heading", level: 2, text: "Så arbetar vi med dig" },
      {
        type: "paragraph",
        text: "Vi arbetar digitalt, så du kan anlita oss var du än bor. Du pratar med Hadi Al Maani, Srf-auktoriserad redovisningskonsult, på svenska, engelska eller arabiska, och vi har kontor i Trollhättan och Mellerud. Läs mer om [att starta och registrera företag](service:business-registration) eller [kontakta oss om din etablering](contact:investment-establishment).",
      },
      { type: "disclaimer", text: INVESTMENT_DISCLAIMER.sv },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "Starting a company in Sweden as a foreigner",
      },
      {
        type: "paragraph",
        text: "You do not have to live in Sweden to start a Swedish limited company (aktiebolag). The founder must be a natural person aged at least 18 or a legal person, such as your company abroad, and must not be bankrupt, under guardianship or banned from trading. The residence rules apply to the board, the managing director (VD) and signatories instead. We help you set up a structure that meets the rules and register the company with Bolagsverket and Skatteverket.",
      },
      {
        type: "paragraph",
        text: "Registering a company and holding a residence permit are two separate things. A registered company gives no right to live or work in Sweden. That decision is made by Migrationsverket, and we are not a migration service.",
      },
      {
        type: "heading",
        level: 2,
        text: "Residence rules for a limited company in 2026",
      },
      {
        type: "table",
        caption:
          "Who must live where, and when a person to accept service is required (2026)",
        head: ["Role or situation", "What applies"],
        rows: [
          ["Founders and shareholders", "No residence requirement"],
          [
            "Board members and deputies",
            "At least half of the members and at least half of the deputies must live in the EEA",
          ],
          [
            "Managing director (VD) and deputy VD",
            "Must live in the EEA. A private limited company does not need a VD",
          ],
          ["Special signatory", "At least one must live in the EEA"],
          [
            "No authorised representative is registered as living in Sweden (folkbokförd)",
            "The board must appoint and register a delgivningsmottagare: SEK 1,000 via the e-service, SEK 1,200 on paper",
          ],
          [
            "Exemption from the EEA residence rule",
            "Can be requested from Bolagsverket, on paper only: SEK 1,000",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "The delgivningsmottagare accepts official documents on the company's behalf. The person must be at least 18, registered in the Swedish population register with a ten-digit personnummer, and not under guardianship. The company's auditor should not take the role. Bolagsverket grants no exemption from this requirement.",
      },
      {
        type: "heading",
        level: 2,
        text: "Example: Omar in Dubai starts a limited company",
      },
      {
        type: "paragraph",
        text: "Omar lives in Dubai and owns all the shares in his new company. He pays in SEK 25,000 of share capital. He has no Swedish e-ID, so he registers on paper for SEK 2,700 instead of SEK 2,400 through the e-service. At the start he needs 25,000 + 2,700 = SEK 27,700. Bolagsverket asks for certified passport copies for newly appointed people who are not registered in Sweden.",
      },
      {
        type: "paragraph",
        text: "If Omar is the only board member, zero of one member lives in the EEA, which is less than half. So he appoints two members: himself and his cousin Lina, who is registered in Malmö. One of two is half, so the rule is met. With fewer than three members the board needs a deputy, who must also live in the EEA. Because Lina is registered in Sweden, no delgivningsmottagare is needed. Read more in our article on [registering a limited company as a foreign founder](article:register-aktiebolag-sweden-foreigner).",
      },
      { type: "heading", level: 2, text: "F-skatt for foreign owners" },
      {
        type: "paragraph",
        text: "Once registered, the company applies for F-skatt and, where needed, VAT registration at Skatteverket. For a closely held company (fåmansföretag), Skatteverket wants to see the ownership structure and that each owner with influence has no tax debts. If you would rather run a sole trader business from abroad, you register through Skatteverket's e-service for foreign businesses, which needs no Swedish e-ID, or on form SKV 4632. Skatteverket then asks for:",
      },
      {
        type: "list",
        items: [
          "A colour copy of your passport or national ID card.",
          "For citizens of countries outside the EU: a document showing your right to stay in Sweden.",
          "For F-skatt: certificates from the competent authorities showing no unpaid taxes or fees in every country where you lived or did business in the last two years, no more than three months old.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "Residence permits for the self-employed: general information",
      },
      {
        type: "paragraph",
        text: "If you are a citizen of a country outside the EU/EEA and want to move here to run your business, you apply for a residence permit at Migrationsverket. Its requirements include at least SEK 200,000 in a bank account in your name, plus SEK 100,000 for an accompanying spouse and SEK 50,000 per accompanying child, and your own money to run the business. You must own at least 51% of the company, have industry experience, speak Swedish or English and show a credible budget. The fee is SEK 2,000.",
      },
      {
        type: "paragraph",
        text: "An applicant with a spouse and two children therefore needs to show 200,000 + 100,000 + 2 × 50,000 = SEK 400,000 for living costs, on top of the capital for the business. We can prepare a [business plan and budget](service:feasibility-budget), but we do not apply for permits on your behalf, and the decision is always Migrationsverket's. See also our article on [starting a business without a residence permit](article:start-business-sweden-without-residence-permit).",
      },
      { type: "heading", level: 2, text: "Common mistakes" },
      {
        type: "list",
        items: [
          "Assuming a registered company gives the right to live in Sweden.",
          "Appointing a board where everyone lives outside the EEA without applying for an exemption.",
          "Forgetting the delgivningsmottagare when no representative is registered as living in Sweden.",
          "Sending the F-skatt application without tax certificates from your home country, or with certificates older than three months.",
        ],
      },
      { type: "heading", level: 2, text: "How we work with you" },
      {
        type: "paragraph",
        text: "We work digitally, so you can use us wherever you live. You talk to Hadi Al Maani, an Srf-authorized accounting consultant, in English, Swedish or Arabic, and we have offices in Trollhättan and Mellerud. Read more about [starting and registering a company](service:business-registration) or [contact us about your establishment](contact:investment-establishment).",
      },
      { type: "disclaimer", text: INVESTMENT_DISCLAIMER.en },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "تأسيس شركة في السويد من الخارج",
      },
      {
        type: "paragraph",
        text: "لا يلزم أن تقيم في السويد لتؤسس شركة محدودة (aktiebolag, AB) سويدية. المؤسس يمكن أن يكون شخصًا طبيعيًا عمره 18 سنة على الأقل، أو شخصًا اعتباريًا مثل شركتك في الخارج، بشرط ألا يكون مفلسًا أو تحت الوصاية أو ممنوعًا من ممارسة التجارة. أما شروط الإقامة فتخص مجلس الإدارة والمدير التنفيذي (VD) والمفوّضين بالتوقيع. نساعدك على بناء هيكل يستوفي القواعد، وعلى تسجيل الشركة لدى هيئة تسجيل الشركات (Bolagsverket) ومصلحة الضرائب (Skatteverket).",
      },
      {
        type: "paragraph",
        text: "تسجيل الشركة شيء، وتصريح الإقامة شيء آخر. الشركة المسجّلة لا تمنحك حق الإقامة أو العمل في السويد. هذا القرار تتخذه مصلحة الهجرة (Migrationsverket)، ونحن لسنا خدمة هجرة.",
      },
      {
        type: "heading",
        level: 2,
        text: "شروط الإقامة في الشركة المحدودة 2026",
      },
      {
        type: "table",
        caption: "من يجب أن يقيم أين، ومتى يلزم مستلم للتبليغات الرسمية (2026)",
        head: ["الدور أو الحالة", "القاعدة المطبّقة"],
        rows: [
          ["المؤسسون والمساهمون", "لا يوجد شرط إقامة"],
          [
            "أعضاء مجلس الإدارة والأعضاء الاحتياطيون",
            "نصف الأعضاء على الأقل ونصف الاحتياطيين على الأقل يقيمون في المنطقة الاقتصادية الأوروبية (EES)",
          ],
          [
            "المدير التنفيذي ونائبه",
            "يقيمان في المنطقة الاقتصادية الأوروبية. والشركة المحدودة الخاصة لا تحتاج إلى مدير تنفيذي",
          ],
          ["المفوّض الخاص بالتوقيع", "واحد على الأقل يقيم في المنطقة"],
          [
            "لا يوجد ممثل مخوّل مسجّل الإقامة في السويد (folkbokförd)",
            "يعيّن المجلس مستلمًا للتبليغات الرسمية (delgivningsmottagare) ويسجّله: 1 000 كرونة إلكترونيًا، 1 200 كرونة ورقيًا",
          ],
          [
            "استثناء من شرط الإقامة في المنطقة",
            "يُطلب من هيئة تسجيل الشركات ورقيًا فقط: 1 000 كرونة",
          ],
        ],
      },
      {
        type: "paragraph",
        text: "مستلم التبليغات يستلم المراسلات الرسمية نيابة عن الشركة. ويجب أن يكون عمره 18 سنة على الأقل، ومسجّل الإقامة في السويد برقم شخصي (personnummer) من عشرة أرقام، وألا يكون تحت الوصاية. ولا يُستحسن أن يكون مدقق حسابات (revisor) الشركة. ولا تمنح هيئة تسجيل الشركات أي استثناء من هذا الشرط.",
      },
      {
        type: "heading",
        level: 2,
        text: "مثال: عمر في دبي يؤسس شركة محدودة",
      },
      {
        type: "paragraph",
        text: "يقيم عمر في دبي ويملك كل أسهم شركته الجديدة. أودع 25 000 كرونة رأسمالًا. وليس لديه هوية إلكترونية سويدية، فسجّل بالنموذج الورقي بـ2 700 كرونة بدلًا من 2 400 كرونة عبر الخدمة الإلكترونية. يحتاج عند البداية إلى 25 000 + 2 700 = 27 700 كرونة. وتطلب هيئة تسجيل الشركات نسخًا مصدّقة من جوازات الأعضاء الجدد غير المسجّلين في السويد.",
      },
      {
        type: "paragraph",
        text: "لو كان عمر العضو الوحيد في المجلس، فصفر من عضو واحد يقيم في المنطقة، وهذا أقل من النصف. لذلك عيّن عضوين: نفسه وابنة عمه لينا المسجّلة في مالمو. واحد من اثنين يساوي النصف، فالشرط مستوفى. ولأن المجلس أقل من ثلاثة أعضاء فيحتاج إلى عضو احتياطي يقيم أيضًا في المنطقة. وبما أن لينا مسجّلة في السويد فلا حاجة إلى مستلم للتبليغات. اقرأ المزيد في مقالنا عن [تسجيل شركة محدودة كمؤسس أجنبي](article:register-aktiebolag-sweden-foreigner).",
      },
      {
        type: "heading",
        level: 2,
        text: "شهادة الضريبة F للمالكين الأجانب",
      },
      {
        type: "paragraph",
        text: "بعد التسجيل تطلب الشركة شهادة الضريبة F، والتسجيل في ضريبة القيمة المضافة (moms) عند الحاجة. وفي الشركة ذات الملكية المحدودة (fåmansföretag) تطلب مصلحة الضرائب بيان هيكل الملكية وإثبات أن كل مالك مؤثر ليس عليه ديون ضريبية. وإذا أردت إدارة شركة فردية (enskild firma) من الخارج، فتسجّل عبر خدمة مصلحة الضرائب لتسجيل النشاط الأجنبي في السويد، ولا تحتاج فيها إلى هوية إلكترونية سويدية، أو بالنموذج SKV 4632. وتطلب المصلحة حينها:",
      },
      {
        type: "list",
        items: [
          "نسخة ملوّنة من جواز السفر أو بطاقة الهوية الوطنية.",
          "لمواطني الدول خارج الاتحاد الأوروبي: مستند يثبت حقك في البقاء في السويد.",
          "لشهادة الضريبة F: شهادات من الجهات المختصة تثبت عدم وجود ضرائب أو رسوم غير مدفوعة في كل دولة أقمت أو عملت فيها خلال آخر سنتين، ولا يزيد عمرها على ثلاثة أشهر.",
        ],
      },
      {
        type: "heading",
        level: 2,
        text: "تصريح الإقامة لأصحاب الأعمال: معلومات عامة",
      },
      {
        type: "paragraph",
        text: "إذا كنت من دولة خارج الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية وتريد الانتقال لإدارة شركتك، فتقدّم بطلب تصريح إقامة إلى مصلحة الهجرة. ومن شروطها: 200 000 كرونة على الأقل في حساب بنكي باسمك، و100 000 كرونة للزوج أو الزوجة المرافقة، و50 000 كرونة لكل طفل مرافق، إضافة إلى مال خاص لتشغيل النشاط. ويجب أن تملك 51% على الأقل من الشركة، وأن تكون لديك خبرة في المجال، وأن تتحدث السويدية أو الإنجليزية، وأن تقدّم ميزانية مقنعة. ورسوم الطلب 2 000 كرونة.",
      },
      {
        type: "paragraph",
        text: "فمتقدّم معه زوجته وطفلان يحتاج إلى إثبات 200 000 + 100 000 + 2 × 50 000 = 400 000 كرونة للمعيشة، فوق رأس مال الشركة. يمكننا إعداد [خطة العمل والميزانية](service:feasibility-budget)، لكننا لا نقدّم طلبات الإقامة نيابة عنك، والقرار دائمًا لمصلحة الهجرة. واقرأ أيضًا مقالنا عن [تأسيس شركة دون تصريح إقامة](article:start-business-sweden-without-residence-permit).",
      },
      { type: "heading", level: 2, text: "أخطاء شائعة" },
      {
        type: "list",
        items: [
          "الظن أن الشركة المسجّلة تمنح حق الإقامة في السويد.",
          "تعيين مجلس يقيم كل أعضائه خارج المنطقة الاقتصادية الأوروبية دون طلب استثناء.",
          "نسيان مستلم التبليغات حين لا يكون أي ممثل مسجّلًا في السويد.",
          "إرسال طلب شهادة الضريبة F دون شهادات ضريبية من بلدك، أو بشهادات عمرها أكثر من ثلاثة أشهر.",
        ],
      },
      { type: "heading", level: 2, text: "كيف نعمل معك" },
      {
        type: "paragraph",
        text: "نعمل رقميًا، فيمكنك التعامل معنا أينما كنت. تتحدث مباشرة مع هادي المعاني، مستشار المحاسبة المعتمد من Srf، بالعربية أو السويدية أو الإنجليزية، ولدينا مكتبان في ترولهتان وميلرود. اقرأ المزيد عن [فتح شركة وتسجيلها في السويد](service:business-registration)، أو [تواصل معنا بشأن تأسيس شركتك](contact:investment-establishment).",
      },
      { type: "disclaimer", text: INVESTMENT_DISCLAIMER.ar },
    ],
  },
  faqIds: [
    "faq-investment-guarantee",
    "faq-investment-scope",
    "faq-investment-residence",
    "faq-investment-fskatt",
    "faq-investment-capital",
  ],
  lastReviewed: "2026-12-07",
  sources: [
    {
      label: "Bolagsverket: Krav på bosättning för styrelsen i ett aktiebolag",
      url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag/styrelseochverkstallandedirektoriaktiebolag/kravpabosattningforstyrelseniettaktiebolag.509.html",
    },
    {
      label: "Bolagsverket: Delgivningsmottagare",
      url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag/styrelseochverkstallandedirektoriaktiebolag/delgivningsmottagare.517.html",
    },
    {
      label: "Bolagsverket: Starta aktiebolag",
      url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag",
    },
    {
      label: "Skatteverket: Registrera verksamhet (utländska företag)",
      url: "https://www.skatteverket.se/foretag/internationellt/utlandskaforetagisverige/registreraverksamhet.4.569165a01749e7ae7893042.html",
    },
    {
      label: "Migrationsverket: Egen företagare",
      url: "https://www.migrationsverket.se/du-vill-ansoka/arbeta/anstalld-eller-egen-foretagare/egen-foretagare.html",
    },
  ],
};

export const investmentEstablishmentFaqs: Faq[] = [
  {
    id: "faq-investment-guarantee",
    scope: { serviceKey: "investment-establishment" },
    question: {
      sv: "Får jag uppehållstillstånd om jag startar företag i Sverige?",
      en: "Will starting a company in Sweden give me a residence permit?",
      ar: "هل أحصل على تصريح إقامة إذا أسست شركة في السويد؟",
    },
    answer: {
      sv: "Nej, inte automatiskt. Att registrera ett företag hos Bolagsverket och Skatteverket är en separat process och ger ingen rätt att bo eller arbeta i Sverige. Uppehållstillstånd som egen företagare prövas av Migrationsverket, som bland annat kräver att du äger minst 51 % av företaget. Vi är inte en migrationstjänst och kan inte garantera något tillstånd.",
      en: "No, not automatically. Registering a company with Bolagsverket and Skatteverket is a separate process and gives no right to live or work in Sweden. A residence permit for the self-employed is decided by Migrationsverket, which among other things requires you to own at least 51% of the company. We are not a migration service and cannot guarantee any permit.",
      ar: "لا، ليس تلقائيًا. تسجيل الشركة لدى هيئة تسجيل الشركات ومصلحة الضرائب إجراء منفصل، ولا يمنحك حق الإقامة أو العمل في السويد. أما تصريح الإقامة لأصحاب الأعمال فتبتّ فيه مصلحة الهجرة (Migrationsverket)، ومن شروطها أن تملك 51% على الأقل من الشركة. نحن لسنا خدمة هجرة، ولا يمكننا ضمان أي تصريح.",
    },
  },
  {
    id: "faq-investment-scope",
    scope: { serviceKey: "investment-establishment" },
    question: {
      sv: "Vad ingår i er hjälp att etablera företag i Sverige från utlandet?",
      en: "What does your help with starting a company in Sweden from abroad include?",
      ar: "ماذا تشمل مساعدتكم في تأسيس شركة في السويد من الخارج؟",
    },
    answer: {
      sv: "Vi går igenom bolagsform och ägarstruktur, kontrollerar att styrelsen uppfyller bosättningskravet inom EES och förklarar när en delgivningsmottagare behövs. Vi förbereder anmälan till Bolagsverket och ansökan om F-skatt och moms hos Skatteverket, och listar vilka intyg du behöver. När bolaget är igång kan vi sköta bokföring och deklarationer. Frågor om uppehållstillstånd hänvisar vi till Migrationsverket.",
      en: "We review the company form and ownership, check that the board meets the EEA residence rule and explain when a person to accept service (delgivningsmottagare) is needed. We prepare the Bolagsverket application and the F-skatt and VAT application at Skatteverket, and list the certificates you need. Once the company is running, we can handle bookkeeping and tax returns. Residence permit questions go to Migrationsverket.",
      ar: "نراجع شكل الشركة وهيكل الملكية، ونتحقق من أن مجلس الإدارة يستوفي شرط الإقامة في المنطقة الاقتصادية الأوروبية، ونشرح متى يلزم مستلم للتبليغات الرسمية. ونجهّز طلب التسجيل لدى هيئة تسجيل الشركات، وطلب شهادة الضريبة F وضريبة القيمة المضافة، ونحدد الشهادات المطلوبة. وبعد بدء النشاط يمكننا تولّي مسك الدفاتر والإقرارات. أما أسئلة الإقامة فنحيلها إلى مصلحة الهجرة.",
    },
  },
  {
    id: "faq-investment-residence",
    scope: { serviceKey: "investment-establishment" },
    question: {
      sv: "Kan jag starta aktiebolag i Sverige om jag bor utomlands?",
      en: "Can I start a company in Sweden as a foreigner living abroad?",
      ar: "هل يمكنني فتح شركة محدودة في السويد وأنا أقيم في الخارج؟",
    },
    answer: {
      sv: "Ja. Stiftare och aktieägare har inget krav på bosättning. Däremot ska minst hälften av styrelseledamöterna och hälften av suppleanterna, liksom VD och minst en särskild firmatecknare, vara bosatta inom EES, om inte Bolagsverket ger dispens. Finns ingen behörig företrädare som är folkbokförd i Sverige måste styrelsen också anmäla en delgivningsmottagare.",
      en: "Yes. Founders and shareholders have no residence requirement. However, at least half of the board members and half of the deputies, as well as the managing director and at least one special signatory, must live in the EEA unless Bolagsverket grants an exemption. If no authorised representative is registered as living in Sweden, the board must also register a person to accept service (delgivningsmottagare).",
      ar: "نعم. لا يوجد شرط إقامة على المؤسسين والمساهمين. لكن يجب أن يقيم نصف أعضاء مجلس الإدارة على الأقل ونصف الأعضاء الاحتياطيين، وكذلك المدير التنفيذي ومفوّض خاص واحد بالتوقيع على الأقل، داخل المنطقة الاقتصادية الأوروبية، ما لم تمنح هيئة تسجيل الشركات استثناءً. وإذا لم يكن أي ممثل مخوّل مسجّل الإقامة في السويد، فعلى المجلس تسجيل مستلم للتبليغات الرسمية.",
    },
  },
  {
    id: "faq-investment-fskatt",
    scope: { serviceKey: "investment-establishment" },
    question: {
      sv: "Vad kräver Skatteverket av en utländsk person som söker F-skatt?",
      en: "What does Skatteverket require from a foreign applicant for F-skatt?",
      ar: "ماذا تطلب مصلحة الضرائب من الأجنبي الذي يتقدّم لشهادة الضريبة F؟",
    },
    answer: {
      sv: "En färgkopia av pass eller nationellt id-kort. Medborgare i länder utanför EU ska också visa sin rätt att vistas i Sverige. För F-skatt krävs dessutom intyg från behöriga myndigheter om att du saknar obetalda skatter och avgifter i de länder där du bott eller drivit verksamhet de senaste två åren. Intygen får vara högst tre månader gamla.",
      en: "A colour copy of your passport or national ID card. Citizens of countries outside the EU must also show their right to stay in Sweden. For F-skatt you also need certificates from the competent authorities showing no unpaid taxes or fees in the countries where you lived or did business in the last two years. The certificates may be at most three months old.",
      ar: "نسخة ملوّنة من جواز السفر أو بطاقة الهوية الوطنية. وعلى مواطني الدول خارج الاتحاد الأوروبي إثبات حقهم في البقاء في السويد. ولشهادة الضريبة F تحتاج أيضًا إلى شهادات من الجهات المختصة تثبت عدم وجود ضرائب أو رسوم غير مدفوعة في الدول التي أقمت أو عملت فيها خلال آخر سنتين. ويجب ألا يزيد عمر الشهادات على ثلاثة أشهر.",
    },
  },
  {
    id: "faq-investment-capital",
    scope: { serviceKey: "investment-establishment" },
    question: {
      sv: "Hur mycket pengar kräver Migrationsverket av en egen företagare?",
      en: "How much money does Migrationsverket require from a self-employed applicant?",
      ar: "كم من المال تطلب مصلحة الهجرة من صاحب العمل الحر؟",
    },
    answer: {
      sv: "Enligt Migrationsverket minst 200 000 kr på ett bankkonto i ditt namn, plus 100 000 kr för medföljande make eller maka och 50 000 kr per medföljande barn, för försörjning i två år. Därtill behövs egna pengar för att driva företaget. Du ska äga minst 51 % och avgiften är 2 000 kr. Det här är allmän information, så kontrollera alltid Migrationsverkets aktuella krav.",
      en: "According to Migrationsverket, at least SEK 200,000 in a bank account in your name, plus SEK 100,000 for an accompanying spouse and SEK 50,000 per accompanying child, to support you for two years. On top of that you need your own money to run the business. You must own at least 51% and the fee is SEK 2,000. This is general information, so always check Migrationsverket's current requirements.",
      ar: "بحسب مصلحة الهجرة: 200 000 كرونة على الأقل في حساب بنكي باسمك، و100 000 كرونة للزوج أو الزوجة المرافقة، و50 000 كرونة لكل طفل مرافق، لتغطية المعيشة سنتين. ويلزم فوق ذلك مال خاص لتشغيل الشركة. ويجب أن تملك 51% على الأقل، ورسوم الطلب 2 000 كرونة. هذه معلومات عامة، فراجع دائمًا الشروط الحالية لدى مصلحة الهجرة.",
    },
  },
];
