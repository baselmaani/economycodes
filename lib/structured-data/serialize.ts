/** Drops null, undefined, blank strings and anything left empty by that. */
function prune(value: unknown): unknown {
  if (value === null || value === undefined) return undefined;
  if (typeof value === "string") return value.trim() === "" ? undefined : value;
  if (Array.isArray(value)) {
    const items = value.map(prune).filter((item) => item !== undefined);
    return items.length > 0 ? items : undefined;
  }
  if (typeof value === "object") {
    const entries = Object.entries(value)
      .map(([key, item]) => [key, prune(item)] as const)
      .filter(([, item]) => item !== undefined);
    return entries.length > 0 ? Object.fromEntries(entries) : undefined;
  }
  return value;
}

const ESCAPES: Record<string, string> = {
  "<": "\\u003c",
  ">": "\\u003e",
  "&": "\\u0026",
  "\u2028": "\\u2028",
  "\u2029": "\\u2029",
};

/**
 * JSON-LD ready for a <script> tag: no empty properties (a field cleared in
 * the dashboard disappears instead of claiming ""), and nothing in the text
 * that could close the tag.
 */
export function serializeJsonLd(data: object): string {
  return JSON.stringify(prune(data) ?? {}).replace(
    /[<>&\u2028\u2029]/g,
    (char) => ESCAPES[char],
  );
}
