import type { IconComponent } from "@/components/icons/create-icon";
import {
  BookOpenCheck,
  Bot,
  FileText,
  Landmark,
  LayoutDashboard,
  Users,
} from "@/components/icons/lucide";
import type { SoftwarePageKey } from "@/content/software";

/** One icon per software page: the menus and the homepage cards. */
export const softwareIcons: Record<SoftwarePageKey, IconComponent> = {
  overview: LayoutDashboard,
  fakturering: FileText,
  bokforing: BookOpenCheck,
  lon: Users,
  skatteverket: Landmark,
  aiMcp: Bot,
};
