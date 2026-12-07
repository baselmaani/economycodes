/**
 * The message namespaces client components read with useTranslations. Only
 * these are handed to NextIntlClientProvider: every message passed there is
 * serialized into each page's HTML. Server components read the rest on the
 * server. tests/unit/client-namespaces.test.ts keeps this list complete.
 */
export const CLIENT_NAMESPACES = [
  "common",
  "consent",
  "error",
  "form",
  "nav",
] as const;

export function pickClientMessages<M extends Record<string, unknown>>(
  messages: M,
): Partial<M> {
  return Object.fromEntries(
    CLIENT_NAMESPACES.filter((key) => key in messages).map((key) => [
      key,
      messages[key],
    ]),
  ) as Partial<M>;
}
