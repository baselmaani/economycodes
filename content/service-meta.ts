import type { Localized } from "./types";

/**
 * Search-result copy for each service page: a keyword-led <title> (without
 * the " | Economy Codes" suffix the layout adds) and a meta description.
 * Kept separate from content/services.ts, whose `summary` is 200-350
 * characters -- right for the page itself but cut off in search results.
 * Limits enforced by tests/unit/content-integrity.test.ts: title <= 44
 * characters (60 with the suffix), description 70-160 characters. Claims must
 * stay within what each service's own summary already says.
 */
export interface ServiceMeta {
  title: Localized<string>;
  description: Localized<string>;
}

export const serviceMeta: Record<string, ServiceMeta> = {
  bookkeeping: {
    title: {
      sv: "Löpande bokföring – bokföringsbyrå i Sverige",
      en: "Bookkeeping services in Sweden",
      ar: "مسك الدفاتر في السويد – محاسب للشركات",
    },
    description: {
      sv: "Löpande bokföring för aktiebolag, enskilda firmor och föreningar i hela Sverige från en Srf-auktoriserad byrå. Se vad lagen kräver och hur vi arbetar.",
      en: "Bookkeeping services in Sweden for limited companies, sole traders and associations, from an Srf-authorized firm. See what the law requires and how we work.",
      ar: "مسك الدفاتر في السويد للشركات المحدودة والفردية والجمعيات من مكتب محاسبة معتمد من Srf. اعرف ما يشترطه القانون وكيف نعمل.",
    },
  },
  "vat-reporting": {
    title: {
      sv: "Momsdeklaration – hjälp med moms för företag",
      en: "VAT return help in Sweden (momsdeklaration)",
      ar: "إقرار ضريبة القيمة المضافة (moms) في السويد",
    },
    description: {
      sv: "Hjälp med momsdeklaration per månad, kvartal eller år från en Srf-auktoriserad byrå. Se momssatser 2026–2027, sista dagar och EU-regler.",
      en: "VAT return help in Sweden for monthly, quarterly or yearly VAT from an Srf-authorized firm. See the 2026–2027 rates, deadlines and EU rules.",
      ar: "مساعدة في إقرار ضريبة القيمة المضافة في السويد من مكتب معتمد من Srf. اطّلع على النسب لعامي 2026 و2027 والمواعيد وقواعد الاتحاد الأوروبي.",
    },
  },
  "tax-reporting": {
    title: {
      sv: "Deklaration för företag: NE-bilaga och INK2",
      en: "Business tax return in Sweden: NE and INK2",
      ar: "الإقرار الضريبي للشركات في السويد",
    },
    description: {
      sv: "Deklaration för företag: NE-bilaga för enskild firma, INK2 för aktiebolag och K10 för delägare. Srf-auktoriserad byrå som bevakar dina sista dagar.",
      en: "Business tax returns in Sweden: the NE-bilaga for sole traders, INK2 for limited companies and K10 for owners. Srf-authorized firm that tracks your deadlines.",
      ar: "الإقرار الضريبي للشركات في السويد: ملحق NE للشركة الفردية وإقرار INK2 للشركة المحدودة ونموذج K10. مكتب معتمد من Srf يتابع مواعيدك النهائية.",
    },
  },
  "business-registration": {
    title: {
      sv: "Starta företag i Sverige: AB, enskild firma",
      en: "Company registration in Sweden, step by step",
      ar: "فتح شركة في السويد: التسجيل خطوة بخطوة",
    },
    description: {
      sv: "Starta företag eller aktiebolag i Sverige: avgifter, F-skatt och registrering hos Bolagsverket förklarat av en Srf-auktoriserad byrå. Hjälp även på arabiska.",
      en: "Company registration in Sweden: limited company, sole trader or partnership, with Bolagsverket fees and F-skatt explained by an Srf-authorized firm.",
      ar: "فتح شركة في السويد: شركة محدودة أو فردية أو تضامن، مع شرح رسوم Bolagsverket وشهادة F-skatt. مكتب معتمد من Srf يرافقك بالعربية خطوة بخطوة.",
    },
  },
  "association-formation": {
    title: {
      sv: "Starta förening: ideell eller ekonomisk",
      en: "Start an association in Sweden",
      ar: "تأسيس جمعية في السويد",
    },
    description: {
      sv: "Starta förening eller bilda ideell förening: stadgar, protokoll, SKV 8400 och registrering hos Bolagsverket. Srf-auktoriserad byrå, hjälp även på arabiska.",
      en: "Start an association in Sweden: statutes, minutes, an organisation number from Skatteverket and Bolagsverket registration. Srf-authorized firm.",
      ar: "تأسيس جمعية في السويد: النظام الأساسي والمحضر والرقم التنظيمي من Skatteverket والتسجيل لدى Bolagsverket. مكتب معتمد من Srf يخدمكم بالعربية.",
    },
  },
  "feasibility-budget": {
    title: {
      sv: "Affärsplan, budget och kalkyl för företag",
      en: "Business plan and budget in Sweden",
      ar: "دراسة جدوى وخطة عمل وميزانية",
    },
    description: {
      sv: "Affärsplan, budget och kalkyl med 2026 års skatter och avgifter: resultatbudget och likviditetsbudget du kan visa för banken. Hjälp även på arabiska.",
      en: "A business plan for Sweden with income and cash flow budgets based on 2026 taxes and contributions, ready to show your bank. Srf-authorized firm.",
      ar: "دراسة جدوى وخطة عمل بميزانية أرباح وميزانية سيولة وفق ضرائب 2026، جاهزة لتقديمها إلى البنك. مكتب محاسبة معتمد من Srf يخدمك بالعربية.",
    },
  },
  contracts: {
    title: {
      sv: "Avtal för företag: administrativt stöd",
      en: "Business contracts support in Sweden",
      ar: "العقود التجارية: دعم إداري قبل التوقيع",
    },
    description: {
      sv: "Avtal för företag: vi går igenom pris, betalningsvillkor, avtalstid och F-skatt innan du skriver under. Administrativt stöd; juridiska frågor till jurist.",
      en: "Business contracts support: we check price, payment terms, contract period and F-skatt before you sign. Administrative help; legal questions go to a lawyer.",
      ar: "العقود التجارية: نراجع السعر وشروط الدفع ومدة العقد وشهادة F-skatt قبل أن توقّع. دعم إداري بالعربية، والمسائل القانونية لمحامٍ مختص.",
    },
  },
  "investment-establishment": {
    title: {
      sv: "Etablera företag i Sverige från utlandet",
      en: "Start a company in Sweden as a foreigner",
      ar: "تأسيس شركة في السويد من الخارج",
    },
    description: {
      sv: "Etablera företag i Sverige från utlandet: styrelsens bosättningskrav, delgivningsmottagare och F-skatt. Inte en migrationstjänst. Hjälp på arabiska.",
      en: "Start a company in Sweden as a foreigner: EEA board rules, delgivningsmottagare and F-skatt explained. Not a migration service. Help in English and Arabic.",
      ar: "تأسيس شركة في السويد من الخارج: شروط إقامة مجلس الإدارة ومستلم التبليغات وشهادة F-skatt. ليست خدمة هجرة. نشرح لك كل خطوة بالعربية.",
    },
  },
  payroll: {
    title: {
      sv: "Löneadministration och lönebyrå i Sverige",
      en: "Payroll services in Sweden for employers",
      ar: "إدارة الرواتب للشركات في السويد",
    },
    description: {
      sv: "Löneadministration för företag: lönekörning, lönespecifikationer och arbetsgivardeklaration. Auktoriserad lönekonsult, på svenska, engelska och arabiska.",
      en: "Payroll services in Sweden: pay runs, payslips and the monthly employer declaration (AGI). Authorized payroll consultant, in English, Swedish and Arabic.",
      ar: "إدارة الرواتب للشركات في السويد: تشغيل الرواتب وقسائمها وإقرار صاحب العمل الشهري. مستشار رواتب معتمد، بالعربية والسويدية والإنجليزية.",
    },
  },
  "annual-closing": {
    title: {
      sv: "Bokslut och årsredovisning för aktiebolag",
      en: "Annual accounts and annual reports in Sweden",
      ar: "الحسابات الختامية والتقرير السنوي في السويد",
    },
    description: {
      sv: "Bokslut och årsredovisning för aktiebolag, årsbokslut för enskild firma. Fastställelseintyg och inlämning till Bolagsverket. Srf-auktoriserad byrå.",
      en: "Annual accounts in Sweden: the annual report for limited companies and year-end accounts for sole traders, filed with Bolagsverket. Srf-authorized firm.",
      ar: "الحسابات الختامية (bokslut) والتقرير السنوي للشركات المحدودة والحسابات السنوية للشركة الفردية، وتقديمها إلى Bolagsverket. مكتب معتمد من Srf.",
    },
  },
  advisory: {
    title: {
      sv: "Ekonomisk rådgivning för småföretag",
      en: "Small business financial advice in Sweden",
      ar: "استشارات مالية للشركات في السويد",
    },
    description: {
      sv: "Ekonomisk rådgivning för småföretag: lön eller utdelning enligt nya 3:12-reglerna 2026, preliminärskatt och kontrollbalansräkning. Räknat på dina siffror.",
      en: "Financial advice for small businesses: salary or dividends under the new 3:12 rules for 2026, preliminary tax and equity checks. Worked out on your numbers.",
      ar: "استشارات مالية للشركات: الراتب أم توزيع الأرباح وفق قواعد 3:12 الجديدة لعام 2026، والضريبة المسبقة، وحماية رأس المال. نحسبها بأرقامك وبالعربية.",
    },
  },
  "bookkeeping-correction": {
    title: {
      sv: "Rätta fel i bokföringen – så görs rättelsen",
      en: "Correcting bookkeeping errors in Sweden",
      ar: "تصحيح أخطاء المحاسبة في السويد",
    },
    description: {
      sv: "Hjälp att rätta fel i bokföringen: fel moms, privata kostnader, saknade verifikationer och inlämnade deklarationer. Se hur en rättelsepost görs.",
      en: "Help correcting bookkeeping errors: wrong VAT, private costs, missing vouchers and filed returns. See how a correction entry is made.",
      ar: "مساعدة في تصحيح أخطاء المحاسبة: ضريبة خاطئة ومصاريف شخصية ومستندات مفقودة وإقرارات مقدَّمة. اعرف كيف يُعد قيد التصحيح.",
    },
  },
  "fortnox-support": {
    title: {
      sv: "Fortnox-hjälp från en redovisningskonsult",
      en: "Fortnox accountant: help in your Fortnox",
      ar: "محاسب Fortnox: مساعدة داخل برنامجك",
    },
    description: {
      sv: "Fortnox-hjälp från en Srf-auktoriserad redovisningskonsult: uppsättning, momskoder, bankavstämning och periodavslut. Behåll Fortnox och få hjälp där.",
      en: "Fortnox accountant from an Srf-authorized firm: setup, VAT codes, bank reconciliation and period closing. Keep using Fortnox and get help right there.",
      ar: "محاسب Fortnox من مكتب معتمد من Srf: الإعداد ورموز الضريبة ومطابقة البنك وإغلاق الفترات. احتفظ ببرنامجك واحصل على المساعدة فيه.",
    },
  },
  "car-dealership-accounting": {
    title: {
      sv: "Bokföring för bilhandlare – VMB för bilar",
      en: "Car dealer accounting and VMB in Sweden",
      ar: "محاسبة تجار السيارات وضريبة هامش الربح VMB",
    },
    description: {
      sv: "Bokföring för bilhandlare: VMB räknad bil för bil, lagerregister per fordon och momsdeklaration. Se räkneexemplet och undvik de vanligaste VMB-felen.",
      en: "Car dealer accounting with VMB calculated car by car, stock records per vehicle and VAT returns. See the worked example and avoid common VMB mistakes.",
      ar: "محاسبة تجار السيارات: حساب ضريبة هامش الربح (VMB) لكل سيارة وسجل المخزون وإقرار الضريبة. اطّلع على المثال المحسوب وتجنّب الأخطاء الشائعة.",
    },
  },
  "arabic-speaking-accounting": {
    title: {
      sv: "Arabisktalande redovisningskonsult i Sverige",
      en: "Arabic-speaking accountant in Sweden",
      ar: "محاسب عربي في السويد – مكتب محاسبة معتمد",
    },
    description: {
      sv: "Arabisktalande redovisningskonsult, auktoriserad av Srf: moms, F-skatt, bokslut och brev från Skatteverket förklarade på arabiska. Skriv till oss på arabiska.",
      en: "Arabic-speaking accountant in Sweden, Srf-authorized: VAT, F-skatt, year-end accounts and Skatteverket letters explained in Arabic. Write to us in Arabic.",
      ar: "محاسب عربي في السويد معتمد من Srf: نشرح لك بالعربية الضريبة وشهادة F والحسابات الختامية ورسائل مصلحة الضرائب. راسلنا بالعربية.",
    },
  },
  "website-creation": {
    title: {
      sv: "Webbyrå – webbdesign & hemsida för företag",
      en: "Website design for businesses in Sweden",
      ar: "تصميم مواقع إلكترونية للشركات في السويد",
    },
    description: {
      sv: "Webbdesign och webbutveckling för företag: professionella, mobilanpassade hemsidor för småföretag – även flerspråkiga. Byggda med SEO från start.",
      en: "Fast, mobile-friendly websites for small businesses in Sweden – including multilingual sites in Swedish, English and Arabic, built with SEO.",
      ar: "مواقع سريعة ومتوافقة مع الجوال للشركات الصغيرة في السويد، بما فيها مواقع متعددة اللغات بالعربية والسويدية والإنجليزية ومهيأة لمحركات البحث.",
    },
  },
  seo: {
    title: {
      sv: "SEO-byrå – sökmotoroptimering i Sverige",
      en: "SEO services for businesses in Sweden",
      ar: "خدمات تحسين محركات البحث SEO في السويد",
    },
    description: {
      sv: "Sökmotoroptimering för företag: teknisk SEO, innehåll, lokal sökmotoroptimering och Google-företagsprofil – med tydliga rapporter om utvecklingen.",
      en: "Get found on Google when customers search. Technical SEO, content, local visibility and Google Business Profile – with clear progress reports.",
      ar: "اظهر في جوجل عندما يبحث العملاء. تحسين تقني ومحتوى وظهور محلي وملف النشاط التجاري على جوجل — مع تقارير واضحة عن التقدم.",
    },
  },
  aeo: {
    title: {
      sv: "AEO – syns i Googles svar och AI-svar",
      en: "AEO – answer engine optimization",
      ar: "تحسين محركات الإجابة AEO",
    },
    description: {
      sv: "Answer Engine Optimization: vi strukturerar ditt innehåll med tydliga svar, vanliga frågor och strukturerad data som Google och AI-assistenter återger.",
      en: "Answer engine optimization: we structure your content with clear answers, FAQs and structured data so Google and AI assistants can present it.",
      ar: "تحسين محركات الإجابة: ننظّم محتواك بإجابات واضحة وأسئلة شائعة وبيانات منظمة ليعرضه جوجل ومساعدو الذكاء الاصطناعي.",
    },
  },
  geo: {
    title: {
      sv: "GEO – synas i ChatGPT och AI-sök",
      en: "GEO – get recommended by ChatGPT & AI search",
      ar: "الظهور في ChatGPT وبحث الذكاء الاصطناعي GEO",
    },
    description: {
      sv: "Generative Engine Optimization: hjälp att ditt företag nämns av ChatGPT, Gemini, Perplexity och Googles AI-översikter, med korrekt information.",
      en: "Generative engine optimization: help your business get mentioned by ChatGPT, Gemini, Perplexity and Google AI Overviews, with accurate information.",
      ar: "تحسين الظهور في محركات الذكاء الاصطناعي: ساعد شركتك على الظهور في ChatGPT وGemini وPerplexity وملخصات جوجل بمعلومات دقيقة.",
    },
  },
  "social-media-ads": {
    title: {
      sv: "Annonsering på Facebook och Instagram",
      en: "Facebook, Instagram & TikTok advertising",
      ar: "إعلانات فيسبوك وإنستغرام وتيك توك",
    },
    description: {
      sv: "Annonser på Facebook, Instagram, TikTok och LinkedIn för småföretag – rätt målgrupp, språk och område, mätt i förfrågningar och försäljning.",
      en: "Ad campaigns on Facebook, Instagram, TikTok and LinkedIn for small businesses – the right audience, language and area, measured on enquiries and sales.",
      ar: "حملات إعلانية على فيسبوك وإنستغرام وتيك توك ولينكدإن للشركات الصغيرة — الجمهور واللغة والمنطقة المناسبة، مع قياس الاستفسارات والمبيعات.",
    },
  },
  "google-ads": {
    title: {
      sv: "Google Ads-byrå – hjälp med Google Ads",
      en: "Google Ads management in Sweden",
      ar: "إدارة إعلانات جوجل في السويد",
    },
    description: {
      sv: "Annonsering på Google som syns när kunderna söker. Sökannonser, Performance Max och YouTube med konverteringsspårning – se vad varje förfrågan kostar.",
      en: "Appear at the top when customers search. Search ads, Performance Max and YouTube with conversion tracking – so you can see what each enquiry costs.",
      ar: "اظهر في أعلى النتائج عندما يبحث العملاء. إعلانات البحث وPerformance Max ويوتيوب مع تتبع التحويلات لتعرف تكلفة كل استفسار.",
    },
  },
  "social-media-management": {
    title: {
      sv: "Sociala medier för företag i Sverige",
      en: "Social media management in Sweden",
      ar: "إدارة وسائل التواصل للشركات في السويد",
    },
    description: {
      sv: "Hantering av sociala medier för företag – innehållsplan, inlägg, bilder och korta videor på svenska, engelska och arabiska, utan att det tar din tid.",
      en: "Active, professional social media – content plan, posts, images and short videos in Swedish, English and Arabic, without taking up your time.",
      ar: "حسابات تواصل اجتماعي نشطة واحترافية — خطة محتوى ومنشورات وصور وفيديوهات قصيرة بالعربية والسويدية والإنجليزية دون أن تأخذ من وقتك.",
    },
  },
  "saas-development": {
    title: {
      sv: "SaaS-utvecklingsbyrå – SaaS & MVP",
      en: "SaaS & MVP development in Sweden",
      ar: "تطوير منتجات SaaS وMVP في السويد",
    },
    description: {
      sv: "SaaS-utveckling från grunden: vi hjälper startups och företag att bygga SaaS-produkt och MVP – och står för vidareutvecklingen med modern, säker teknik.",
      en: "SaaS development from scratch: we help startups and businesses build a SaaS product and MVP – then handle further development with modern, secure tech.",
      ar: "تطوير SaaS من الصفر: نساعد الشركات الناشئة والشركات على بناء منتج SaaS ونسخة MVP، ثم نتولى التطوير المستمر بتقنيات حديثة وآمنة.",
    },
  },
  "mobile-app-development": {
    title: {
      sv: "Apputveckling iOS & Android i Sverige",
      en: "iOS and Android app development in Sweden",
      ar: "تطوير تطبيقات iOS وأندرويد في السويد",
    },
    description: {
      sv: "Mobilappar för iOS och Android – från idé och design till App Store och Google Play, med en gemensam kodbas som håller nere tid och kostnad.",
      en: "Mobile apps for iOS and Android – from idea and design to the App Store and Google Play, with one shared codebase that keeps time and cost down.",
      ar: "تطبيقات جوال لنظامي iOS وأندرويد — من الفكرة والتصميم إلى App Store وGoogle Play، بشيفرة مشتركة تقلل الوقت والتكلفة.",
    },
  },
  "ui-ux-design": {
    title: {
      sv: "UX-designbyrå – UI/UX-design för företag",
      en: "UI/UX design agency in Sweden",
      ar: "تصميم واجهات وتجربة المستخدم UI/UX",
    },
    description: {
      sv: "UI/UX-design för webbplatser, SaaS och webbapplikationer – användarflöden, prototyp av app, UI-design och designsystem för företag.",
      en: "UI/UX design for websites, SaaS and web applications – user flows, clickable app prototypes, UI design and design systems for businesses.",
      ar: "تصميم UI/UX للمواقع ومنتجات SaaS وتطبيقات الويب: مسارات الاستخدام والنماذج الأولية وتصميم الواجهات وأنظمة التصميم للشركات.",
    },
  },
  "custom-system-development": {
    title: {
      sv: "Systemutveckling för företag – skräddarsytt",
      en: "Custom software development in Sweden",
      ar: "تطوير الأنظمة المخصصة للشركات في السويد",
    },
    description: {
      sv: "Skräddarsydd systemutveckling: kundportaler, bokningssystem, CRM-system, API-integrationer och automatisering av administrativa processer.",
      en: "Custom software development: customer portals, booking systems, CRM systems, API integrations and automation of admin processes for businesses.",
      ar: "تطوير أنظمة مخصصة: بوابات عملاء وأنظمة حجز وأنظمة CRM وتكاملات API وأتمتة العمليات الإدارية للشركات.",
    },
  },
};
