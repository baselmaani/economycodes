import type { IconComponent } from "@/components/icons/create-icon";
import {
  AppWindow,
  BarChart3,
  Building2,
  Calculator,
  ClipboardCheck,
  FileSignature,
  FileText,
  Globe2,
  Languages,
  Lightbulb,
  Megaphone,
  MessageSquareText,
  MonitorSmartphone,
  MousePointerClick,
  PenTool,
  PlugZap,
  ReceiptText,
  Search,
  Share2,
  Smartphone,
  Sparkles,
  Users2,
  Wallet,
  Workflow,
  Wrench,
  Car,
} from "@/components/icons/lucide";

export * from "./service-groups";

/** The icon on each service's cards, menu row and page. */
export const serviceIcons: Record<string, IconComponent> = {
  bookkeeping: Calculator,
  payroll: Wallet,
  "annual-closing": ClipboardCheck,
  "vat-reporting": ReceiptText,
  "tax-reporting": FileText,
  advisory: Lightbulb,
  "business-registration": Building2,
  "association-formation": Users2,
  "investment-establishment": Globe2,
  contracts: FileSignature,
  "feasibility-budget": BarChart3,
  "bookkeeping-correction": Wrench,
  "fortnox-support": PlugZap,
  "car-dealership-accounting": Car,
  "arabic-speaking-accounting": Languages,
  "website-creation": MonitorSmartphone,
  seo: Search,
  aeo: MessageSquareText,
  geo: Sparkles,
  "social-media-ads": Megaphone,
  "google-ads": MousePointerClick,
  "social-media-management": Share2,
  "saas-development": AppWindow,
  "mobile-app-development": Smartphone,
  "ui-ux-design": PenTool,
  "custom-system-development": Workflow,
};

export function getServiceIcon(key: string): IconComponent {
  return serviceIcons[key] ?? Calculator;
}
