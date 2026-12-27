import type { NutrientCoverage } from "@sharadox/nutrition-web-library/nutrient-coverage/type";
import type { NutrientName } from "@sharadox/nutrition-web-library/nutrient/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface CoverageListProperties {
  locale: HealthLocale;
  coverage: readonly NutrientCoverage[];
  /** Only these nutrients, in this order; every one by default. */
  nutrients?: readonly NutrientName[];
  /** The list's accessible name. */
  label: string;
}
