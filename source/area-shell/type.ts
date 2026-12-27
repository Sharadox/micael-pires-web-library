import type { ReactNode } from "react";
import type { HealthAreaKey } from "@sharadox/micael-pires-web-library/health-area/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface AreaShellProperties {
  locale: HealthLocale;
  /** The open area, marked in the menu across the top. */
  area: HealthAreaKey;
  /** The page's own heading instead of the area's (a thing's page: an exercise, a recipe). */
  heading?: { title: string; description: string; before?: ReactNode };
  /** The sections of the page for the side menu (ids of their anchors); the area's by default, none with `[]`. */
  sections?: readonly { id: string; title: string }[];
  children: ReactNode;
}
