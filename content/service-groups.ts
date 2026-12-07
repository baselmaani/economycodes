/**
 * Which visual group and offering each service belongs to. Deliberately kept
 * out of content/services.ts, which holds verified business facts and is
 * covered by tests/unit/content-integrity.test.ts. Free of icons and path
 * aliases, because next.config.ts loads it (via config/*-redirects.ts)
 * outside the app bundler; content/service-icons.ts adds the icons.
 */
export type ServiceGroup =
  "core" | "advisory" | "specialist" | "digital" | "development";

export const serviceGroups: Record<
  ServiceGroup,
  { sv: string; en: string; ar: string }
> = {
  core: {
    sv: "Löpande redovisning",
    en: "Core accounting",
    ar: "المحاسبة الأساسية",
  },
  advisory: {
    sv: "Rådgivning & företagsstart",
    en: "Advisory & company formation",
    ar: "الاستشارات وتأسيس الشركات",
  },
  specialist: {
    sv: "Specialistlösningar",
    en: "Specialist solutions",
    ar: "حلول متخصصة",
  },
  digital: {
    sv: "Digital marknadsföring",
    en: "Digital marketing",
    ar: "التسويق الرقمي",
  },
  development: {
    sv: "Systemutveckling",
    en: "Software development",
    ar: "تطوير البرمجيات",
  },
};

export const serviceGroupOf: Record<string, ServiceGroup> = {
  bookkeeping: "core",
  payroll: "core",
  "annual-closing": "core",
  "vat-reporting": "core",
  "tax-reporting": "core",
  advisory: "advisory",
  "business-registration": "advisory",
  "association-formation": "advisory",
  "investment-establishment": "advisory",
  contracts: "advisory",
  "feasibility-budget": "advisory",
  "bookkeeping-correction": "specialist",
  "fortnox-support": "specialist",
  "car-dealership-accounting": "specialist",
  "arabic-speaking-accounting": "specialist",
  "website-creation": "digital",
  seo: "digital",
  aeo: "digital",
  geo: "digital",
  "social-media-ads": "digital",
  "google-ads": "digital",
  "social-media-management": "digital",
  "saas-development": "development",
  "mobile-app-development": "development",
  "ui-ux-design": "development",
  "custom-system-development": "development",
};

export function getServiceGroup(key: string): ServiceGroup {
  return serviceGroupOf[key] ?? "core";
}

/** The accounting groups, in display order; "digital" and "development" are their own offerings. */
export const ACCOUNTING_GROUPS: readonly ServiceGroup[] = [
  "core",
  "advisory",
  "specialist",
];

/** Marketing services only (the /digital-marknadsforing offering). */
export function isDigitalService(key: string): boolean {
  return getServiceGroup(key) === "digital";
}

/** Programming services (the /systemutveckling offering). */
export function isDevelopmentService(key: string): boolean {
  return getServiceGroup(key) === "development";
}

/** The offerings that have service detail pages (bokforingsprogram has its own pages). */
export type ServiceOfferingKey =
  "redovisning" | "marknadsforing" | "utveckling";

/** Which offering a service belongs to; this decides its URL, nav menu and hub. */
export function getServiceOffering(key: string): ServiceOfferingKey {
  const group = getServiceGroup(key);
  if (group === "digital") return "marknadsforing";
  if (group === "development") return "utveckling";
  return "redovisning";
}

/** Splits services into the given groups, in that order, skipping empty groups. */
export function groupServices<S extends { key: string }>(
  list: readonly S[],
  groups: readonly ServiceGroup[],
  locale: "sv" | "en" | "ar",
): { group: ServiceGroup; label: string; services: S[] }[] {
  return groups
    .map((group) => ({
      group,
      label: serviceGroups[group][locale],
      services: list.filter((s) => getServiceGroup(s.key) === group),
    }))
    .filter((entry) => entry.services.length > 0);
}
