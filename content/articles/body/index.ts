import type { ContentBlock, Localized } from "@/content/types";
import { body as bookkeepingRecordsSweden } from "./bookkeeping-records-sweden";
import { body as registerAktiebolagSwedenForeigner } from "./register-aktiebolag-sweden-foreigner";
import { body as swedenBusinessTaxDeadlines } from "./sweden-business-tax-deadlines";
import { body as startBusinessSwedenWithoutResidencePermit } from "./start-business-sweden-without-residence-permit";
import { body as arabicSpeakingAccountantSwedenWhy } from "./arabic-speaking-accountant-sweden-why";
import { body as accountingInSwedenGuide } from "./accounting-in-sweden-guide";
import { body as chooseMarketingAgencySweden } from "./choose-marketing-agency-sweden";
import { body as payrollSwedenEmployers } from "./payroll-sweden-employers";
import { body as startSoleTraderSweden } from "./start-sole-trader-sweden";
import { body as soleTraderOrAktiebolag } from "./sole-trader-or-aktiebolag";
import { body as neBilagaSoleTrader } from "./ne-bilaga-sole-trader";
import { body as k10312Rules } from "./k10-3-12-rules";
import { body as fSkattSweden } from "./f-skatt-sweden";
import { body as vatRatesSweden } from "./vat-rates-sweden";

/** Article id -> body content, looked up by app/[locale]/artiklar/[slug]/page.tsx. */
export const articleBodies: Record<string, Localized<ContentBlock[]>> = {
  "bookkeeping-records-sweden": bookkeepingRecordsSweden,
  "register-aktiebolag-sweden-foreigner": registerAktiebolagSwedenForeigner,
  "sweden-business-tax-deadlines": swedenBusinessTaxDeadlines,
  "start-business-sweden-without-residence-permit":
    startBusinessSwedenWithoutResidencePermit,
  "arabic-speaking-accountant-sweden-why": arabicSpeakingAccountantSwedenWhy,
  "accounting-in-sweden-guide": accountingInSwedenGuide,
  "choose-marketing-agency-sweden": chooseMarketingAgencySweden,
  "payroll-sweden-employers": payrollSwedenEmployers,
  "start-sole-trader-sweden": startSoleTraderSweden,
  "sole-trader-or-aktiebolag": soleTraderOrAktiebolag,
  "ne-bilaga-sole-trader": neBilagaSoleTrader,
  "k10-3-12-rules": k10312Rules,
  "f-skatt-sweden": fSkattSweden,
  "vat-rates-sweden": vatRatesSweden,
};
