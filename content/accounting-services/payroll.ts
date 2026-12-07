import type { Faq, Service } from "../types";

export const payroll: Service = {
  key: "payroll",
  order: 8,
  slug: { sv: "loneadministration", en: "payroll", ar: "الرواتب" },
  name: { sv: "Löneadministration", en: "Payroll", ar: "الرواتب" },
  summary: {
    sv: "Löpande löneadministration för aktiebolag och andra företag i Sverige. Vi hjälper dig med lönekörning, arbetsgivardeklaration och kontakt med anställda kring lön, så att utbetalningarna blir korrekta och i tid varje månad.",
    en: "Ongoing payroll administration for limited companies and other businesses in Sweden. We help with payroll runs, employer tax returns, and communication with employees about pay, so payments are accurate and on time every month.",
    ar: "إدارة رواتب مستمرة للشركات المحدودة وغيرها من الشركات في السويد. نساعدك في تنفيذ الرواتب وإقرار صاحب العمل والتواصل مع الموظفين بشأن رواتبهم، لضمان دقة المدفوعات وانتظامها كل شهر.",
  },
  teaser: {
    sv: "Lönekörning och arbetsgivardeklaration — korrekt och i tid varje månad.",
    en: "Payroll runs and employer returns — accurate and on time every month.",
    ar: "تنفيذ الرواتب وإقرار صاحب العمل بدقة وفي الموعد كل شهر.",
  },
  whoItsFor: {
    sv: [
      "Företag med anställda som behöver löpande lönehantering",
      "Arbetsgivare som vill vara säkra på att arbetsgivardeklarationen blir rätt",
      "Företagare som vill lämna över lönearbetet till någon annan",
    ],
    en: [
      "Companies with employees that need ongoing payroll handling",
      "Employers who want to be confident their employer tax return is correct",
      "Business owners who want to hand off payroll work to someone else",
    ],
    ar: [
      "الشركات التي لديها موظفون وتحتاج إلى إدارة رواتب مستمرة",
      "أصحاب العمل الراغبون في التأكد من صحة إقرار صاحب العمل",
      "أصحاب الأعمال الراغبون في تسليم مهام الرواتب لجهة أخرى",
    ],
  },
  whatsIncluded: {
    sv: [
      "Beräkning och utbetalning av lön",
      "Hantering av skatteavdrag och arbetsgivaravgifter",
      "Arbetsgivardeklaration till Skatteverket varje månad",
      "Lönebesked och underlag till anställda",
    ],
    en: [
      "Calculating and processing pay",
      "Handling tax deductions and employer contributions",
      "Monthly employer tax returns to Skatteverket",
      "Payslips and documentation for employees",
    ],
    ar: [
      "احتساب الرواتب وصرفها",
      "التعامل مع الاستقطاعات الضريبية واشتراكات صاحب العمل",
      "تقديم إقرار صاحب العمل الشهري إلى هيئة الضرائب",
      "توفير قسائم الرواتب والمستندات للموظفين",
    ],
  },
  process: {
    sv: [
      "Vi går igenom antal anställda, anställningsvillkor och nuvarande rutiner",
      "Vi sätter upp en lönerutin och tidsplan för varje löneperiod",
      "Vi beräknar och kör lönen samt lämnar arbetsgivardeklaration",
      "Du och dina anställda får tydliga underlag varje månad",
    ],
    en: [
      "We review your number of employees, employment terms, and current routines",
      "We set up a payroll routine and timeline for each pay period",
      "We calculate and run payroll and file the employer tax return",
      "You and your employees get clear documentation every month",
    ],
    ar: [
      "نراجع عدد موظفيك وشروط توظيفهم والإجراءات الحالية",
      "نضع روتينًا وجدولًا زمنيًا لكل فترة رواتب",
      "نحتسب الرواتب وننفذها ونقدّم إقرار صاحب العمل",
      "تحصل أنت وموظفوك على مستندات واضحة كل شهر",
    ],
  },
  whatToPrepare: {
    sv: [
      "Lista över anställda och deras anställningsvillkor",
      "Uppgifter om eventuella förmåner, frånvaro eller ändringar",
      "Tidigare lönebesked om du byter till oss mitt i året",
    ],
    en: [
      "A list of employees and their employment terms",
      "Information on any benefits, absence, or changes",
      "Previous payslips, if you're switching to us mid-year",
    ],
    ar: [
      "قائمة بالموظفين وشروط توظيفهم",
      "بيانات عن أي مزايا أو غياب أو تغييرات",
      "قسائم رواتب سابقة، في حال انتقالك إلينا خلال العام",
    ],
  },
  body: {
    sv: [
      {
        type: "heading",
        level: 2,
        text: "Arbetsgivarens ansvar för lön och arbetsgivaravgifter",
      },
      {
        type: "paragraph",
        text: "Som arbetsgivare i Sverige ansvarar du för att lön beräknas rätt, att skatteavdrag och arbetsgivaravgifter hanteras korrekt och att arbetsgivardeklaration lämnas till Skatteverket varje månad. Fel i löneadministrationen kan påverka både dina anställda och din relation till Skatteverket.",
      },
      {
        type: "heading",
        level: 2,
        text: "Så arbetar vi med din löneadministration",
      },
      {
        type: "paragraph",
        text: "Vi anpassar lönerutinen efter ditt företags storlek och behov, oavsett om du har en eller flera anställda. Målet är att lönehanteringen ska fungera smidigt varje månad, utan överraskningar för dig eller dina anställda.",
      },
    ],
    en: [
      {
        type: "heading",
        level: 2,
        text: "The employer's responsibility for pay and employer contributions",
      },
      {
        type: "paragraph",
        text: "As an employer in Sweden, you're responsible for calculating pay correctly, handling tax deductions and employer contributions properly, and filing an employer tax return with Skatteverket every month. Payroll errors can affect both your employees and your relationship with Skatteverket.",
      },
      { type: "heading", level: 2, text: "How we work with your payroll" },
      {
        type: "paragraph",
        text: "We adapt the payroll routine to your company's size and needs, whether you have one employee or many. The goal is for payroll to run smoothly every month, without surprises for you or your employees.",
      },
    ],
    ar: [
      {
        type: "heading",
        level: 2,
        text: "مسؤولية صاحب العمل عن الرواتب واشتراكات صاحب العمل",
      },
      {
        type: "paragraph",
        text: "بصفتك صاحب عمل في السويد، تقع على عاتقك مسؤولية احتساب الرواتب بشكل صحيح والتعامل مع الاستقطاعات الضريبية واشتراكات صاحب العمل بدقة وتقديم إقرار صاحب العمل إلى هيئة الضرائب كل شهر. يمكن أن تؤثر الأخطاء في إدارة الرواتب على موظفيك وعلى علاقتك بهيئة الضرائب.",
      },
      { type: "heading", level: 2, text: "كيف نعمل على إدارة رواتبك" },
      {
        type: "paragraph",
        text: "نكيّف روتين الرواتب مع حجم شركتك واحتياجاتها، سواء كان لديك موظف واحد أو عدة موظفين. والهدف أن تسير إدارة الرواتب بسلاسة كل شهر، دون مفاجآت لك أو لموظفيك.",
      },
    ],
  },
  faqIds: ["faq-payroll-what", "faq-payroll-frequency"],
  lastReviewed: "2026-09-06",
};

export const payrollFaqs: Faq[] = [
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
];
