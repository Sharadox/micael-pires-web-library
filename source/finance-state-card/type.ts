import type { ReactNode } from "react";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FinanceStateCardProperties {
  locale: HealthLocale;
  /** `locked` (the keys aren't open), `empty` (nothing imported yet) or `error` (the figures can't be read). */
  state: "locked" | "empty" | "error";
  /** The site's way to unlock the account's keys (a button), shown on the locked card. */
  unlock?: ReactNode;
}
