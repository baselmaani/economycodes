import { z } from "zod";

import type { ContentBlock, Localized, MediaRef } from "@/content/types";
import { linkTargets } from "@/lib/content/inline";
import { linkTargetProblem } from "@/lib/content/links";

/**
 * Validation shared by the admin dashboard, the article JSON import, and the
 * seed script. Shapes mirror content/types.ts so DB rows and the static
 * content/ defaults are interchangeable.
 */

const nonEmpty = z.string().trim().min(1, "Required");

/** Matches Localized<T>: `sv` required, `en`/`ar` optional (absent = falls back to sv). */
export function localized<T extends z.ZodType>(value: T) {
  return z.object({
    sv: value,
    en: value.optional(),
    ar: value.optional(),
  });
}

/** Per-locale override where every locale is optional; empty strings are dropped. */
const optionalText = z
  .string()
  .trim()
  .transform((value) => value || undefined)
  .optional();

export const partialLocalizedString = z.object({
  sv: optionalText,
  en: optionalText,
  ar: optionalText,
});
export type PartialLocalized = z.infer<typeof partialLocalizedString>;

export const localizedString = localized(nonEmpty);

/** Image alt text: optional, an empty `sv` renders as a decorative image (alt=""). */
export const altTextSchema = z.object({
  sv: z.string().trim(),
  en: optionalText,
  ar: optionalText,
});

/** Lowercase words joined by hyphens; any script, so the existing Arabic slugs validate. */
export const slugSchema = z
  .string()
  .trim()
  .regex(
    /^[\p{Ll}\p{Lo}\p{M}\p{N}]+(?:-[\p{Ll}\p{Lo}\p{M}\p{N}]+)*$/u,
    "Use lowercase letters, numbers and single hyphens",
  );

export const imageSrcSchema = z
  .string()
  .trim()
  .refine(
    (value) => value.startsWith("/") || /^https:\/\//.test(value),
    "Must be a site path (/media/...) or an https URL",
  );

export const mediaRefSchema = z.object({
  src: imageSrcSchema,
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: altTextSchema,
}) satisfies z.ZodType<MediaRef>;

/** Text that may hold inline links; a link that can never resolve is refused. */
const linkedText = nonEmpty.superRefine((text, ctx) => {
  for (const target of linkTargets(text)) {
    const problem = linkTargetProblem(target);
    if (problem) ctx.addIssue({ code: "custom", message: problem });
  }
});

/** A table cell may be empty ("–" reads better, but it is the author's call). */
const tableCell = z.string().trim();

export const contentBlockSchema = z.discriminatedUnion("type", [
  z.object({
    type: z.literal("heading"),
    level: z.union([z.literal(2), z.literal(3)]),
    text: nonEmpty,
  }),
  z.object({ type: z.literal("paragraph"), text: linkedText }),
  z.object({
    type: z.literal("list"),
    items: z.array(linkedText).min(1, "A list needs at least one item"),
  }),
  z.object({ type: z.literal("disclaimer"), text: linkedText }),
  z
    .object({
      type: z.literal("table"),
      caption: z.string().trim().optional(),
      head: z.array(nonEmpty).min(1, "A table needs at least one column"),
      rows: z
        .array(z.array(tableCell.pipe(z.string())))
        .min(1, "A table needs at least one row"),
    })
    .superRefine((table, ctx) => {
      table.rows.forEach((row, index) => {
        if (row.length !== table.head.length) {
          ctx.addIssue({
            code: "custom",
            path: ["rows", index],
            message: `Row ${index + 1} has ${row.length} cells; the header has ${table.head.length}`,
          });
        }
        for (const cell of row) {
          for (const target of linkTargets(cell)) {
            const problem = linkTargetProblem(target);
            if (problem) {
              ctx.addIssue({
                code: "custom",
                path: ["rows", index],
                message: problem,
              });
            }
          }
        }
      });
    }),
]) satisfies z.ZodType<ContentBlock>;

export const blocksSchema = z
  .array(contentBlockSchema)
  .min(1, "The body needs at least one block");

export const seoFieldsSchema = z.object({
  title: partialLocalizedString.optional(),
  description: partialLocalizedString.optional(),
  ogImage: mediaRefSchema.optional(),
  noindex: z.boolean().optional(),
});
export type SeoFields = z.infer<typeof seoFieldsSchema>;

const dateSchema = z
  .string()
  .regex(/^\d{4}-\d{2}-\d{2}$/, "Use the YYYY-MM-DD format");

export const articleStatusSchema = z.enum(["draft", "published"]);
export type ArticleStatus = z.infer<typeof articleStatusSchema>;

/** The article JSON import format (also what "Export JSON" produces). */
export const articleInputSchema = z.object({
  id: z
    .string()
    .trim()
    .regex(
      /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
      "Use lowercase a-z, 0-9 and hyphens (e.g. vat-guide-2026)",
    ),
  status: articleStatusSchema.default("draft"),
  slug: localized(slugSchema),
  title: localizedString,
  excerpt: localizedString,
  body: localized(blocksSchema),
  coverImage: mediaRefSchema.optional(),
  faqIds: z.array(z.string()).default([]),
  publishedAt: dateSchema,
  updatedAt: dateSchema.optional(),
  seo: seoFieldsSchema.default({}),
});
export type ArticleInput = z.output<typeof articleInputSchema>;

/** A single article object, or an array of them. */
export const articleImportSchema = z.union([
  articleInputSchema,
  z.array(articleInputSchema).min(1),
]);

/** One locale's bullet list: items trimmed, blank lines dropped, an empty list = "use the original". */
const optionalList = z
  .array(z.string().trim())
  .transform((items) => {
    const kept = items.filter(Boolean);
    return kept.length > 0 ? kept : undefined;
  })
  .optional();

export const partialLocalizedList = z.object({
  sv: optionalList,
  en: optionalList,
  ar: optionalList,
});
export type PartialLocalizedList = z.infer<typeof partialLocalizedList>;

/** One locale's body blocks; an empty body = "use the original". */
const optionalBlocks = z
  .array(contentBlockSchema)
  .transform((blocks) => (blocks.length > 0 ? blocks : undefined))
  .optional();

export const partialLocalizedBlocks = z.object({
  sv: optionalBlocks,
  en: optionalBlocks,
  ar: optionalBlocks,
});
export type PartialLocalizedBlocks = z.infer<typeof partialLocalizedBlocks>;

/** One collection item: per-field localized text (required fields are checked against the registry on save). */
export const collectionItemSchema = z.record(
  z.string(),
  partialLocalizedString,
);

/** Section order and visibility on pages whose def is `arrangeable`. */
export const pageLayoutSchema = z.object({
  order: z.array(z.string()).optional(),
  hidden: z.array(z.string()).optional(),
});
export type PageLayout = z.infer<typeof pageLayoutSchema>;

export const pageOverrideSchema = z.object({
  seo: seoFieldsSchema.optional(),
  layout: pageLayoutSchema.optional(),
  text: z.record(z.string(), partialLocalizedString).optional(),
  lists: z.record(z.string(), partialLocalizedList).optional(),
  blocks: z.record(z.string(), partialLocalizedBlocks).optional(),
  collections: z.record(z.string(), z.array(collectionItemSchema)).optional(),
  images: z.record(z.string(), mediaRefSchema).optional(),
});
export type PageOverrideData = z.infer<typeof pageOverrideSchema>;

export const mediaInputSchema = z.object({
  url: z.url().refine((value) => value.startsWith("https://"), "https only"),
  pathname: z.string().min(1),
  width: z.number().int().positive(),
  height: z.number().int().positive(),
  alt: altTextSchema,
  contentType: z.string().regex(/^image\//, "Images only"),
  size: z.number().int().nonnegative(),
});

/** "path.to.field: message" lines for showing zod errors to an editor. */
export function formatIssues(error: z.ZodError): string[] {
  return error.issues.map((issue) => {
    const path = issue.path.join(".");
    return path ? `${path}: ${issue.message}` : issue.message;
  });
}

export type { Localized };
