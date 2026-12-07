import type { Faq, Service } from "../types";

export const associationFormation: Service = {
  key: "association-formation",
  order: 4,
  slug: {
    sv: "starta-forening",
    en: "start-an-association-in-sweden",
    ar: "تأسيس-جمعية-في-السويد",
  },
  name: {
    sv: "Bildande av föreningar",
    en: "Forming associations",
    ar: "تأسيس الجمعيات",
  },
  summary: {
    sv: "Praktisk hjälp att bilda och administrera föreningar i Sverige — från stadgar och konstituerande möte till löpande administration. Vi hjälper er att strukturera underlaget så att föreningen kommer igång på rätt sätt.",
    en: "Practical help forming and administering associations in Sweden — from bylaws and the founding meeting to ongoing administration. We help you structure the documentation so your association gets off to the right start.",
    ar: "مساعدة عملية في تأسيس الجمعيات وإدارتها في السويد — من النظام الأساسي والاجتماع التأسيسي وحتى الإدارة المستمرة. نساعدكم على تنظيم المستندات حتى تنطلق جمعيتكم بالشكل الصحيح.",
  },
  teaser: {
    sv: "Stadgar, konstituerande möte och löpande administration för föreningar.",
    en: "Bylaws, founding meeting and ongoing administration for associations.",
    ar: "النظام الأساسي والاجتماع التأسيسي والإدارة المستمرة للجمعيات.",
  },
  whoItsFor: {
    sv: [
      "Grupper som vill bilda en ny ideell förening",
      "Befintliga föreningar som behöver hjälp med administration",
      "Styrelser som vill få bättre struktur på sina rutiner",
    ],
    en: [
      "Groups who want to form a new non-profit association",
      "Existing associations that need help with administration",
      "Boards who want better structure in their routines",
    ],
    ar: [
      "المجموعات الراغبة في تأسيس جمعية غير ربحية جديدة",
      "الجمعيات القائمة التي تحتاج إلى مساعدة في الإدارة",
      "مجالس الإدارة الراغبة في تنظيم أفضل لإجراءاتها",
    ],
  },
  whatsIncluded: {
    sv: [
      "Genomgång av vad som krävs för att bilda en förening",
      "Hjälp att strukturera stadgar och underlag inför konstituerande möte",
      "Stöd kring löpande föreningsadministration",
      "Praktisk rådgivning till styrelsen vid behov",
    ],
    en: [
      "A review of what's required to form an association",
      "Help structuring bylaws and documentation ahead of the founding meeting",
      "Support with ongoing association administration",
      "Practical advice to the board when needed",
    ],
    ar: [
      "مراجعة لما هو مطلوب لتأسيس جمعية",
      "المساعدة في تنظيم النظام الأساسي والمستندات قبل الاجتماع التأسيسي",
      "دعم في الإدارة المستمرة للجمعية",
      "استشارة عملية لمجلس الإدارة عند الحاجة",
    ],
  },
  process: {
    sv: [
      "Vi går igenom föreningens syfte och vilka som ska vara medlemmar",
      "Vi hjälper er att strukturera underlag inför det konstituerande mötet",
      "Föreningen bildas formellt genom beslut på det konstituerande mötet",
      "Vi kan fortsätta stötta med löpande administration efter bildandet",
    ],
    en: [
      "We go through the association's purpose and who its members will be",
      "We help you structure documentation ahead of the founding meeting",
      "The association is formally formed through a decision at the founding meeting",
      "We can continue supporting ongoing administration after formation",
    ],
    ar: [
      "نراجع معكم غرض الجمعية ومن سيكون أعضاءها",
      "نساعدكم على تنظيم المستندات قبل الاجتماع التأسيسي",
      "تُؤسَّس الجمعية رسميًا بقرار في الاجتماع التأسيسي",
      "يمكننا الاستمرار في دعم الإدارة المستمرة بعد التأسيس",
    ],
  },
  whatToPrepare: {
    sv: [
      "Beskrivning av föreningens syfte och planerade verksamhet",
      "Namn på de personer som ska ingå i en interimsstyrelse",
      "Eventuellt befintliga stadgar, om föreningen redan finns",
    ],
    en: [
      "A description of the association's purpose and planned activities",
      "Names of the people who will make up an interim board",
      "Any existing bylaws, if the association already exists",
    ],
    ar: [
      "وصف لغرض الجمعية ونشاطها المخطط له",
      "أسماء الأشخاص الذين سيشكّلون مجلس إدارة مؤقتًا",
      "أي نظام أساسي قائم، إن كانت الجمعية موجودة بالفعل",
    ],
  },
  body: {
    sv: [
      { type: "heading", level: 2, text: "Att bilda en ideell förening" },
      {
        type: "paragraph",
        text: "En ideell förening bildas normalt genom att ett antal personer går samman, antar stadgar och väljer en styrelse vid ett konstituerande möte. Det finns ingen enskild myndighet som registrerar ideella föreningar generellt, men beroende på verksamhet kan registrering hos till exempel Skatteverket bli aktuell.",
      },
      {
        type: "heading",
        level: 2,
        text: "Löpande administration efter bildandet",
      },
      {
        type: "paragraph",
        text: "En förening behöver även fungera praktiskt efter att den bildats — bland annat årsmöten, protokoll, medlemsregister och den löpande kontakten med till exempel bank eller Skatteverket. Vi hjälper styrelsen att hålla ordning på rutinerna, så att administrationen inte blir ett hinder för föreningens egentliga verksamhet.",
      },
    ],
    en: [
      { type: "heading", level: 2, text: "Forming a non-profit association" },
      {
        type: "paragraph",
        text: "A non-profit association is normally formed when a number of people come together, adopt bylaws, and elect a board at a founding meeting. There's no single authority that registers non-profit associations in general, but depending on the activity, registration with, for example, Skatteverket may become relevant.",
      },
      {
        type: "heading",
        level: 2,
        text: "Ongoing administration after formation",
      },
      {
        type: "paragraph",
        text: "An association also needs to function practically once it's formed — for example annual meetings, minutes, membership records, and ongoing contact with, say, a bank or Skatteverket. We help the board keep its routines in order, so administration doesn't get in the way of the association's actual activities.",
      },
    ],
    ar: [
      { type: "heading", level: 2, text: "تأسيس جمعية غير ربحية" },
      {
        type: "paragraph",
        text: "تُؤسَّس الجمعية غير الربحية عادةً عندما يجتمع عدد من الأشخاص ويعتمدون نظامًا أساسيًا وينتخبون مجلس إدارة في اجتماع تأسيسي. لا توجد جهة واحدة مسؤولة عن تسجيل الجمعيات غير الربحية بشكل عام، لكن بحسب طبيعة النشاط قد يصبح التسجيل لدى جهة مثل هيئة الضرائب أمرًا ذا صلة.",
      },
      {
        type: "heading",
        level: 2,
        text: "الإدارة المستمرة بعد التأسيس",
      },
      {
        type: "paragraph",
        text: "تحتاج الجمعية أيضًا إلى العمل بشكل عملي بعد تأسيسها — بما في ذلك الاجتماعات السنوية والمحاضر وسجل الأعضاء والتواصل المستمر مع جهات مثل البنك أو هيئة الضرائب. نساعد مجلس الإدارة على تنظيم إجراءاته، حتى لا تصبح الأعمال الإدارية عائقًا أمام نشاط الجمعية الفعلي.",
      },
    ],
  },
  faqIds: ["faq-association-difference", "faq-association-administration"],
  lastReviewed: "2026-09-16",
};

export const associationFormationFaqs: Faq[] = [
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
];
