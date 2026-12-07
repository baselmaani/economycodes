import type { Faq } from "./types";

export const faqs: Faq[] = [
  {
    id: "faq-global-what-is-authorized-firm",
    scope: "global",
    question: {
      sv: "Vad är en auktoriserad redovisningsbyrå?",
      en: "What is an authorized accounting firm?",
      ar: "ما هو مكتب المحاسبة المعتمد؟",
    },
    answer: {
      sv: "En auktoriserad redovisningsbyrå har godkänts av en branschorganisation, i vårt fall Srf konsulterna, efter att ha uppfyllt krav på utbildning, erfarenhet, försäkring och kvalitetskontroll. Economy Codes AB är en Srf Auktoriserad Redovisningsbyrå, och Hadi Al Maani är dessutom personligen auktoriserad redovisningskonsult och auktoriserad lönekonsult.",
      en: "An authorized accounting firm has been approved by an industry organization — in our case, Srf konsulterna — after meeting requirements for education, experience, insurance, and quality control. Economy Codes AB is an Srf Auktoriserad Redovisningsbyrå (Srf-authorized accounting firm), and Hadi Al Maani is also personally authorized as an accounting consultant and payroll consultant.",
      ar: "مكتب المحاسبة المعتمد هو مكتب حصل على موافقة هيئة مهنية متخصصة، وهي في حالتنا منظمة Srf konsulterna، بعد استيفائه لمتطلبات التعليم والخبرة والتأمين ومراقبة الجودة. وتُعد Economy Codes AB مكتب محاسبة معتمدًا من Srf، كما أن هادي المعاني معتمد شخصيًا كمستشار محاسبة ومستشار رواتب.",
    },
  },
  {
    id: "faq-global-why-hire-authorized",
    scope: "global",
    question: {
      sv: "Varför ska jag anlita en auktoriserad redovisningsbyrå?",
      en: "Why should I hire an authorized accounting firm?",
      ar: "لماذا يجب أن أستعين بمكتب محاسبة معتمد؟",
    },
    answer: {
      sv: "En auktoriserad byrå har genomgått extern kvalitetskontroll och måste följa branschens etiska regler och krav på fortlöpande kompetensutveckling. Det ger dig som kund en tydlig kvalitetsnivå att förhålla dig till, jämfört med att anlita någon utan oberoende granskning.",
      en: "An authorized firm has undergone external quality review and must follow the industry's code of ethics and requirements for continuing professional development. This gives you, as a customer, a clear quality benchmark to rely on, compared with hiring someone without independent oversight.",
      ar: "يخضع المكتب المعتمد لمراجعة جودة خارجية، ويجب عليه الالتزام بميثاق الأخلاقيات المهنية لهذا القطاع ومتطلبات التطوير المهني المستمر. وهذا يمنحك كعميل معيار جودة واضحًا يمكنك الاعتماد عليه، مقارنة بالاستعانة بجهة لا تخضع لأي رقابة مستقلة.",
    },
  },
  {
    id: "faq-global-consultant-vs-auditor",
    scope: "global",
    question: {
      sv: "Vad är skillnaden mellan en redovisningskonsult och en revisor?",
      en: "What's the difference between an accounting consultant and an auditor?",
      ar: "ما الفرق بين مستشار المحاسبة والمدقق؟",
    },
    answer: {
      sv: "En redovisningskonsult arbetar löpande med bokföring, lön, moms och rådgivning åt företaget. En revisor har en oberoende, granskande roll och uttalar sig i en revisionsberättelse om företagets årsredovisning. De flesta mindre aktiebolag i Sverige har inte revisionsplikt, men kan ändå ha nytta av en auktoriserad redovisningskonsult.",
      en: "An accounting consultant works on an ongoing basis with bookkeeping, payroll, VAT, and advisory support for a business. An auditor (revisor) holds an independent, reviewing role and issues an opinion on the company's annual accounts in an audit report. Most smaller Swedish limited companies aren't required to have an auditor, but can still benefit from an authorized accounting consultant.",
      ar: "يعمل مستشار المحاسبة بشكل مستمر على مسك الدفاتر والرواتب وضريبة القيمة المضافة وتقديم الاستشارات للشركة. أما المدقق (Revisor) فيتولى دورًا رقابيًا مستقلًا ويبدي رأيه في القوائم المالية السنوية للشركة ضمن تقرير تدقيق. ولا تخضع معظم الشركات المحدودة الصغيرة في السويد لإلزامية التدقيق، لكنها قد تستفيد رغم ذلك من مستشار محاسبة معتمد.",
    },
  },
  {
    id: "faq-global-nationwide",
    scope: "global",
    question: {
      sv: "Kan Economy Codes hjälpa företag i hela Sverige?",
      en: "Can Economy Codes help businesses across all of Sweden?",
      ar: "هل يمكن لـ Economy Codes مساعدة الشركات في جميع أنحاء السويد؟",
    },
    answer: {
      sv: "Ja. Vi arbetar digitalt med kunder i hela Sverige via säker filöverföring, telefon och video, oavsett var företaget är registrerat. Vi har också fysiska kontor i Mellerud och Trollhättan för dig som föredrar att träffas på plats.",
      en: "Yes. We work digitally with clients throughout Sweden using secure file sharing, phone, and video, regardless of where the company is registered. We also have physical offices in Mellerud and Trollhättan for clients who prefer to meet in person.",
      ar: "نعم. نعمل رقميًا مع العملاء في جميع أنحاء السويد عبر مشاركة ملفات آمنة والهاتف والفيديو، بغض النظر عن مكان تسجيل الشركة. ولدينا أيضًا مكاتب فعلية في ميلَّروود وتروللهاتان لمن يفضل اللقاء الشخصي.",
    },
  },
  {
    id: "faq-global-digital-bookkeeping",
    scope: "global",
    question: {
      sv: "Hur fungerar digital bokföring?",
      en: "How does digital bookkeeping work?",
      ar: "كيف تعمل المحاسبة الرقمية؟",
    },
    answer: {
      sv: "Du skickar in underlag som kvitton, fakturor och kontoutdrag digitalt, ofta via ett molnbaserat bokföringsprogram som Fortnox. Vi registrerar och stämmer av löpande, och du kan följa din ekonomi och kommunicera med oss utan att behöva besöka ett kontor.",
      en: "You submit documentation such as receipts, invoices, and bank statements digitally, often through a cloud-based bookkeeping platform such as Fortnox. We record and reconcile it on an ongoing basis, and you can follow your finances and reach us without needing to visit an office.",
      ar: "ترسل مستنداتك، مثل الإيصالات والفواتير وكشوف الحساب البنكي، إلكترونيًا، غالبًا عبر برنامج محاسبة سحابي مثل Fortnox. ونقوم بتسجيلها ومطابقتها بشكل مستمر، ويمكنك متابعة وضعك المالي والتواصل معنا دون الحاجة لزيارة مكتب.",
    },
  },
  {
    id: "faq-global-switch-firm",
    scope: "global",
    question: {
      sv: "Kan jag byta från min nuvarande redovisningsbyrå?",
      en: "Can I switch from my current accounting firm?",
      ar: "هل يمكنني الانتقال من مكتب المحاسبة الحالي الخاص بي؟",
    },
    answer: {
      sv: "Ja, det går bra. Vi hjälper dig att gå igenom vilket underlag som behöver överföras och ser till att övergången blir så smidig som möjligt, utan luckor i din löpande bokföring.",
      en: "Yes, that's no problem. We'll help you go through what documentation needs to be transferred and make sure the switch happens smoothly, without gaps in your ongoing bookkeeping.",
      ar: "نعم، لا مشكلة في ذلك. سنساعدك في تحديد المستندات التي يجب نقلها ونضمن أن يتم الانتقال بسلاسة، دون أي فجوات في محاسبتك المستمرة.",
    },
  },
  {
    id: "faq-global-company-types",
    scope: "global",
    question: {
      sv: "Vilka företagsformer hjälper Economy Codes?",
      en: "Which company types does Economy Codes help?",
      ar: "ما أشكال الشركات التي تساعدها Economy Codes؟",
    },
    answer: {
      sv: "Vi hjälper enskilda näringsidkare, aktiebolag, handelsbolag och ideella föreningar, samt utländska grundare som vill etablera verksamhet i Sverige.",
      en: "We help sole traders, limited companies, trading partnerships, and non-profit associations, as well as foreign founders establishing a business in Sweden.",
      ar: "نساعد المنشآت الفردية والشركات المحدودة وشركات التضامن والجمعيات غير الربحية، إضافة إلى المؤسسين الأجانب الراغبين في تأسيس نشاط تجاري في السويد.",
    },
  },
  {
    id: "faq-global-arabic-support",
    scope: "global",
    question: {
      sv: "Kan jag få redovisningshjälp på arabiska?",
      en: "Can I get accounting help in Arabic?",
      ar: "هل يمكنني الحصول على مساعدة محاسبية باللغة العربية؟",
    },
    answer: {
      sv: "Ja. Hadi Al Maani och Economy Codes kommunicerar på arabiska, utöver svenska och engelska, så att du kan beskriva din situation på det språk du är mest bekväm med.",
      en: "Yes. Hadi Al Maani and Economy Codes communicate in Arabic, in addition to Swedish and English, so you can describe your situation in the language you're most comfortable with.",
      ar: "نعم. يتواصل هادي المعاني وفريق Economy Codes باللغة العربية، إضافة إلى السويدية والإنجليزية، حتى تتمكن من شرح وضعك باللغة التي تشعر فيها بالراحة أكثر.",
    },
  },
  {
    id: "faq-global-fortnox",
    scope: "global",
    question: {
      sv: "Arbetar Economy Codes med Fortnox?",
      en: "Does Economy Codes work with Fortnox?",
      ar: "هل تعمل Economy Codes مع برنامج Fortnox؟",
    },
    answer: {
      sv: "Ja, vi arbetar löpande i Fortnox och kan hjälpa dig både med den löpande bokföringen där och med praktiska frågor kring hur programmet används.",
      en: "Yes, we work in Fortnox on an ongoing basis and can help you both with day-to-day bookkeeping there and with practical questions about how to use the software.",
      ar: "نعم، نعمل باستمرار على برنامج Fortnox ويمكننا مساعدتك في كل من المحاسبة اليومية عليه والمسائل العملية المتعلقة باستخدام البرنامج.",
    },
  },
  {
    id: "faq-global-getting-started",
    scope: "global",
    question: {
      sv: "Hur börjar jag samarbeta med Economy Codes?",
      en: "How do I get started working with Economy Codes?",
      ar: "كيف أبدأ التعاون مع Economy Codes؟",
    },
    answer: {
      sv: "Boka ett första samtal via kontaktformuläret eller ring oss direkt. Vi går igenom din situation och berättar konkret hur vi kan hjälpa dig vidare.",
      en: "Book a first consultation through the contact form or call us directly. We'll go through your situation and tell you concretely how we can help you move forward.",
      ar: "احجز استشارة أولى عبر نموذج التواصل أو اتصل بنا مباشرة. سنراجع وضعك ونوضح لك بشكل محدد كيف يمكننا مساعدتك في المضي قدمًا.",
    },
  },
  {
    id: "faq-bookkeeping-what",
    scope: { serviceKey: "bookkeeping" },
    question: {
      sv: "Vad innebär löpande bokföring i praktiken?",
      en: "What does ongoing bookkeeping actually involve?",
      ar: "ما الذي تعنيه المحاسبة المستمرة عمليًا؟",
    },
    answer: {
      sv: "Löpande bokföring innebär att företagets affärshändelser, till exempel fakturor, kvitton och betalningar, registreras och sorteras kontinuerligt så att du alltid har en aktuell bild av företagets ekonomi och kan uppfylla bokföringsskyldigheten enligt bokföringslagen.",
      en: "Ongoing bookkeeping means your company's transactions — invoices, receipts, and payments — are recorded and organised continuously, so you always have an up-to-date picture of your finances and meet the bookkeeping obligations set out in the Swedish Bookkeeping Act.",
      ar: "تعني المحاسبة المستمرة تسجيل وتنظيم معاملات شركتك — كالفواتير والإيصالات والمدفوعات — بشكل متواصل، بحيث تحصل دائمًا على صورة محدّثة لوضعك المالي وتفي بالتزامات المحاسبة المنصوص عليها في قانون المحاسبة السويدي.",
    },
  },
  {
    id: "faq-bookkeeping-software",
    scope: { serviceKey: "bookkeeping" },
    question: {
      sv: "Måste jag använda ett visst bokföringsprogram?",
      en: "Do I have to use a specific bookkeeping software?",
      ar: "هل يجب أن أستخدم برنامج محاسبة معينًا؟",
    },
    answer: {
      sv: "Nej. Vi arbetar löpande i Fortnox, men vi kan även hantera underlag från andra molnbaserade bokföringsprogram eller pappersunderlag, beroende på vad som redan finns hos dig. Vid uppstart går vi igenom vilket arbetssätt som passar ditt företag bäst.",
      en: "No. We work in Fortnox on an ongoing basis, but we can also work from other cloud-based bookkeeping platforms or paper documentation, depending on what you already use. When we get started, we'll go through which working method suits your company best.",
      ar: "لا. نعمل بشكل أساسي على Fortnox بشكل مستمر، لكن يمكننا أيضًا العمل مع برامج محاسبة سحابية أخرى أو مستندات ورقية، بحسب ما تستخدمه حاليًا. عند بدء التعاون، نراجع معًا طريقة العمل الأنسب لشركتك.",
    },
  },
  {
    id: "faq-tax-deadlines",
    scope: { serviceKey: "tax-reporting" },
    question: {
      sv: "Vad händer om jag missar en deklarationsdeadline?",
      en: "What happens if I miss a filing deadline?",
      ar: "ماذا يحدث إذا فاتني موعد تقديم الإقرار؟",
    },
    answer: {
      sv: "Skatteverket kan ta ut förseningsavgifter om en deklaration lämnas in för sent. Hör av dig i god tid innan en deadline så att vi tillsammans kan planera för att underlaget hinner bli klart.",
      en: "Skatteverket (the Swedish Tax Agency) can charge late fees if a return is filed after the deadline. Get in touch well ahead of a deadline so we can plan together and make sure your documentation is ready in time.",
      ar: "يمكن أن تفرض هيئة الضرائب السويدية (Skatteverket) رسوم تأخير إذا قُدّم الإقرار بعد الموعد المحدد. تواصل معنا قبل الموعد النهائي بوقت كافٍ حتى نخطط معًا لإنجاز المستندات في الوقت المناسب.",
    },
  },
  {
    id: "faq-tax-general",
    scope: { serviceKey: "tax-reporting" },
    question: {
      sv: "Ger ni skatterådgivning eller bara hjälp med deklarationen?",
      en: "Do you provide tax advice, or just help with filing?",
      ar: "هل تقدمون استشارات ضريبية أم مجرد مساعدة في تقديم الإقرار؟",
    },
    answer: {
      sv: "Vi hjälper dig i första hand att sammanställa och kvalitetssäkra underlaget till dina deklarationer — till exempel moms-, arbetsgivar- och inkomstdeklaration — snarare än att ge fristående skatterådgivning i enskilda frågor. Behöver du en bedömning som går utöver det, till exempel inför en större affärshändelse, berättar vi om det är något vi kan hjälpa till med eller om vi behöver hänvisa dig vidare.",
      en: "Our core focus is helping you compile and quality-check the documentation behind your returns — for example VAT, employer, and income tax returns — rather than providing standalone tax advice on individual questions. If you need an assessment that goes beyond that, for instance ahead of a major business decision, we'll tell you whether it's something we can help with or whether we need to refer you onward.",
      ar: "ينصب تركيزنا الأساسي على مساعدتك في تجميع مستندات إقراراتك والتحقق من جودتها — مثل إقرار ضريبة القيمة المضافة وإقرار صاحب العمل وإقرار ضريبة الدخل — بدلًا من تقديم استشارات ضريبية مستقلة في مسائل فردية. وإذا احتجت إلى تقييم يتجاوز ذلك، على سبيل المثال قبل قرار تجاري كبير، سنوضح لك ما إذا كان بإمكاننا المساعدة أو ما إذا كان يلزم إحالتك إلى جهة أخرى.",
    },
  },
  {
    id: "faq-registration-time",
    scope: { serviceKey: "business-registration" },
    question: {
      sv: "Hur lång tid tar en företagsregistrering?",
      en: "How long does registering a company take?",
      ar: "كم يستغرق تسجيل شركة؟",
    },
    answer: {
      sv: "Handläggningstiden bestäms av Bolagsverket och Skatteverket och kan variera beroende på bolagsform och hur komplett ansökan är. Vi hjälper dig att få underlaget så komplett som möjligt inför inlämning.",
      en: "Processing time is set by Bolagsverket (the Swedish Companies Registration Office) and Skatteverket, and varies depending on the company type and how complete the application is. We help you get your documentation as complete as possible before submission.",
      ar: "تحدد مدة المعالجة كل من مكتب تسجيل الشركات السويدي (Bolagsverket) وهيئة الضرائب (Skatteverket)، وتختلف بحسب نوع الشركة ومدى اكتمال الطلب. نساعدك على جعل مستنداتك مكتملة قدر الإمكان قبل التقديم.",
    },
  },
  {
    id: "faq-registration-form",
    scope: { serviceKey: "business-registration" },
    question: {
      sv: "Vilken bolagsform ska jag välja?",
      en: "Which company type should I choose?",
      ar: "أي نوع شركة ينبغي أن أختار؟",
    },
    answer: {
      sv: "Valet mellan till exempel enskild firma, handelsbolag eller aktiebolag beror på din situation, verksamhet och riskbild. Vi går igenom dina förutsättningar tillsammans med dig innan du bestämmer dig.",
      en: "The choice between, for example, a sole trader business, a trading partnership, or a limited company depends on your situation, your business, and your risk profile. We go through your circumstances together with you before you decide.",
      ar: "يعتمد الاختيار بين أشكال مثل المنشأة الفردية أو شركة التضامن أو الشركة المحدودة على وضعك ونشاطك ومستوى المخاطرة الذي تقبله. نراجع معك ظروفك بالتفصيل قبل أن تقرر.",
    },
  },
  {
    id: "faq-association-difference",
    scope: { serviceKey: "association-formation" },
    question: {
      sv: "Vad krävs för att bilda en ideell förening?",
      en: "What does it take to form a non-profit association?",
      ar: "ما المطلوب لتأسيس جمعية غير ربحية؟",
    },
    answer: {
      sv: "En ideell förening bildas normalt genom att medlemmar antar stadgar och väljer en styrelse vid ett konstituerande möte. Vi hjälper er att strukturera underlaget inför och under den processen.",
      en: "A non-profit association is normally formed when members adopt a set of bylaws and elect a board at a founding meeting. We help you structure the documentation before and during that process.",
      ar: "تُؤسَّس الجمعية غير الربحية عادةً عندما يعتمد الأعضاء نظامًا أساسيًا وينتخبون مجلس إدارة في اجتماع تأسيسي. نساعدكم على تنظيم المستندات قبل هذه العملية وأثناءها.",
    },
  },
  {
    id: "faq-association-administration",
    scope: { serviceKey: "association-formation" },
    question: {
      sv: "Kan ni hjälpa till med föreningens löpande administration, inte bara bildandet?",
      en: "Can you help with the association's ongoing administration, not just the formation?",
      ar: "هل يمكنكم المساعدة في الإدارة المستمرة للجمعية، وليس فقط في التأسيس؟",
    },
    answer: {
      sv: "Ja. Utöver att hjälpa till vid själva bildandet kan vi stötta styrelsen löpande med sådant som årsmöteshandlingar, protokoll och medlemsregister, så att föreningens administrativa rutiner fungerar även efter uppstarten.",
      en: "Yes. Beyond helping with the formation itself, we can support the board on an ongoing basis with things like annual meeting documents, minutes, and membership records, so the association's administrative routines keep working after start-up.",
      ar: "نعم. إضافة إلى المساعدة في التأسيس نفسه، يمكننا دعم مجلس الإدارة بشكل مستمر في أمور مثل مستندات الاجتماع السنوي والمحاضر وسجل الأعضاء، حتى تستمر الإجراءات الإدارية للجمعية في العمل بعد الانطلاق.",
    },
  },
  {
    id: "faq-budget-purpose",
    scope: { serviceKey: "feasibility-budget" },
    question: {
      sv: "Varför behöver jag en budget innan jag startar?",
      en: "Why do I need a budget before I start?",
      ar: "لماذا أحتاج إلى ميزانية قبل البدء؟",
    },
    answer: {
      sv: "En realistisk budget och en genomförbarhetsstudie hjälper dig att se om idén bär sig ekonomiskt innan du binder upp tid och kapital, och är ofta ett underlag som efterfrågas av banker, långivare eller andra parter.",
      en: "A realistic budget and feasibility study help you see whether the idea is financially viable before you commit time and capital, and is often the kind of documentation banks, lenders, or other parties will ask for.",
      ar: "تساعدك الميزانية الواقعية ودراسة الجدوى على معرفة ما إذا كانت الفكرة مجدية ماليًا قبل أن تلتزم بالوقت ورأس المال، وغالبًا ما تكون هذه المستندات مما تطلبه البنوك أو الجهات المُقرِضة أو أطراف أخرى.",
    },
  },
  {
    id: "faq-budget-bank",
    scope: { serviceKey: "feasibility-budget" },
    question: {
      sv: "Kan jag använda budgeten och genomförbarhetsstudien i kontakt med en bank?",
      en: "Can I use the budget and feasibility study when talking to a bank?",
      ar: "هل يمكنني استخدام الميزانية ودراسة الجدوى عند التواصل مع بنك؟",
    },
    answer: {
      sv: "Ja, det är ett vanligt syfte. Vi strukturerar dokumentet så att det går att använda som underlag i kontakt med bank, långivare eller andra externa parter, utöver din egen planering.",
      en: "Yes, that's a common purpose. We structure the document so it can be used as documentation when talking to a bank, lender, or other external party, in addition to your own planning.",
      ar: "نعم، هذا غرض شائع. نُنظّم المستند بحيث يمكن استخدامه كوثيقة عند التواصل مع بنك أو جهة تمويل أو طرف خارجي آخر، إضافة إلى استخدامه في تخطيطك الخاص.",
    },
  },
  {
    id: "faq-contracts-legal-advice",
    scope: { serviceKey: "contracts" },
    question: {
      sv: "Ger ni juridisk rådgivning om avtal?",
      en: "Do you provide legal advice on contracts?",
      ar: "هل تقدمون استشارات قانونية بخصوص العقود؟",
    },
    answer: {
      sv: "Nej, inte kvalificerad juridisk rådgivning i egentlig mening. Vi hjälper dig med det praktiska och administrativa arbetet kring avtal — till exempel att strukturera underlag, gå igenom vad som ska regleras och kvalitetssäkra dokumentationen inför undertecknande. Kräver ärendet en juridisk bedömning eller representation, till exempel vid en tvist, hänvisar vi dig vidare till en jurist eller advokat.",
      en: "No, not qualified legal advice in the strict sense. We help with the practical and administrative work around contracts — for example structuring documentation, going through what needs to be regulated, and quality-checking the paperwork before signing. If your matter requires a legal assessment or representation, for instance in a dispute, we'll refer you on to a lawyer or solicitor.",
      ar: "لا، ليس استشارات قانونية متخصصة بالمعنى الدقيق. نساعدك في الجوانب العملية والإدارية المتعلقة بالعقود — مثل تنظيم المستندات ومراجعة ما ينبغي تنظيمه والتحقق من جودة الوثائق قبل التوقيع. وإذا تطلبت حالتك تقييمًا قانونيًا أو تمثيلًا، كما في حال وجود نزاع، فسنحيلك إلى محامٍ مختص.",
    },
  },
  {
    id: "faq-contracts-types",
    scope: { serviceKey: "contracts" },
    question: {
      sv: "Vilka typer av avtal kan ni hjälpa till med?",
      en: "What kinds of agreements can you help with?",
      ar: "ما أنواع الاتفاقيات التي يمكنكم المساعدة فيها؟",
    },
    answer: {
      sv: "Till exempel samarbetsavtal, leverantörsavtal, hyresavtal och andra löpande avtal kopplade till din verksamhet. Kräver ärendet kvalificerad juridisk bedömning hänvisar vi dig vidare till en jurist eller advokat.",
      en: "For example partnership agreements, supplier agreements, lease agreements, and other ongoing agreements related to your business. If your matter requires a qualified legal assessment, we'll refer you on to a lawyer or solicitor.",
      ar: "على سبيل المثال اتفاقيات الشراكة واتفاقيات الموردين وعقود الإيجار وغيرها من الاتفاقيات المستمرة المرتبطة بنشاطك. وإذا تطلبت حالتك تقييمًا قانونيًا متخصصًا، فسنحيلك إلى محامٍ مختص.",
    },
  },
  {
    id: "faq-investment-guarantee",
    scope: { serviceKey: "investment-establishment" },
    question: {
      sv: "Innebär hjälp att etablera företag i Sverige att jag får uppehållstillstånd?",
      en: "Does help establishing a company in Sweden mean I'll get a residence permit?",
      ar: "هل تعني المساعدة في تأسيس شركة في السويد أنني سأحصل على تصريح إقامة؟",
    },
    answer: {
      sv: "Nej. Att bilda eller etablera ett företag i Sverige är en separat process från migrationsärenden och innebär inte i sig något löfte om uppehållstillstånd eller medborgarskap. Frågor som rör uppehållstillstånd hanteras av Migrationsverket.",
      en: "No. Forming or establishing a company in Sweden is a separate process from immigration matters and does not, on its own, imply any promise of a residence permit or citizenship. Residence permit questions are handled by Migrationsverket (the Swedish Migration Agency).",
      ar: "لا. تأسيس شركة أو إنشاؤها في السويد عملية منفصلة تمامًا عن معاملات الهجرة، ولا تعني في حد ذاتها أي وعد بالحصول على تصريح إقامة أو الجنسية. تتولى هيئة الهجرة السويدية (Migrationsverket) البتّ في مسائل تصاريح الإقامة.",
    },
  },
  {
    id: "faq-investment-scope",
    scope: { serviceKey: "investment-establishment" },
    question: {
      sv: "Vad ingår i hjälpen att etablera företag i Sverige?",
      en: "What's included in help establishing a company in Sweden?",
      ar: "ما الذي تتضمنه المساعدة في تأسيس شركة في السويد؟",
    },
    answer: {
      sv: "Hjälpen omfattar bland annat val av bolagsform utifrån din situation, praktisk vägledning genom registreringen hos Bolagsverket och Skatteverket samt rådgivning om rimliga nästa steg efter etablering. Exakt vilka delar som blir aktuella för dig beror på din bakgrund och dina mål, vilket vi går igenom vid ett första samtal.",
      en: "Our help typically covers choosing a company type based on your situation, practical guidance through registration with Bolagsverket and Skatteverket, and advice on reasonable next steps after establishment. Exactly which parts apply to you depends on your background and goals, which we go through in an initial conversation.",
      ar: "تشمل مساعدتنا عادةً اختيار نوع الشركة بناءً على وضعك، والتوجيه العملي خلال عملية التسجيل لدى مكتب تسجيل الشركات وهيئة الضرائب، والاستشارة حول الخطوات التالية المناسبة بعد التأسيس. أما الأجزاء التي تنطبق على حالتك تحديدًا فتعتمد على خلفيتك وأهدافك، وهو ما نراجعه معك في أول محادثة.",
    },
  },
  {
    id: "faq-payroll-what",
    scope: { serviceKey: "payroll" },
    question: {
      sv: "Vad ingår i löneadministration?",
      en: "What does payroll administration involve?",
      ar: "ما الذي تتضمنه إدارة الرواتب؟",
    },
    answer: {
      sv: "Löneadministration innebär bland annat beräkning och utbetalning av lön, hantering av skatter och arbetsgivaravgifter samt arbetsgivardeklaration till Skatteverket.",
      en: "Payroll administration includes, among other things, calculating and paying salaries, handling taxes and employer contributions, and filing the employer tax return with Skatteverket.",
      ar: "تشمل إدارة الرواتب، من بين أمور أخرى، احتساب الرواتب وصرفها والتعامل مع الضرائب واشتراكات صاحب العمل وتقديم إقرار صاحب العمل إلى هيئة الضرائب.",
    },
  },
  {
    id: "faq-payroll-frequency",
    scope: { serviceKey: "payroll" },
    question: {
      sv: "Hur ofta behöver jag skicka in löneunderlag?",
      en: "How often do I need to send in payroll documentation?",
      ar: "كم مرة يجب أن أرسل مستندات الرواتب؟",
    },
    answer: {
      sv: "Oftast månadsvis, i takt med löneutbetalningarna, men det kan variera beroende på hur ofta just ditt företag betalar ut lön. Vi kommer överens om en rutin som passar er från start.",
      en: "Usually monthly, in line with your pay runs, though it can vary depending on how often your company pays salaries. We'll agree on a routine that suits you from the start.",
      ar: "غالبًا شهريًا، بالتزامن مع صرف الرواتب، لكن قد يختلف ذلك بحسب وتيرة صرف الرواتب في شركتك. سنتفق على روتين يناسبكم منذ البداية.",
    },
  },
  {
    id: "faq-annual-closing-difference",
    scope: { serviceKey: "annual-closing" },
    question: {
      sv: "Vad är skillnaden mellan bokslut och årsredovisning?",
      en: "What's the difference between annual accounts and an annual report?",
      ar: "ما الفرق بين الحسابات الختامية والقوائم المالية السنوية؟",
    },
    answer: {
      sv: "Bokslutet sammanställer räkenskapsårets bokföring och är underlaget för deklarationen. Årsredovisningen är den formella handling som alla aktiebolag ska upprätta och skicka in till Bolagsverket, senast sju månader efter räkenskapsårets slut.",
      en: "The annual accounts (bokslut) compile the financial year's bookkeeping and are the basis for the tax return. The annual report (årsredovisning) is the formal document every limited company must prepare and file with Bolagsverket, no later than seven months after the end of its financial year.",
      ar: "تجمع الحسابات الختامية (bokslut) محاسبة السنة المالية، وهي الأساس الذي يُبنى عليه الإقرار الضريبي. أما التقرير السنوي (årsredovisning) فهو المستند الرسمي الذي يجب على كل شركة محدودة (AB) إعداده وتقديمه إلى هيئة تسجيل الشركات (Bolagsverket) خلال سبعة أشهر من نهاية سنتها المالية.",
    },
  },
  {
    id: "faq-annual-closing-timing",
    scope: { serviceKey: "annual-closing" },
    question: {
      sv: "När ska bokslutet vara klart?",
      en: "When does the closing need to be ready?",
      ar: "متى يجب أن يكون الإغلاق الحسابي جاهزًا؟",
    },
    answer: {
      sv: "Det styrs av ditt räkenskapsår och gällande lagkrav. Vi hjälper dig att planera i god tid så att bokslut och eventuell årsredovisning blir klara inom rätt tidsram.",
      en: "That's determined by your financial year and applicable legal requirements. We help you plan well in advance so the closing and any annual report are ready within the right timeframe.",
      ar: "يتحدد ذلك وفق سنتك المالية والمتطلبات القانونية المعمول بها. نساعدك على التخطيط مسبقًا بوقت كافٍ حتى يكون الإغلاق الحسابي وأي قوائم مالية سنوية جاهزة ضمن الإطار الزمني الصحيح.",
    },
  },
  {
    id: "faq-advisory-scope",
    scope: { serviceKey: "advisory" },
    question: {
      sv: "Vad kan jag få rådgivning om?",
      en: "What can I get advice on?",
      ar: "ما الذي يمكنني الحصول على استشارة بشأنه؟",
    },
    answer: {
      sv: "Till exempel lönsamhet, likviditet, prissättning och ekonomisk uppföljning av ditt företag. Vi utgår från din specifika situation snarare än generella råd.",
      en: "For example, profitability, cash flow, pricing, and ongoing financial follow-up of your business. We work from your specific situation rather than generic advice.",
      ar: "على سبيل المثال الربحية والسيولة والتسعير والمتابعة المالية لشركتك. ننطلق من وضعك الخاص وليس من نصائح عامة.",
    },
  },
  {
    id: "faq-advisory-difference",
    scope: { serviceKey: "advisory" },
    question: {
      sv: "Skiljer sig rådgivning från affärsplan och budget?",
      en: "Is advisory different from a business plan and budget?",
      ar: "هل تختلف الاستشارات المالية عن خطة العمل والميزانية؟",
    },
    answer: {
      sv: "Ja. Affärsplan och budget handlar om att lägga grunden inför start eller en enskild investering, medan ekonomisk rådgivning är löpande stöd för ett företag som redan är igång.",
      en: "Yes. A business plan and budget are about laying the groundwork before a launch or a single investment, while business advisory is ongoing support for a company that's already up and running.",
      ar: "نعم. تتعلق خطة العمل والميزانية بوضع الأساس قبل الانطلاق أو لاستثمار واحد، بينما تُعد الاستشارات المالية دعمًا مستمرًا لشركة قائمة بالفعل.",
    },
  },
  {
    id: "faq-correction-when",
    scope: { serviceKey: "bookkeeping-correction" },
    question: {
      sv: "När behöver jag rätta fel i bokföringen?",
      en: "When do I need to correct errors in my bookkeeping?",
      ar: "متى أحتاج إلى تصحيح أخطاء في محاسبتي؟",
    },
    answer: {
      sv: "Till exempel om du upptäcker felaktiga bokföringsposter, saknade verifikationer eller att bokföringen inte stämmer mot bank och kvitton. Vi går igenom vad som behöver korrigeras och hur.",
      en: "For example, if you discover incorrect bookkeeping entries, missing vouchers, or bookkeeping that doesn't match your bank and receipts. We review what needs correcting and how.",
      ar: "على سبيل المثال إذا اكتشفت قيودًا محاسبية خاطئة أو مستندات مفقودة أو محاسبة لا تتطابق مع كشوف البنك والإيصالات. نراجع ما يحتاج إلى تصحيح وكيفية ذلك.",
    },
  },
  {
    id: "faq-correction-consequence",
    scope: { serviceKey: "bookkeeping-correction" },
    question: {
      sv: "Kan felaktig bokföring få konsekvenser?",
      en: "Can incorrect bookkeeping have consequences?",
      ar: "هل يمكن أن يكون للمحاسبة الخاطئة عواقب؟",
    },
    answer: {
      sv: "Ja, det kan påverka både din egen överblick och underlag till Skatteverket. Ju tidigare fel upptäcks och rättas, desto enklare blir det vanligtvis.",
      en: "Yes, it can affect both your own overview and the documentation you submit to Skatteverket. The earlier errors are found and corrected, the easier it usually is.",
      ar: "نعم، يمكن أن يؤثر ذلك على رؤيتك الخاصة لوضعك وعلى المستندات المقدَّمة إلى هيئة الضرائب. وكلما اكتُشفت الأخطاء وصُححت مبكرًا، كان ذلك أسهل عادةً.",
    },
  },
  {
    id: "faq-fortnox-existing",
    scope: { serviceKey: "fortnox-support" },
    question: {
      sv: "Måste jag redan ha Fortnox för att få hjälp?",
      en: "Do I need to already have Fortnox to get help?",
      ar: "هل يجب أن أمتلك Fortnox بالفعل للحصول على المساعدة؟",
    },
    answer: {
      sv: "Nej. Vi hjälper både dig som redan använder Fortnox och dig som funderar på att börja använda det.",
      en: "No. We help both businesses already using Fortnox and those considering getting started with it.",
      ar: "لا. نساعد كلًا من الشركات التي تستخدم Fortnox بالفعل والراغبة في بدء استخدامه.",
    },
  },
  {
    id: "faq-fortnox-help",
    scope: { serviceKey: "fortnox-support" },
    question: {
      sv: "Vilken typ av hjälp kan jag få med Fortnox?",
      en: "What kind of help can I get with Fortnox?",
      ar: "ما نوع المساعدة التي يمكنني الحصول عليها في Fortnox؟",
    },
    answer: {
      sv: "Till exempel löpande bokföring i systemet, avstämningar och praktiska frågor om hur olika funktioner används.",
      en: "For example, ongoing bookkeeping in the system, reconciliations, and practical questions about how different features work.",
      ar: "على سبيل المثال المحاسبة المستمرة في النظام والمطابقات والمسائل العملية المتعلقة باستخدام مختلف الميزات.",
    },
  },
  {
    id: "faq-cardealer-vmb",
    scope: { serviceKey: "car-dealership-accounting" },
    question: {
      sv: "Vad är VMB och varför är det viktigt för bilhandlare?",
      en: "What is VMB, and why does it matter for car dealers?",
      ar: "ما هو نظام VMB ولماذا هو مهم لتجار السيارات؟",
    },
    answer: {
      sv: "VMB (vinstmarginalbeskattning) är en särskild momsmetod för handel med begagnade varor, bland annat bilar, där moms beräknas på vinstmarginalen i stället för hela försäljningspriset. Det ställer särskilda krav på bokföringen.",
      en: "VMB (profit margin taxation) is a special VAT method for trade in used goods, including cars, where VAT is calculated on the profit margin instead of the full sale price. It places particular demands on your bookkeeping.",
      ar: "نظام VMB (ضريبة هامش الربح) هو طريقة خاصة لاحتساب ضريبة القيمة المضافة على تجارة السلع المستعملة، بما فيها السيارات، حيث تُحتسب الضريبة على هامش الربح بدلًا من كامل سعر البيع. ويفرض ذلك متطلبات خاصة على المحاسبة.",
    },
  },
  {
    id: "faq-cardealer-who",
    scope: { serviceKey: "car-dealership-accounting" },
    question: {
      sv: "Vem passar tjänsten för?",
      en: "Who is this service for?",
      ar: "لمن تناسب هذه الخدمة؟",
    },
    answer: {
      sv: "Bilhandlare och andra som köper och säljer begagnade fordon och behöver bokföring som hanterar VMB korrekt.",
      en: "Car dealers and others buying and selling used vehicles who need bookkeeping that handles VMB correctly.",
      ar: "تجار السيارات وغيرهم ممن يشترون ويبيعون مركبات مستعملة ويحتاجون إلى محاسبة تتعامل مع نظام VMB بشكل صحيح.",
    },
  },
  {
    id: "faq-arabic-scope",
    scope: { serviceKey: "arabic-speaking-accounting" },
    question: {
      sv: "Vilka tjänster kan jag få på arabiska?",
      en: "Which services can I get in Arabic?",
      ar: "ما الخدمات التي يمكنني الحصول عليها باللغة العربية؟",
    },
    answer: {
      sv: "Samma tjänster som vi erbjuder på svenska och engelska — bokföring, lön, moms, bokslut, deklaration och rådgivning — men med möjlighet att kommunicera på arabiska genom hela processen.",
      en: "The same services we offer in Swedish and English — bookkeeping, payroll, VAT, annual accounts, tax returns, and advisory — but with the ability to communicate in Arabic throughout the process.",
      ar: "الخدمات نفسها التي نقدّمها بالسويدية والإنجليزية — مسك الدفاتر والرواتب وضريبة القيمة المضافة والإغلاق السنوي والإقرارات الضريبية والاستشارات — مع إمكانية التواصل باللغة العربية طوال العملية.",
    },
  },
  // Digital marketing hub (/digital-marknadsforing)
  {
    id: "faq-digital-what-agency-does",
    scope: "digital",
    question: {
      sv: "Vad gör en digital marknadsföringsbyrå?",
      en: "What does a digital marketing agency do?",
      ar: "ماذا تفعل شركة التسويق الرقمي؟",
    },
    answer: {
      sv: "En digital marknadsföringsbyrå hjälper företag att nå fler kunder online. Hos Economy Codes innebär det att bygga webbplatser, webbappar och mobilappar, arbeta med sökmotoroptimering (SEO), synlighet i svarsmotorer och AI-sök (AEO och GEO), driva annonsering på Google och i sociala medier, och följa upp resultaten med tydliga rapporter.",
      en: "A digital marketing agency helps businesses reach more customers online. At Economy Codes, that means building websites, web apps, and mobile apps, working on search engine optimization (SEO) and visibility in answer engines and AI search (AEO and GEO), running advertising on Google and social media, and tracking results with clear reports.",
      ar: "تساعد شركة التسويق الرقمي الشركات على الوصول إلى مزيد من العملاء عبر الإنترنت. وفي Economy Codes يعني ذلك بناء المواقع وتطبيقات الويب والجوال، والعمل على تحسين محركات البحث (SEO) والظهور في محركات الإجابة وبحث الذكاء الاصطناعي (AEO وGEO)، وإدارة الإعلانات على جوجل ووسائل التواصل الاجتماعي، ومتابعة النتائج بتقارير واضحة.",
    },
  },
  {
    id: "faq-digital-cost",
    scope: "digital",
    question: {
      sv: "Vad kostar digital marknadsföring?",
      en: "How much does digital marketing cost?",
      ar: "كم تكلفة التسويق الرقمي؟",
    },
    answer: {
      sv: "Priset för digital marknadsföring beror på vilka tjänster du behöver och hur omfattande arbetet är. En webbplats offereras oftast som ett projekt, medan SEO, annonsering och sociala medier ofta sköts löpande. Annonsbudgeten betalas direkt till plattformarna och kommer utöver vårt arvode. Efter ett första samtal får du ett förslag anpassat efter dina mål och din budget.",
      en: "It depends on which services you need and how extensive the work is. A website is usually quoted as a project, while SEO, advertising, and social media are often handled on an ongoing basis. Ad spend is paid directly to the platforms, on top of our fee. After an initial conversation, you'll get a proposal tailored to your goals and budget.",
      ar: "يعتمد ذلك على الخدمات التي تحتاجها وحجم العمل. عادةً ما يُسعَّر الموقع الإلكتروني كمشروع، بينما تُدار خدمات SEO والإعلانات ووسائل التواصل غالبًا بشكل مستمر. وتُدفع الميزانية الإعلانية مباشرة إلى المنصات إضافة إلى أتعابنا. وبعد محادثة أولية، تحصل على مقترح يناسب أهدافك وميزانيتك.",
    },
  },
  {
    id: "faq-digital-area",
    scope: "digital",
    question: {
      sv: "Arbetar ni med företag i hela Sverige?",
      en: "Do you work with businesses across Sweden?",
      ar: "هل تعملون مع الشركات في جميع أنحاء السويد؟",
    },
    answer: {
      sv: "Ja. Digital marknadsföring kan skötas helt på distans, så vi arbetar med företag i hela Sverige via telefon, video, mejl och WhatsApp. Vi har kontor i Mellerud och Trollhättan.",
      en: "Yes. Digital marketing can be handled entirely remotely, so we work with businesses throughout Sweden by phone, video, email, and WhatsApp. Our offices are in Mellerud and Trollhättan.",
      ar: "نعم. يمكن إدارة التسويق الرقمي عن بُعد بالكامل، لذلك نعمل مع الشركات في جميع أنحاء السويد عبر الهاتف والفيديو والبريد الإلكتروني وواتساب. ومكاتبنا في ميلَّروود وتروللهاتان.",
    },
  },
  {
    id: "faq-digital-languages",
    scope: "digital",
    question: {
      sv: "Kan ni ta fram marknadsföring på arabiska och engelska?",
      en: "Can you create marketing in Arabic and English?",
      ar: "هل يمكنكم إعداد التسويق باللغتين العربية والإنجليزية؟",
    },
    answer: {
      sv: "Ja. Vi kommunicerar och tar fram webbplatser, annonser och innehåll på svenska, engelska och arabiska, inklusive webbplatser med höger-till-vänster-text. Det gör det möjligt att nå flera kundgrupper med samma budskap.",
      en: "Yes. We communicate in, and create websites, ads, and content in, Swedish, English, and Arabic — including websites with right-to-left text. That lets you reach several customer groups with the same message.",
      ar: "نعم. نتواصل معك ونعدّ المواقع والإعلانات والمحتوى بالسويدية والإنجليزية والعربية، بما في ذلك المواقع التي تُكتب من اليمين إلى اليسار. وهذا يتيح لك الوصول إلى عدة فئات من العملاء برسالة واحدة.",
    },
  },
  {
    id: "faq-digital-why-accounting-firm",
    scope: "digital",
    question: {
      sv: "Varför välja en redovisningsbyrå för digital marknadsföring?",
      en: "Why choose an accounting firm for digital marketing?",
      ar: "لماذا تختار مكتب محاسبة للتسويق الرقمي؟",
    },
    answer: {
      sv: "Marknadsföring är en investering, och den ska kunna mätas mot företagets ekonomi. Eftersom Economy Codes även är en auktoriserad redovisningsbyrå kan vi ställa annonskostnader och resultat mot intäkterna i bokföringen, så att du ser vad marknadsföringen faktiskt ger — och får båda tjänsterna från samma kontakt.",
      en: "Marketing is an investment, and it should be measurable against your company's finances. Because Economy Codes is also an authorized accounting firm, we can set ad spend and results against the revenue in your books, so you see what your marketing actually delivers — and get both services from the same contact.",
      ar: "التسويق استثمار، ويجب أن يكون قابلًا للقياس مقارنة بالوضع المالي لشركتك. ولأن Economy Codes مكتب محاسبة معتمد أيضًا، يمكننا مقارنة تكاليف الإعلانات ونتائجها بالإيرادات في محاسبتك، لترى ما يحققه التسويق فعلًا — وتحصل على الخدمتين من جهة تواصل واحدة.",
    },
  },
  // Digital marketing (content/services-digital.ts)
  {
    id: "faq-website-cost",
    scope: { serviceKey: "website-creation" },
    question: {
      sv: "Vad kostar en hemsida för företag?",
      en: "How much does a business website cost?",
      ar: "كم تكلفة إنشاء موقع إلكتروني جديد؟",
    },
    answer: {
      sv: "Priset på en hemsida för företag beror på hur många sidor och språk webbplatsen ska ha, om den behöver funktioner som bokning eller webbshop, och hur mycket innehåll som ska tas fram. Efter ett första samtal får du en offert utifrån just dina behov.",
      en: "It depends on how many pages and languages the site needs, whether it requires features such as booking or a web shop, and how much content needs to be created. After an initial conversation, you'll receive a quote based on your specific needs.",
      ar: "يعتمد ذلك على عدد صفحات الموقع ولغاته، وما إذا كان يحتاج إلى ميزات مثل الحجز أو المتجر الإلكتروني، وحجم المحتوى المطلوب إعداده. بعد محادثة أولية، تحصل على عرض سعر مبني على احتياجاتك تحديدًا.",
    },
  },
  {
    id: "faq-website-ownership",
    scope: { serviceKey: "website-creation" },
    question: {
      sv: "Äger jag webbplatsen och domänen när den är klar?",
      en: "Do I own the website and domain once it's finished?",
      ar: "هل أمتلك الموقع والنطاق بعد الانتهاء منه؟",
    },
    answer: {
      sv: "Ja, målet är att domänen registreras i ditt företags namn och att du har full åtkomst till webbplatsen och dess innehåll. Vi går igenom ägande, drift och eventuell support innan arbetet startar.",
      en: "Yes — the aim is for the domain to be registered in your company's name and for you to have full access to the website and its content. We go through ownership, hosting, and any ongoing support before the work begins.",
      ar: "نعم، الهدف أن يُسجَّل النطاق باسم شركتك وأن تكون لديك صلاحية كاملة على الموقع ومحتواه. ونراجع معك الملكية والاستضافة وأي دعم مستمر قبل بدء العمل.",
    },
  },
  {
    id: "faq-seo-time",
    scope: { serviceKey: "seo" },
    question: {
      sv: "Hur lång tid tar det innan SEO ger resultat?",
      en: "How long does it take for SEO to show results?",
      ar: "كم من الوقت يحتاج تحسين محركات البحث ليُظهر نتائج؟",
    },
    answer: {
      sv: "Tekniska förbättringar kan ge effekt inom några veckor, men för det mesta tar det några månader innan synligheten ökar märkbart. Tiden beror bland annat på konkurrensen i din bransch och hur webbplatsen ser ut i dag.",
      en: "Technical improvements can have an effect within a few weeks, but it usually takes a few months before visibility increases noticeably. The timeframe depends on factors such as competition in your industry and the current state of your website.",
      ar: "قد تُحدث التحسينات التقنية أثرًا خلال بضعة أسابيع، لكن غالبًا ما يستغرق الأمر بضعة أشهر قبل أن يزداد الظهور بشكل ملحوظ. وتعتمد المدة على عوامل منها المنافسة في مجالك والوضع الحالي لموقعك.",
    },
  },
  {
    id: "faq-seo-vs-ads",
    scope: { serviceKey: "seo" },
    question: {
      sv: "Ska jag satsa på SEO eller Google Ads?",
      en: "Should I invest in SEO or Google Ads?",
      ar: "هل أستثمر في تحسين محركات البحث أم في إعلانات جوجل؟",
    },
    answer: {
      sv: "De kompletterar varandra. Google Ads ger synlighet direkt så länge du betalar, medan SEO bygger upp synlighet som håller över tid. Många företag börjar med annonser för att få förfrågningar snabbt och bygger samtidigt upp sin organiska synlighet.",
      en: "They complement each other. Google Ads gives you visibility immediately for as long as you pay, while SEO builds visibility that lasts over time. Many businesses start with ads to get enquiries quickly while building up their organic visibility at the same time.",
      ar: "كلاهما يكمل الآخر. تمنحك إعلانات جوجل ظهورًا فوريًا طالما تدفع، بينما يبني تحسين محركات البحث ظهورًا يدوم مع الوقت. وتبدأ شركات كثيرة بالإعلانات للحصول على استفسارات بسرعة، مع العمل في الوقت نفسه على بناء ظهورها المجاني.",
    },
  },
  {
    id: "faq-aeo-what",
    scope: { serviceKey: "aeo" },
    question: {
      sv: "Vad är skillnaden mellan AEO och SEO?",
      en: "What's the difference between AEO and SEO?",
      ar: "ما الفرق بين AEO وSEO؟",
    },
    answer: {
      sv: "SEO handlar om att ranka högt i de vanliga sökresultaten. AEO handlar om att bli själva svaret — i utvalda svar, röstsök och AI-sammanfattningar. AEO bygger på en god SEO-grund men lägger till tydliga frågor och svar samt strukturerad data.",
      en: "SEO is about ranking high in regular search results. AEO is about becoming the answer itself — in featured snippets, voice search, and AI summaries. AEO builds on a solid SEO foundation but adds clear questions and answers and structured data.",
      ar: "يهدف تحسين محركات البحث (SEO) إلى الظهور في مراتب متقدمة في نتائج البحث العادية، بينما يهدف تحسين محركات الإجابة (AEO) إلى أن تكون أنت الإجابة نفسها — في المقتطفات المميزة والبحث الصوتي وملخصات الذكاء الاصطناعي. ويعتمد AEO على أساس جيد من SEO مع إضافة أسئلة وإجابات واضحة وبيانات منظمة.",
    },
  },
  {
    id: "faq-geo-what",
    scope: { serviceKey: "geo" },
    question: {
      sv: "Vad är GEO?",
      en: "What is GEO?",
      ar: "ما هو GEO؟",
    },
    answer: {
      sv: "GEO står för Generative Engine Optimization och handlar om hur ditt företag beskrivs och rekommenderas av AI-tjänster som ChatGPT, Gemini, Perplexity och Googles AI-översikter. Arbetet går ut på att göra korrekt information om ditt företag tydlig och lätt att hitta för dessa tjänster.",
      en: "GEO stands for generative engine optimization — how your business is described and recommended by AI tools such as ChatGPT, Gemini, Perplexity, and Google's AI Overviews. The work focuses on making accurate information about your business clear and easy for these tools to find.",
      ar: "يرمز GEO إلى تحسين الظهور في محركات الذكاء الاصطناعي التوليدي، ويتعلق بالطريقة التي تصف بها أدوات مثل ChatGPT وGemini وPerplexity وملخصات جوجل شركتك وتوصي بها. ويركز العمل على جعل المعلومات الدقيقة عن شركتك واضحة وسهلة الوصول لهذه الأدوات.",
    },
  },
  {
    id: "faq-geo-vs-seo",
    scope: { serviceKey: "geo" },
    question: {
      sv: "Behöver jag GEO om jag redan arbetar med SEO?",
      en: "Do I need GEO if I already do SEO?",
      ar: "هل أحتاج إلى GEO إذا كنت أعمل بالفعل على تحسين محركات البحث؟",
    },
    answer: {
      sv: "SEO lägger en viktig grund, men AI-tjänster väger också in information från andra källor än din webbplats, som kataloger, recensioner och omnämnanden. GEO kompletterar SEO genom att se till att bilden av ditt företag är korrekt och konsekvent i hela den informationen.",
      en: "SEO lays an important foundation, but AI tools also draw on information from sources other than your website, such as directories, reviews, and mentions. GEO complements SEO by making sure the picture of your business is accurate and consistent across all of that information.",
      ar: "يضع تحسين محركات البحث أساسًا مهمًا، لكن أدوات الذكاء الاصطناعي تعتمد أيضًا على مصادر غير موقعك، مثل الأدلة والتقييمات والإشارات إلى شركتك. ويكمّل GEO تحسين محركات البحث بالتأكد من أن صورة شركتك دقيقة ومتسقة في جميع هذه المصادر.",
    },
  },
  {
    id: "faq-social-ads-platforms",
    scope: { serviceKey: "social-media-ads" },
    question: {
      sv: "Vilka plattformar ska mitt företag annonsera på?",
      en: "Which platforms should my business advertise on?",
      ar: "على أي منصات يجب أن تعلن شركتي؟",
    },
    answer: {
      sv: "Det beror på var dina kunder finns. Facebook och Instagram passar många lokala företag och konsumentinriktade verksamheter, TikTok når ofta en yngre publik och LinkedIn fungerar bäst när du säljer till andra företag. Vi rekommenderar kanaler utifrån din målgrupp och budget.",
      en: "It depends on where your customers are. Facebook and Instagram suit many local and consumer-facing businesses, TikTok often reaches a younger audience, and LinkedIn works best when you sell to other businesses. We recommend channels based on your audience and budget.",
      ar: "يعتمد ذلك على مكان وجود عملائك. يناسب فيسبوك وإنستغرام كثيرًا من الشركات المحلية والموجهة للمستهلكين، وغالبًا ما يصل تيك توك إلى جمهور أصغر سنًا، بينما يعمل لينكدإن بشكل أفضل عند البيع لشركات أخرى. ونوصي بالمنصات بناءً على جمهورك وميزانيتك.",
    },
  },
  {
    id: "faq-ads-budget",
    scope: { serviceKey: "google-ads" },
    question: {
      sv: "Hur stor annonsbudget behöver jag?",
      en: "How big an ad budget do I need?",
      ar: "ما حجم الميزانية الإعلانية التي أحتاجها؟",
    },
    answer: {
      sv: "Det finns ingen fast miniminivå. Budgeten beror på hur konkurrensutsatt din bransch är, vilket område du vill nå och hur mycket en ny kund är värd för dig. Vi föreslår en startbudget, följer upp kostnaden per förfrågan och justerar därefter. Annonsbudgeten betalas direkt till plattformen.",
      en: "There's no fixed minimum. The budget depends on how competitive your industry is, which area you want to reach, and how much a new customer is worth to you. We suggest a starting budget, track the cost per enquiry, and adjust from there. Ad spend is paid directly to the platform.",
      ar: "لا يوجد حد أدنى ثابت. تعتمد الميزانية على مدى المنافسة في مجالك، والمنطقة التي تريد الوصول إليها، وقيمة العميل الجديد بالنسبة لك. نقترح ميزانية مبدئية ونتابع تكلفة كل استفسار ثم نعدّلها وفق ذلك. وتُدفع الميزانية الإعلانية مباشرة إلى المنصة.",
    },
  },
  {
    id: "faq-social-management-content",
    scope: { serviceKey: "social-media-management" },
    question: {
      sv: "Behöver jag godkänna inläggen innan de publiceras?",
      en: "Do I need to approve posts before they're published?",
      ar: "هل أحتاج إلى الموافقة على المنشورات قبل نشرها؟",
    },
    answer: {
      sv: "Ja, du godkänner innehållsplanen och kan granska inläggen innan de publiceras. När vi har lärt känna ditt företag och din ton kan du välja hur mycket du vill vara involverad.",
      en: "Yes — you approve the content plan and can review posts before they go live. Once we've got to know your business and your tone, you can choose how involved you want to be.",
      ar: "نعم، توافق على خطة المحتوى ويمكنك مراجعة المنشورات قبل نشرها. وبعد أن نتعرف على شركتك وأسلوبك، يمكنك اختيار مدى مشاركتك.",
    },
  },
  {
    id: "faq-saas-mvp",
    scope: { serviceKey: "saas-development" },
    question: {
      sv: "Vad är en MVP och varför börja med en?",
      en: "What is an MVP, and why start with one?",
      ar: "ما هو MVP ولماذا نبدأ به؟",
    },
    answer: {
      sv: "En MVP, minimum viable product, är den minsta version av en produkt som löser kärnproblemet för användarna. Genom att börja där kan du testa idén på riktiga användare, få feedback och undvika att lägga tid och pengar på funktioner som ingen efterfrågar.",
      en: "An MVP, or minimum viable product, is the smallest version of a product that solves the core problem for its users. Starting there lets you test the idea on real users, get feedback, and avoid spending time and money on features nobody asks for.",
      ar: "المنتج الأولي القابل للتطبيق (MVP) هو أصغر نسخة من المنتج تحل المشكلة الأساسية لمستخدميه. والبدء به يتيح لك اختبار الفكرة على مستخدمين حقيقيين والحصول على ملاحظاتهم، وتجنب إنفاق الوقت والمال على ميزات لا يطلبها أحد.",
    },
  },
  {
    id: "faq-saas-ownership",
    scope: { serviceKey: "saas-development" },
    question: {
      sv: "Vem äger koden till min app?",
      en: "Who owns the code for my app?",
      ar: "من يملك الشيفرة البرمجية لتطبيقي؟",
    },
    answer: {
      sv: "Ägande av kod och rättigheter regleras i avtalet innan projektet startar. Utgångspunkten är att du som kund ska ha tillgång till källkoden och kunna vidareutveckla produkten, även med andra leverantörer.",
      en: "Ownership of code and rights is set out in the agreement before the project starts. The starting point is that you, as the client, have access to the source code and can continue developing the product, including with other providers.",
      ar: "تُحدَّد ملكية الشيفرة والحقوق في الاتفاقية قبل بدء المشروع. والمبدأ أن تكون لك كعميل صلاحية الوصول إلى الشيفرة المصدرية وإمكانية تطوير المنتج مستقبلًا، حتى مع مزودين آخرين.",
    },
  },
  {
    id: "faq-mobile-app-ios-android",
    scope: { serviceKey: "mobile-app-development" },
    question: {
      sv: "Behöver jag bygga två appar för iOS och Android?",
      en: "Do I need to build two apps for iOS and Android?",
      ar: "هل أحتاج إلى بناء تطبيقين منفصلين لنظامي iOS وأندرويد؟",
    },
    answer: {
      sv: "Oftast inte. Med plattformsoberoende utveckling byggs appen med en gemensam kodbas som fungerar på både iOS och Android, vilket sparar tid och gör underhållet enklare. Native-utveckling per plattform kan behövas för appar med mycket speciella krav på prestanda eller hårdvara.",
      en: "Usually not. With cross-platform development, the app is built from one shared codebase that runs on both iOS and Android, which saves time and makes maintenance simpler. Native development per platform may be needed for apps with very specific performance or hardware requirements.",
      ar: "غالبًا لا. في التطوير متعدد المنصات يُبنى التطبيق بشيفرة مشتركة تعمل على iOS وأندرويد معًا، ما يوفر الوقت ويسهّل الصيانة. وقد يلزم التطوير الأصلي لكل نظام في التطبيقات ذات المتطلبات الخاصة جدًا في الأداء أو العتاد.",
    },
  },
  {
    id: "faq-mobile-app-store",
    scope: { serviceKey: "mobile-app-development" },
    question: {
      sv: "Hur hamnar appen i App Store och Google Play?",
      en: "How does the app get into the App Store and Google Play?",
      ar: "كيف يصل التطبيق إلى App Store وGoogle Play؟",
    },
    answer: {
      sv: "Appen publiceras via utvecklarkonton hos Apple och Google, som registreras i ditt företags namn så att du äger appen. Vi förbereder beskrivningar, skärmbilder och tekniska krav och sköter inskickningen. Båda butikerna granskar appen innan den publiceras, och vi hjälper till om de har synpunkter.",
      en: "The app is published through developer accounts with Apple and Google, registered in your company's name so that you own the app. We prepare the descriptions, screenshots, and technical requirements and handle the submission. Both stores review the app before it goes live, and we help if they raise any issues.",
      ar: "يُنشر التطبيق عبر حسابات مطوّر لدى Apple وGoogle تُسجَّل باسم شركتك لتكون مالكة التطبيق. نجهّز الأوصاف ولقطات الشاشة والمتطلبات التقنية ونتولى الإرسال. وتراجع المتجران التطبيق قبل نشره، ونساعدك إذا طلبا أي تعديلات.",
    },
  },
  // Digital marketing hub (added with the keyword update)
  {
    id: "faq-digital-hire-agency",
    scope: "digital",
    question: {
      sv: "Varför anlita en marknadsföringsbyrå?",
      en: "Why hire a marketing agency?",
      ar: "لماذا تتعاقد مع وكالة تسويق؟",
    },
    answer: {
      sv: "En marknadsföringsbyrå har kunskap om webb, sök, annonsering och sociala medier som ett mindre företag sällan har internt. När du anlitar en byrå får du hjälp att prioritera rätt kanaler, undvika dyra misstag i annonseringen och följa upp vad marknadsföringen faktiskt ger — så att du kan lägga din egen tid på verksamheten.",
      en: "A marketing agency brings know-how in web, search, advertising, and social media that a smaller business rarely has in-house. Hiring an agency helps you prioritize the right channels, avoid costly advertising mistakes, and track what your marketing actually delivers — so you can spend your own time on running the business.",
      ar: "تمتلك وكالة التسويق خبرة في المواقع والبحث والإعلانات ووسائل التواصل نادرًا ما تتوفر داخل الشركات الصغيرة. ويساعدك التعاقد مع وكالة على اختيار القنوات المناسبة وتجنب الأخطاء الإعلانية المكلفة ومتابعة ما يحققه التسويق فعلًا — لتتفرغ لإدارة عملك.",
    },
  },
  // UI/UX design (content/services-digital.ts)
  {
    id: "faq-uiux-difference",
    scope: { serviceKey: "ui-ux-design" },
    question: {
      sv: "Vad är skillnaden mellan UI-design och UX-design?",
      en: "What's the difference between UI design and UX design?",
      ar: "ما الفرق بين تصميم UI وتصميم UX؟",
    },
    answer: {
      sv: "UX-design (user experience) handlar om hur något fungerar: flöden, struktur och hur lätt det är för användaren att nå sitt mål. UI-design (user interface) handlar om hur det ser ut: layout, färger, typografi och knappar. Bra digitala tjänster behöver båda, och vi arbetar med dem tillsammans.",
      en: "UX design (user experience) is about how something works: flows, structure, and how easily users reach their goal. UI design (user interface) is about how it looks: layout, colors, typography, and buttons. Good digital services need both, and we work on them together.",
      ar: "يهتم تصميم UX (تجربة المستخدم) بطريقة عمل الخدمة: مسارات الاستخدام والهيكل ومدى سهولة وصول المستخدم إلى هدفه. أما تصميم UI (واجهة المستخدم) فيهتم بالشكل: التخطيط والألوان والخطوط والأزرار. تحتاج الخدمات الرقمية الجيدة إلى كليهما، ونعمل عليهما معًا.",
    },
  },
  {
    id: "faq-uiux-design-system",
    scope: { serviceKey: "ui-ux-design" },
    question: {
      sv: "Behöver mitt företag ett designsystem?",
      en: "Does my business need a design system?",
      ar: "هل تحتاج شركتي إلى نظام تصميم؟",
    },
    answer: {
      sv: "Om du har eller planerar flera digitala produkter, eller om flera personer bygger på samma tjänst, sparar ett designsystem tid och ger ett enhetligt resultat. För en enklare webbplats räcker det ofta med en tydlig stilguide, som kan växa till ett designsystem senare.",
      en: "If you have or plan several digital products, or several people build on the same service, a design system saves time and keeps the result consistent. For a simpler website, a clear style guide is often enough, and it can grow into a design system later.",
      ar: "إذا كانت لديك أو تخطط لعدة منتجات رقمية، أو كان أكثر من شخص يعمل على الخدمة نفسها، فإن نظام التصميم يوفر الوقت ويضمن نتيجة متناسقة. أما للموقع البسيط فغالبًا ما يكفي دليل أسلوب واضح يمكن أن يتطور لاحقًا إلى نظام تصميم.",
    },
  },
  // Custom system development (content/services-digital.ts)
  {
    id: "faq-systems-cost",
    scope: { serviceKey: "custom-system-development" },
    question: {
      sv: "Vad kostar systemutveckling?",
      en: "How much does custom software development cost?",
      ar: "كم تكلفة تطوير نظام مخصص؟",
    },
    answer: {
      sv: "Priset för systemutveckling beror på hur många funktioner och användare systemet ska ha, vilka integrationer som behövs och om det byggs i etapper. Vi börjar ofta med de delar som sparar mest tid och bygger vidare därifrån. Efter en första genomgång får du en offert utifrån era behov.",
      en: "The price depends on how many features and users the system needs, which integrations are required, and whether it's built in stages. We often start with the parts that save the most time and build from there. After an initial review, you'll receive a quote based on your needs.",
      ar: "تعتمد التكلفة على عدد الميزات والمستخدمين في النظام، والتكاملات المطلوبة، وما إذا كان سيُبنى على مراحل. وغالبًا ما نبدأ بالأجزاء التي توفر أكبر قدر من الوقت ثم نبني عليها. وبعد مراجعة أولية تحصل على عرض سعر مبني على احتياجاتكم.",
    },
  },
  {
    id: "faq-systems-integrations",
    scope: { serviceKey: "custom-system-development" },
    question: {
      sv: "Kan ett skräddarsytt system kopplas till de program vi redan använder?",
      en: "Can a custom system connect to the software we already use?",
      ar: "هل يمكن ربط النظام المخصص بالبرامج التي نستخدمها حاليًا؟",
    },
    answer: {
      sv: "Oftast ja. Många moderna program, till exempel ekonomi-, boknings- och CRM-system, har API:er som gör det möjligt att utbyta uppgifter automatiskt. Vi går igenom vilka program ni använder och vilka kopplingar som är möjliga innan arbetet startar.",
      en: "Usually, yes. Many modern programs, such as finance, booking, and CRM systems, have APIs that make it possible to exchange data automatically. We go through which software you use and which connections are possible before the work starts.",
      ar: "في الغالب نعم. فكثير من البرامج الحديثة، مثل الأنظمة المحاسبية وأنظمة الحجز وأنظمة CRM، توفر واجهات API تتيح تبادل البيانات تلقائيًا. ونراجع البرامج التي تستخدمونها والروابط الممكنة قبل بدء العمل.",
    },
  },
  // SaaS development (added with the keyword update)
  {
    id: "faq-saas-cost",
    scope: { serviceKey: "saas-development" },
    question: {
      sv: "Vad kostar det att utveckla en SaaS?",
      en: "How much does it cost to develop a SaaS product?",
      ar: "كم تكلفة تطوير منتج SaaS؟",
    },
    answer: {
      sv: "Det beror på hur många funktioner första versionen behöver, vilka integrationer och betalningslösningar som ska ingå och hur produkten ska vidareutvecklas. Genom att börja med en avgränsad MVP håller du nere den första investeringen. Efter ett första samtal får du en uppskattning utifrån din idé.",
      en: "It depends on how many features the first version needs, which integrations and payment solutions it should include, and how the product will be developed further. Starting with a tightly scoped MVP keeps the initial investment down. After an initial conversation, you'll receive an estimate based on your idea.",
      ar: "يعتمد ذلك على عدد الميزات التي تحتاجها النسخة الأولى، والتكاملات وحلول الدفع المطلوبة، وخطة تطوير المنتج لاحقًا. والبدء بنسخة MVP محددة النطاق يبقي الاستثمار الأولي منخفضًا. وبعد محادثة أولية تحصل على تقدير مبني على فكرتك.",
    },
  },
];
