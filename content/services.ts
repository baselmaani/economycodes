import type { Service } from "./types";
import { bookkeeping } from "./accounting-services/bookkeeping";
import { vatReporting } from "./accounting-services/vat-reporting";
import { taxReporting } from "./accounting-services/tax-reporting";
import { businessRegistration } from "./accounting-services/business-registration";
import { associationFormation } from "./accounting-services/association-formation";
import { feasibilityBudget } from "./accounting-services/feasibility-budget";
import { contracts } from "./accounting-services/contracts";
import { investmentEstablishment } from "./accounting-services/investment-establishment";
import { payroll } from "./accounting-services/payroll";
import { annualClosing } from "./accounting-services/annual-closing";
import { advisory } from "./accounting-services/advisory";
import { bookkeepingCorrection } from "./accounting-services/bookkeeping-correction";
import { fortnoxSupport } from "./accounting-services/fortnox-support";
import { carDealershipAccounting } from "./accounting-services/car-dealership-accounting";
import { arabicSpeakingAccounting } from "./accounting-services/arabic-speaking-accounting";
import { digitalServices } from "./services-digital";

/**
 * Every service, accounting first. Accounting services live one per file in
 * content/accounting-services/ (relative imports only: next.config.ts loads
 * this file through config/*-redirects.ts, outside the app bundler).
 */
export const services: Record<string, Service> = {
  bookkeeping: bookkeeping,
  "vat-reporting": vatReporting,
  "tax-reporting": taxReporting,
  "business-registration": businessRegistration,
  "association-formation": associationFormation,
  "feasibility-budget": feasibilityBudget,
  contracts: contracts,
  "investment-establishment": investmentEstablishment,
  payroll: payroll,
  "annual-closing": annualClosing,
  advisory: advisory,
  "bookkeeping-correction": bookkeepingCorrection,
  "fortnox-support": fortnoxSupport,
  "car-dealership-accounting": carDealershipAccounting,
  "arabic-speaking-accounting": arabicSpeakingAccounting,
  ...digitalServices,
};

export const servicesList: Service[] = Object.values(services).sort(
  (a, b) => a.order - b.order,
);
