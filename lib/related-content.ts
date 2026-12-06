import { faqs } from "@/content/faqs";
import { services } from "@/content/services";
import type { ArticleMeta } from "@/content/articles/types";
import type { Faq, Service } from "@/content/types";

/**
 * The FAQs that belong to a service: the ones scoped to it. The service
 * page, its FAQPage structured data and /llms-full.txt all list these, so
 * they never disagree.
 */
export function getFaqsForService<T extends Pick<Faq, "scope">>(
  faqs: readonly T[],
  serviceKey: string,
): T[] {
  return faqs.filter(
    (faq) =>
      typeof faq.scope === "object" &&
      "serviceKey" in faq.scope &&
      faq.scope.serviceKey === serviceKey,
  );
}

/**
 * Services and articles are linked through the FAQs they share: an article
 * citing "faq-payroll-what" relates to the payroll service. This keeps the
 * cross-links working for dashboard-edited articles without a new DB field.
 */
function serviceKeysForFaqIds(faqIds: readonly string[] = []): string[] {
  const keys = new Set<string>();
  for (const faq of faqs) {
    if (
      faqIds.includes(faq.id) &&
      typeof faq.scope === "object" &&
      "serviceKey" in faq.scope
    ) {
      keys.add(faq.scope.serviceKey);
    }
  }
  return [...keys];
}

/** Services an article relates to, in the order its FAQs first mention them. */
export function getRelatedServicesForArticle(article: ArticleMeta): Service[] {
  return serviceKeysForFaqIds(article.faqIds)
    .map((key) => services[key])
    .filter((service): service is Service => Boolean(service));
}

/** Articles that relate to a service, newest first as given. */
export function getRelatedArticlesForService<T extends ArticleMeta>(
  articles: readonly T[],
  serviceKey: string,
): T[] {
  return articles.filter((article) =>
    serviceKeysForFaqIds(article.faqIds).includes(serviceKey),
  );
}
