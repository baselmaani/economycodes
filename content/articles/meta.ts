import type { ArticleMeta } from "./types";

const PUBLISHED_AT = "2026-09-06";
const GUIDES_PUBLISHED_AT = "2026-10-19";

export const articles: ArticleMeta[] = [
  {
    id: "accounting-in-sweden-guide",
    sources: [
      {
        label: "Sveriges riksdag: Bokföringslag (1999:1078)",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/",
      },
      {
        label: "Skatteverket: När ska jag deklarera moms?",
        url: "https://www.skatteverket.se/foretag/moms/deklareramoms/narskajagdeklareramoms.4.6d02084411db6e252fe80008988.html",
      },
      {
        label: "Skatteverket: Deklarera enskild näringsverksamhet",
        url: "https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraenskildnaringsverksamhet.4.133ff59513d6f9ee2ebf00.html",
      },
      {
        label:
          "Skatteverket: Deklarera för ett aktiebolag eller en ekonomisk förening",
        url: "https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraatettaktiebolagellerenekonomiskforening.4.46ae6b26141980f1e2d1261.html",
      },
      {
        label: "Bolagsverket: Årsredovisning för aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag.759.html",
      },
      {
        label: "Bolagsverket: Revisor i aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag/revisoriaktiebolag.521.html",
      },
    ],
    slug: {
      sv: "redovisning-i-sverige-guide",
      en: "accounting-in-sweden-guide",
      ar: "المحاسبة-في-السويد",
    },
    title: {
      sv: "Redovisning för företag i Sverige: vad lagen kräver",
      en: "Accounting in Sweden: A Guide for Business Owners",
      ar: "دليل المحاسبة للشركات في السويد: ما يفرضه القانون",
    },
    excerpt: {
      sv: "Redovisning för företag i Sverige: bokföring, moms, lön, bokslut, deklaration och revisor per företagsform, med datum för 2026 och 2027.",
      en: "Accounting in Sweden by company form: bookkeeping, VAT, payroll, year-end accounts, tax returns and audit, with the 2026–2027 deadlines.",
      ar: "دليل المحاسبة للشركات في السويد حسب شكل الشركة: مسك الدفاتر والضريبة والرواتب والحسابات الختامية والإقرار، مع مواعيد 2026 و2027.",
    },
    publishedAt: GUIDES_PUBLISHED_AT,
    updatedAt: "2026-12-07",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-tax-general",
      "faq-annual-closing-difference",
      "faq-annual-closing-auditor",
      "faq-vat-period",
    ],
  },
  {
    id: "choose-marketing-agency-sweden",
    slug: {
      sv: "valja-marknadsforingsbyra-sverige",
      en: "choose-marketing-agency-sweden",
      ar: "اختيار-وكالة-تسويق-في-السويد",
    },
    title: {
      sv: "Så väljer du marknadsföringsbyrå i Sverige",
      en: "How to Choose a Marketing Agency in Sweden",
      ar: "كيف تختار وكالة تسويق في السويد",
    },
    excerpt: {
      sv: "Vad en digital marknadsföringsbyrå gör, vilka frågor du ska ställa innan du väljer byrå, och vilka varningssignaler du ska se upp med.",
      en: "What a digital marketing agency does, the questions to ask before you choose one, and the warning signs to look out for.",
      ar: "ما الذي تقدمه وكالة التسويق الرقمي، والأسئلة التي يجب طرحها قبل اختيارها، والعلامات التحذيرية التي يجب الانتباه إليها.",
    },
    publishedAt: GUIDES_PUBLISHED_AT,
    authorId: "hadi-almaani",
    faqIds: [
      "faq-digital-what-agency-does",
      "faq-seo-vs-ads",
      "faq-geo-what",
      "faq-digital-why-accounting-firm",
    ],
  },
  {
    id: "payroll-sweden-employers",
    sources: [
      {
        label: "Skatteverket: Arbetsgivaravgifter",
        url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/arbetsgivaravgifter.4.233f91f71260075abe8800020817.html",
      },
      {
        label: "Skatteverket: Belopp och procent 2026",
        url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
      },
      {
        label: "Skatteverket: När ska jag lämna arbetsgivardeklaration?",
        url: "https://www.skatteverket.se/foretag/arbetsgivare/lamnaarbetsgivardeklaration/narskajaglamnaarbetsgivardeklaration.4.361dc8c15312eff6fd13c11.html",
      },
      {
        label: "Skatteverket: Skatteavdrag",
        url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/skatteavdrag.4.233f91f71260075abe8800021121.html",
      },
      {
        label: "Skatteverket: För dig som vill starta företag",
        url: "https://www.skatteverket.se/foretag/drivaforetag/startaochregistrera/fordigsomvillstartaforetag.4.6e8a1495181dad540842251.html",
      },
      {
        label: "Försäkringskassan: Sjuklön",
        url: "https://www.forsakringskassan.se/arbetsgivare/sjukdom-och-skada/sjuklon",
      },
    ],
    slug: {
      sv: "lon-i-sverige-arbetsgivare",
      en: "payroll-in-sweden-employers",
      ar: "الرواتب-في-السويد",
    },
    title: {
      sv: "Anställa första anställd: kostnad och regler 2026–2027",
      en: "Hiring Your First Employee in Sweden: Costs and Rules",
      ar: "توظيف أول موظف في السويد: التكلفة وواجبات صاحب العمل",
    },
    excerpt: {
      sv: "Anställa första anställd: arbetsgivaravgifter 2026/2027 på 31,42 %, sänkt avgift för unga, registrera som arbetsgivare, AGI-datum och ett räkneexempel.",
      en: "Hiring your first employee in Sweden: 31.42% employer contributions in 2026–2027, youth reductions, employer registration, AGI deadlines and a worked example.",
      ar: "توظيف أول موظف في السويد: رسوم صاحب العمل (arbetsgivaravgifter) 31.42% في 2026–2027، والتخفيض للشباب، ومواعيد إقرار صاحب العمل، مع مثال محسوب.",
    },
    publishedAt: GUIDES_PUBLISHED_AT,
    updatedAt: "2026-12-07",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-payroll-contributions",
      "faq-payroll-youth",
      "faq-payroll-frequency",
      "faq-payroll-late-fee",
    ],
  },
  {
    id: "bookkeeping-records-sweden",
    sources: [
      {
        label: "Sveriges riksdag: Bokföringslag (1999:1078)",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/",
      },
      {
        label: "Skatteverket: Bokföring – vad kräver lagen?",
        url: "https://www.skatteverket.se/foretag/drivaforetag/bokforingochbokslut/bokforingvadkraverlagen.4.18e1b10334ebe8bc80005195.html",
      },
      {
        label:
          "Bokföringsnämnden: Ändringar i bokföringslagens arkiveringsregler",
        url: "https://www.bfn.se/andringar-i-bokforingslagens-arkiveringsregler/",
      },
      {
        label: "Bokföringsnämnden: Vägledning Bokföring (BFNAR 2013:2)",
        url: "https://www.bfn.se/wp-content/uploads/vl13-2-bokforing.pdf",
      },
      {
        label: "Sveriges riksdag: Brottsbalk (1962:700)",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/brottsbalk-1962700_sfs-1962-700/",
      },
    ],
    slug: {
      sv: "bokforingsunderlag-smaforetag-sverige",
      en: "bookkeeping-records-sweden",
      ar: "مستندات-المحاسبة-في-السويد",
    },
    title: {
      sv: "Hur länge ska man spara kvitton? Regler för verifikationer",
      en: "How long to keep receipts in Sweden: bookkeeping records",
      ar: "كم سنة يجب الاحتفاظ بالإيصالات في السويد؟",
    },
    excerpt: {
      sv: "Kvitton sparas till och med sjunde året efter räkenskapsåret. Så gäller digitala kvitton sedan 2024, vad en verifikation ska innehålla och när du ska bokföra.",
      en: "How long to keep receipts in Sweden: seven years after the financial year. Digital receipts since 2024, what a voucher must contain and when to book.",
      ar: "كم سنة يجب الاحتفاظ بالإيصالات في السويد؟ سبع سنوات بعد السنة المالية، مع قواعد الإيصالات الرقمية منذ 2024 ومحتوى المستند المحاسبي ومواعيد التسجيل.",
    },
    publishedAt: PUBLISHED_AT,
    updatedAt: "2026-12-07",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-bookkeeping-archive",
      "faq-bookkeeping-cash-method",
      "faq-correction-missing-voucher",
      "faq-fortnox-receipts",
    ],
  },
  {
    id: "register-aktiebolag-sweden-foreigner",
    sources: [
      {
        label: "Bolagsverket: Starta aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag",
      },
      {
        label:
          "Bolagsverket: Krav på bosättning för styrelsen i ett aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag/styrelseochverkstallandedirektoriaktiebolag/kravpabosattningforstyrelseniettaktiebolag.509.html",
      },
      {
        label: "Bolagsverket: Avgifter för aktiebolag",
        url: "https://bolagsverket.se/sjalvservice/avgifter/avgifterforaktiebolag.4358.html",
      },
      {
        label: "Sveriges riksdag: Aktiebolagslag (2005:551)",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/aktiebolagslag-2005551_sfs-2005-551/",
      },
      {
        label: "Skatteverket: För dig som vill starta företag",
        url: "https://www.skatteverket.se/foretag/drivaforetag/startaochregistrera/fordigsomvillstartaforetag.4.6e8a1495181dad540842251.html",
      },
      {
        label: "Bolagsverket: Årsredovisning för aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag.759.html",
      },
    ],
    slug: {
      sv: "registrera-aktiebolag-utlandsk-grundare",
      en: "register-aktiebolag-sweden-foreigner",
      ar: "تسجيل-شركة-محدودة-في-السويد",
    },
    title: {
      sv: "Starta aktiebolag som utländsk medborgare: krav 2026",
      en: "Register a Limited Company in Sweden as a Foreigner",
      ar: "تسجيل شركة محدودة (aktiebolag) في السويد كأجنبي",
    },
    excerpt: {
      sv: "Starta aktiebolag utan personnummer: 25 000 kr i aktiekapital, 2 400 kr i avgift, EES-krav för styrelsen och delgivningsmottagare. Steg för steg 2026.",
      en: "Register a limited company in Sweden as a foreigner: SEK 25,000 share capital, SEK 2,400 fee, the EEA board rule and the steps for 2026.",
      ar: "تسجيل شركة محدودة في السويد كأجنبي: رأس مال 25 000 كرونة، رسوم 2 400 كرونة، شرط إقامة مجلس الإدارة، والخطوات لعام 2026.",
    },
    publishedAt: PUBLISHED_AT,
    updatedAt: "2026-12-07",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-investment-residence",
      "faq-registration-cost",
      "faq-registration-time",
      "faq-investment-fskatt",
    ],
  },
  {
    id: "sweden-business-tax-deadlines",
    sources: [
      {
        label: "Skatteverket: När ska jag deklarera moms?",
        url: "https://www.skatteverket.se/foretag/moms/deklareramoms/narskajagdeklareramoms.4.6d02084411db6e252fe80008988.html",
      },
      {
        label: "Skatteverket: När ska jag lämna arbetsgivardeklaration?",
        url: "https://www.skatteverket.se/foretag/arbetsgivare/lamnaarbetsgivardeklaration/narskajaglamnaarbetsgivardeklaration.4.361dc8c15312eff6fd13c11.html",
      },
      {
        label: "Skatteverket: Deklarera för aktiebolag och ekonomisk förening",
        url: "https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraatettaktiebolagellerenekonomiskforening.4.46ae6b26141980f1e2d1261.html",
      },
      {
        label: "Skatteverket: Byråanstånd",
        url: "https://www.skatteverket.se/foretag/inkomstdeklaration/forredovisningsbyraer/byraanstand.4.5c1163881590be297b51a80.html",
      },
      {
        label: "Skatteverket: Belopp och procent 2026",
        url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
      },
      {
        label: "Bolagsverket: Årsredovisning för aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag.759.html",
      },
    ],
    slug: {
      sv: "skattedeadlines-foretag-sverige",
      en: "sweden-business-tax-deadlines",
      ar: "المواعيد-الضريبية-للشركات-في-السويد",
    },
    title: {
      sv: "Deklarationsdatum 2027 för företag: alla skattedeadlines",
      en: "Sweden business tax deadlines 2027: VAT, payroll, returns",
      ar: "مواعيد الضرائب للشركات في السويد 2027 ورسوم التأخير",
    },
    excerpt: {
      sv: "Deklarationsdatum 2027 för moms, arbetsgivardeklaration, INK2, NE och årsredovisning, med förseningsavgifterna och en kalender för ett litet aktiebolag.",
      en: "Sweden business tax deadlines 2027: VAT, employer return, INK2, NE and annual report dates, the late fees, and a calendar for a small limited company.",
      ar: "مواعيد الضرائب للشركات في السويد 2027: ضريبة القيمة المضافة وإقرار صاحب العمل وINK2 والتقرير السنوي، مع رسوم التأخير وتقويم لشركة صغيرة.",
    },
    publishedAt: PUBLISHED_AT,
    updatedAt: "2026-12-07",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-vat-deadline",
      "faq-tax-ink2-deadline",
      "faq-payroll-late-fee",
      "faq-annual-closing-late-fee",
    ],
  },
  {
    id: "start-business-sweden-without-residence-permit",
    sources: [
      {
        label: "Migrationsverket: Egen företagare",
        url: "https://www.migrationsverket.se/du-vill-ansoka/arbeta/anstalld-eller-egen-foretagare/egen-foretagare.html",
      },
      {
        label:
          "Bolagsverket: Krav på bosättning för styrelsen i ett aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag/styrelseochverkstallandedirektoriaktiebolag/kravpabosattningforstyrelseniettaktiebolag.509.html",
      },
      {
        label: "Bolagsverket: Avgifter för aktiebolag",
        url: "https://bolagsverket.se/sjalvservice/avgifter/avgifterforaktiebolag.4358.html",
      },
      {
        label: "Skatteverket: Registrera utländsk verksamhet i Sverige",
        url: "https://www.skatteverket.se/foretag/internationellt/utlandskaforetagisverige/registreraverksamhet.4.569165a01749e7ae7893042.html",
      },
      {
        label: "Skatteverket: Samordningsnummer",
        url: "https://www.skatteverket.se/privat/folkbokforing/samordningsnummer.4.5c281c7015abecc2e201130b.html",
      },
      {
        label: "Skatteverket: För dig som vill starta företag",
        url: "https://www.skatteverket.se/foretag/drivaforetag/startaochregistrera/fordigsomvillstartaforetag.4.6e8a1495181dad540842251.html",
      },
    ],
    slug: {
      sv: "starta-foretag-sverige-utan-uppehallstillstand",
      en: "start-business-sweden-without-residence-permit",
      ar: "تأسيس-شركة-في-السويد-بدون-تصريح-إقامة",
    },
    title: {
      sv: "Starta företag i Sverige utan uppehållstillstånd?",
      en: "Start a Business in Sweden Without a Residence Permit?",
      ar: "تأسيس شركة في السويد بدون إقامة: ما الممكن؟",
    },
    excerpt: {
      sv: "Starta företag i Sverige utan uppehållstillstånd: Bolagsverket registrerar bolaget, Migrationsverket beslutar om tillstånd. Krav och avgifter 2026.",
      en: "Start a business in Sweden without a residence permit: what Bolagsverket, Skatteverket and Migrationsverket each decide, with 2026 fees.",
      ar: "تأسيس شركة في السويد بدون إقامة: ما الذي تقرره هيئة تسجيل الشركات ومصلحة الضرائب ومصلحة الهجرة، مع رسوم 2026.",
    },
    publishedAt: PUBLISHED_AT,
    updatedAt: "2026-12-07",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-investment-guarantee",
      "faq-investment-capital",
      "faq-investment-residence",
      "faq-investment-scope",
    ],
  },
  {
    id: "arabic-speaking-accountant-sweden-why",
    slug: {
      // Renamed 2026-12-14: the old slugs targeted the Arabic-speaking
      // accountant service's keyword (config/legacy-redirects.ts).
      sv: "vanliga-missforstand-bokforing-skatt-sverige",
      en: "common-misunderstandings-swedish-accounting-tax",
      ar: "أخطاء-شائعة-في-المحاسبة-والضرائب-في-السويد",
    },
    title: {
      sv: "Vanliga missförstånd om bokföring och skatt i Sverige",
      en: "Common Misunderstandings About Swedish Accounting and Tax",
      ar: "أخطاء شائعة في المحاسبة والضرائب في السويد",
    },
    excerpt: {
      sv: "Vanliga missförstånd om bokföring och skatt i Sverige: F-skatt, moms, kontanter, uttag ur aktiebolag, kvitton och förseningsavgifter, med reglerna.",
      en: "Common misunderstandings about Swedish accounting and tax: F-skatt, VAT, cash, taking money from an AB, receipts and late fees, with the real rules.",
      ar: "أخطاء شائعة في المحاسبة والضرائب في السويد: شهادة F وضريبة القيمة المضافة والنقد وسحب المال من الشركة والإيصالات ورسوم التأخير، مع القواعد الصحيحة.",
    },
    publishedAt: PUBLISHED_AT,
    sources: [
      {
        label: "Skatteverket: Deklarera moms",
        url: "https://www.skatteverket.se/foretag/moms/deklareramoms.4.7459477810df5bccdd480006935.html",
      },
      {
        label: "Skatteverket: Ränta på skattekontot",
        url: "https://www.skatteverket.se/privat/skatter/skattekontobetalaochfatillbaka/rantapaskattekontot.4.18e1b10334ebe8bc80002582.html",
      },
      {
        label: "Skatteverket: Belopp och procent 2026",
        url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
      },
      {
        label: "Skatteverket: Utdelning från ditt fåmansföretag",
        url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/utdelningfrandittfamansforetag.4.b1014b415f3321c0de27b1.html",
      },
      {
        label: "Sveriges riksdag: Bokföringslag (1999:1078)",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/bokforingslag-19991078_sfs-1999-1078/",
      },
      {
        label: "Bolagsverket: Förseningsavgifter för aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/arsredovisningforaktiebolag/forseningsavgifteraktiebolag.797.html",
      },
    ],
    updatedAt: "2026-12-07",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-arabic-fskatt",
      "faq-vat-late",
      "faq-bookkeeping-archive",
      "faq-arabic-letter",
    ],
  },
  {
    id: "start-sole-trader-sweden",
    slug: {
      sv: "starta-enskild-firma",
      en: "start-sole-trader-business-sweden",
      ar: "فتح-شركة-فردية-في-السويد",
    },
    title: {
      sv: "Starta enskild firma 2026: steg, kostnad och skatt",
      en: "How to start a sole trader business in Sweden (2026)",
      ar: "فتح شركة فردية في السويد: الخطوات والتكاليف والضرائب",
    },
    excerpt: {
      sv: "Starta enskild firma: F-skatt via verksamt.se gratis, Bolagsverket frivilligt för 1 800 kr, egenavgifter 28,97 % 2026, momsgränsen 120 000 kr och räkneexempel.",
      en: "How to start a sole trader business in Sweden: free F-skatt, optional SEK 1,800 Bolagsverket fee, 28.97% contributions in 2026 and the VAT limit.",
      ar: "فتح شركة فردية في السويد: شهادة الضريبة F مجانًا، والتسجيل الاختياري بـ 1 800 كرونة، والرسوم الذاتية 28,97 % في 2026، وحد ضريبة القيمة المضافة.",
    },
    publishedAt: "2026-12-08",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-registration-fskatt",
      "faq-registration-sole-trader",
      "faq-vat-threshold",
      "faq-tax-ne-bilaga",
    ],
    sources: [
      {
        label: "Skatteverket: För dig som vill starta företag",
        url: "https://www.skatteverket.se/foretag/drivaforetag/startaochregistrera/fordigsomvillstartaforetag.4.6e8a1495181dad540842251.html",
      },
      {
        label: "Skatteverket: Egenavgifter och särskild löneskatt",
        url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/enskildnaringsverksamhet/egenavgifterochsarskildloneskatt.4.361dc8c15312eff6fd1f678.html",
      },
      {
        label:
          "Skatteverket: Momsbefrielse för försäljning på högst 120 000 kronor",
        url: "https://www.skatteverket.se/foretag/moms/momsregistrering/momsbefrielseforforsaljningpahogst80000kr.4.3152d9ac158968eb8fd1efe.html",
      },
      {
        label: "Verksamt.se: Enskild näringsverksamhet",
        url: "https://verksamt.se/starta/valj-foretagsform/enskild-naringsverksamhet",
      },
      {
        label: "Bolagsverket: Registrera enskild näringsverksamhet eller inte",
        url: "https://bolagsverket.se/foretag/enskildnaringsverksamhet/startaenskildnaringsverksamhet/registreraenskildnaringsverksamhetellerinte.835.html",
      },
      {
        label: "Bolagsverket: Avgifter för enskild näringsverksamhet",
        url: "https://bolagsverket.se/sjalvservice/avgifter/avgifterforenskildnaringsverksamhet.4360.html",
      },
    ],
  },
  {
    id: "sole-trader-or-aktiebolag",
    slug: {
      sv: "enskild-firma-eller-aktiebolag",
      en: "sole-trader-or-limited-company-sweden",
      ar: "شركة-فردية-أم-شركة-محدودة",
    },
    title: {
      sv: "Enskild firma eller aktiebolag? Jämförelse 2026",
      en: "Sole trader or limited company in Sweden? 2026 guide",
      ar: "شركة فردية أم شركة محدودة في السويد؟ مقارنة 2026",
    },
    excerpt: {
      sv: "Enskild firma eller aktiebolag: kapital, avgifter, ansvar, egenavgifter mot bolagsskatt 20,6 %, bokslut och datum 2026, ett räkneexempel och hur du byter form.",
      en: "Sole trader or limited company in Sweden: capital, fees, liability, contributions vs 20.6% corporate tax, accounts, deadlines and switching later.",
      ar: "شركة فردية أم شركة محدودة: رأس المال والرسوم والمسؤولية والضرائب والحسابات الختامية والمواعيد في 2026، مع مثال حسابي وطريقة التحول لاحقًا.",
    },
    publishedAt: "2026-12-08",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-registration-form",
      "faq-annual-closing-auditor",
      "faq-annual-closing-difference",
      "faq-advisory-312",
    ],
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
        label: "Skatteverket: Belopp och procent 2026",
        url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
      },
      {
        label: "Skatteverket: Belopp och procentsatser för fåmansföretag",
        url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/beloppochprocentsatser.4.34f3b0b713e2cf5455b7288.html",
      },
      {
        label:
          "Skatteverket: Ombilda enskild näringsverksamhet till aktiebolag",
        url: "https://www.skatteverket.se/foretag/drivaforetag/andraochombilda/ombildaenskildnaringsverksamhettillaktiebolag.4.70ac421612e2a997f85800085368.html",
      },
      {
        label: "Bolagsverket: Revisor i aktiebolag",
        url: "https://bolagsverket.se/foretag/aktiebolag/startaaktiebolag/revisoriaktiebolag.521.html",
      },
    ],
  },
  {
    id: "ne-bilaga-sole-trader",
    slug: {
      sv: "ne-bilaga-enskild-firma",
      en: "ne-bilaga-sole-trader-tax-return-sweden",
      ar: "ملحق-ne-للشركة-الفردية",
    },
    title: {
      sv: "NE-bilaga 2027: så deklarerar du enskild firma",
      en: "NE-bilaga sole trader tax return Sweden: 2027 guide",
      ar: "ملحق NE للشركة الفردية: دليل الإقرار الضريبي 2027",
    },
    excerpt: {
      sv: "NE-bilagan steg för steg: sista dag 3 maj 2027, schablonavdrag 25 %, periodiseringsfond, de viktigaste rutorna och ett räkneexempel för enskild firma.",
      en: "NE-bilaga for sole traders in Sweden: due 3 May 2027, the 25% standard deduction, periodiseringsfond, the key boxes and a worked example.",
      ar: "ملحق NE للشركة الفردية خطوة بخطوة: آخر موعد 3 مايو 2027، والخصم التقديري 25%، وصندوق التأجيل الضريبي، مع مثال محسوب.",
    },
    publishedAt: "2026-12-08",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-tax-ne-bilaga",
      "faq-tax-deadlines",
      "faq-annual-closing-difference",
    ],
    sources: [
      {
        label: "Skatteverket: Deklarera enskild näringsverksamhet",
        url: "https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraenskildnaringsverksamhet.4.133ff59513d6f9ee2ebf00.html",
      },
      {
        label: "Skatteverket: Skattemässiga justeringar i NE-bilagan",
        url: "https://www.skatteverket.se/foretag/inkomstdeklaration/deklareraenskildnaringsverksamhet/fyllainebilagan/skattemassigajusteringar.4.361dc8c15312eff6fd2c7d1.html",
      },
      {
        label: "Skatteverket: Egenavgifter och särskild löneskatt",
        url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/enskildnaringsverksamhet/egenavgifterochsarskildloneskatt.4.361dc8c15312eff6fd1f678.html",
      },
      {
        label: "Skatteverket: Byråanstånd",
        url: "https://www.skatteverket.se/foretag/inkomstdeklaration/forredovisningsbyraer/byraanstand.4.5c1163881590be297b51a80.html",
      },
      {
        label: "Skatteverket: Belopp och procent 2026",
        url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
      },
    ],
  },
  {
    id: "k10-3-12-rules",
    slug: {
      sv: "k10-3-12-reglerna",
      en: "k10-3-12-rules-sweden",
      ar: "قواعد-3-12-ونموذج-k10",
    },
    title: {
      sv: "3:12-reglerna 2026 och K10: nya gränsbeloppet",
      en: "3:12 rules Sweden 2026: K10 and the new gränsbelopp",
      ar: "قواعد 3:12 ونموذج K10: ما الجديد من 2026؟",
    },
    excerpt: {
      sv: "3:12-reglerna 2026: grundbelopp 322 400 kr, nytt lönebaserat utrymme, 20 % skatt på utdelning inom gränsbeloppet och när K10 lämnas, med räkneexempel.",
      en: "3:12 rules in Sweden from 2026: a SEK 322,400 basic amount, the new salary-based allowance, 20% dividend tax and when to file K10, with a worked example.",
      ar: "قواعد 3:12 ونموذج K10 من 2026: مبلغ أساسي 322 400 كرونة، وحصة جديدة مبنية على الرواتب، وضريبة 20% على توزيع الأرباح، مع مثال محسوب.",
    },
    publishedAt: "2026-12-08",
    authorId: "hadi-almaani",
    faqIds: ["faq-tax-k10", "faq-tax-general", "faq-advisory-scope"],
    sources: [
      {
        label: "Skatteverket: Beräkna ditt gränsbelopp",
        url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/beraknadittgransbelopp.4.4a54dc8b19aa6175a152359.html",
      },
      {
        label: "Skatteverket: Belopp och procentsatser för fåmansföretag",
        url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/beloppochprocentsatser.4.34f3b0b713e2cf5455b7288.html",
      },
      {
        label: "Skatteverket: Utdelning från ditt fåmansföretag",
        url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/utdelningfrandittfamansforetag.4.b1014b415f3321c0de27b1.html",
      },
      {
        label: "Skatteverket: Fåmansföretag och kvalificerade andelar",
        url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/famansforetagochkvalificeradeandelar.4.6efe6285127ab4f1d2580001532.html",
      },
      {
        label: "Skatteverket: Regler för fåmansföretag, översikt",
        url: "https://www.skatteverket.se/foretag/drivaforetag/foretagsformer/famansforetag/reglerforfamansforetagenoversikt.4.41f1c61d16193087d7f4d82.html",
      },
      {
        label: "Riksdagen: Skattefrågor i budgetpropositionen för 2026 (SkU1y)",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/yttrande/skattefragor-i-budgetpropositionen-for-2026_hd05sku1y/html/",
      },
    ],
  },
  {
    id: "f-skatt-sweden",
    slug: {
      sv: "f-skatt",
      en: "f-tax-certificate-sweden",
      ar: "شهادة-الضريبة-f-في-السويد",
    },
    title: {
      sv: "F-skatt: ansök, preliminärskatt och FA-skatt",
      en: "F-tax certificate Sweden (F-skatt): apply and pay",
      ar: "شهادة الضريبة F (F-skatt): الطلب والضريبة المسبقة",
    },
    excerpt: {
      sv: "F-skatt eller FA-skatt? Så ansöker du gratis på verksamt.se, betalar preliminärskatt varje månad och vad köparen gör om F-skatten saknas.",
      en: "F-tax certificate Sweden (F-skatt): F, FA or A-tax, how to apply free on verksamt.se, monthly preliminary tax, and the 30% rule when F-tax is missing.",
      ar: "شهادة الضريبة F (F-skatt) في السويد: الفرق بينها وبين FA وA، وطلبها مجانًا، ودفع الضريبة المسبقة شهريًا، وما يلزم عند غيابها.",
    },
    publishedAt: "2026-12-08",
    authorId: "hadi-almaani",
    faqIds: [
      "faq-registration-fskatt",
      "faq-contracts-fskatt",
      "faq-tax-general",
    ],
    sources: [
      {
        label: "Skatteverket: F- och FA-skatt",
        url: "https://www.skatteverket.se/foretag/drivaforetag/startaochregistrera/fochfaskatt.4.58d555751259e4d661680006355.html",
      },
      {
        label: "Skatteverket: För dig som vill starta företag",
        url: "https://www.skatteverket.se/foretag/drivaforetag/startaochregistrera/fordigsomvillstartaforetag.4.6e8a1495181dad540842251.html",
      },
      {
        label: "Skatteverket: Preliminärskatt för företag och föreningar",
        url: "https://www.skatteverket.se/foretag/skatterochavdrag/skattekontobetalaochfatillbaka/preliminarskattforforetagochforeningar.4.233f91f71260075abe8800010616.html",
      },
      {
        label: "Skatteverket: Skatteavdrag med 30 procent",
        url: "https://www.skatteverket.se/foretag/arbetsgivare/arbetsgivaravgifterochskatteavdrag/skatteavdrag/skatteavdragmed30procent.4.5c1163881590be297b511bc9.html",
      },
      {
        label: "Sveriges riksdag: Skatteförfarandelag (2011:1244)",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/svensk-forfattningssamling/skatteforfarandelag-20111244_sfs-2011-1244/",
      },
      {
        label: "Verksamt: Enskild näringsverksamhet",
        url: "https://verksamt.se/starta/valj-foretagsform/enskild-naringsverksamhet",
      },
    ],
  },
  {
    id: "vat-rates-sweden",
    slug: {
      sv: "momssatser-sverige",
      en: "vat-rates-sweden",
      ar: "نسب-ضريبة-القيمة-المضافة-في-السويد",
    },
    title: {
      sv: "Momssatser 2026: 25, 12 och 6 procent med exempel",
      en: "VAT rates Sweden 2026: 25%, 12% and 6% with examples",
      ar: "نسب ضريبة القيمة المضافة في السويد 2026 مع أمثلة",
    },
    excerpt: {
      sv: "Momssatser 2026: vad som har 25, 12 och 6 procent, matmomsen på 6 procent till 2027, momsfri försäljning och hur du räknar ut moms från ett pris.",
      en: "VAT rates Sweden 2026: what carries 25%, 12% and 6%, the 6% food VAT until 2027, VAT-exempt sales and how to work out the VAT in a price.",
      ar: "نسب ضريبة القيمة المضافة في السويد 2026: ما يخضع لـ25 و12 و6%، وخفض ضريبة الغذاء حتى 2027، والمبيعات المعفاة، وطريقة حساب الضريبة من السعر.",
    },
    publishedAt: "2026-12-08",
    authorId: "hadi-almaani",
    faqIds: ["faq-vat-food", "faq-vat-threshold", "faq-vat-eu-services"],
    sources: [
      {
        label: "Skatteverket: Momssatser och undantag från moms",
        url: "https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/momssatserochundantagfranmoms.4.58d555751259e4d66168000409.html",
      },
      {
        label: "Skatteverket: Belopp och procent 2026",
        url: "https://www.skatteverket.se/privat/skatter/beloppochprocent/2026.4.1522bf3f19aea8075ba21.html",
      },
      {
        label:
          "Sveriges riksdag: Tillfälligt sänkt mervärdesskatt på livsmedel (SkU9)",
        url: "https://www.riksdagen.se/sv/dokument-och-lagar/dokument/betankande/tillfalligt-sankt-mervardesskatt-pa-livsmedel_hd01sku9/",
      },
      {
        label:
          "Skatteverket: Momsbefrielse vid omsättning på högst 120 000 kronor",
        url: "https://www.skatteverket.se/foretag/moms/momsregistrering/momsbefrielseforforsaljningpahogst80000kr.4.3152d9ac158968eb8fd1efe.html",
      },
      {
        label: "Skatteverket: Sälja varor till länder utanför EU",
        url: "https://www.skatteverket.se/foretag/moms/saljavarorochtjanster/forsaljningtilllanderutanforeu/saljavarortilllanderutanforeu.4.361dc8c15312eff6fd3723b.html",
      },
      {
        label: "Skatteverket: Omvänd betalningsskyldighet",
        url: "https://www.skatteverket.se/foretag/moms/sarskildamomsregler/omvandbetalningsskyldighet.4.47eb30f51122b1aaad28000258292.html",
      },
    ],
  },
];
