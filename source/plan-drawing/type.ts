import type { Picture } from "@sharadox/nutrition-web-library/picture/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";
import type { PlanDrawingFind } from "@sharadox/micael-pires-web-library/health-plan/type";

export interface PlanPictureProperties {
  locale: HealthLocale;
  picture: Picture<HealthLocale>;
  /** Finds the drawing a `drawing` picture names. */
  find: PlanDrawingFind;
  /** The food's or recipe's title, the picture's name when it has no words of its own. */
  title: string;
  className?: string;
}
