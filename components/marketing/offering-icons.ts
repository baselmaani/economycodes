import type { IconComponent } from "@/components/icons/create-icon";
import {
  Calculator,
  Code2,
  LayoutDashboard,
  TrendingUp,
} from "@/components/icons/lucide";

import type { OfferingKey } from "@/content/offerings";

/** One icon per offering, used wherever the four are shown side by side. */
export const offeringIcons: Record<OfferingKey, IconComponent> = {
  redovisning: Calculator,
  marknadsforing: TrendingUp,
  utveckling: Code2,
  bokforingsprogram: LayoutDashboard,
};
