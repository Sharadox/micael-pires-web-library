import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface RunEntryProperties {
  locale: HealthLocale;
  /** The day (`yyyy-mm-dd`) the runs belong to. */
  date: string;
}
