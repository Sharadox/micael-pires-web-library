import type { MealPlan } from "@sharadox/nutrition-web-library/meal-plan/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface MealChecklistProperties {
  locale: HealthLocale;
  date: string;
  mealPlan: MealPlan<HealthLocale>;
  recipes: readonly Recipe<HealthLocale>[];
}
