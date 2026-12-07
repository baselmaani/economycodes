import Image from "next/image";
import { ArrowRight } from "@/components/icons/lucide";
import type { IconComponent } from "@/components/icons/create-icon";

import { Link } from "@/i18n/navigation";
import type { AppLocale } from "@/i18n/routing";
import { getLocalized } from "@/lib/i18n-content";
import { getServiceContent } from "@/lib/cms/content";
import { getServiceHref } from "@/lib/routes";
import { getServiceIcon } from "@/content/service-icons";
import type { Service } from "@/content/types";
import { IconTile } from "@/components/marketing/IconTile";
import { cn } from "@/lib/utils";

/** Oversized, low-opacity corner watermark for "lg" cards. Takes the icon as
 * a prop (rather than resolving it inline) so it can safely render it as JSX. */
function CardWatermark({ icon: Icon }: { icon: IconComponent }) {
  return (
    <Icon
      aria-hidden="true"
      className="text-primary/[0.06] pointer-events-none absolute -end-3 -bottom-3 size-24"
    />
  );
}

/**
 * Server-only: reads the teaser and feature image as edited in the dashboard.
 * Services without a feature image keep the icon-only card.
 */
export async function ServiceCard({
  service,
  locale,
  readMoreLabel,
  featured = false,
  size = "default",
  showImage = true,
  headingLevel = 3,
}: {
  service: Service;
  locale: AppLocale;
  readMoreLabel: string;
  featured?: boolean;
  size?: "default" | "lg";
  /** Set false to always render the icon-only card, even if an image exists. */
  showImage?: boolean;
  /** 4 when the cards sit under an h3 (a service group's label). */
  headingLevel?: 3 | 4;
}) {
  const { teaser, heroImage: image } = await getServiceContent(service);
  const Icon = getServiceIcon(service.key);
  const isLarge = size === "lg";
  const Heading = headingLevel === 4 ? "h4" : "h3";

  return (
    <Link
      href={getServiceHref(locale, service)}
      className="group focus-visible:ring-ring block h-full rounded-2xl focus-visible:ring-2 focus-visible:outline-none"
    >
      {/* Plain elements rather than ui/card: up to 30 of these sit on one
          page, and the generic card's classes doubled each one's weight. */}
      <div
        className={cn(
          "bg-card text-card-foreground ring-border group-hover:ring-primary/30 relative flex h-full flex-col gap-3 overflow-hidden rounded-xl text-sm shadow-xs ring-1 transition-all duration-200 ease-(--ease-standard) group-hover:-translate-y-1 group-hover:shadow-md",
          isLarge ? "p-6" : "p-5",
          featured && "bg-secondary/40",
        )}
      >
        {showImage && image ? (
          <div
            className={cn(
              "relative mb-1 aspect-[3/2] overflow-hidden",
              isLarge ? "-mx-6 -mt-6" : "-mx-5 -mt-5",
            )}
          >
            <Image
              src={image.src}
              alt={getLocalized(image.alt, locale)}
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-300 ease-(--ease-standard) group-hover:scale-[1.03] motion-reduce:transition-none"
            />
          </div>
        ) : (
          isLarge && <CardWatermark icon={Icon} />
        )}
        <div className="relative flex items-center gap-3">
          <IconTile icon={Icon} size={isLarge ? "default" : "sm"} />
          <Heading
            className={cn(
              "font-heading leading-snug font-semibold",
              isLarge ? "text-lg" : "text-base",
            )}
          >
            {getLocalized(service.name, locale)}
          </Heading>
        </div>
        <div className="relative flex flex-1 flex-col gap-3">
          <p className="text-muted-foreground line-clamp-2 text-sm">
            {getLocalized(teaser, locale)}
          </p>
          <span className="text-primary mt-auto inline-flex items-center gap-1.5 text-sm font-medium">
            {readMoreLabel}
            <ArrowRight
              size={16}
              aria-hidden="true"
              className="transition-transform duration-200 group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
            />
          </span>
        </div>
      </div>
    </Link>
  );
}
