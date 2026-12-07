import type { ContentBlock, Localized } from "@/content/types";
import {
  INVESTMENT_DISCLAIMER,
  TAX_LEGAL_DISCLAIMER,
} from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "Ja, du kan starta företag i Sverige utan uppehållstillstånd, till exempel ett aktiebolag, men registreringen ger ingen rätt att bo eller arbeta här. Bolagsverket och Skatteverket registrerar företaget. Migrationsverket prövar helt separat om du får uppehållstillstånd som egen företagare och kräver då bland annat minst 200 000 kr på ett bankkonto i ditt namn och att du äger minst 51 % av företaget.",
    },
    {
      type: "heading",
      level: 2,
      text: "Kan man starta företag i Sverige utan uppehållstillstånd?",
    },
    {
      type: "paragraph",
      text: "Att registrera ett företag och att få uppehållstillstånd är två olika beslut som fattas av olika myndigheter. Bolagsverket prövar om bolaget uppfyller aktiebolagslagens krav, inte om ägarna får vistas i Sverige. Skatteverket prövar om företaget kan godkännas för F-skatt. Migrationsverket prövar om en person som är medborgare i ett land utanför EU/EES får bo i Sverige för att driva sitt företag. Ett godkännande hos en myndighet binder inte de andra. Medborgare i EU/EES-länder behöver inget uppehållstillstånd, eftersom de har uppehållsrätt.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vilken myndighet beslutar om vad?",
    },
    {
      type: "table",
      caption:
        "Myndigheterna och deras beslut när en utländsk person startar företag (avgifter 2026)",
      head: ["Myndighet", "Beslutar om", "Beslutar inte om", "Avgift 2026"],
      rows: [
        [
          "Bolagsverket",
          "Registrering av aktiebolaget och organisationsnummer, styrelsens bosättningskrav och dispens från det",
          "Uppehållstillstånd, rätt att arbeta i Sverige, F-skatt",
          "2 400 kr i e-tjänsten, 2 700 kr på blankett. Dispens 1 000 kr",
        ],
        [
          "Skatteverket",
          "F-skatt, moms- och arbetsgivarregistrering, samordningsnummer",
          "Uppehållstillstånd, registrering av aktiebolaget",
          "Kostnadsfritt",
        ],
        [
          "Migrationsverket",
          "Uppehållstillstånd som egen företagare, för högst två år",
          "Registrering av företaget, F-skatt, moms",
          "2 000 kr per sökande, 1 500 kr per vuxen familjemedlem, 750 kr per barn",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Vilken företagsform kan du registrera om du bor utomlands?",
    },
    {
      type: "paragraph",
      text: "Aktiebolag är den form där reglerna inte ställer krav på ägarnas bosättning. Stiftaren ska vara minst 18 år eller en juridisk person, och får inte vara i konkurs, ha förvaltare eller ha näringsförbud. Kraven gäller i stället styrelsen: minst hälften av ledamöterna och av suppleanterna ska bo inom EES, och är ingen företrädare folkbokförd i Sverige krävs en delgivningsmottagare. Hela processen beskriver vi i guiden [registrera aktiebolag som utländsk medborgare](article:register-aktiebolag-sweden-foreigner).",
    },
    {
      type: "paragraph",
      text: "En enskild firma kan en utländsk person registrera hos Skatteverket i e-tjänsten Registrera utländsk verksamhet i Sverige, som inte kräver svensk e-legitimation, eller på blankett SKV 4632. Där registrerar du dig för F-skatt, moms och som arbetsgivare. Är du medborgare i ett land utanför EU ska du dock bifoga en handling som visar din rätt att vistas i Sverige. Har du ingen sådan handling uppfyller du inte det kravet.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad kräver Bolagsverket och Skatteverket?",
    },
    {
      type: "list",
      items: [
        "Aktiekapital på minst 25 000 kr och ett bankintyg på svenska som visar att det är inbetalt.",
        "Registreringsavgift till Bolagsverket: 2 400 kr i e-tjänsten på verksamt.se, som kräver svensk e-legitimation, eller 2 700 kr på blankett (2026).",
        "Bestyrkta passkopior för nyvalda styrelseledamöter och andra funktionärer som inte är folkbokförda i Sverige.",
        "En styrelse där minst hälften bor inom EES, eller dispens från Bolagsverket för 1 000 kr. Delgivningsmottagare kostar 1 000 kr i e-tjänsten och 1 200 kr på blankett.",
        "F-skatt, moms och arbetsgivarregistrering hos Skatteverket är kostnadsfria och kan ta upp till sex veckor. För ett fåmansföretag vill Skatteverket se ägarstrukturen och att varje ägare med inflytande saknar skatteskulder.",
        "För en utländsk enskild näringsidkare: färgkopia av pass eller id-kort, och för F-skatt intyg om att du saknar obetalda skatter och avgifter i de länder där du bott eller drivit verksamhet de senaste två åren. Intygen får vara högst tre månader gamla.",
      ],
    },
    {
      type: "paragraph",
      text: "Ett samordningsnummer är en identitetsbeteckning för den som inte är eller har varit folkbokförd i Sverige. Skatteverket kan tilldela det i samband med en ansökan om F-skatt. Det kräver att du visar upp dig på ett servicekontor för en identitetskontroll, och numret gäller i fem år. Ett samordningsnummer är inte folkbokföring och inget uppehållstillstånd.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad prövar Migrationsverket för egen företagare?",
    },
    {
      type: "paragraph",
      text: "Vill du som medborgare i ett land utanför EU/EES flytta till Sverige för att driva ditt företag söker du uppehållstillstånd som egen företagare hos Migrationsverket. Vi är redovisningskonsulter, inte migrationsjurister, så här återger vi bara vad Migrationsverket själv anger på sin webbplats i december 2026. Kraven kan ändras och det är Migrationsverket som bedömer varje ansökan.",
    },
    {
      type: "list",
      items: [
        "Minst 200 000 kr på ett bankkonto i ditt namn, som kan föras över till Sverige, för din försörjning i två år. Därtill 100 000 kr för medföljande make eller maka och 50 000 kr per medföljande barn.",
        "Egna pengar, normalt inte lån, för att driva och vid behov köpa verksamheten.",
        "Att du äger minst 51 % av företaget och själv driver det.",
        "God erfarenhet av branschen och av att driva företag, och relevanta kunskaper i svenska eller engelska.",
        "Ett trovärdigt budgetunderlag och etablerade kundkontakter eller nätverk.",
        "Ett giltigt pass. Tillståndet ges för högst två år, och ansökan kostar 2 000 kr.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: vad behöver en familj visa upp?",
    },
    {
      type: "paragraph",
      text: "Nadia bor i Kairo och vill flytta till Sverige med sin make och två barn för att driva ett eget aktiebolag som hon äger till 100 %. Bolaget kan hon registrera redan nu. Hon saknar svensk e-legitimation och använder därför blankett: 25 000 kr i aktiekapital + 2 700 kr i avgift = 27 700 kr. Så länge hon bor i Kairo räknas hon inte som bosatt inom EES, så bolaget behöver ytterligare en ledamot och en suppleant som bor inom EES, eller dispens för 1 000 kr. Är ingen företrädare folkbokförd i Sverige behövs också en delgivningsmottagare.",
    },
    {
      type: "paragraph",
      text: "För uppehållstillståndet räknar Migrationsverket med försörjning för hela familjen: 200 000 + 100 000 + 2 × 50 000 = 400 000 kr. Ansökningsavgifterna blir 2 000 + 1 500 + 2 × 750 = 5 000 kr. Utöver det ska Nadia visa egna pengar för att driva verksamheten. Hon äger 100 %, vilket uppfyller kravet på minst 51 %. Hade hon ägt 40 % tillsammans med en kompanjon hade kravet inte varit uppfyllt, även om bolaget i sig var korrekt registrerat.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vanliga missförstånd",
    },
    {
      type: "list",
      items: [
        "Ett organisationsnummer eller ett godkännande för F-skatt ger ingen rätt att bo eller arbeta i Sverige.",
        "Ett samordningsnummer är inte detsamma som folkbokföring eller uppehållstillstånd.",
        "Aktiekapitalet är bolagets eget kapital, inte en avgift. Migrationsverkets försörjningskrav gäller pengar på ett bankkonto i ditt eget namn.",
        "En styrelse med en enda ledamot som bor utanför EES uppfyller inte bosättningskravet utan dispens.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Hur vi kan hjälpa till",
    },
    {
      type: "paragraph",
      text: "Vi hjälper dig med den ekonomiska och administrativa sidan: att [etablera företaget i Sverige från utlandet](service:investment-establishment), [registrera bolaget](service:business-registration) och ta fram en [budget och kalkyl](service:feasibility-budget) för verksamheten. Frågor om uppehållstillstånd hänvisar vi till Migrationsverket eller en migrationsjurist. [Kontakta oss](contact:investment-establishment) på svenska, engelska eller arabiska.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    { type: "disclaimer", text: INVESTMENT_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "Yes, you can start a business in Sweden without a residence permit, for example a limited company (aktiebolag), but registering it gives no right to live or work here. Bolagsverket and Skatteverket register the business. Migrationsverket separately decides on a residence permit for the self-employed and requires, among other things, at least SEK 200,000 in a bank account in your name and ownership of at least 51%.",
    },
    {
      type: "heading",
      level: 2,
      text: "Can you start a business in Sweden without a residence permit?",
    },
    {
      type: "paragraph",
      text: "Registering a company and getting a residence permit are two separate decisions made by different authorities. Bolagsverket checks that the company meets the Companies Act, not whether its owners may stay in Sweden. Skatteverket decides whether the company can be approved for F-skatt. Migrationsverket decides whether a citizen of a country outside the EU/EEA may live in Sweden to run their business. Approval by one authority does not bind the others. EU/EEA citizens need no residence permit, as they have a right of residence.",
    },
    {
      type: "heading",
      level: 2,
      text: "Which authority decides what?",
    },
    {
      type: "table",
      caption:
        "The authorities and what they decide when a foreigner starts a business in Sweden (fees for 2026)",
      head: ["Authority", "Decides", "Does not decide", "Fee 2026"],
      rows: [
        [
          "Bolagsverket",
          "Registration of the limited company and its organisation number, the board residence rule and exemptions from it",
          "Residence permits, the right to work in Sweden, F-skatt",
          "SEK 2,400 via the e-service, SEK 2,700 on paper. Exemption SEK 1,000",
        ],
        [
          "Skatteverket",
          "F-skatt, VAT and employer registration, coordination numbers (samordningsnummer)",
          "Residence permits, registration of the limited company",
          "Free of charge",
        ],
        [
          "Migrationsverket",
          "Residence permits for the self-employed, for at most two years",
          "Registration of the business, F-skatt, VAT",
          "SEK 2,000 per applicant, SEK 1,500 per adult family member, SEK 750 per child",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Which company type can you register while living abroad?",
    },
    {
      type: "paragraph",
      text: "A limited company is the form where the rules set no residence requirement for the owners. The founder must be at least 18 or a legal person, and must not be bankrupt, under guardianship or subject to a trading ban. The requirements fall on the board instead: at least half of the members and of the deputies must live in the EEA, and if no representative is folkbokförd in Sweden, a person to accept service (delgivningsmottagare) is required. Our guide on how to [register a limited company in Sweden as a foreigner](article:register-aktiebolag-sweden-foreigner) covers every step.",
    },
    {
      type: "paragraph",
      text: "A foreign person can register a sole trader business (enskild firma) with Skatteverket through the e-service Registrera utländsk verksamhet i Sverige, which needs no Swedish e-ID, or on form SKV 4632. There you register for F-skatt, VAT and as an employer. Citizens of countries outside the EU must, however, attach a document showing their right to stay in Sweden. If you have no such document, you do not meet that requirement.",
    },
    {
      type: "heading",
      level: 2,
      text: "What do Bolagsverket and Skatteverket require?",
    },
    {
      type: "list",
      items: [
        "Share capital of at least SEK 25,000 and a bank certificate in Swedish (bankintyg) showing it has been paid in.",
        "Bolagsverket's registration fee: SEK 2,400 via the e-service on verksamt.se, which needs a Swedish e-ID, or SEK 2,700 on paper (2026).",
        "Certified passport copies for newly appointed board members and other officers who are not folkbokförda in Sweden.",
        "A board where at least half live in the EEA, or an exemption from Bolagsverket for SEK 1,000. A delgivningsmottagare costs SEK 1,000 online and SEK 1,200 on paper.",
        "F-skatt, VAT and employer registration at Skatteverket are free and can take up to six weeks. For a closely held company (fåmansföretag), Skatteverket wants to see the ownership structure and that each owner with influence has no tax debts.",
        "For a foreign sole trader: a colour copy of a passport or ID card and, for F-skatt, certificates showing no unpaid taxes or fees in the countries where you lived or did business in the last two years. The certificates may be at most three months old.",
      ],
    },
    {
      type: "paragraph",
      text: "A coordination number (samordningsnummer) identifies people who are not and have not been folkbokförda in Sweden. Skatteverket can assign one in connection with an F-skatt application. It requires an in-person identity check at a service office, and the number is valid for five years. A samordningsnummer is neither population registration nor a residence permit.",
    },
    {
      type: "heading",
      level: 2,
      text: "What does Migrationsverket assess for the self-employed?",
    },
    {
      type: "paragraph",
      text: "If you are a citizen of a country outside the EU/EEA and want to move to Sweden to run your business, you apply to Migrationsverket for a residence permit as a self-employed person. We are accountants, not migration lawyers, so we only repeat here what Migrationsverket itself states on its website in December 2026. The requirements can change, and Migrationsverket assesses each application.",
    },
    {
      type: "list",
      items: [
        "At least SEK 200,000 in a bank account in your name, transferable to Sweden, to support you for two years. Plus SEK 100,000 for an accompanying spouse and SEK 50,000 per accompanying child.",
        "Your own money, normally not loans, to run and if relevant buy the business.",
        "That you own at least 51% of the company and run it yourself.",
        "Good experience of the industry and of running a business, and relevant Swedish or English.",
        "Credible budget documentation and established customer contacts or a network.",
        "A valid passport. The permit is granted for at most two years, and the application fee is SEK 2,000.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Example: what does a family need to show?",
    },
    {
      type: "paragraph",
      text: "Nadia lives in Cairo and wants to move to Sweden with her husband and two children to run a limited company she owns 100%. She can register the company now. She has no Swedish e-ID, so she uses the paper form: SEK 25,000 share capital + SEK 2,700 fee = SEK 27,700. While she lives in Cairo she does not count as living in the EEA, so the company needs another board member and a deputy who live in the EEA, or an exemption for SEK 1,000. If no representative is folkbokförd in Sweden, a delgivningsmottagare is needed too.",
    },
    {
      type: "paragraph",
      text: "For the residence permit, Migrationsverket counts support for the whole family: 200,000 + 100,000 + 2 × 50,000 = SEK 400,000. The application fees come to 2,000 + 1,500 + 2 × 750 = SEK 5,000. On top of that, Nadia must show her own money to run the business. She owns 100%, which meets the 51% requirement. Had she owned 40% with a partner, the requirement would not be met, even though the company itself was correctly registered.",
    },
    {
      type: "heading",
      level: 2,
      text: "Common misunderstandings",
    },
    {
      type: "list",
      items: [
        "An organisation number or F-skatt approval gives no right to live or work in Sweden.",
        "A samordningsnummer is not the same as population registration or a residence permit.",
        "Share capital is the company's equity, not a fee. Migrationsverket's support requirement concerns money in a bank account in your own name.",
        "A board with a single member living outside the EEA does not meet the residence rule without an exemption.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "How we can help",
    },
    {
      type: "paragraph",
      text: "We can help with the financial and administrative side: [setting up the business in Sweden from abroad](service:investment-establishment), [registering the company](service:business-registration) and preparing a [budget and business plan](service:feasibility-budget). Residence permit questions go to Migrationsverket or a migration lawyer. [Contact us](contact:investment-establishment) in English, Swedish or Arabic.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    { type: "disclaimer", text: INVESTMENT_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "نعم، يمكنك تأسيس شركة في السويد بدون إقامة، مثل شركة محدودة (aktiebolag, AB)، لكن التسجيل لا يمنحك حق الإقامة أو العمل. تتولى هيئة تسجيل الشركات (Bolagsverket) ومصلحة الضرائب (Skatteverket) التسجيل، بينما تبتّ مصلحة الهجرة (Migrationsverket) بشكل منفصل في تصريح الإقامة لصاحب العمل الحر، وتشترط مثلًا 200 000 كرونة على الأقل في حساب بنكي باسمك وملكية 51% على الأقل من الشركة.",
    },
    {
      type: "heading",
      level: 2,
      text: "هل يمكن تأسيس شركة في السويد بدون إقامة؟",
    },
    {
      type: "paragraph",
      text: "تسجيل الشركة والحصول على الإقامة قراران منفصلان تتخذهما جهات مختلفة. تتحقق هيئة تسجيل الشركات من استيفاء الشركة لقانون الشركات، لا من حق مالكيها في البقاء في السويد. وتقرر مصلحة الضرائب منح الشركة شهادة الضريبة F (F-skatt) أو عدمه. أما مصلحة الهجرة فتقرر إن كان لمواطن دولة خارج الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية أن يقيم في السويد لإدارة شركته. وموافقة جهة لا تُلزم الأخرى. ولا يحتاج مواطنو الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية إلى تصريح، لأن لهم حق الإقامة.",
    },
    {
      type: "heading",
      level: 2,
      text: "أي جهة تقرر ماذا؟",
    },
    {
      type: "table",
      caption:
        "الجهات الحكومية وقراراتها عندما يؤسس أجنبي شركة في السويد (رسوم 2026)",
      head: ["الجهة", "تقرر", "لا تقرر", "الرسوم 2026"],
      rows: [
        [
          "هيئة تسجيل الشركات",
          "تسجيل الشركة المحدودة والرقم التنظيمي (organisationsnummer)، وشرط إقامة المجلس والاستثناء منه",
          "تصريح الإقامة، حق العمل في السويد، شهادة الضريبة F",
          "2 400 كرونة إلكترونيًا، 2 700 كرونة ورقيًا. الاستثناء 1 000 كرونة",
        ],
        [
          "مصلحة الضرائب",
          "شهادة الضريبة F، التسجيل في ضريبة القيمة المضافة (moms) وكصاحب عمل، رقم التنسيق (samordningsnummer)",
          "تصريح الإقامة، تسجيل الشركة المحدودة",
          "مجانًا",
        ],
        [
          "مصلحة الهجرة",
          "تصريح الإقامة لصاحب العمل الحر، لمدة سنتين على الأكثر",
          "تسجيل الشركة، شهادة الضريبة F، ضريبة القيمة المضافة",
          "2 000 كرونة لمقدم الطلب، 1 500 كرونة لكل فرد بالغ من الأسرة، 750 كرونة لكل طفل",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "أي شكل للشركة يمكنك تسجيله وأنت تقيم في الخارج؟",
    },
    {
      type: "paragraph",
      text: "الشركة المحدودة هي الشكل الذي لا تفرض قواعده شرط إقامة على المالكين. يجب أن يكون المؤسس بعمر 18 سنة على الأقل أو شخصًا اعتباريًا، وألا يكون مفلسًا أو تحت الوصاية أو ممنوعًا من التجارة. أما الشروط فتقع على مجلس الإدارة: يجب أن يقيم نصف الأعضاء ونصف الأعضاء الاحتياطيين على الأقل في المنطقة الاقتصادية الأوروبية (EES)، وإذا لم يكن أي ممثل مسجّلًا في سجل السكان السويدي (folkbokförd) فيلزم مستلم للتبليغات الرسمية (delgivningsmottagare). نشرح الخطوات كلها في دليل [تسجيل شركة محدودة في السويد كأجنبي](article:register-aktiebolag-sweden-foreigner).",
    },
    {
      type: "paragraph",
      text: "أما الشركة الفردية (enskild firma) فيسجّلها الأجنبي لدى مصلحة الضرائب عبر الخدمة الإلكترونية Registrera utländsk verksamhet i Sverige، التي لا تتطلب هوية إلكترونية سويدية، أو على الاستمارة SKV 4632، ويسجّل فيها لشهادة الضريبة F وضريبة القيمة المضافة وكصاحب عمل. لكن على مواطن الدولة خارج الاتحاد الأوروبي إرفاق ما يثبت حقه في البقاء في السويد. فإن لم تكن لديك وثيقة كهذه، فأنت لا تستوفي هذا الشرط.",
    },
    {
      type: "heading",
      level: 2,
      text: "ماذا تطلب هيئة تسجيل الشركات ومصلحة الضرائب؟",
    },
    {
      type: "list",
      items: [
        "رأس مال لا يقل عن 25 000 كرونة، وشهادة بنكية (bankintyg) باللغة السويدية تثبت دفعه.",
        "رسوم التسجيل لدى هيئة تسجيل الشركات: 2 400 كرونة عبر الخدمة الإلكترونية في verksamt.se، التي تتطلب هوية إلكترونية سويدية، أو 2 700 كرونة ورقيًا (2026).",
        "نسخ مصدّقة من جوازات السفر لأعضاء المجلس الجدد وغيرهم من المسؤولين غير المسجّلين في سجل السكان السويدي.",
        "مجلس يقيم نصفه على الأقل في المنطقة الاقتصادية الأوروبية، أو استثناء من الهيئة بـ 1 000 كرونة. وتسجيل مستلم التبليغات 1 000 كرونة إلكترونيًا و1 200 كرونة ورقيًا.",
        "شهادة الضريبة F والتسجيل في ضريبة القيمة المضافة وكصاحب عمل مجانًا، وقد تستغرق حتى ستة أسابيع. وفي الشركة المغلقة (fåmansföretag) تطلب المصلحة هيكل الملكية وما يثبت أن كل مالك مؤثر ليست عليه ديون ضريبية.",
        "لصاحب الشركة الفردية الأجنبي: نسخة ملوّنة من الجواز أو بطاقة الهوية، ولشهادة الضريبة F شهادات تثبت عدم وجود ضرائب أو رسوم غير مدفوعة في الدول التي أقمت أو عملت فيها خلال آخر سنتين، لا يزيد عمرها على ثلاثة أشهر.",
      ],
    },
    {
      type: "paragraph",
      text: "رقم التنسيق رقم تعريف لمن لم يُسجَّل في سجل السكان السويدي. ويمكن لمصلحة الضرائب منحه عند التقدم بطلب شهادة الضريبة F، ويتطلب التحقق من هويتك حضوريًا في مكتب خدمة، ويبقى صالحًا خمس سنوات. ورقم التنسيق ليس تسجيلًا في سجل السكان ولا تصريح إقامة.",
    },
    {
      type: "heading",
      level: 2,
      text: "ماذا تقيّم مصلحة الهجرة لصاحب العمل الحر؟",
    },
    {
      type: "paragraph",
      text: "إذا كنت مواطنًا من دولة خارج الاتحاد الأوروبي والمنطقة الاقتصادية الأوروبية وتريد الانتقال إلى السويد لإدارة شركتك، فتتقدم إلى مصلحة الهجرة بطلب تصريح إقامة لصاحب عمل حر. نحن مستشارو محاسبة، لا محامو هجرة، لذا ننقل هنا فقط ما تذكره مصلحة الهجرة نفسها على موقعها في ديسمبر 2026. والشروط قد تتغير، والمصلحة هي التي تقيّم كل طلب.",
    },
    {
      type: "list",
      items: [
        "200 000 كرونة على الأقل في حساب بنكي باسمك قابلة للتحويل إلى السويد لتغطية معيشتك سنتين، و100 000 كرونة للزوج أو الزوجة المرافقة، و50 000 كرونة لكل طفل مرافق.",
        "مال خاص بك، لا قروض في العادة، لتشغيل النشاط وشرائه عند الحاجة.",
        "أن تملك 51% على الأقل من الشركة وأن تديرها بنفسك.",
        "خبرة جيدة في المجال وفي إدارة الأعمال، ومعرفة مناسبة بالسويدية أو الإنجليزية.",
        "ميزانية موثوقة وعلاقات قائمة مع عملاء أو شبكة معارف.",
        "جواز سفر ساري المفعول. ويُمنح التصريح لسنتين على الأكثر، ورسوم الطلب 2 000 كرونة.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: ماذا تحتاج الأسرة إلى إثباته؟",
    },
    {
      type: "paragraph",
      text: "نادية تقيم في القاهرة وتريد الانتقال إلى السويد مع زوجها وطفليها لإدارة شركة محدودة تملكها بالكامل. يمكنها تسجيل الشركة الآن. ليست لديها هوية إلكترونية سويدية، فتستخدم الاستمارة الورقية: 25 000 كرونة رأس مال + 2 700 كرونة رسوم = 27 700 كرونة. وما دامت تقيم في القاهرة فهي لا تُعدّ مقيمة في المنطقة الأوروبية، فتحتاج الشركة إلى عضو آخر في المجلس وعضو احتياطي يقيمان فيها، أو إلى استثناء بـ 1 000 كرونة. وإذا لم يكن أي ممثل مسجّلًا في السويد فيلزم أيضًا مستلم للتبليغات.",
    },
    {
      type: "paragraph",
      text: "أما لتصريح الإقامة فتحسب مصلحة الهجرة معيشة الأسرة كلها: 200 000 + 100 000 + 2 × 50 000 = 400 000 كرونة. ورسوم الطلبات: 2 000 + 1 500 + 2 × 750 = 5 000 كرونة. وفوق ذلك عليها إثبات مال خاص لتشغيل النشاط. وهي تملك 100%، فتستوفي شرط 51% على الأقل. ولو كانت تملك 40% مع شريك لما استوفت الشرط، حتى لو كانت الشركة نفسها مسجّلة بشكل صحيح.",
    },
    {
      type: "heading",
      level: 2,
      text: "مفاهيم خاطئة شائعة",
    },
    {
      type: "list",
      items: [
        "الرقم التنظيمي أو شهادة الضريبة F لا يمنحان حق الإقامة أو العمل في السويد.",
        "رقم التنسيق ليس تسجيلًا في سجل السكان ولا تصريح إقامة.",
        "رأس المال هو حقوق ملكية الشركة وليس رسومًا، أما شرط المعيشة لدى مصلحة الهجرة فيخص مالًا في حساب بنكي باسمك أنت.",
        "مجلس الإدارة المكوّن من عضو واحد يقيم خارج المنطقة الأوروبية لا يستوفي شرط الإقامة بدون استثناء.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "كيف يمكننا المساعدة",
    },
    {
      type: "paragraph",
      text: "نساعدك في الجانب المالي والإداري: [تأسيس شركتك في السويد من الخارج](service:investment-establishment)، و[تسجيل الشركة](service:business-registration)، وإعداد [الميزانية وخطة العمل](service:feasibility-budget). أما أسئلة الإقامة فنحيلها إلى مصلحة الهجرة أو محامي هجرة. [تواصل معنا](contact:investment-establishment) بالعربية أو السويدية أو الإنجليزية.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    { type: "disclaimer", text: INVESTMENT_DISCLAIMER.ar },
  ],
};
