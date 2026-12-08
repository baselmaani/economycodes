import type { ContentBlock, Localized } from "@/content/types";
import { TAX_LEGAL_DISCLAIMER } from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "F-skatt är Skatteverkets godkännande som visar att du själv ansvarar för att betala in dina skatter och avgifter. Du ansöker kostnadsfritt i tjänsten för företagsregistrering på verksamt.se, och handläggningen kan ta upp till sex veckor. Är du samtidigt anställd får du FA-skatt. Saknar du godkännande har du A-skatt, och den som betalar dig för arbete ska då normalt dra skatt på ersättningen.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad är skillnaden mellan F-skatt, FA-skatt och A-skatt?",
    },
    {
      type: "paragraph",
      text: "Skatteformen avgör vem som betalar in den preliminära skatten. Med F-skatt betalar du den själv varje månad till skattekontot. Med [A-skatt](term:a-skatt) drar arbetsgivaren eller uppdragsgivaren skatten från ersättningen. FA-skatt är F-skatt med villkor: godkännandet får bara användas i din enskilda näringsverksamhet, medan din arbetsgivare drar skatt på lönen som vanligt. Du får inte använda F-skatten när du arbetar som anställd.",
    },
    {
      type: "table",
      caption: "A-skatt, F-skatt och FA-skatt jämförda, regler 2026–2027",
      head: ["Jämförelse", "A-skatt", "F-skatt", "FA-skatt"],
      rows: [
        [
          "Vem har den",
          "Anställda och alla som inte är godkända för F-skatt",
          "Den som bedriver eller avser att bedriva näringsverksamhet i Sverige, även aktiebolag och handelsbolag",
          "Den som både driver enskild näringsverksamhet och har inkomst av anställning",
        ],
        [
          "Vem betalar in preliminärskatten",
          "Arbetsgivaren drar den från lönen",
          "Du själv, med lika stora belopp varje månad",
          "Arbetsgivaren på lönen, du själv på näringsinkomsten",
        ],
        [
          "Vad uppdragsgivaren gör",
          "Drar skatt och betalar arbetsgivaravgifter",
          "Betalar hela ersättningen, utan skatteavdrag",
          "Betalar hela ersättningen om du hänvisar skriftligt till godkännandet",
        ],
        [
          "Hur du får den",
          "Gäller automatiskt",
          "Ansökan på verksamt.se eller blankett SKV 4620, kostnadsfritt",
          "Samma ansökan som för F-skatt",
        ],
        [
          "Företagsformer",
          "–",
          "Enskild firma, aktiebolag, handelsbolag med flera",
          "Bara enskild firma. Ett aktiebolag eller handelsbolag kan aldrig ha FA-skatt",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Vem behöver F-skatt eller FA-skatt?",
    },
    {
      type: "paragraph",
      text: "Har du bara inkomster från din enskilda firma ska du ansöka om F-skatt. Har du också en anställning väljer du FA-skatt. Ett aktiebolag eller handelsbolag som säljer tjänster behöver F-skatt för att kunderna inte ska behöva dra skatt på det de betalar. I praktiken är godkännandet ofta ett krav för att få uppdrag: många företag anlitar bara den som har F-skatt, och även kreditgivare kan kontrollera godkännandet när du söker lån.",
    },
    {
      type: "list",
      items: [
        "Skriv ”Godkänd för F-skatt” på varje faktura, eller ange det i offerter och avtal.",
        "Med FA-skatt måste du hänvisa skriftligt till godkännandet för F-skatt varje gång du tar ett uppdrag i näringsverksamheten.",
        "Kunder och leverantörer kan kontrollera ditt godkännande i Skatteverkets e-tjänst Hämta företagsinformation.",
      ],
    },
    { type: "heading", level: 2, text: "Hur ansöker man om F-skatt?" },
    {
      type: "paragraph",
      text: "Du ansöker om F-skatt när du [registrerar företaget](service:business-registration), enklast i tjänsten för företagsregistrering på verksamt.se. På papper används blanketten Företagsregistrering (SKV 4620). I samma ansökan kan du anmäla dig för moms och som arbetsgivare, och allt är kostnadsfritt. Skatteverket kan behöva upp till sex veckor, längre om de har frågor eller behöver kompletteringar. Ett aktiebolag, handelsbolag eller en ekonomisk förening registreras först hos Bolagsverket.",
    },
    {
      type: "list",
      items: [
        "Du ska bedriva eller ha för avsikt att bedriva näringsverksamhet i Sverige.",
        "Du får inte ha brustit i redovisningen av skatter och avgifter i mer än obetydlig omfattning, ha näringsförbud, vara försatt i konkurs eller ha missbrukat ett tidigare godkännande.",
        "Du får inte ha ett obetalt återbetalningskrav för ROT, RUT eller grön teknik.",
        "Du lämnar en preliminär inkomstdeklaration med ditt beräknade överskott när du registrerar företaget.",
      ],
    },
    {
      type: "paragraph",
      text: "Bor du utomlands eller saknar svenskt personnummer gäller delvis andra handlingar och en särskild e-tjänst. Det går vi igenom i guiden om att [starta företag i Sverige utan uppehållstillstånd](article:start-business-sweden-without-residence-permit). Hur du väljer företagsform och kommer igång med en enskild firma steg för steg beskrivs i guiden om att [starta enskild firma](article:start-sole-trader-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur fungerar preliminärskatten med F-skatt?",
    },
    {
      type: "paragraph",
      text: "Med F-skatt betalar du själv din [preliminärskatt](term:preliminarskatt) varje månad till skattekontot. Skatteverket räknar ut den debiterade preliminärskatten utifrån överskottet i din preliminära inkomstdeklaration. För en enskild firma ingår egenavgifterna i beloppet. Du får ett beslut och betalar sedan lika stora belopp varje månad, utan att någon faktura skickas.",
    },
    {
      type: "list",
      items: [
        "Förfallodag: den 12:e varje månad, men den 17:e i januari och augusti. Faller dagen på en helg gäller nästa vardag.",
        "Ny verksamhet: den som startar en ny näringsverksamhet kan begära att den första betalningen skjuts upp tre månader.",
        "Ändrat resultat: du kan lämna en ny preliminär inkomstdeklaration fram till sex månader efter beskattningsårets slut. Du är skyldig att göra det om skillnaden mellan den beräknade slutliga skatten och den debiterade preliminärskatten är betydande, det vill säga omkring 30 procent och lägst ett prisbasbelopp.",
        "Nytt år: har företaget kalenderår ska den preliminära deklarationen vara inne senast 30 november året innan, annars kan beslutet bli ett schablonbeslut.",
        "För lite betalt: betalar du för sent kan du få betala ränta, och har du betalat för lite under året kan det bli kvarskatt.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: preliminärskatt för en enskild firma 2027",
    },
    {
      type: "paragraph",
      text: "Sara driver en enskild firma med F-skatt och har kalenderår. Hennes preliminära inkomstdeklaration ger ett beslut om debiterad preliminärskatt för 2027 på 96 000 kronor, inklusive egenavgifter. Beloppet är påhittat för exemplet: den verkliga skatten beror bland annat på kommunalskatten. Hon betalar 96 000 / 12 = 8 000 kronor i månaden, senast den 12:e och den 17:e i januari och augusti.",
    },
    {
      type: "paragraph",
      text: "I september ser Sara att den slutliga skatten snarare blir 160 000 kronor. Skillnaden är 160 000 − 96 000 = 64 000 kronor, vilket är 64 000 / 96 000 ≈ 67 procent av den debiterade skatten. Det är mer än omkring 30 procent och mer än ett prisbasbelopp, som är 59 600 kronor för 2027. Sara är därför skyldig att lämna en ny preliminär inkomstdeklaration. Det minskar risken för kvarskatt när den slutliga skatten fastställs. En [bokföring](service:bookkeeping) som är à jour varje månad visar tidigt hur resultatet utvecklas.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad gäller om leverantören saknar F-skatt?",
    },
    {
      type: "paragraph",
      text: "Kontrollera alltid F-skatten innan du betalar för arbete. Saknar mottagaren godkännande ska den som betalar ut ersättningen normalt dra skatt. Till en juridisk person, till exempel ett aktiebolag, som inte är godkänd för F-skatt drar du 30 procent av arbetsersättningen. Till en fysisk person utan F-skatt drar du skatt och betalar arbetsgivaravgifter, 31,42 procent 2026 och 2027, som för en anställd. Skatten redovisas i arbetsgivardeklarationen och betalas till skattekontot.",
    },
    {
      type: "paragraph",
      text: "Exempel: ditt aktiebolag anlitar ett annat aktiebolag för ett uppdrag med 40 000 kronor i arbetsersättning, och leverantören saknar F-skatt. Du drar 40 000 × 30 % = 12 000 kronor i skatt, betalar 40 000 − 12 000 = 28 000 kronor till leverantören och redovisar och betalar de 12 000 kronorna till Skatteverket. Hade leverantören varit godkänd för F-skatt hade du betalat hela beloppet.",
    },
    { type: "heading", level: 2, text: "När kan F-skatten återkallas?" },
    {
      type: "paragraph",
      text: "Enligt skatteförfarandelagen ska Skatteverket återkalla ett godkännande för F-skatt i bland annat dessa fall. Om det finns särskilda skäl får Skatteverket avstå i alla fall utom de två första.",
    },
    {
      type: "list",
      items: [
        "Du begär det själv, till exempel när du slutar driva verksamheten.",
        "Du kan inte antas bedriva näringsverksamhet i Sverige.",
        "Du har fått näringsförbud eller försatts i konkurs.",
        "Du har inte redovisat skatter eller avgifter i en utsträckning som inte är obetydlig, eller inte följt ett föreläggande om att lämna inkomstdeklaration.",
        "Du har obetalda skatter eller avgifter på sammanlagt ett halvt prisbasbelopp, det vill säga 29 600 kronor 2026 och 29 800 kronor 2027.",
        "Du har inte följt ett beslut om återbetalning av ROT, RUT eller grön teknik, eller brutit mot villkoren för FA-skatt eller missbrukat godkännandet.",
      ],
    },
    {
      type: "paragraph",
      text: "Återkallas godkännandet ska dina uppdragsgivare dra skatt och betala arbetsgivaravgifter på det de betalar dig. Den vanligaste vägen dit är att deklarationer inte lämnas eller skatten inte betalas. Att [deklarationen](service:tax-reporting) och skattekontot sköts i tid är därför det bästa skyddet för F-skatten.",
    },
    { type: "heading", level: 2, text: "Hur vi kan hjälpa till" },
    {
      type: "paragraph",
      text: "Economy Codes är en Srf-auktoriserad redovisningsbyrå med kontor i Trollhättan och Mellerud och kunder i hela Sverige. Vi kan hjälpa dig med ansökan om F-skatt, den preliminära inkomstdeklarationen och att följa upp preliminärskatten under året, på svenska, engelska och arabiska. [Kontakta oss](contact:business-registration) så går vi igenom vad som gäller för dig.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "The F-tax certificate (F-skatt) is Skatteverket's approval showing that you are responsible for paying your own taxes and contributions. You apply free of charge in the company registration service on verksamt.se, and processing can take up to six weeks. If you are also employed, you get FA-tax (FA-skatt). Without approval you have A-tax (A-skatt), and anyone paying you for work must normally withhold tax.",
    },
    {
      type: "heading",
      level: 2,
      text: "What is the difference between F-tax, FA-tax and A-tax?",
    },
    {
      type: "paragraph",
      text: "Your tax status decides who pays in the preliminary tax. With F-tax you pay it yourself each month to the tax account. With [A-tax](term:a-skatt) the employer or client withholds it from the payment. FA-tax is a conditional F-tax approval: it may only be used in your sole-trader business, while your employer withholds tax from your salary as usual. You may not use your F-tax approval when working as an employee.",
    },
    {
      type: "table",
      caption: "A-tax, F-tax and FA-tax compared, rules for 2026–2027",
      head: [
        "Comparison",
        "A-tax (A-skatt)",
        "F-tax (F-skatt)",
        "FA-tax (FA-skatt)",
      ],
      rows: [
        [
          "Who has it",
          "Employees and everyone not approved for F-tax",
          "Anyone running, or intending to run, a business in Sweden, including limited companies and partnerships",
          "People who run a sole-trader business and also have employment income",
        ],
        [
          "Who pays in the preliminary tax",
          "The employer withholds it from the salary",
          "You, in equal monthly amounts",
          "The employer on the salary, you on the business income",
        ],
        [
          "What the client does",
          "Withholds tax and pays employer contributions",
          "Pays the full amount, no withholding",
          "Pays the full amount if you refer to the approval in writing",
        ],
        [
          "How you get it",
          "Applies automatically",
          "Application on verksamt.se or form SKV 4620, free of charge",
          "The same application as for F-tax",
        ],
        [
          "Business forms",
          "–",
          "Sole trader, limited company (aktiebolag), partnership (handelsbolag) and others",
          "Sole traders only. A limited company or partnership can never have FA-tax",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Who needs F-tax or FA-tax?",
    },
    {
      type: "paragraph",
      text: "If your only income comes from your sole-trader business (enskild firma), apply for F-tax. If you also have a job, choose FA-tax. A limited company or partnership that sells services needs F-tax so that its customers do not have to withhold tax from what they pay. In practice the approval is often a condition for getting work: many companies only hire contractors with F-tax, and lenders can also check it when you apply for a loan.",
    },
    {
      type: "list",
      items: [
        "Write “Godkänd för F-skatt” (approved for F-tax) on every invoice, or state it in quotes and contracts.",
        "With FA-tax you must refer to your F-tax approval in writing every time you take on a business assignment.",
        "Customers and suppliers can check your approval in Skatteverket's e-service Hämta företagsinformation.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "How do you apply for an F-tax certificate in Sweden?",
    },
    {
      type: "paragraph",
      text: "You apply for F-tax when you [register the business](service:business-registration), most easily in the company registration service on verksamt.se. On paper, the form is Företagsregistrering (SKV 4620). The same application lets you register for VAT and as an employer, and all of it is free. Skatteverket may need up to six weeks, longer if it has questions or needs more documents. A limited company, partnership or economic association registers with Bolagsverket first.",
    },
    {
      type: "list",
      items: [
        "You must run, or intend to run, a business in Sweden.",
        "You must not have neglected reporting taxes and contributions to more than a minor extent, be under a trading ban, be bankrupt or have misused an earlier approval.",
        "You must not have an unpaid repayment claim for ROT, RUT or green technology tax reductions.",
        "You file a preliminary income tax return with your estimated profit when you register the business.",
      ],
    },
    {
      type: "paragraph",
      text: "If you live abroad or have no Swedish personal identity number, some documents differ and there is a separate e-service. Our guide on [starting a business in Sweden without a residence permit](article:start-business-sweden-without-residence-permit) covers this. How to choose a business form and set up a sole trader step by step is explained in the guide to [starting a sole trader business](article:start-sole-trader-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "How does preliminary tax work with F-tax?",
    },
    {
      type: "paragraph",
      text: "With F-tax you pay your own [preliminary tax](term:preliminarskatt) every month to the tax account (skattekonto). Skatteverket calculates the charged preliminary tax from the profit in your preliminary income tax return. For a sole trader, the self-employment contributions (egenavgifter) are included. You receive a decision and then pay the same amount each month; no invoice is sent.",
    },
    {
      type: "list",
      items: [
        "Due date: the 12th of each month, but the 17th in January and August. If the day falls on a weekend, the next weekday applies.",
        "New business: if you start a new business, you can ask for the first payment to be postponed by three months.",
        "Changed profit: you can file a new preliminary return up to six months after the end of the tax year. You must do so if the difference between the estimated final tax and the charged preliminary tax is significant, meaning around 30 percent and at least one price base amount (prisbasbelopp).",
        "New year: if the business follows the calendar year, the preliminary return must reach Skatteverket by 30 November of the year before, or the decision may be a standard (schablon) decision.",
        "Paying too little: late payment can mean interest, and if you paid too little during the year you may owe residual tax (kvarskatt).",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Example: preliminary tax for a sole trader in 2027",
    },
    {
      type: "paragraph",
      text: "Sara runs a sole-trader business with F-tax and a calendar financial year. Her preliminary income tax return results in a decision on charged preliminary tax for 2027 of SEK 96,000, including self-employment contributions. The amount is made up for the example: the real tax depends on things like the municipal tax rate. She pays 96,000 / 12 = SEK 8,000 a month, by the 12th, or the 17th in January and August.",
    },
    {
      type: "paragraph",
      text: "In September Sara sees that her final tax will more likely be SEK 160,000. The difference is 160,000 − 96,000 = SEK 64,000, which is 64,000 / 96,000 ≈ 67 percent of the charged tax. That is more than around 30 percent and more than one price base amount, which is SEK 59,600 for 2027. Sara must therefore file a new preliminary return. That reduces the risk of residual tax (kvarskatt) when the final tax is settled. [Bookkeeping](service:bookkeeping) kept up to date every month shows early on how the profit is developing.",
    },
    {
      type: "heading",
      level: 2,
      text: "What if a supplier has no F-tax?",
    },
    {
      type: "paragraph",
      text: "Always check F-tax before you pay for work. If the recipient is not approved, the payer must normally withhold tax. When paying a legal person, such as a limited company, that is not approved for F-tax, you withhold 30 percent of the payment for work. When paying a natural person without F-tax, you withhold tax and pay employer contributions, 31.42 percent in 2026 and 2027, as for an employee. The tax is reported in the employer declaration (AGI) and paid to the tax account.",
    },
    {
      type: "paragraph",
      text: "Example: your limited company hires another limited company for a job with SEK 40,000 in payment for work, and the supplier has no F-tax. You withhold 40,000 × 30% = SEK 12,000 in tax, pay 40,000 − 12,000 = SEK 28,000 to the supplier, and report and pay the SEK 12,000 to Skatteverket. Had the supplier been approved for F-tax, you would have paid the full amount.",
    },
    {
      type: "heading",
      level: 2,
      text: "When can the F-tax approval be revoked?",
    },
    {
      type: "paragraph",
      text: "Under the Tax Procedures Act (skatteförfarandelagen), Skatteverket must revoke an F-tax approval in these cases, among others. If there are special reasons, Skatteverket may refrain in all cases except the first two.",
    },
    {
      type: "list",
      items: [
        "You ask for it yourself, for example when you stop running the business.",
        "You cannot be assumed to run a business in Sweden.",
        "You have been banned from trading or declared bankrupt.",
        "You have not reported taxes or contributions to an extent that is more than minor, or have not complied with an order to file an income tax return.",
        "You have unpaid taxes or contributions totalling half a price base amount, which is SEK 29,600 in 2026 and SEK 29,800 in 2027.",
        "You have not complied with a decision to repay ROT, RUT or green technology reductions, or you have broken the FA-tax conditions or misused the approval.",
      ],
    },
    {
      type: "paragraph",
      text: "If the approval is revoked, your clients must withhold tax and pay employer contributions on what they pay you. The most common route there is returns not being filed or tax not being paid. Filing your [tax return](service:tax-reporting) and keeping the tax account in order on time is therefore the best protection for your F-tax.",
    },
    { type: "heading", level: 2, text: "How we can help" },
    {
      type: "paragraph",
      text: "Economy Codes is an Srf-authorized accounting firm with offices in Trollhättan and Mellerud and clients all over Sweden. We can help with the F-tax application, the preliminary income tax return and following up your preliminary tax during the year, in English, Swedish and Arabic. [Contact us](contact:business-registration) and we will go through what applies to you.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "شهادة الضريبة F (F-skatt) موافقة من مصلحة الضرائب (Skatteverket) تثبت أنك مسؤول بنفسك عن دفع ضرائبك ورسومك. تقدّم الطلب مجانًا في خدمة تسجيل الشركات على موقع verksamt.se، وقد تستغرق المعالجة حتى ستة أسابيع. وإذا كنت موظفًا في الوقت نفسه تحصل على شهادة الضريبة FA (FA-skatt). ومن لا يحمل الموافقة يخضع للضريبة A (A-skatt)، وعندها يقتطع من يدفع لك أجرًا عن عمل الضريبة منه عادةً.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما الفرق بين شهادة الضريبة F وشهادة الضريبة FA والضريبة A؟",
    },
    {
      type: "paragraph",
      text: "الوضع الضريبي يحدد من يدفع الضريبة المسبقة. مع شهادة F تدفعها أنت كل شهر إلى الحساب الضريبي (skattekonto). ومع [الضريبة A](term:a-skatt) يقتطعها صاحب العمل أو العميل من المبلغ المدفوع. أما شهادة FA فهي شهادة F مشروطة: لا تُستخدم إلا في نشاطك كشركة فردية (enskild firma)، بينما يقتطع صاحب العمل الضريبة من راتبك كالمعتاد. ولا يجوز لك استخدام شهادة F عندما تعمل موظفًا.",
    },
    {
      type: "table",
      caption:
        "مقارنة بين الضريبة A وشهادة الضريبة F وشهادة الضريبة FA، قواعد 2026–2027",
      head: [
        "وجه المقارنة",
        "الضريبة A (A-skatt)",
        "شهادة الضريبة F (F-skatt)",
        "شهادة الضريبة FA (FA-skatt)",
      ],
      rows: [
        [
          "لمن هي",
          "الموظفون وكل من لا يحمل موافقة F",
          "كل من يمارس أو ينوي ممارسة نشاط تجاري في السويد، ومنهم الشركة المحدودة (aktiebolag, AB) وشركة التضامن (handelsbolag, HB)",
          "من يدير شركة فردية ولديه في الوقت نفسه دخل من وظيفة",
        ],
        [
          "من يدفع الضريبة المسبقة",
          "صاحب العمل يقتطعها من الراتب",
          "أنت بنفسك، بمبالغ متساوية كل شهر",
          "صاحب العمل عن الراتب، وأنت عن دخل النشاط",
        ],
        [
          "ما يفعله العميل",
          "يقتطع الضريبة ويدفع رسوم صاحب العمل (arbetsgivaravgifter)",
          "يدفع المبلغ كاملًا دون اقتطاع",
          "يدفع المبلغ كاملًا إذا أشرت كتابيًا إلى موافقة F",
        ],
        [
          "كيف تحصل عليها",
          "تسري تلقائيًا",
          "طلب على verksamt.se أو النموذج SKV 4620، مجانًا",
          "الطلب نفسه الخاص بشهادة F",
        ],
        [
          "أشكال الشركات",
          "–",
          "الشركة الفردية والشركة المحدودة وشركة التضامن وغيرها",
          "الشركة الفردية فقط. ولا يمكن أبدًا لشركة محدودة أو شركة تضامن الحصول على شهادة FA",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "من يحتاج إلى شهادة الضريبة F أو FA؟",
    },
    {
      type: "paragraph",
      text: "إذا كان دخلك كله من شركتك الفردية فاطلب شهادة F. وإذا كانت لديك وظيفة أيضًا فاختر شهادة FA. والشركة المحدودة أو شركة التضامن التي تبيع خدمات تحتاج إلى شهادة F حتى لا يضطر عملاؤها إلى اقتطاع الضريبة مما يدفعونه. وفي الواقع كثيرًا ما تكون الموافقة شرطًا للحصول على العمل: فشركات كثيرة لا تتعاقد إلا مع من يحمل شهادة F، كما يمكن للجهات المُقرضة التحقق منها عند طلبك قرضًا.",
    },
    {
      type: "list",
      items: [
        "اكتب عبارة ”Godkänd för F-skatt“ (معتمد لشهادة الضريبة F) على كل فاتورة، أو اذكرها في العروض والعقود.",
        "مع شهادة FA يجب أن تشير كتابيًا إلى موافقة F في كل مرة تتولى فيها مهمة ضمن نشاطك التجاري.",
        "يمكن للعملاء والموردين التحقق من موافقتك عبر خدمة مصلحة الضرائب الإلكترونية Hämta företagsinformation.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تطلب شهادة الضريبة F في السويد؟",
    },
    {
      type: "paragraph",
      text: "تطلب شهادة F عند [تسجيل الشركة](service:business-registration)، وأسهل طريقة هي خدمة تسجيل الشركات على موقع verksamt.se. أما ورقيًا فالنموذج هو Företagsregistrering (SKV 4620). وفي الطلب نفسه يمكنك التسجيل في ضريبة القيمة المضافة (moms) وكصاحب عمل، وكل ذلك مجاني. قد تحتاج مصلحة الضرائب حتى ستة أسابيع، وأكثر إذا كانت لديها أسئلة أو احتاجت مستندات إضافية. وتُسجَّل الشركة المحدودة وشركة التضامن والجمعية الاقتصادية (ekonomisk förening) أولًا لدى هيئة تسجيل الشركات (Bolagsverket).",
    },
    {
      type: "list",
      items: [
        "يجب أن تمارس أو تنوي ممارسة نشاط تجاري في السويد.",
        "يجب ألا تكون قد قصّرت في التصريح بالضرائب والرسوم بقدر يتجاوز الحد البسيط، وألا تكون ممنوعًا من ممارسة التجارة أو مُعلَنًا إفلاسك، وألا تكون قد أسأت استخدام موافقة سابقة.",
        "يجب ألا يكون عليك مطالبة غير مدفوعة باسترداد تخفيض ROT أو RUT أو التقنيات الخضراء.",
        "تقدّم إقرارًا مبدئيًا للدخل بأرباحك المقدّرة عند تسجيل الشركة.",
      ],
    },
    {
      type: "paragraph",
      text: "إذا كنت تقيم خارج السويد أو لا تملك رقمًا شخصيًا (personnummer) سويديًا، تختلف بعض المستندات وهناك خدمة إلكترونية خاصة. نشرح ذلك في دليل [تأسيس شركة في السويد دون تصريح إقامة](article:start-business-sweden-without-residence-permit). أما اختيار شكل الشركة وبدء الشركة الفردية خطوة بخطوة ففي دليل [فتح شركة فردية](article:start-sole-trader-sweden).",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تعمل الضريبة المسبقة مع شهادة F؟",
    },
    {
      type: "paragraph",
      text: "مع شهادة F تدفع [الضريبة المسبقة (preliminärskatt)](term:preliminarskatt) بنفسك كل شهر إلى الحساب الضريبي. وتحسب مصلحة الضرائب الضريبة المسبقة المفروضة عليك من الأرباح الواردة في إقرارك المبدئي للدخل (preliminär inkomstdeklaration). وفي الشركة الفردية تدخل فيها رسوم التأمينات الذاتية (egenavgifter). يصلك قرار، ثم تدفع المبلغ نفسه كل شهر دون أن تُرسل إليك فاتورة.",
    },
    {
      type: "list",
      items: [
        "تاريخ الاستحقاق: يوم 12 من كل شهر، ويوم 17 في يناير وأغسطس. وإذا صادف عطلة نهاية الأسبوع يُنقل إلى يوم العمل التالي.",
        "نشاط جديد: من يبدأ نشاطًا تجاريًا جديدًا يمكنه طلب تأجيل الدفعة الأولى ثلاثة أشهر.",
        "تغيّر الأرباح: يمكنك تقديم إقرار مبدئي جديد حتى ستة أشهر بعد نهاية السنة الضريبية. ويجب عليك ذلك إذا كان الفرق بين الضريبة النهائية المقدّرة والضريبة المسبقة المفروضة كبيرًا، أي نحو 30 بالمئة وبما لا يقل عن مبلغ أساس الأسعار (prisbasbelopp) واحد.",
        "سنة جديدة: إذا كانت سنة الشركة سنة ميلادية فيجب أن يصل الإقرار المبدئي قبل 30 نوفمبر من السنة السابقة، وإلا قد يكون القرار تقديريًا موحدًا (schablonbeslut).",
        "دفع أقل من اللازم: التأخر في الدفع قد يعني فوائد، وإذا دفعت أقل من اللازم خلال السنة فقد تُطالَب بضريبة متبقية (kvarskatt).",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: الضريبة المسبقة لشركة فردية في 2027",
    },
    {
      type: "paragraph",
      text: "تدير سارة شركة فردية تحمل شهادة F وسنتها المالية سنة ميلادية. نتج عن إقرارها المبدئي قرار بضريبة مسبقة لعام 2027 قدرها 96,000 كرونة، تشمل رسوم التأمينات الذاتية. المبلغ افتراضي لغرض المثال، فالضريبة الفعلية تتوقف على أمور منها نسبة الضريبة البلدية. تدفع سارة 96,000 / 12 = 8,000 كرونة شهريًا، قبل يوم 12، أو يوم 17 في يناير وأغسطس.",
    },
    {
      type: "paragraph",
      text: "في سبتمبر ترى سارة أن ضريبتها النهائية ستبلغ على الأرجح 160,000 كرونة. الفرق 160,000 − 96,000 = 64,000 كرونة، أي 64,000 / 96,000 ≈ 67 بالمئة من الضريبة المفروضة. وهذا أكثر من نحو 30 بالمئة وأكثر من مبلغ أساس الأسعار البالغ 59,600 كرونة لعام 2027. لذلك يجب على سارة تقديم إقرار مبدئي جديد. وهذا يقلل خطر مطالبتها بضريبة متبقية (kvarskatt) عند تحديد الضريبة النهائية. و[مسك الدفاتر (bokföring)](service:bookkeeping) أولًا بأول كل شهر يُظهر مبكرًا كيف تتطور الأرباح.",
    },
    {
      type: "heading",
      level: 2,
      text: "ماذا لو لم يكن لدى المورد شهادة الضريبة F؟",
    },
    {
      type: "paragraph",
      text: "تحقق دائمًا من شهادة F قبل أن تدفع مقابل عمل. فإذا لم يكن المستلم معتمدًا، يقتطع الدافع الضريبة عادةً. عند الدفع لشخص اعتباري، مثل شركة محدودة، لا يحمل شهادة F تقتطع 30 بالمئة من أجر العمل. وعند الدفع لشخص طبيعي دون شهادة F تقتطع الضريبة وتدفع رسوم صاحب العمل، 31.42% في 2026 و2027، كما لو كان موظفًا. ويُصرَّح بالضريبة في إقرار صاحب العمل (arbetsgivardeklaration / AGI) وتُدفع إلى الحساب الضريبي.",
    },
    {
      type: "paragraph",
      text: "مثال: تتعاقد شركتك المحدودة مع شركة محدودة أخرى على مهمة أجر العمل فيها 40,000 كرونة، والمورد لا يحمل شهادة F. تقتطع 40,000 × 30% = 12,000 كرونة ضريبة، وتدفع 40,000 − 12,000 = 28,000 كرونة للمورد، وتصرّح بمبلغ 12,000 كرونة وتدفعه لمصلحة الضرائب. ولو كان المورد يحمل شهادة F لدفعت المبلغ كاملًا.",
    },
    {
      type: "heading",
      level: 2,
      text: "متى يمكن سحب شهادة الضريبة F؟",
    },
    {
      type: "paragraph",
      text: "بموجب قانون الإجراءات الضريبية (skatteförfarandelagen) يجب على مصلحة الضرائب سحب موافقة F في حالات منها ما يلي. وإذا وُجدت أسباب خاصة يجوز لها الامتناع عن السحب في كل الحالات عدا الحالتين الأوليين.",
    },
    {
      type: "list",
      items: [
        "إذا طلبت ذلك بنفسك، مثلًا عند توقفك عن ممارسة النشاط.",
        "إذا لم يكن من المرجح أنك تمارس نشاطًا تجاريًا في السويد.",
        "إذا صدر بحقك منع من ممارسة التجارة أو أُعلن إفلاسك.",
        "إذا لم تصرّح بالضرائب أو الرسوم بقدر يتجاوز الحد البسيط، أو لم تمتثل لأمر بتقديم الإقرار الضريبي (inkomstdeklaration).",
        "إذا كانت عليك ضرائب أو رسوم غير مدفوعة يبلغ مجموعها نصف مبلغ أساس الأسعار، أي 29,600 كرونة في 2026 و29,800 كرونة في 2027.",
        "إذا لم تمتثل لقرار باسترداد تخفيض ROT أو RUT أو التقنيات الخضراء، أو خالفت شروط شهادة FA أو أسأت استخدام الموافقة.",
      ],
    },
    {
      type: "paragraph",
      text: "إذا سُحبت الموافقة فعلى عملائك اقتطاع الضريبة ودفع رسوم صاحب العمل عمّا يدفعونه لك. وأكثر الطرق شيوعًا إلى ذلك عدم تقديم الإقرارات أو عدم دفع الضريبة. لذلك فإن تقديم [الإقرار الضريبي](service:tax-reporting) وضبط الحساب الضريبي في موعدهما هو أفضل حماية لشهادتك.",
    },
    { type: "heading", level: 2, text: "كيف يمكننا المساعدة" },
    {
      type: "paragraph",
      text: "Economy Codes مكتب محاسبة (redovisningsbyrå) معتمد من Srf konsulterna، له مكتبان في ترولهتان (Trollhättan) وميلرود (Mellerud) وعملاء في كل السويد. يمكننا مساعدتك في طلب شهادة الضريبة F والإقرار المبدئي للدخل ومتابعة الضريبة المسبقة خلال السنة، بالعربية والسويدية والإنجليزية. [تواصل معنا](contact:business-registration) لنراجع ما ينطبق على وضعك.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
  ],
};
