import type { ContentBlock, Localized } from "@/content/types";
import {
  INVESTMENT_DISCLAIMER,
  TAX_LEGAL_DISCLAIMER,
} from "@/content/disclaimers";

export const body: Localized<ContentBlock[]> = {
  sv: [
    {
      type: "paragraph",
      text: "Ja, du kan starta aktiebolag i Sverige som utländsk medborgare, även utan personnummer. Stiftare och ägare har inget krav på bosättning. Bolaget behöver minst 25 000 kr i aktiekapital, och registreringen hos Bolagsverket kostar 2 400 kr i e-tjänsten eller 2 700 kr på blankett (2026). Minst hälften av styrelsen ska bo inom EES, och saknar bolaget företrädare som är folkbokförd i Sverige krävs en delgivningsmottagare.",
    },
    {
      type: "heading",
      level: 2,
      text: "Kan en utländsk medborgare starta aktiebolag i Sverige?",
    },
    {
      type: "paragraph",
      text: "Ja. Den som bildar bolaget kallas stiftare och ska vara en fysisk person som är minst 18 år eller en juridisk person, till exempel ditt bolag i hemlandet. Stiftaren får inte vara i konkurs, ha förvaltare eller ha näringsförbud. Medborgarskap och bosättning spelar ingen roll för stiftare och aktieägare. Kraven på var man bor gäller i stället styrelsen, en eventuell VD och firmatecknare.",
    },
    {
      type: "paragraph",
      text: "Det som skiljer sig för dig som saknar personnummer är framför allt det praktiska. Bolagsverkets e-tjänst på verksamt.se kräver svensk e-legitimation, så utan den anmäler du bolaget på blankett. Bolagsverket vill också ha bestyrkta passkopior för nyvalda styrelseledamöter och andra funktionärer som inte är folkbokförda i Sverige. Planerar du att flytta hit, läs först om [att starta företag utan uppehållstillstånd](article:start-business-sweden-without-residence-permit): registreringen av bolaget ger ingen rätt att bo eller arbeta i Sverige.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vilka krav och avgifter gäller för ett aktiebolag 2026?",
    },
    {
      type: "table",
      caption:
        "Krav och avgifter för ett privat aktiebolag med utländska ägare (gäller 2026; inget beslut ändrar dem för 2027)",
      head: ["Krav eller avgift", "Vad som gäller", "År"],
      rows: [
        [
          "Aktiekapital",
          "Minst 25 000 kr (publikt aktiebolag: 500 000 kr)",
          "2026 och 2027",
        ],
        [
          "Registrering hos Bolagsverket",
          "2 400 kr i e-tjänsten, 2 700 kr på blankett, ingen moms",
          "Sedan 19 juni 2025, gäller 2026",
        ],
        [
          "Styrelsens bosättning (ABL 8 kap. 9 §)",
          "Minst hälften av ledamöterna och minst hälften av suppleanterna bosatta inom EES",
          "2026",
        ],
        [
          "VD och vice VD",
          "Bosatta inom EES. Ett privat aktiebolag behöver ingen VD",
          "2026",
        ],
        [
          "Dispens från bosättningskravet",
          "Söks hos Bolagsverket, bara på blankett: 1 000 kr",
          "2026",
        ],
        [
          "Delgivningsmottagare",
          "Krävs om ingen behörig företrädare är folkbokförd i Sverige: 1 000 kr i e-tjänsten, 1 200 kr på blankett. Ingen dispens",
          "2026",
        ],
        [
          "F-skatt, moms och arbetsgivare hos Skatteverket",
          "Kostnadsfritt, handläggning upp till sex veckor",
          "2026",
        ],
        [
          "Årsredovisning till Bolagsverket",
          "Senast 7 månader efter räkenskapsårets slut, annars förseningsavgift 7 500 kr",
          "Räkenskapsår från 2025",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Hur registrerar man ett aktiebolag steg för steg?",
    },
    {
      type: "list",
      items: [
        "Välj ett företagsnamn och skriv en bolagsordning. Bolagsordningen anger bland annat bolagets namn och verksamhet. Beställ inga skyltar eller trycksaker förrän Bolagsverket har godkänt namnet.",
        "Upprätta en stiftelseurkund. Den anger bland annat vad varje aktie kostar, vilka som sitter i styrelsen och förslaget till bolagsordning. Den som tecknar aktier skriver under aktieteckningen.",
        "Betala in aktiekapitalet, minst 25 000 kr, till ett särskilt konto hos banken. Banken utfärdar ett bankintyg på svenska som visar att pengarna är inbetalda. I e-tjänsten skriver banken under intyget direkt.",
        "Skriv under stiftelseurkunden. Då är bolaget bildat, och styrelsen upprättar en aktiebok över aktierna och ägarna.",
        "Anmäl bolaget till Bolagsverket och betala avgiften, senast sex månader efter att stiftelseurkunden upprättades. Annars har bolagsbildningen förfallit.",
        "Bolagsverket registrerar bolaget och ger det ett organisationsnummer. Handläggningstiden var omkring en till två veckor i december 2026 och ändras varje vecka. Anmäl därefter bolagets verkliga huvudman.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Vem i styrelsen måste bo inom EES?",
    },
    {
      type: "paragraph",
      text: "Enligt aktiebolagslagen 8 kap. 9 § ska minst hälften av styrelseledamöterna vara bosatta inom EES. Samma krav gäller hälften av suppleanterna, VD, alla vice VD och minst en särskild firmatecknare om styrelsen har utsett någon. Har styrelsen färre än tre ledamöter måste det finnas minst en suppleant. Kan bolaget inte uppfylla kravet får Bolagsverket i ett enskilt fall ge dispens om det finns särskilda skäl. Ansökan görs på blankett och kostar 1 000 kr. Inget beslut om att ta bort regeln har fattats för 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "När behövs en delgivningsmottagare?",
    },
    {
      type: "paragraph",
      text: "Här gäller Sverige, inte EES. Om ingen behörig företrädare, alltså VD, styrelseledamot eller en firmatecknare, är folkbokförd i Sverige ska styrelsen utse och anmäla en delgivningsmottagare som tar emot myndigheternas handlingar för bolagets räkning. Personen ska vara minst 18 år, folkbokförd i Sverige med ett tiosiffrigt personnummer och får inte ha förvaltare. Bolagets revisor bör inte ha uppdraget. Bolagsverket kan inte ge dispens från kravet, så en styrelse där alla bor i till exempel Tyskland behöver ändå en delgivningsmottagare.",
    },
    {
      type: "heading",
      level: 2,
      text: "Exempel: två grundare, en bor utanför EES",
    },
    {
      type: "paragraph",
      text: "Karim bor i Amman i Jordanien och Sara är folkbokförd i Göteborg. De ska äga hälften var och tecknar 250 aktier à 100 kr: 250 × 100 = 25 000 kr i aktiekapital, alltså 12 500 kr var. Båda blir styrelseledamöter. En av två ledamöter bor inom EES, och 1 av 2 är precis hälften, så kravet är uppfyllt. Eftersom styrelsen har färre än tre ledamöter behöver de en suppleant. Med bara en suppleant måste den personen bo inom EES, så de väljer Saras kollega Johan i Köpenhamn.",
    },
    {
      type: "paragraph",
      text: "De utser ingen VD, vilket ett privat aktiebolag inte behöver. Hade Karim blivit VD hade bolaget behövt dispens, eftersom VD ska bo inom EES. Sara är folkbokförd i Sverige och är ledamot, så ingen delgivningsmottagare behövs. Sara har BankID och anmäler bolaget i e-tjänsten för 2 400 kr. Vid starten behöver de 25 000 + 2 400 = 27 400 kr, varav 25 000 kr blir bolagets eget kapital. Bolagsverket vill ha en bestyrkt kopia av Karims pass. Flyttar Sara senare till Berlin är styrelsen fortfarande inom kravet, men då är ingen företrädare folkbokförd i Sverige och bolaget måste anmäla en delgivningsmottagare för 1 000 kr i e-tjänsten eller 1 200 kr på blankett.",
    },
    {
      type: "heading",
      level: 2,
      text: "Hur registrerar bolaget sig för F-skatt och moms?",
    },
    {
      type: "paragraph",
      text: "När bolaget har ett organisationsnummer ansöker det hos Skatteverket om F-skatt och vid behov om momsregistrering och registrering som arbetsgivare. Ansökan görs på verksamt.se eller på blanketten Företagsregistrering (SKV 4620) och är kostnadsfri. Skatteverket kan behöva upp till sex veckor, längre om ansökan måste kompletteras. Är bolaget ett fåmansföretag vill Skatteverket se ägarstrukturen och att varje ägare med inflytande saknar skatteskulder.",
    },
    {
      type: "heading",
      level: 2,
      text: "Behöver man personnummer eller räcker samordningsnummer?",
    },
    {
      type: "paragraph",
      text: "För att bilda bolaget behöver du inget av dem. Ett personnummer får den som är folkbokförd i Sverige. Ett samordningsnummer är en identitetsbeteckning för den som inte är eller har varit folkbokförd här. Det kan tilldelas när en person själv ansöker om F-skatt, kräver att du visar din identitet på plats på ett servicekontor och gäller i fem år. Ett samordningsnummer gör dig inte folkbokförd, så det räcker inte för rollen som delgivningsmottagare.",
    },
    {
      type: "heading",
      level: 2,
      text: "Vad gäller efter registreringen?",
    },
    {
      type: "list",
      items: [
        "Löpande bokföring: kontanta in- och utbetalningar bokförs senast påföljande arbetsdag och räkenskapsinformationen sparas till och med det sjunde året efter det kalenderår då räkenskapsåret slutade. Läs mer i vår guide om [bokföring och kvitton](article:bookkeeping-records-sweden).",
        "Årsredovisning: årsstämman hålls inom sex månader och årsredovisningen ska vara hos Bolagsverket senast sju månader efter räkenskapsårets slut. För ett kalenderår 2026 betyder det 31 juli 2027. Den första förseningsavgiften är 7 500 kr.",
        "Inkomstdeklaration (INK2): ett bolag med kalenderår som räkenskapsår deklarerar 2026 digitalt senast 2 augusti 2027. Bolagsskatten är 20,6 % (2026).",
        "Revisor: ett privat aktiebolag behöver ingen revisor förrän det under vart och ett av de två senaste räkenskapsåren har passerat mer än en av gränserna 3 anställda, 1,5 miljoner kr i balansomslutning och 3 miljoner kr i nettoomsättning.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Hur vi kan hjälpa till",
    },
    {
      type: "paragraph",
      text: "Vi hjälper dig att [registrera aktiebolaget](service:business-registration), och bor du utomlands att [etablera företaget i Sverige från utlandet](service:investment-establishment) med en styrelse som uppfyller reglerna. När bolaget är igång kan vi sköta [bokslut och årsredovisning](service:annual-closing) på svenska, engelska eller arabiska. [Kontakta oss](contact:investment-establishment) så går vi igenom din situation.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.sv },
    { type: "disclaimer", text: INVESTMENT_DISCLAIMER.sv },
  ],
  en: [
    {
      type: "paragraph",
      text: "Yes, you can register a limited company (aktiebolag) in Sweden as a foreigner, even without a personnummer. Founders and shareholders have no residence requirement. You need at least SEK 25,000 in share capital, and Bolagsverket charges SEK 2,400 online or SEK 2,700 on paper (2026). At least half of the board must live in the EEA, and without a representative living in Sweden you need a person to accept service.",
    },
    {
      type: "heading",
      level: 2,
      text: "Can a foreigner start a limited company in Sweden?",
    },
    {
      type: "paragraph",
      text: "Yes. The person who forms the company is called the founder (stiftare). A founder must be a natural person aged at least 18 or a legal person, such as your company back home, and must not be bankrupt, under guardianship or subject to a trading ban. Citizenship and residence do not matter for founders and shareholders. The residence rules apply to the board, any managing director (VD) and signatories instead.",
    },
    {
      type: "paragraph",
      text: "Without a personnummer, the difference is mostly practical. Bolagsverket's e-service on verksamt.se needs a Swedish e-ID, so without one you register on a paper form. Bolagsverket also asks for certified passport copies for newly appointed officers who are not registered in the Swedish population register (folkbokförda). If you plan to move here, first read [starting a business without a residence permit](article:start-business-sweden-without-residence-permit): registering the company gives no right to live or work in Sweden.",
    },
    {
      type: "heading",
      level: 2,
      text: "What are the requirements and fees for an aktiebolag in 2026?",
    },
    {
      type: "table",
      caption:
        "Requirements and fees for a private limited company with foreign owners (in force in 2026; nothing decided changes them for 2027)",
      head: ["Requirement or fee", "What applies", "In force"],
      rows: [
        [
          "Share capital",
          "At least SEK 25,000 (public company: SEK 500,000)",
          "2026 and 2027",
        ],
        [
          "Registration with Bolagsverket",
          "SEK 2,400 via the e-service, SEK 2,700 on paper, no VAT",
          "Since 19 June 2025, applies in 2026",
        ],
        [
          "Board residence (ABL chapter 8, section 9)",
          "At least half of the board members and at least half of the deputies live in the EEA",
          "2026",
        ],
        [
          "Managing director (VD) and deputy VD",
          "Must live in the EEA. A private company needs no VD",
          "2026",
        ],
        [
          "Exemption from the residence rule (dispens)",
          "Applied for at Bolagsverket, paper only: SEK 1,000",
          "2026",
        ],
        [
          "Person to accept service (delgivningsmottagare)",
          "Required if no authorised representative is folkbokförd in Sweden: SEK 1,000 online, SEK 1,200 on paper. No exemption",
          "2026",
        ],
        [
          "F-skatt, VAT and employer registration at Skatteverket",
          "Free of charge, handling time up to six weeks",
          "2026",
        ],
        [
          "Annual report (årsredovisning) to Bolagsverket",
          "Within 7 months of the financial year end, otherwise a late fee of SEK 7,500",
          "Financial years from 2025",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "How do you register an aktiebolag step by step?",
    },
    {
      type: "list",
      items: [
        "Choose a company name and write the articles of association (bolagsordning), which state the company's name and business among other things. Don't order signs or printed material until Bolagsverket has approved the name.",
        "Draw up the memorandum of association (stiftelseurkund). It states the price per share, who sits on the board and the proposed articles. Everyone who subscribes for shares signs the subscription.",
        "Pay in the share capital, at least SEK 25,000, to a special bank account. The bank issues a certificate in Swedish (bankintyg) showing the money has been paid in. In the e-service, the bank signs it directly.",
        "Sign the memorandum. The company is then formed, and the board sets up a share register (aktiebok) listing the shares and owners.",
        "Register the company with Bolagsverket and pay the fee no later than six months after the memorandum was drawn up. Otherwise the formation lapses.",
        "Bolagsverket registers the company and assigns an organisation number (organisationsnummer). Handling took about one to two weeks in December 2026 and changes weekly. Then report the company's beneficial owner (verklig huvudman).",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "Which board members must live in the EEA?",
    },
    {
      type: "paragraph",
      text: "Under the Companies Act, chapter 8, section 9, at least half of the board members must live in the EEA. The same applies to half of the deputies, the VD, every deputy VD and at least one special signatory if the board has appointed one. A board with fewer than three members must have at least one deputy. If the company cannot meet the rule, Bolagsverket may grant an exemption in an individual case where there are special reasons. The application is paper-only and costs SEK 1,000. No decision has been made to remove the rule for 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "When is a person to accept service needed?",
    },
    {
      type: "paragraph",
      text: "This rule is about Sweden, not the EEA. If no authorised representative, meaning the VD, a board member or a signatory, is folkbokförd in Sweden, the board must appoint and register a delgivningsmottagare who receives official documents on the company's behalf. That person must be at least 18, folkbokförd in Sweden with a ten-digit personnummer and not under guardianship. The company's auditor should not take the role. Bolagsverket cannot grant an exemption, so a board living entirely in, say, Germany still needs one.",
    },
    {
      type: "heading",
      level: 2,
      text: "Example: two founders, one living outside the EEA",
    },
    {
      type: "paragraph",
      text: "Karim lives in Amman, Jordan, and Sara is folkbokförd in Gothenburg. They will own half each and subscribe for 250 shares at SEK 100: 250 × 100 = SEK 25,000 in share capital, or SEK 12,500 each. Both join the board. One of two members lives in the EEA, and 1 of 2 is exactly half, so the rule is met. With fewer than three members they need a deputy. With only one deputy, that person must live in the EEA, so they choose Sara's colleague Johan in Copenhagen.",
    },
    {
      type: "paragraph",
      text: "They appoint no VD, which a private company doesn't need. Had Karim become VD, the company would have needed an exemption, since the VD must live in the EEA. Sara is folkbokförd in Sweden and sits on the board, so no delgivningsmottagare is needed. Sara has BankID and registers online for SEK 2,400. At the start they need 25,000 + 2,400 = SEK 27,400, of which SEK 25,000 becomes the company's equity. Bolagsverket wants a certified copy of Karim's passport. If Sara later moves to Berlin, the board still meets the EEA rule, but nobody is folkbokförd in Sweden, so the company must register a delgivningsmottagare for SEK 1,000 online or SEK 1,200 on paper.",
    },
    {
      type: "heading",
      level: 2,
      text: "How does the company register for F-skatt and VAT?",
    },
    {
      type: "paragraph",
      text: "Once it has an organisation number, the company applies to Skatteverket for F-skatt and, where needed, VAT (moms) and employer registration. You apply on verksamt.se or on the form Företagsregistrering (SKV 4620), free of charge. Skatteverket may need up to six weeks, longer if it asks for more information. If the company is a closely held company (fåmansföretag), Skatteverket wants to see the ownership structure and that each owner with influence has no tax debts.",
    },
    {
      type: "heading",
      level: 2,
      text: "Do you need a personnummer, or is a coordination number enough?",
    },
    {
      type: "paragraph",
      text: "You need neither to form the company. A personnummer is given to people who are folkbokförda in Sweden. A coordination number (samordningsnummer) identifies people who are not and have not been folkbokförda here. It can be assigned when a person applies for F-skatt in their own name, requires an in-person identity check at a service office and is valid for five years. A samordningsnummer does not make you folkbokförd, so it is not enough for the delgivningsmottagare role.",
    },
    {
      type: "heading",
      level: 2,
      text: "What applies after registration?",
    },
    {
      type: "list",
      items: [
        "Bookkeeping: cash payments are recorded by the next working day, and records are kept until the end of the seventh year after the calendar year in which the financial year ended. See our guide to [bookkeeping records and receipts](article:bookkeeping-records-sweden).",
        "Annual report: the annual general meeting is held within six months, and the report must reach Bolagsverket within seven months of the year end. For calendar year 2026 that means 31 July 2027. The first late fee is SEK 7,500.",
        "Income tax return (INK2): a company with a calendar financial year files for 2026 online by 2 August 2027. Corporate tax is 20.6% (2026).",
        "Auditor: a private company needs no auditor until, in each of the last two financial years, it has exceeded more than one of these limits: 3 employees, SEK 1.5 million balance sheet total, SEK 3 million net turnover.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "How we can help",
    },
    {
      type: "paragraph",
      text: "We can help you [register the company](service:business-registration) and, if you live abroad, [set up the business in Sweden from abroad](service:investment-establishment) with a board that meets the rules. Once it is running, we can handle the [year-end accounts and annual report](service:annual-closing) in English, Swedish or Arabic. [Contact us](contact:investment-establishment) and we'll go through your situation.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.en },
    { type: "disclaimer", text: INVESTMENT_DISCLAIMER.en },
  ],
  ar: [
    {
      type: "paragraph",
      text: "نعم، يمكنك تسجيل شركة محدودة (aktiebolag, AB) في السويد كأجنبي، حتى بدون الرقم الشخصي (personnummer). لا يوجد شرط إقامة على المؤسسين والمساهمين. تحتاج الشركة إلى رأس مال لا يقل عن 25 000 كرونة، ورسوم التسجيل لدى هيئة تسجيل الشركات (Bolagsverket) هي 2 400 كرونة إلكترونيًا أو 2 700 كرونة ورقيًا (2026). ويجب أن يقيم نصف مجلس الإدارة على الأقل في المنطقة الاقتصادية الأوروبية.",
    },
    {
      type: "heading",
      level: 2,
      text: "هل يستطيع الأجنبي تأسيس شركة محدودة في السويد؟",
    },
    {
      type: "paragraph",
      text: "نعم. يُسمّى من يؤسس الشركة المؤسس (stiftare)، ويجب أن يكون شخصًا طبيعيًا عمره 18 سنة على الأقل أو شخصًا اعتباريًا، مثل شركتك في بلدك. ويُشترط ألا يكون مفلسًا أو تحت الوصاية أو ممنوعًا من مزاولة التجارة. لا تهمّ الجنسية ولا مكان الإقامة بالنسبة للمؤسسين والمساهمين، فشروط الإقامة تخص مجلس الإدارة والمدير التنفيذي (VD) إن وُجد والمفوّضين بالتوقيع.",
    },
    {
      type: "paragraph",
      text: "الفرق لمن لا يملك رقمًا شخصيًا عملي في الغالب. فالخدمة الإلكترونية في verksamt.se تتطلب هوية إلكترونية سويدية، وبدونها تُقدّم الطلب على استمارة ورقية. وتطلب هيئة تسجيل الشركات نسخًا مصدّقة من جوازات السفر للأعضاء الجدد غير المسجّلين في سجل السكان السويدي (folkbokförda). وإذا كنت تخطط للانتقال إلى السويد، فاقرأ أولًا عن [تأسيس شركة بدون إقامة](article:start-business-sweden-without-residence-permit): فتسجيل الشركة لا يمنحك حق الإقامة أو العمل.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما الشروط والرسوم لشركة محدودة في 2026؟",
    },
    {
      type: "table",
      caption:
        "شروط ورسوم الشركة المحدودة الخاصة ذات المالكين الأجانب (سارية في 2026، ولا قرار يغيّرها في 2027)",
      head: ["الشرط أو الرسم", "ما ينطبق", "السريان"],
      rows: [
        [
          "رأس المال",
          "25 000 كرونة على الأقل (الشركة العامة: 500 000 كرونة)",
          "2026 و2027",
        ],
        [
          "التسجيل لدى هيئة تسجيل الشركات",
          "2 400 كرونة إلكترونيًا، 2 700 كرونة ورقيًا، دون ضريبة القيمة المضافة",
          "منذ 19 يونيو 2025، سارية في 2026",
        ],
        [
          "إقامة مجلس الإدارة (ABL الفصل 8، المادة 9)",
          "نصف الأعضاء ونصف الأعضاء الاحتياطيين على الأقل مقيمون في المنطقة الاقتصادية الأوروبية (EES)",
          "2026",
        ],
        [
          "المدير التنفيذي ونائبه",
          "يقيمان في المنطقة الاقتصادية الأوروبية، والشركة الخاصة لا تحتاج مديرًا تنفيذيًا",
          "2026",
        ],
        [
          "استثناء من شرط الإقامة (dispens)",
          "يُطلب من هيئة تسجيل الشركات ورقيًا فقط: 1 000 كرونة",
          "2026",
        ],
        [
          "مستلم التبليغات الرسمية (delgivningsmottagare)",
          "مطلوب إذا لم يكن أي ممثل مخوّل مسجّلًا في سجل السكان السويدي: 1 000 كرونة إلكترونيًا، 1 200 كرونة ورقيًا، ولا استثناء منه",
          "2026",
        ],
        [
          "شهادة الضريبة F وضريبة القيمة المضافة وتسجيل صاحب العمل",
          "مجانًا لدى مصلحة الضرائب، والمعالجة حتى ستة أسابيع",
          "2026",
        ],
        [
          "التقرير السنوي (årsredovisning)",
          "خلال 7 أشهر من نهاية السنة المالية، وإلا فرسوم تأخير 7 500 كرونة",
          "السنوات المالية من 2025",
        ],
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تسجّل شركة محدودة خطوة بخطوة؟",
    },
    {
      type: "list",
      items: [
        "اختر اسم الشركة واكتب النظام الأساسي (bolagsordning) الذي يحدد اسم الشركة ونشاطها. لا تطلب لافتات أو مطبوعات قبل أن توافق هيئة تسجيل الشركات على الاسم.",
        "حرّر عقد التأسيس (stiftelseurkund)، وفيه سعر السهم وأعضاء المجلس ومقترح النظام الأساسي. ويوقّع كل من يكتتب في الأسهم على الاكتتاب.",
        "ادفع رأس المال، 25 000 كرونة على الأقل، في حساب خاص لدى البنك. يصدر البنك شهادة بنكية (bankintyg) باللغة السويدية تثبت الدفع، وفي الخدمة الإلكترونية يوقّعها البنك مباشرة.",
        "وقّع عقد التأسيس، فتكون الشركة قد تأسست، ثم يُعدّ المجلس سجل المساهمين (aktiebok).",
        "سجّل الشركة لدى هيئة تسجيل الشركات وادفع الرسوم خلال ستة أشهر من تحرير عقد التأسيس، وإلا يسقط التأسيس.",
        "تسجّل الهيئة الشركة وتمنحها الرقم التنظيمي (organisationsnummer). كانت المدة نحو أسبوع إلى أسبوعين في ديسمبر 2026 وتتغير أسبوعيًا. ثم أبلغ عن المستفيد الفعلي (verklig huvudman).",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "من في مجلس الإدارة يجب أن يقيم في المنطقة الاقتصادية الأوروبية؟",
    },
    {
      type: "paragraph",
      text: "بحسب قانون الشركات (الفصل 8، المادة 9)، يجب أن يقيم نصف أعضاء المجلس على الأقل في المنطقة الاقتصادية الأوروبية. والشرط نفسه يسري على نصف الأعضاء الاحتياطيين (suppleanter) والمدير التنفيذي وكل نائب له، وعلى مفوّض خاص واحد بالتوقيع على الأقل إن عُيّن. وإذا كان المجلس أقل من ثلاثة أعضاء فلا بد من عضو احتياطي واحد على الأقل. وإن تعذّر استيفاء الشرط، يجوز لهيئة تسجيل الشركات منح استثناء في حالة فردية لأسباب خاصة، بطلب ورقي رسومه 1 000 كرونة. ولم يصدر قرار بإلغاء هذه القاعدة في 2027.",
    },
    {
      type: "heading",
      level: 2,
      text: "متى تحتاج الشركة إلى مستلم للتبليغات الرسمية؟",
    },
    {
      type: "paragraph",
      text: "هذه القاعدة تتعلق بالسويد لا بالمنطقة الأوروبية. فإذا لم يكن أي ممثل مخوّل، أي المدير التنفيذي أو عضو المجلس أو المفوّض بالتوقيع، مسجّلًا في سجل السكان السويدي، فعلى المجلس تعيين مستلم للتبليغات الرسمية وتسجيله. ويجب أن يكون عمره 18 سنة على الأقل، ومسجّلًا في السويد برقم شخصي من عشرة أرقام، وألا يكون تحت الوصاية. ولا ينبغي أن يتولى مدقق الحسابات (revisor) هذا الدور. ولا تمنح الهيئة استثناءً منه، فالمجلس المقيم كله في ألمانيا مثلًا يحتاج إليه أيضًا.",
    },
    {
      type: "heading",
      level: 2,
      text: "مثال: مؤسسان، أحدهما يقيم خارج المنطقة الأوروبية",
    },
    {
      type: "paragraph",
      text: "كريم يقيم في عمّان بالأردن، وسارة مسجّلة في سجل السكان في يوتيبوري. يملك كل منهما النصف، ويكتتبان في 250 سهمًا بسعر 100 كرونة: 250 × 100 = 25 000 كرونة رأس مال، أي 12 500 كرونة لكل منهما. كلاهما عضو في المجلس. عضو واحد من اثنين يقيم في المنطقة الأوروبية، و1 من 2 هو النصف تمامًا، فالشرط مستوفى. ولأن المجلس أقل من ثلاثة أعضاء يحتاجان إلى عضو احتياطي، ومع عضو احتياطي واحد يجب أن يقيم في المنطقة الأوروبية، فيختاران يوهان زميل سارة في كوبنهاغن.",
    },
    {
      type: "paragraph",
      text: "لا يعيّنان مديرًا تنفيذيًا، فالشركة الخاصة لا تحتاجه. ولو أصبح كريم مديرًا تنفيذيًا لاحتاجت الشركة إلى استثناء. سارة مسجّلة في السويد وعضو في المجلس، فلا حاجة إلى مستلم للتبليغات. لدى سارة BankID فتسجّل إلكترونيًا بـ 2 400 كرونة. يحتاجان عند البدء إلى 25 000 + 2 400 = 27 400 كرونة، منها 25 000 كرونة تبقى رأس مال للشركة. وتطلب الهيئة نسخة مصدّقة من جواز كريم. وإذا انتقلت سارة لاحقًا إلى برلين يبقى المجلس مستوفيًا لشرط المنطقة الأوروبية، لكن لن يكون أحد مسجّلًا في السويد، فيلزم تسجيل مستلم للتبليغات بـ 1 000 كرونة إلكترونيًا أو 1 200 كرونة ورقيًا.",
    },
    {
      type: "heading",
      level: 2,
      text: "كيف تسجّل الشركة لشهادة الضريبة F وضريبة القيمة المضافة؟",
    },
    {
      type: "paragraph",
      text: "بعد حصول الشركة على رقمها التنظيمي تتقدم إلى مصلحة الضرائب (Skatteverket) بطلب شهادة الضريبة F (F-skatt)، وعند الحاجة بالتسجيل في ضريبة القيمة المضافة (moms) وكصاحب عمل. يُقدَّم الطلب في verksamt.se أو على استمارة Företagsregistrering (SKV 4620) مجانًا. وقد تحتاج المصلحة إلى ستة أسابيع، وأكثر إذا طلبت استكمالًا. وإذا كانت الشركة شركة مغلقة (fåmansföretag)، تطلب المصلحة هيكل الملكية وما يثبت أن كل مالك مؤثر ليست عليه ديون ضريبية.",
    },
    {
      type: "heading",
      level: 2,
      text: "هل تحتاج إلى رقم شخصي أم يكفي رقم التنسيق؟",
    },
    {
      type: "paragraph",
      text: "لا تحتاج إلى أيٍّ منهما لتأسيس الشركة. الرقم الشخصي يُمنح لمن هو مسجّل في سجل السكان السويدي. أما رقم التنسيق (samordningsnummer) فهو رقم تعريف لمن لم يُسجَّل في السويد قط. ويمكن منحه عندما يتقدم الشخص نفسه بطلب شهادة الضريبة F، ويتطلب التحقق من هويتك حضوريًا في مكتب خدمة، وهو صالح لخمس سنوات. ورقم التنسيق لا يجعلك مسجّلًا في سجل السكان، لذا لا يكفي لدور مستلم التبليغات.",
    },
    {
      type: "heading",
      level: 2,
      text: "ما الذي يلزم بعد التسجيل؟",
    },
    {
      type: "list",
      items: [
        "مسك الدفاتر (bokföring): تُقيَّد المدفوعات النقدية في يوم العمل التالي على الأكثر، وتُحفظ المستندات حتى نهاية السنة السابعة بعد السنة التقويمية التي انتهت فيها السنة المالية. اقرأ دليلنا عن [حفظ المستندات والإيصالات](article:bookkeeping-records-sweden).",
        "التقرير السنوي: تُعقد الجمعية العامة السنوية خلال ستة أشهر، ويجب أن يصل التقرير إلى هيئة تسجيل الشركات خلال سبعة أشهر من نهاية السنة المالية، أي 31 يوليو 2027 للسنة التقويمية 2026. وأول رسوم تأخير (förseningsavgift) 7 500 كرونة.",
        "إقرار الشركات (INK2): الشركة التي سنتها المالية تقويمية تقدّم إقرار 2026 إلكترونيًا حتى 2 أغسطس 2027. وضريبة الشركات 20,6% (2026).",
        "مدقق الحسابات: لا تحتاج الشركة الخاصة إلى مدقق إلا إذا تجاوزت في كل من آخر سنتين ماليتين أكثر من حد واحد من: 3 موظفين، 1,5 مليون كرونة مجموع الميزانية، 3 ملايين كرونة صافي المبيعات.",
      ],
    },
    {
      type: "heading",
      level: 2,
      text: "كيف يمكننا المساعدة",
    },
    {
      type: "paragraph",
      text: "نساعدك في [تسجيل الشركة](service:business-registration)، وإذا كنت تقيم في الخارج في [تأسيس شركتك في السويد من الخارج](service:investment-establishment) بمجلس إدارة يستوفي الشروط. وبعد بدء النشاط يمكننا تولّي [الحسابات الختامية والتقرير السنوي](service:annual-closing) بالعربية أو السويدية أو الإنجليزية. [تواصل معنا](contact:investment-establishment) لنراجع وضعك.",
    },
    { type: "disclaimer", text: TAX_LEGAL_DISCLAIMER.ar },
    { type: "disclaimer", text: INVESTMENT_DISCLAIMER.ar },
  ],
};
