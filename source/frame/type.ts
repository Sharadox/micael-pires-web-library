import type { ReactNode } from "react";
import type { ConsentStorage } from "@sharadox/sharadox-web-library/component/consent/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface FrameProperties {
  locale: HealthLocale;
  /** The page's path after the locale ("/training"), for the language switch; the home page by default. */
  path?: string;
  /** Where the logo leads: this site's home by default; an application passes micaelpires.com on its branch. */
  home?: string;
  /** The bar's action (a Sign In button), none by default. */
  action?: ReactNode;
  /**
   * The site's own browser storage, listed in the cookie panel under Required (sharadox-web-library's PageFrame
   * `storage`): an application's session cookies (`__Secure-access`, `__Secure-access-current`, their
   * `__Secure-development-` twins, `__Host-sign-in-ticket`). None by default.
   */
  storage?: readonly ConsentStorage[];
  children: ReactNode;
}
