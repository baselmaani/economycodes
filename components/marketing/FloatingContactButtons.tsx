import { Phone } from "@/components/icons/lucide";
import { getTranslations } from "next-intl/server";

import type { ContactLinks } from "@/content/types";
import { WhatsAppIcon } from "@/components/icons/WhatsAppIcon";

/**
 * Desktop-only floating Call/WhatsApp buttons. Mobile already gets the same
 * actions from StickyActionBar (fixed bottom bar, lg:hidden) -- showing both
 * at once would duplicate the UI, so this is hidden below lg.
 */
export async function FloatingContactButtons({
  business,
}: {
  business: ContactLinks;
}) {
  const t = await getTranslations("common");

  return (
    <div
      data-track-location="floating"
      className="fixed end-6 bottom-6 z-40 hidden flex-col gap-3 lg:flex"
    >
      <a
        href={business.phoneHref}
        title={t("callUs")}
        aria-label={t("callUs")}
        className="bg-primary text-primary-foreground hover:bg-primary/90 flex size-14 items-center justify-center rounded-full shadow-lg transition-transform duration-200 ease-(--ease-standard) hover:-translate-y-0.5"
      >
        <Phone size={26} aria-hidden="true" />
      </a>
      {business.whatsappHref ? (
        <a
          href={business.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          title={t("whatsapp")}
          aria-label={t("whatsapp")}
          className="bg-whatsapp flex size-14 items-center justify-center rounded-full text-white shadow-lg transition-transform duration-200 ease-(--ease-standard) hover:-translate-y-0.5 hover:brightness-95"
        >
          <WhatsAppIcon size={28} />
        </a>
      ) : null}
    </div>
  );
}
