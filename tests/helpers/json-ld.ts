/**
 * Consistency checks for the JSON-LD of one page, shared by the unit tests,
 * the e2e spec and scripts/audit-structured-data.ts. They check what a
 * syntax validator can't: that the page's separate blocks form one graph.
 */

type Json = Record<string, unknown>;

const isObject = (value: unknown): value is Json =>
  typeof value === "object" && value !== null && !Array.isArray(value);

function walk(value: unknown, visit: (node: Json, path: string) => void) {
  const go = (current: unknown, path: string) => {
    if (Array.isArray(current)) {
      current.forEach((item, index) => go(item, `${path}[${index}]`));
    } else if (isObject(current)) {
      visit(current, path);
      for (const [key, item] of Object.entries(current)) {
        go(item, path ? `${path}.${key}` : key);
      }
    }
  };
  go(value, "");
}

/** The JSON-LD blocks of an HTML page. Throws on invalid JSON. */
export function extractJsonLd(html: string): Json[] {
  return [
    ...html.matchAll(
      /<script type="application\/ld\+json">([\s\S]*?)<\/script>/g,
    ),
  ].map((match) => JSON.parse(match[1]) as Json);
}

/** Top-level nodes, with any @graph opened up. */
export function topLevelNodes(blocks: readonly object[]): Json[] {
  return (blocks as Json[]).flatMap((block) =>
    Array.isArray(block["@graph"]) ? (block["@graph"] as Json[]) : [block],
  );
}

const URL_KEYS = ["@id", "url", "contentUrl", "item", "serviceUrl", "sameAs"];

/** Every problem found, as readable lines; empty when the graph is sound. */
export function jsonLdProblems(blocks: readonly object[]): string[] {
  const problems: string[] = [];
  const nodes = topLevelNodes(blocks);
  const defined = new Map<string, Json[]>();

  walk(nodes, (node) => {
    const id = node["@id"];
    if (typeof id !== "string" || Object.keys(node).length === 1) return;
    defined.set(id, [...(defined.get(id) ?? []), node]);
  });

  const topIds = nodes.map((node) => node["@id"]).filter(Boolean);
  for (const id of new Set(topIds)) {
    const count = topIds.filter((other) => other === id).length;
    if (count > 1) problems.push(`${id} has ${count} top-level nodes`);
  }

  // The same entity may be described in two places, but never differently.
  for (const [id, copies] of defined) {
    const seen: Json = {};
    for (const copy of copies) {
      for (const [key, value] of Object.entries(copy)) {
        if (typeof value !== "string") continue;
        if (typeof seen[key] === "string" && seen[key] !== value) {
          problems.push(
            `${id} has two values for ${key}: "${seen[key]}" / "${value}"`,
          );
        }
        seen[key] = value;
      }
    }
  }

  walk(nodes, (node, path) => {
    const keys = Object.keys(node);
    if (keys.length === 1 && keys[0] === "@id") {
      if (!defined.has(String(node["@id"]))) {
        problems.push(`${path} points at ${node["@id"]}, not on the page`);
      }
    } else if (!node["@type"]) {
      problems.push(`${path || "node"} has no @type`);
    }
    for (const [key, value] of Object.entries(node)) {
      const empty =
        value === null ||
        value === undefined ||
        value === "" ||
        (Array.isArray(value) && value.length === 0);
      if (empty) problems.push(`${path}.${key} is empty`);
      if (URL_KEYS.includes(key)) {
        for (const url of [value].flat()) {
          if (typeof url === "string" && !/^https:\/\/[\x21-\x7e]+$/.test(url))
            problems.push(`${path}.${key} is not an absolute URL: ${url}`);
        }
      }
    }
    if (node["@type"] === "BreadcrumbList" || node["@type"] === "ItemList") {
      const items = node.itemListElement as Json[];
      items.forEach((item, index) => {
        if (item.position !== index + 1)
          problems.push(`${node["@type"]} position ${index + 1} is wrong`);
      });
    }
  });
  return problems;
}

/** Types that describe the page itself. */
const PAGE_TYPES = ["WebPage", "CollectionPage", "ProfilePage", "ContactPage"];

export function pageNode(blocks: readonly object[]): Json | undefined {
  return topLevelNodes(blocks).find((node) =>
    PAGE_TYPES.includes(String(node["@type"])),
  );
}
