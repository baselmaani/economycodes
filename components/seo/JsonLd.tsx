import { serializeJsonLd } from "@/lib/structured-data/serialize";

/** Renders nothing for null, so builders can decline to emit a node. */
export function JsonLd({ data }: { data: object | null }) {
  if (!data) return null;
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}
