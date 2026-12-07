import type { PageDef } from "@/lib/cms/pages";
import type { PageOverrideData } from "@/lib/cms/schemas";

/**
 * Pure helpers for clearing chosen dashboard edits (content/override-resets.ts,
 * scripts/cms-sync.ts). A field path is "<group>.<key>", e.g. "text.heroTitle"
 * or "seo.title".
 */

const GROUPS = [
  "seo",
  "text",
  "lists",
  "blocks",
  "collections",
  "images",
] as const;
type Group = (typeof GROUPS)[number];

function parse(field: string): [Group, string] | null {
  const dot = field.indexOf(".");
  const group = field.slice(0, dot) as Group;
  const key = field.slice(dot + 1);
  return dot > 0 && key && GROUPS.includes(group) ? [group, key] : null;
}

/** Problems with a reset's field paths for this page (unknown group or key). */
export function resetFieldProblems(def: PageDef, fields: string[]): string[] {
  return fields.flatMap((field) => {
    const parsed = parse(field);
    if (!parsed) return [`${def.key}: "${field}" is not <group>.<key>`];
    const [group, key] = parsed;
    const known =
      group === "seo"
        ? def.seo &&
          ["title", "description", "ogImage", "noindex"].includes(key)
        : def[group].some((f) => f.key === key);
    return known ? [] : [`${def.key}: no field "${field}"`];
  });
}

/**
 * An update_page patch that sends each field back to its coded default
 * (mergeOverridePatch removes a key set to null) and leaves the rest.
 */
export function buildResetPatch(
  fields: string[],
): Partial<Record<Group, Record<string, null>>> {
  const patch: Partial<Record<Group, Record<string, null>>> = {};
  for (const field of fields) {
    const parsed = parse(field);
    if (!parsed) continue;
    const [group, key] = parsed;
    (patch[group] ??= {})[key] = null;
  }
  return patch;
}

/** The listed fields the stored override actually sets, with their values. */
export function overriddenFields(
  override: PageOverrideData | null | undefined,
  fields: string[],
): { field: string; value: unknown }[] {
  if (!override) return [];
  return fields.flatMap((field) => {
    const parsed = parse(field);
    if (!parsed) return [];
    const [group, key] = parsed;
    const value = (override[group] as Record<string, unknown> | undefined)?.[
      key
    ];
    return value === undefined ? [] : [{ field, value }];
  });
}
