import type { ReactNode } from "react";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface RecordsGateProperties {
  locale: HealthLocale;
  /** What shows while the records are opening: the section's own cards without their values. */
  fallback?: ReactNode;
  /** The section with the owner's records, once they are open. */
  children: ReactNode;
}
