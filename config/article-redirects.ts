import { routing, type AppLocale } from "../i18n/routing";
import { servicesList } from "../content/services";
import { getServiceOffering } from "../content/service-groups";
import type { LegacyRedirect } from "./legacy-redirects";
import { localizedPath } from "./service-redirects";

/**
 * Articles merged into the page that owns their search intent, so two URLs
 * no longer compete for the same query. Every slug the article had, in every
 * language, redirects permanently to that page in the same language, and
 * getPublishedArticles() leaves the article out, so the listing, sitemap and
 * llms files stop linking it even while it is still published in the
 * dashboard. Relative imports only: next.config.ts loads this outside the app
 * bundler.
 */

type Target = { service: string } | { route: StaticRoute };

type StaticRoute = {
  [K in keyof typeof routing.pathnames]: K extends `${string}[${string}`
    ? never
    : K;
}[keyof typeof routing.pathnames];

export interface MergedArticle {
  /** The article's slug in each language it was published in. */
  slugs: Partial<Record<AppLocale, string>>;
  to: Target;
  /** Why, and when (YYYY-MM-DD). */
  note: string;
}

export const MERGED_ARTICLES: MergedArticle[] = [
  {
    slugs: {
      sv: "boka-redovisningskonsult-pa-arabiska",
      en: "book-arabic-accounting-consultation-sweden",
      ar: "حجز-استشارة-محاسبية-بالعربية-في-السويد",
    },
    to: { service: "arabic-speaking-accounting" },
    note: "Same intent as the Arabic-speaking accountant service (2026-12-07).",
  },
  {
    slugs: {
      sv: "hjalp-registrera-foretag-sverige",
      en: "help-register-business-sweden",
      ar: "مساعدة-في-تسجيل-شركة-في-السويد",
    },
    to: { service: "business-registration" },
    note: "Same intent as the company registration service, which now holds its checklist (2026-12-07).",
  },
  {
    slugs: {
      sv: "hjalp-bokslut-arsredovisning-aktiebolag",
      en: "year-end-accounts-annual-report-help-sweden",
      ar: "مساعدة-الحسابات-الختامية-والتقرير-السنوي",
    },
    to: { service: "annual-closing" },
    note: "Same intent and title as the year-end accounts service; deadlines and late fees live in sweden-business-tax-deadlines (2026-12-08).",
  },
  {
    slugs: {
      sv: "lagga-ut-loneadministration-forsta-lonekorningen",
      en: "outsourcing-payroll-sweden-first-pay-run",
      ar: "إسناد-إدارة-الرواتب-في-السويد",
    },
    to: { service: "payroll" },
    note: "Outsourcing payroll is the payroll service's intent; the first employee is covered by payroll-sweden-employers (2026-12-08).",
  },
];

function prefix(locale: AppLocale): string {
  return locale === routing.defaultLocale ? "" : `/${locale}`;
}

function articlePath(locale: AppLocale, slug: string): string {
  const pattern = routing.pathnames["/artiklar/[slug]"][locale];
  return encodeURI(`${prefix(locale)}${pattern.replace("[slug]", slug)}`);
}

function targetPath(to: Target, locale: AppLocale): string {
  if ("route" in to) {
    const path = routing.pathnames[to.route];
    const local = typeof path === "string" ? path : path[locale];
    return encodeURI(`${prefix(locale)}${local}`.replace(/(.)\/$/, "$1"));
  }
  const service = servicesList.find((s) => s.key === to.service);
  if (!service)
    throw new Error(`Unknown service in article redirect: ${to.service}`);
  return localizedPath(
    getServiceOffering(service.key),
    locale,
    service.slug[locale] ?? service.slug.sv,
  );
}

/**
 * Each slug under each language's article route, so an old link with a slug
 * from another language lands on the right page too.
 */
export const articleRedirects: LegacyRedirect[] = MERGED_ARTICLES.flatMap(
  (article) => {
    const slugs = [...new Set(Object.values(article.slugs))];
    return routing.locales.flatMap((locale) =>
      slugs.map((slug) => ({
        source: articlePath(locale, slug),
        destination: targetPath(article.to, locale),
        permanent: true as const,
      })),
    );
  },
);

const mergedSlugs = new Set(
  MERGED_ARTICLES.flatMap((article) => Object.values(article.slugs)),
);

/** Whether an article has been merged into another page (by any of its slugs). */
export function isMergedArticle(article: {
  slug: Partial<Record<AppLocale, string>>;
}): boolean {
  return Object.values(article.slug).some(
    (slug) => slug !== undefined && mergedSlugs.has(slug),
  );
}
