/**
 * Permanent redirects from legacy economycodes.com static routes to their
 * matching new Swedish page. Populated fully in phase 2 once the exact set of
 * old URLs is confirmed; each entry maps a specific legacy path to the
 * specific new page that replaces it -- never a wildcard/catch-all to "/".
 */
export interface LegacyRedirect {
  source: string;
  destination: string;
  permanent: true;
}

export const legacyRedirects: LegacyRedirect[] = [
  // Article "Vanliga missförstånd om bokföring och skatt" renamed 2026-12-14:
  // its old slugs competed with /tjanster/arabisk-redovisningskonsult-i-sverige.
  {
    source: "/artiklar/arabisktalande-redovisningskonsult-sverige",
    destination: "/artiklar/vanliga-missforstand-bokforing-skatt-sverige",
    permanent: true,
  },
  {
    source: "/en/insights/arabic-speaking-accountant-sweden-why",
    destination: "/en/insights/common-misunderstandings-swedish-accounting-tax",
    permanent: true,
  },
  {
    source: encodeURI("/ar/مقالات/محاسب-يتحدث-العربية-في-السويد"),
    destination: encodeURI(
      "/ar/مقالات/أخطاء-شائعة-في-المحاسبة-والضرائب-في-السويد",
    ),
    permanent: true,
  },
  { source: "/service", destination: "/tjanster", permanent: true },
  { source: "/service.html", destination: "/tjanster", permanent: true },
  { source: "/about", destination: "/om-hadi", permanent: true },
  { source: "/about.html", destination: "/om-hadi", permanent: true },
  { source: "/privacy", destination: "/integritetspolicy", permanent: true },
  {
    source: "/privacy.html",
    destination: "/integritetspolicy",
    permanent: true,
  },
  {
    source: "/service/accounting",
    destination: "/tjanster/bokforing",
    permanent: true,
  },
  {
    source: "/service/tax-report",
    destination: "/tjanster/skattedeklaration",
    permanent: true,
  },
  {
    source: "/service/business-registration",
    destination: "/tjanster/foretagsregistrering",
    permanent: true,
  },
  {
    source: "/service/contract-and-contract",
    destination: "/tjanster/avtal-och-kontrakt",
    permanent: true,
  },
  {
    source: "/service/establishment-of-associations",
    destination: "/tjanster/starta-forening",
    permanent: true,
  },
  {
    source: "/service/feasibility-and-budget-studies",
    destination: "/tjanster/affarsplan-och-budget",
    permanent: true,
  },
  {
    source: "/service/investments-in-sweden",
    destination: "/tjanster/etablera-foretag-i-sverige",
    permanent: true,
  },
  {
    source: "/en/services/starting-an-association",
    destination: "/en/services/start-an-association-in-sweden",
    permanent: true,
  },
  // Arabic paths are matched and sent percent-encoded (see
  // config/service-redirects.ts); a raw source never matches a request.
  // Arabic city names now follow the common spelling (2026-12-07).
  {
    source: encodeURI("/ar/مكتب-محاسبة/تروللهاتان"),
    destination: encodeURI("/ar/مكتب-محاسبة/ترولهتان"),
    permanent: true,
  },
  {
    source: encodeURI("/ar/مكتب-محاسبة/ميلروود"),
    destination: encodeURI("/ar/مكتب-محاسبة/ميلرود"),
    permanent: true,
  },
  {
    source: encodeURI("/ar/الخدمات/تأسيس-جمعية"),
    destination: encodeURI("/ar/الخدمات/تأسيس-جمعية-في-السويد"),
    permanent: true,
  },
  {
    source: "/en/services/business-advisory",
    destination: "/en/services/financial-advisory",
    permanent: true,
  },
  {
    source: "/tjanster/arabisk-redovisningskonsult",
    destination: "/tjanster/arabisk-redovisningskonsult-i-sverige",
    permanent: true,
  },
];
