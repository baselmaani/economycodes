/**
 * Next.js (as of Next 16.3.4 + Turbopack, observed with next-intl 4.14.2) does
 * not always URL-decode a dynamic segment before handing it to the page as
 * `params` when the segment contains percent-encoded non-ASCII characters
 * (reproduced for Arabic slugs). Decoding defensively is a no-op for an
 * already-decoded value, since none of our slugs contain a literal "%".
 */
export function decodeSlug(value: string): string {
  try {
    return decodeURIComponent(value);
  } catch {
    // Keep the raw value; it simply won't match.
    return value;
  }
}
