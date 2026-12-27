import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface LogoProperties {
  locale: HealthLocale;
  /** Where the logo leads: this site's home in the reader's language (`/<locale>`) by default. */
  href?: string;
}
