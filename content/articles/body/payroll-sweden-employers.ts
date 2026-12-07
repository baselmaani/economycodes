import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "Att anställa första personen kostar i regel bruttolönen plus 31,42 procent i arbetsgivaravgifter, både 2026 och 2027. En månadslön på 30 000 kr ger alltså 9 426 kr i avgifter, totalt 39 426 kr. Innan första lönen registrerar du företaget som arbetsgivare hos Skatteverket. Sedan drar du skatt enligt skattetabellen och lämnar varje månad en arbetsgivardeklaration, oftast senast den 12:e månaden efter utbetalningen.",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur registrerar man sig som arbetsgivare?",
    },
    {
      type: "paragraph",
      text: "Du anmäler företaget som arbetsgivare hos Skatteverket, enklast i e-tjänsten för företagsregistrering på verksamt.se. Det är samma tjänst som används för F-skatt och momsregistrering, och registreringen är kostnadsfri. Skatteverket kan behöva upp till sex veckor för att hantera ärendet, och längre om något behöver kompletteras, så anmäl i god tid före den första löneutbetalningen. Ett aktiebolag eller handelsbolag ska först vara registrerat hos Bolagsverket. Har du inte startat företaget ännu beskriver vi stegen under [registrera företag](service:business-registration).",
    },
    {
      type: "list",
      items: [
        "Registrera företaget som arbetsgivare hos Skatteverket",
        "Skriv ett anställningsavtal och ta reda på om ett kollektivavtal gäller för branschen",
        "Samla in den anställdes personnummer eller samordningsnummer, bankkonto och eventuellt beslut om jämkning",
        "Bestäm löneperiod och utbetalningsdag, och välj ett lönesystem som kan skapa arbetsgivardeklarationen",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Hur mycket skatt ska dras från lönen?",
    },
    {
      type: "paragraph",
      text: "För en anställd med A-skatt gör du skatteavdrag enligt skattetabellen när lönen är den anställdes huvudsakliga inkomst, med 30 procent när den är en sidoinkomst, eller enligt ett särskilt beslut från Skatteverket (jämkning). Saknar den anställde beslut om A-skatt eller SINK gör du ett förhöjt avdrag på 110 procent av tabellbeloppet. Under januari får du använda den tabell som gällde i december. Betalar du sammanlagt mindre än 1 000 kr till en person under ett år behöver du inte göra skatteavdrag. Skatten är den anställdes: den ingår i bruttolönen, och företaget håller inne den och betalar den till skattekontot tillsammans med arbetsgivaravgifterna.",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur höga är arbetsgivaravgifterna 2026 och 2027?",
    },
    {
      type: "paragraph",
      text: "Den fulla arbetsgivaravgiften är 31,42 procent av bruttolön och förmånsvärden, och den är oförändrad mellan 2026 och 2027. Avgifter betalas när ersättningen till en person uppgår till minst 1 000 kr under ett år. Två grupper har lägre avgift. Unga som vid årets ingång har fyllt 18 men inte 23 år har en tillfällig nedsättning till 20,81 procent för lön som betalas ut från 1 april 2026 till 30 september 2027, men bara på de första 25 000 kr per kalendermånad. Anställda som vid årets ingång har fyllt 67 ger bara ålderspensionsavgiften, 10,21 procent.",
    },
    {
      type: "table",
      caption:
        "Arbetsgivaravgifter per åldersgrupp 2026 och 2027 (procent av bruttolön och förmåner)",
      head: ["Anställd", "2026", "2027"],
      rows: [
        ["De flesta anställda (full avgift)", "31,42 %", "31,42 %"],
        [
          "Unga 19–23 år, lön upp till 25 000 kr per månad",
          "20,81 % för födda 2003–2007, lön utbetald från 1 april 2026 (januari–mars: 31,42 %)",
          "20,81 % för födda 2004–2008, lön utbetald till och med 30 september 2027 (därefter 31,42 %)",
        ],
        [
          "Unga 19–23 år, den del av lönen som överstiger 25 000 kr",
          "31,42 %",
          "31,42 %",
        ],
        [
          "Fyllt 67 vid årets ingång",
          "10,21 % för födda 1938–1958",
          "10,21 % för födda 1938–1959",
        ],
        ["Födda 1937 eller tidigare", "Ingen avgift", "Ingen avgift"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Vad kostar en anställd med 30 000 kr i månadslön?",
    },
    {
      type: "paragraph",
      text: "Exempel: ett aktiebolag anställer en person född 1990 med 30 000 kr i månadslön. Lönen för februari 2027 betalas ut i februari, och avgifterna räknas så här:",
    },
    {
      type: "list",
      items: [
        "Arbetsgivaravgifter: 30 000 × 31,42 % = 9 426 kr",
        "Lönekostnad per månad: 30 000 + 9 426 = 39 426 kr",
        "Lönekostnad per år: 39 426 × 12 = 473 112 kr",
        "Om den anställda i stället är född 2005: 25 000 × 20,81 % = 5 202,50 kr och 5 000 × 31,42 % = 1 571 kr, totalt 6 773,50 kr. Lönekostnaden blir 36 773,50 kr i månaden, 2 652,50 kr lägre, för lön som betalas ut till och med 30 september 2027.",
      ],
    },
    {
      type: "paragraph",
      text: "Arbetsgivaravgifterna och den avdragna skatten för februarilönen ska deklareras och vara betalda senast 12 mars 2027. Exemplet visar bara lön och lagstadgade avgifter. Utanför kalkylen ligger semesterlön, sjuklön, tjänstepension och försäkringar enligt kollektivavtal eller eget beslut, förmåner (som också ger arbetsgivaravgifter på förmånsvärdet) och kostnaden för lönesystem eller [löneadministration](service:payroll).",
    },
    {
      type: "heading",
      level: 2,
      text: "När ska arbetsgivardeklarationen lämnas?",
    },
    {
      type: "paragraph",
      text: "Arbetsgivardeklarationen (AGI) lämnas varje månad. Den har en huvuduppgift för företaget och en individuppgift för varje anställd med lön, förmåner och avdragen skatt, och sedan januari 2025 även frånvaro för föräldrapenning och vård av barn. Uppgifterna blir underlag för den anställdes förifyllda inkomstdeklaration och ersätter kontrolluppgiften för samma ersättningar. Du ska informera den anställda om vad du har redovisat, till exempel i lönespecifikationen, senast den dag deklarationen ska lämnas. Med en omsättning på högst 40 miljoner kronor ska deklarationen vara inlämnad och betalningen finnas på skattekontot senast den 12:e månaden efter utbetalningen, för juli- och decemberlön den 17:e. Faller dagen på en helg eller helgdag flyttas den till nästa vardag.",
    },
    {
      type: "table",
      caption:
        "Sista dag för arbetsgivardeklaration och betalning vid omsättning på högst 40 miljoner kronor. Datumen för 2027 är beräknade enligt lagens regler.",
      head: ["Lön utbetald i", "Sista dag 2026", "Sista dag 2027"],
      rows: [
        ["Januari", "12 februari", "12 februari"],
        ["Februari", "12 mars", "12 mars"],
        ["Mars", "13 april", "12 april"],
        ["April", "12 maj", "12 maj"],
        ["Maj", "12 juni", "14 juni"],
        ["Juni", "13 juli", "12 juli"],
        ["Juli", "17 augusti", "17 augusti"],
        ["Augusti", "14 september", "13 september"],
        ["September", "12 oktober", "12 oktober"],
        ["Oktober", "12 november", "12 november"],
        ["November", "14 december", "13 december"],
        ["December", "18 januari 2027", "17 januari 2028"],
      ],
    },
    {
      type: "paragraph",
      text: "Företag med en omsättning över 40 miljoner kronor deklarerar senast den 26:e men betalar ändå senast den 12:e, i januari den 17:e. När du väl är registrerad ska du lämna en nolldeklaration även de månader du inte betalar ut någon lön. En sen deklaration ger en förseningsavgift på 625 kr, eller 1 250 kr om den lämnas efter ett föreläggande. Övriga datum för moms och inkomstdeklaration finns i vår guide till [skattedeadlines för företag](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "Vem betalar sjuklön och semester?",
    },
    {
      type: "paragraph",
      text: "Blir den anställda sjuk betalar arbetsgivaren sjuklön i början av sjukperioden, och om sjukdomen varar längre kan den anställda få sjukpenning från Försäkringskassan. Sjuklönen går genom lönekörningen och redovisas i arbetsgivardeklarationen som annan lön. Semesterlagen ger rätt till betald semester, och semesterlön eller semesterersättning vid anställningens slut ska räknas fram i lönesystemet. Ett kollektivavtal kan ge mer än lagen. Kontrollera reglerna hos Försäkringskassan och i avtalet innan första sjukfrånvaron eller semestern, och räkna in kostnaden i budgeten från början.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vilka löneunderlag ska sparas och hur länge?",
    },
    {
      type: "paragraph",
      text: "Lönerna bokförs som alla andra affärshändelser, och lönelistor, lönespecifikationer och underlagen till arbetsgivardeklarationen är räkenskapsinformation. Den ska sparas till och med det sjunde året efter utgången av det kalenderår då räkenskapsåret avslutades. Slutar räkenskapsåret 31 december 2026 ska underlagen alltså sparas till och med 31 december 2033. Sedan 1 juli 2024 får pappersoriginal förstöras när de har överförts digitalt på ett sätt som inte riskerar att uppgifterna ändras eller försvinner. Löner och [löpande bokföring](service:bookkeeping) hänger ihop, så samma rutin bör gälla för båda.",
    },
    {
      type: "heading",
      level: 2,
      text: "Så kan vi hjälpa till",
    },
    {
      type: "paragraph",
      text: "Hadi Al Maani är auktoriserad lönekonsult (Srf) och vi hjälper arbetsgivare i hela Sverige med registrering, skatteavdrag, arbetsgivaravgifter med rätt nedsättning och arbetsgivardeklarationen varje månad, på svenska, engelska och arabiska. Läs mer om vår [löneadministration](service:payroll) eller [kontakta oss inför din första anställning](contact:payroll).",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "Hiring your first employee in Sweden usually costs the gross salary plus 31.42% in employer contributions (arbetsgivaravgifter), in both 2026 and 2027. A SEK 30,000 monthly salary adds SEK 9,426, or SEK 39,426 in total. Before the first payday you register as an employer with Skatteverket. You then withhold tax using the tax tables and file an employer declaration (AGI) every month, usually by the 12th of the following month.",
    },
    {
      type: "heading",
      level: 2,
      text: "How do you register as an employer in Sweden?",
    },
    {
      type: "paragraph",
      text: "You register the business as an employer with Skatteverket, most easily through the company registration e-service on verksamt.se. It is the same service used for F-skatt and VAT registration, and it is free of charge. Skatteverket can take up to six weeks to process a registration, longer if it needs more information, so apply well before the first payday. A limited company (aktiebolag) or trading partnership (handelsbolag) must be registered with Bolagsverket first. If the company does not exist yet, our page on [company registration](service:business-registration) explains the steps.",
    },
    {
      type: "list",
      items: [
        "Register the business as an employer with Skatteverket",
        "Sign an employment contract and check whether a collective agreement covers your industry",
        "Collect the employee's personal identity number or coordination number (samordningsnummer), bank account and any tax adjustment decision (jämkning)",
        "Set the pay period and payday, and choose payroll software that can produce the employer declaration",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "How much tax do you withhold from the salary?",
    },
    {
      type: "paragraph",
      text: "For an employee with A-skatt you withhold tax using the tax table when the salary is their main income, 30% when it is a secondary income, or according to a special decision from Skatteverket (jämkning). If the employee has no A-skatt or SINK decision, you withhold a raised amount of 110% of the table figure. In January you may keep using the table that applied in December. If you pay one person less than SEK 1,000 in total in a year, no withholding is needed. The tax belongs to the employee: it comes out of the gross salary, and the company holds it back and pays it into the tax account together with the employer contributions.",
    },
    {
      type: "heading",
      level: 2,
      text: "What are the employer contribution rates in 2026 and 2027?",
    },
    {
      type: "paragraph",
      text: "The full employer contribution rate is 31.42% of gross pay and taxable benefits, unchanged between 2026 and 2027. Contributions apply once pay to one person reaches SEK 1,000 in a year. Two groups pay less. Young people who at the start of the year have turned 18 but not 23 have a temporary rate of 20.81% on pay issued from 1 April 2026 to 30 September 2027, but only on the first SEK 25,000 per calendar month. For employees who had turned 67 at the start of the year, only the old-age pension contribution of 10.21% is paid.",
    },
    {
      type: "table",
      caption:
        "Employer contributions by age group in 2026 and 2027 (percent of gross pay and benefits)",
      head: ["Employee", "2026", "2027"],
      rows: [
        ["Most employees (full rate)", "31.42%", "31.42%"],
        [
          "Aged 19–23, pay up to SEK 25,000 a month",
          "20.81% for those born 2003–2007, pay issued from 1 April 2026 (January–March: 31.42%)",
          "20.81% for those born 2004–2008, pay issued up to 30 September 2027 (then 31.42%)",
        ],
        ["Aged 19–23, the part of pay above SEK 25,000", "31.42%", "31.42%"],
        [
          "Turned 67 at the start of the year",
          "10.21% for those born 1938–1958",
          "10.21% for those born 1938–1959",
        ],
        ["Born 1937 or earlier", "No contributions", "No contributions"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "What does an employee on SEK 30,000 a month cost?",
    },
    {
      type: "paragraph",
      text: "Example: a limited company hires someone born in 1990 on a monthly salary of SEK 30,000. The February 2027 salary is paid in February, and the contributions work out like this:",
    },
    {
      type: "list",
      items: [
        "Employer contributions: 30,000 × 31.42% = SEK 9,426",
        "Monthly employment cost: 30,000 + 9,426 = SEK 39,426",
        "Annual employment cost: 39,426 × 12 = SEK 473,112",
        "If the employee was born in 2005 instead: 25,000 × 20.81% = SEK 5,202.50 and 5,000 × 31.42% = SEK 1,571, so SEK 6,773.50 in total. The monthly cost becomes SEK 36,773.50, which is SEK 2,652.50 less, for pay issued up to 30 September 2027.",
      ],
    },
    {
      type: "paragraph",
      text: "The contributions and the tax withheld from the February salary must be declared and paid by 12 March 2027. The example covers only salary and statutory contributions. It leaves out holiday pay, sick pay, occupational pension and insurance under a collective agreement or your own policy, benefits (which also carry contributions on their taxable value), and the cost of payroll software or [payroll services](service:payroll).",
    },
    {
      type: "heading",
      level: 2,
      text: "When is the employer declaration (AGI) due?",
    },
    {
      type: "paragraph",
      text: "The employer declaration (arbetsgivardeklaration, AGI) is filed every month. It has a summary for the company and an individual return for each employee showing pay, benefits and tax withheld, and since January 2025 also absence for parental benefit and care of a sick child. The data feed the employee's pre-filled income tax return and replace the annual statement of earnings for those payments. You must tell the employee what you reported, for example on the payslip, no later than the filing deadline. With turnover of up to SEK 40 million, the declaration must be filed and the payment be in the tax account by the 12th of the month after payment, or the 17th for July and December pay. A deadline on a weekend or public holiday moves to the next weekday.",
    },
    {
      type: "table",
      caption:
        "AGI filing and payment deadlines for turnover of up to SEK 40 million. The 2027 dates are calculated from the statutory rules.",
      head: ["Salary paid in", "Deadline 2026", "Deadline 2027"],
      rows: [
        ["January", "12 February", "12 February"],
        ["February", "12 March", "12 March"],
        ["March", "13 April", "12 April"],
        ["April", "12 May", "12 May"],
        ["May", "12 June", "14 June"],
        ["June", "13 July", "12 July"],
        ["July", "17 August", "17 August"],
        ["August", "14 September", "13 September"],
        ["September", "12 October", "12 October"],
        ["October", "12 November", "12 November"],
        ["November", "14 December", "13 December"],
        ["December", "18 January 2027", "17 January 2028"],
      ],
    },
    {
      type: "paragraph",
      text: "Businesses with turnover above SEK 40 million file by the 26th but still pay by the 12th, or the 17th in January. Once registered, you must file a zero return even in months with no salary. A late declaration triggers a late-filing fee (förseningsavgift) of SEK 625, or SEK 1,250 if it is filed after a formal order. Other dates for VAT and income tax are in our guide to [business tax deadlines in Sweden](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "Who pays sick pay and holiday pay?",
    },
    {
      type: "paragraph",
      text: "When an employee falls ill, the employer pays sick pay (sjuklön) at the start of the sick period, and if the illness lasts longer the employee can receive sickness benefit from Försäkringskassan. Sick pay runs through payroll and is reported in the AGI like other pay. The Annual Leave Act (semesterlagen) gives the right to paid holiday, and holiday pay, or holiday compensation when employment ends, must be calculated in the payroll system. A collective agreement can give more than the law. Check the rules with Försäkringskassan and in the agreement before the first sick leave or holiday, and include the cost in your budget from the start.",
    },
    {
      type: "heading",
      level: 2,
      text: "Which payroll records must you keep, and for how long?",
    },
    {
      type: "paragraph",
      text: "Salaries are booked like any other business transaction, and payroll lists, payslips and the data behind each AGI are accounting records. They must be kept until the end of the seventh year after the calendar year in which the financial year ended. If your financial year ends on 31 December 2026, keep them until 31 December 2033. Since 1 July 2024, paper originals may be destroyed once they have been digitised in a way that does not risk the information being changed or lost. Payroll and [bookkeeping](service:bookkeeping) are closely linked, so one routine should cover both.",
    },
    {
      type: "heading",
      level: 2,
      text: "How we can help",
    },
    {
      type: "paragraph",
      text: "Hadi Al Maani is an authorized payroll consultant (auktoriserad lönekonsult, Srf), and we help employers across Sweden with registration, tax withholding, employer contributions with the right reductions and the monthly AGI, in English, Swedish and Arabic. Read more about our [payroll services](service:payroll) or [contact us before your first hire](contact:payroll).",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "توظيف أول موظف في السويد يكلّف عادةً الراتب الإجمالي مضافًا إليه 31.42% رسوم صاحب العمل (arbetsgivaravgifter)، في عامي 2026 و2027 على حد سواء. فراتب شهري قدره 30,000 كرونة يعني 9,426 كرونة رسومًا، أي 39,426 كرونة إجمالًا. قبل صرف أول راتب تسجّل شركتك كصاحب عمل لدى مصلحة الضرائب (Skatteverket)، ثم تقتطع الضريبة وفق جدول الضرائب وتقدّم إقرار صاحب العمل (arbetsgivardeklaration / AGI) كل شهر، غالبًا قبل يوم 12 من الشهر التالي.",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تسجّل كصاحب عمل في السويد؟",
    },
    {
      type: "paragraph",
      text: "يتم التسجيل كصاحب عمل لدى مصلحة الضرائب، وأسهل طريقة هي خدمة تسجيل الشركات الإلكترونية على موقع verksamt.se. وهي الخدمة نفسها المستخدمة لطلب شهادة الضريبة F (F-skatt) والتسجيل في ضريبة القيمة المضافة (moms)، والتسجيل مجاني. قد تحتاج مصلحة الضرائب إلى ما يصل إلى ستة أسابيع لمعالجة الطلب، وأكثر إن طلبت معلومات إضافية، لذا سجّل قبل موعد أول راتب بوقت كافٍ. ويجب أن تكون الشركة المحدودة (aktiebolag, AB) أو شركة التضامن (handelsbolag, HB) مسجلة أولًا لدى هيئة تسجيل الشركات (Bolagsverket). وإن لم تؤسس شركتك بعد، فصفحة [تسجيل الشركات](service:business-registration) تشرح الخطوات.",
    },
    {
      type: "list",
      items: [
        "تسجيل الشركة كصاحب عمل لدى مصلحة الضرائب",
        "كتابة عقد عمل والتحقق مما إذا كانت هناك اتفاقية جماعية (kollektivavtal) تشمل قطاعك",
        "جمع الرقم الشخصي (personnummer) أو رقم التنسيق (samordningsnummer) للموظف وحسابه البنكي وأي قرار بتعديل الضريبة (jämkning)",
        "تحديد فترة الراتب ويوم الصرف، واختيار برنامج رواتب يُعدّ إقرار صاحب العمل",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "كم الضريبة التي تُقتطع من الراتب؟",
    },
    {
      type: "paragraph",
      text: "للموظف الذي لديه ضريبة A (A-skatt) تقتطع الضريبة وفق جدول الضرائب إذا كان الراتب دخله الرئيسي، وبنسبة 30% إذا كان دخلًا ثانويًا، أو وفق قرار خاص من مصلحة الضرائب (jämkning). وإذا لم يكن لدى الموظف قرار A-skatt أو SINK، تقتطع مبلغًا أعلى يساوي 110% من مبلغ الجدول. وفي شهر يناير يجوز لك الاستمرار في استخدام جدول ديسمبر. وإذا كان مجموع ما تدفعه لشخص واحد أقل من 1,000 كرونة في السنة فلا يلزم اقتطاع ضريبة. والضريبة هنا على الموظف لا على الشركة: فهي جزء من الراتب الإجمالي، وتحتجزها الشركة وتدفعها إلى الحساب الضريبي مع رسوم صاحب العمل.",
    },
    {
      type: "heading",
      level: 2,
      text: "كم تبلغ رسوم صاحب العمل في 2026 و2027؟",
    },
    {
      type: "paragraph",
      text: "تبلغ رسوم صاحب العمل الكاملة 31.42% من الراتب الإجمالي وقيمة المزايا، ولم تتغير بين 2026 و2027. وتُستحق الرسوم عندما يبلغ ما يُدفع لشخص واحد 1,000 كرونة أو أكثر في السنة. وهناك فئتان تدفعان أقل. فالشباب الذين أتمّوا 18 عامًا ولم يبلغوا 23 عامًا في بداية السنة لهم تخفيض مؤقت إلى 20.81% على الرواتب المصروفة من 1 أبريل 2026 حتى 30 سبتمبر 2027، لكن على أول 25,000 كرونة شهريًا فقط. أما الموظفون الذين أتمّوا 67 عامًا في بداية السنة فلا يُدفع عنهم إلا رسم معاش الشيخوخة بنسبة 10.21%.",
    },
    {
      type: "table",
      caption:
        "رسوم صاحب العمل حسب الفئة العمرية في 2026 و2027 (نسبة من الراتب الإجمالي والمزايا)",
      head: ["الموظف", "2026", "2027"],
      rows: [
        ["معظم الموظفين (الرسوم الكاملة)", "31.42%", "31.42%"],
        [
          "من 19 إلى 23 عامًا، الراتب حتى 25,000 كرونة شهريًا",
          "20.81% لمواليد 2003–2007، على الرواتب المصروفة من 1 أبريل 2026 (يناير–مارس: 31.42%)",
          "20.81% لمواليد 2004–2008، على الرواتب المصروفة حتى 30 سبتمبر 2027 (بعدها 31.42%)",
        ],
        [
          "من 19 إلى 23 عامًا، الجزء الذي يتجاوز 25,000 كرونة",
          "31.42%",
          "31.42%",
        ],
        [
          "أتمّ 67 عامًا في بداية السنة",
          "10.21% لمواليد 1938–1958",
          "10.21% لمواليد 1938–1959",
        ],
        ["مواليد 1937 أو قبل ذلك", "لا رسوم", "لا رسوم"],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "كم يكلّف موظف براتب 30,000 كرونة شهريًا؟",
    },
    {
      type: "paragraph",
      text: "مثال: شركة محدودة توظّف شخصًا من مواليد 1990 براتب شهري قدره 30,000 كرونة. يُصرف راتب فبراير 2027 في فبراير، وتُحسب الرسوم على النحو التالي:",
    },
    {
      type: "list",
      items: [
        "رسوم صاحب العمل: 30,000 × 31.42% = 9,426 كرونة",
        "تكلفة التوظيف الشهرية: 30,000 + 9,426 = 39,426 كرونة",
        "تكلفة التوظيف السنوية: 39,426 × 12 = 473,112 كرونة",
        "إذا كان الموظف من مواليد 2005: 25,000 × 20.81% = 5,202.50 كرونة، و5,000 × 31.42% = 1,571 كرونة، أي 6,773.50 كرونة إجمالًا. فتصبح التكلفة الشهرية 36,773.50 كرونة، أقل بمقدار 2,652.50 كرونة، على الرواتب المصروفة حتى 30 سبتمبر 2027.",
      ],
    },
    {
      type: "paragraph",
      text: "يجب الإقرار عن رسوم راتب فبراير والضريبة المقتطعة منه ودفعهما قبل 12 مارس 2027. ويشمل المثال الراتب والرسوم القانونية فقط، ولا يشمل أجر الإجازة، والأجر المرضي، والمعاش المهني والتأمينات وفق اتفاقية جماعية أو قرار الشركة، والمزايا (التي تُستحق عليها رسوم أيضًا بحسب قيمتها)، وتكلفة برنامج الرواتب أو [إدارة الرواتب](service:payroll).",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يُقدَّم إقرار صاحب العمل (AGI)؟",
    },
    {
      type: "paragraph",
      text: "يُقدَّم إقرار صاحب العمل كل شهر. ويتضمن بيانًا إجماليًا للشركة وبيانًا فرديًا لكل موظف يوضح الراتب والمزايا والضريبة المقتطعة، ومنذ يناير 2025 أيضًا الغياب بسبب إجازة الوالدين ورعاية الطفل المريض. وتُستخدم هذه البيانات في الإقرار الضريبي (deklaration) المعبأ مسبقًا للموظف، وتحل محل بيان الدخل السنوي لهذه المبالغ. ويجب أن تُعلم الموظف بما أبلغت عنه، مثلًا في قسيمة الراتب، في موعد أقصاه آخر يوم لتقديم الإقرار. وإذا كان حجم مبيعات الشركة لا يتجاوز 40 مليون كرونة، فيجب تقديم الإقرار ووصول المبلغ إلى الحساب الضريبي قبل يوم 12 من الشهر التالي لصرف الراتب، ويوم 17 لرواتب يوليو وديسمبر. وإذا صادف الموعد عطلة نهاية أسبوع أو عطلة رسمية ينتقل إلى يوم العمل التالي.",
    },
    {
      type: "table",
      caption:
        "آخر موعد لتقديم إقرار صاحب العمل والدفع لمن لا تتجاوز مبيعاته 40 مليون كرونة. مواعيد 2027 محسوبة وفق قواعد القانون.",
      head: ["الراتب المصروف في", "آخر موعد 2026", "آخر موعد 2027"],
      rows: [
        ["يناير", "12 فبراير", "12 فبراير"],
        ["فبراير", "12 مارس", "12 مارس"],
        ["مارس", "13 أبريل", "12 أبريل"],
        ["أبريل", "12 مايو", "12 مايو"],
        ["مايو", "12 يونيو", "14 يونيو"],
        ["يونيو", "13 يوليو", "12 يوليو"],
        ["يوليو", "17 أغسطس", "17 أغسطس"],
        ["أغسطس", "14 سبتمبر", "13 سبتمبر"],
        ["سبتمبر", "12 أكتوبر", "12 أكتوبر"],
        ["أكتوبر", "12 نوفمبر", "12 نوفمبر"],
        ["نوفمبر", "14 ديسمبر", "13 ديسمبر"],
        ["ديسمبر", "18 يناير 2027", "17 يناير 2028"],
      ],
    },
    {
      type: "paragraph",
      text: "الشركات التي تتجاوز مبيعاتها 40 مليون كرونة تقدّم الإقرار قبل يوم 26، لكنها تدفع قبل يوم 12، وفي يناير قبل يوم 17. وبعد التسجيل يجب تقديم إقرار صفري حتى في الأشهر التي لا تصرف فيها رواتب. والإقرار المتأخر تترتب عليه رسوم التأخير (förseningsavgift) بقيمة 625 كرونة، أو 1,250 كرونة إذا قُدّم بعد إنذار رسمي. وتجد باقي مواعيد ضريبة القيمة المضافة والإقرار الضريبي في دليلنا عن [المواعيد الضريبية للشركات](article:sweden-business-tax-deadlines).",
    },
    {
      type: "heading",
      level: 2,
      text: "من يدفع الأجر المرضي وأجر الإجازة؟",
    },
    {
      type: "paragraph",
      text: "عندما يمرض الموظف يدفع صاحب العمل الأجر المرضي (sjuklön) في بداية فترة المرض، وإذا طال المرض يمكن للموظف الحصول على تعويض المرض من مصلحة التأمينات الاجتماعية (Försäkringskassan). ويُصرف الأجر المرضي ضمن الرواتب ويُبلَّغ عنه في إقرار صاحب العمل مثل أي راتب آخر. ويمنح قانون الإجازات (semesterlagen) الحق في إجازة مدفوعة، ويجب احتساب أجر الإجازة، أو بدل الإجازة عند انتهاء العمل، في برنامج الرواتب. وقد تمنح الاتفاقية الجماعية أكثر مما يمنحه القانون. راجع القواعد لدى Försäkringskassan وفي الاتفاقية قبل أول غياب مرضي أو إجازة، وأدخل التكلفة في ميزانيتك من البداية.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما مستندات الرواتب التي يجب حفظها وإلى متى؟",
    },
    {
      type: "paragraph",
      text: "تُسجَّل الرواتب في الدفاتر مثل أي معاملة تجارية أخرى، وكشوف الرواتب وقسائمها والبيانات التي يقوم عليها كل إقرار هي من المعلومات المحاسبية. ويجب حفظها حتى نهاية السنة السابعة بعد انتهاء السنة الميلادية التي انتهت فيها السنة المالية (räkenskapsår). فإذا انتهت سنتك المالية في 31 ديسمبر 2026، تحفظها حتى 31 ديسمبر 2033. ومنذ 1 يوليو 2024 يجوز إتلاف الأصول الورقية بعد تحويلها رقميًا بطريقة لا تعرّض المعلومات للتغيير أو الضياع. والرواتب و[مسك الدفاتر (bokföring)](service:bookkeeping) مرتبطان، لذا يُستحسن أن يجمعهما نظام عمل واحد.",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف يمكننا المساعدة",
    },
    {
      type: "paragraph",
      text: "هادي المعاني مستشار رواتب معتمد (Srf)، ونساعد أصحاب العمل في كل السويد في التسجيل واقتطاع الضريبة ورسوم صاحب العمل مع التخفيض الصحيح وإقرار صاحب العمل الشهري، بالعربية والسويدية والإنجليزية. اقرأ المزيد عن [إدارة الرواتب (löneadministration)](service:payroll) أو [تواصل معنا قبل توظيف أول موظف](contact:payroll).",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
