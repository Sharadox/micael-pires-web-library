import type { Food } from "@sharadox/nutrition-web-library/food/type";
import type { MealPlan } from "@sharadox/nutrition-web-library/meal-plan/type";
import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";
import type { HealthLocale } from "@sharadox/micael-pires-web-library/health-locale/type";

export interface ShoppingCardProperties {
  locale: HealthLocale;
  mealPlan: MealPlan<HealthLocale>;
  recipes: readonly Recipe<HealthLocale>[];
  foods: readonly Food<HealthLocale>[];
}
