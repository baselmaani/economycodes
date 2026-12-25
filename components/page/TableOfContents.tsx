import type { BodyHeading } from "@/lib/content/headings";
import { cn } from "@/lib/utils";
import { ActiveHeading } from "@/components/page/ActiveHeading";

/** "On this page": links to the body text's main headings. */
export function TableOfContents({
  title,
  headings,
  className,
}: {
  title: string;
  headings: BodyHeading[];
  className?: string;
}) {
  return (
    <nav
      id="toc"
      aria-labelledby="on-this-page"
      className={cn(
        "border-border bg-card rounded-2xl border p-5 shadow-sm",
        className,
      )}
    >
      <p id="on-this-page" className="font-semibold">
        {title}
      </p>
      <ul className="border-border mt-3 border-s">
        {headings.map((heading) => (
          <li key={heading.id}>
            <a
              href={`#${heading.id}`}
              className="text-muted-foreground hover:text-primary hover:border-primary aria-[current]:border-primary aria-[current]:text-primary -ms-px block border-s-2 border-transparent py-1.5 ps-4 text-sm transition-colors aria-[current]:font-semibold"
            >
              {heading.text}
            </a>
          </li>
        ))}
      </ul>
      <ActiveHeading navId="toc" />
    </nav>
  );
}
