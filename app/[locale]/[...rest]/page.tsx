import { notFound } from "next/navigation";

/**
 * Catches every URL under a locale that no other route matches, so it gets
 * the translated app/[locale]/not-found.tsx inside the site layout. Without
 * this, an unknown /en/... or /ar/... URL falls through to
 * app/global-not-found.tsx, which is Swedish-only.
 */
export default function CatchAllPage() {
  notFound();
}
