import type { CSSProperties, SVGProps } from "react";

import { cn } from "@/lib/utils";

export interface IconProps extends Omit<
  SVGProps<SVGSVGElement>,
  "ref" | "children"
> {
  /** Width and height in px (default 24); a size-* class overrides it. */
  size?: number | string;
  strokeWidth?: number | string;
  color?: string;
}

/** What components that take an icon expect (lucide-react's LucideIcon). */
export type IconComponent = ((props: IconProps) => React.ReactElement) & {
  displayName?: string;
};

type IconNode = [tag: string, attrs: Record<string, string>][];

/** camelCase React prop names → SVG attribute names (strokeWidth → stroke-width). */
function attributeName(prop: string): string {
  return prop.replace(/[A-Z]/g, (char) => `-${char.toLowerCase()}`);
}

function escapeAttribute(value: string): string {
  return value.replace(/&/g, "&amp;").replace(/"/g, "&quot;");
}

/** An icon's shapes as markup, built once per icon. */
function toMarkup(node: IconNode): string {
  return node
    .map(([tag, attrs]) => {
      const attributes = Object.entries(attrs)
        .filter(([name]) => name !== "key")
        .map(
          ([name, value]) =>
            `${attributeName(name)}="${escapeAttribute(value)}"`,
        )
        .join(" ");
      return `<${tag} ${attributes}/>`;
    })
    .join("");
}

function labelled(props: object): boolean {
  return Object.keys(props).some(
    (key) => key.startsWith("aria-") || key === "role",
  );
}

/**
 * A lucide icon as a plain server-renderable <svg>. Its shapes are static
 * markup from lucide-react's own path data, set as innerHTML so the page's
 * RSC payload carries one short string per icon rather than an element tree.
 * Stroke, fill and caps come from the `.icon` class (app/globals.css) rather
 * than six attributes on every icon; `strokeWidth` and `color` are set as
 * styles so they still win over that class.
 */
export function createIcon(name: string, node: IconNode): IconComponent {
  const markup = { __html: toMarkup(node) };
  function Icon({
    size = 24,
    strokeWidth,
    color,
    className,
    style,
    ...props
  }: IconProps) {
    const overrides: CSSProperties | undefined =
      strokeWidth !== undefined || color !== undefined || style
        ? {
            ...(strokeWidth !== undefined && { strokeWidth }),
            ...(color !== undefined && { color }),
            ...style,
          }
        : undefined;
    return (
      <svg
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={cn("icon", className)}
        {...(overrides && { style: overrides })}
        {...(!labelled(props) && { "aria-hidden": true })}
        {...props}
        dangerouslySetInnerHTML={markup}
      />
    );
  }
  Icon.displayName = name;
  return Icon;
}
