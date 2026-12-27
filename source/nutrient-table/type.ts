import type { Nutrients } from "@sharadox/nutrition-web-library/nutrient/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface NutrientTableProperties {
  locale: HealthLocale;
  nutrients: Nutrients;
  /** The list's accessible name. */
  label: string;
}
