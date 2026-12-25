import Image from "next/image";

import type { IconComponent } from "@/components/icons/create-icon";
import type { AppLocale } from "@/i18n/routing";
import type { PersonProfile } from "@/content/types";
import { getLocalized } from "@/lib/i18n-content";

/**
 * Hadi's portrait for the accounting services' dark hero, with his name and
 * title on the photo and the service's icon on its corner.
 */
export function ServicePortrait({
  person,
  photo,
  icon: Icon,
  locale,
}: {
  person: PersonProfile;
  photo: NonNullable<PersonProfile["heroPhoto"]>;
  icon: IconComponent;
  locale: AppLocale;
}) {
  return (
    <div className="relative mx-auto aspect-[400/439] w-full max-w-[26rem]">
      <div
        aria-hidden="true"
        className="absolute -inset-1 rotate-3 rounded-[2rem] border border-white/20 bg-white/[0.06]"
      />
      <figure className="absolute inset-0 overflow-hidden rounded-3xl border border-white/20 shadow-2xl">
        <Image
          src={photo.src}
          alt={getLocalized(photo.alt, locale)}
          fill
          // The hero hides its visual below lg: phones get the 32px file.
          sizes="(min-width: 1024px) 416px, 32px"
          loading="eager"
          className="object-cover"
        />
        <figcaption className="from-brand-navy via-brand-navy/85 absolute inset-x-0 bottom-0 bg-gradient-to-t to-transparent px-6 pt-20 pb-6 text-white">
          <span className="block text-xl font-semibold">{person.name}</span>
          <span className="mt-1 block text-sm text-white/90">
            {getLocalized(person.title, locale)}
          </span>
        </figcaption>
      </figure>
      <span
        aria-hidden="true"
        className="text-primary absolute -start-7 top-10 flex size-16 animate-[eco-float_5s_ease-in-out_infinite] items-center justify-center rounded-2xl bg-white shadow-xl"
      >
        <Icon size={30} strokeWidth={1.75} />
      </span>
    </div>
  );
}

/** Around the centre, clockwise from the top, in % of the square. */
const ORBIT = [
  "left-1/2 top-[6%]",
  "left-[88%] top-[28%]",
  "left-[88%] top-[72%]",
  "left-1/2 top-[94%]",
  "left-[12%] top-[72%]",
  "left-[12%] top-[28%]",
];

/**
 * The service's icon with its sister services around it, for the dark hero
 * of the marketing and development services. Decorative.
 */
export function ServiceOrbit({
  icon: Icon,
  related,
}: {
  icon: IconComponent;
  related: IconComponent[];
}) {
  // Three or fewer spread out as a triangle instead of bunching on one side.
  const spots = related.length <= 3 ? [ORBIT[0], ORBIT[2], ORBIT[4]] : ORBIT;
  return (
    <div
      aria-hidden="true"
      className="relative mx-auto aspect-square w-full max-w-[27rem]"
    >
      <div className="absolute inset-[6%] rounded-full border border-white/20" />
      <div className="absolute inset-[22%] rounded-full border border-white/15 bg-white/[0.05]" />
      <div className="bg-radial-glow absolute inset-[10%] rounded-full opacity-30" />
      <span className="text-primary absolute inset-0 m-auto flex size-36 items-center justify-center rounded-[2rem] bg-white shadow-2xl">
        <Icon size={64} strokeWidth={1.5} />
      </span>
      {related.slice(0, spots.length).map((RelatedIcon, index) => (
        <span
          key={index}
          className={`${spots[index]} bg-brand-navy text-brand-bright absolute flex size-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-2xl border border-white/20 shadow-lg`}
        >
          <RelatedIcon size={26} strokeWidth={1.75} />
        </span>
      ))}
    </div>
  );
}
