import {
  getServiceOffering,
  type ServiceOfferingKey,
} from "@/content/service-icons";
import { offerings } from "@/content/offerings";
import type { AppLocale } from "@/i18n/routing";
import { routing } from "@/i18n/routing";
import { getLocalized } from "@/lib/i18n-content";
import {
  getAbsoluteUrl,
  getArticleAlternateLinks,
  getLocationAlternateLinks,
  getServiceAlternateLinks,
} from "@/lib/routes";
import { LLMS_FULL_URL, llmsIntro } from "@/lib/llms";
import {
  getIndexablePages,
  type IndexableStaticRoute,
} from "@/lib/seo/indexable";

// Regenerated hourly so articles published from the dashboard show up
// without a rebuild.
export const revalidate = 3600;

const LABELS: Record<
  AppLocale,
  {
    heading: string;
    home: string;
    services: string;
    digital: string;
    about: string;
    contact: string;
    allSweden: string;
    insights: string;
    glossary: string;
    legal: string;
    privacy: string;
    cookies: string;
    terms: string;
  }
> = {
  sv: {
    heading: "Svenska",
    home: "Startsida",
    services: "Redovisning",
    digital: "Digital marknadsföring",
    about: "Om Hadi",
    contact: "Kontakt",
    allSweden: "Redovisningsbyrå i hela Sverige",
    insights: "Artiklar",
    glossary: "Ordlista: redovisningsord på svenska, engelska och arabiska",
    legal: "Juridiskt",
    privacy: "Integritetspolicy",
    cookies: "Cookies",
    terms: "Villkor",
  },
  en: {
    heading: "English",
    home: "Home",
    services: "Accounting",
    digital: "Digital marketing",
    about: "About Hadi",
    contact: "Contact",
    allSweden: "Accounting firm for all of Sweden",
    insights: "Insights",
    glossary: "Swedish accounting glossary in English and Arabic",
    legal: "Legal",
    privacy: "Privacy policy",
    cookies: "Cookies",
    terms: "Terms",
  },
  ar: {
    heading: "العربية",
    home: "الرئيسية",
    services: "المحاسبة",
    digital: "التسويق الرقمي",
    about: "عن هادي",
    contact: "اتصل بنا",
    allSweden: "مكتب محاسبة لكل السويد",
    insights: "مقالات",
    glossary: "قاموس المصطلحات المحاسبية السويدية بالعربية",
    legal: "قانوني",
    privacy: "سياسة الخصوصية",
    cookies: "ملفات تعريف الارتباط",
    terms: "الشروط",
  },
};

type Indexable = Awaited<ReturnType<typeof getIndexablePages>>;

/** Noindexed pages are left out here, as in the sitemap. */
function buildLocaleSection(locale: AppLocale, indexable: Indexable): string {
  const t = LABELS[locale];
  const lines: string[] = [`## ${t.heading}`, ""];
  const link = (label: string, href: IndexableStaticRoute, indent = "") => {
    if (indexable.staticRoutes.has(href)) {
      lines.push(`${indent}- [${label}](${getAbsoluteUrl(href, locale)})`);
    }
  };

  link(t.home, "/");

  const pushServiceLinks = (offering: ServiceOfferingKey) => {
    for (const service of indexable.services) {
      if (getServiceOffering(service.key) !== offering) continue;
      const name = getLocalized(service.name, locale);
      const url = getServiceAlternateLinks(service)[locale];
      const summary = getLocalized(service.summary, locale);
      lines.push(`  - [${name}](${url}): ${summary}`);
    }
  };

  link(t.services, "/tjanster");
  pushServiceLinks("redovisning");

  link(t.digital, "/digital-marknadsforing");
  pushServiceLinks("marknadsforing");

  link(getLocalized(offerings.utveckling.label, locale), "/systemutveckling");
  pushServiceLinks("utveckling");

  // Accounting software: live pages only (pending pages stay out).
  indexable.software.forEach((page, i) => {
    lines.push(
      `${i === 0 ? "" : "  "}- [${getLocalized(page.navLabel, locale)}](${getAbsoluteUrl(page.route, locale)}): ${getLocalized(page.summary, locale)}`,
    );
  });

  link(t.about, "/om-hadi");
  link(t.contact, "/kontakt");

  // Offices and city pages under the all-of-Sweden page.
  link(t.allSweden, "/redovisningsbyra");
  for (const page of [...indexable.locations, ...indexable.cities]) {
    const title = getLocalized(page.title, locale);
    const url = getLocationAlternateLinks(page)[locale];
    lines.push(`  - [${title}](${url}): ${getLocalized(page.intro, locale)}`);
  }

  link(t.insights, "/artiklar");
  for (const article of indexable.articles) {
    // An article that isn't translated into this language has no page here.
    const url = getArticleAlternateLinks(article)[locale];
    if (!url) continue;
    lines.push(`  - [${getLocalized(article.title, locale)}](${url})`);
  }

  link(t.glossary, "/ordlista");

  lines.push(`- ${t.legal}:`);
  link(t.privacy, "/integritetspolicy", "  ");
  link(t.cookies, "/cookies", "  ");
  link(t.terms, "/villkor", "  ");

  return lines.join("\n");
}

export async function GET() {
  const indexable = await getIndexablePages();
  const sections = routing.locales
    .map((locale) => buildLocaleSection(locale, indexable))
    .join("\n\n");

  const body = `${await llmsIntro()}

${sections}

## Optional

- [Full content](${LLMS_FULL_URL}): every service, FAQ and article as plain text
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      // For answer engines to fetch, not a page to show in search results.
      "X-Robots-Tag": "noindex",
    },
  });
}
