import type { ReactNode } from "react";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FrameProperties {
  locale: HealthLocale;
  /** The page's path after the locale ("/training"), for the language switch; the home page by default. */
  path?: string;
  /** Where the logo leads: this site's home by default; an application passes micaelpires.com on its branch. */
  home?: string;
  /** The bar's action (a Sign In button), none by default. */
  action?: ReactNode;
  children: ReactNode;
}
