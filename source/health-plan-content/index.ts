import { NUTRITION_SOURCES } from "@sharadox/nutrition-web-library/nutrition-source";
import type { HealthDrawings, HealthPlan } from "@sharadox/micael-pires-web-library/health-plan/type";
import { EXERCISES } from "@sharadox/micael-pires-web-library/exercise-list";
import { FOOD_LIST } from "@sharadox/micael-pires-web-library/food-list";
import { foodDrawing } from "@sharadox/micael-pires-web-library/food-drawing-list";
import { MEAL_PLAN } from "@sharadox/micael-pires-web-library/meal-plan";
import { NUTRITION_GUIDANCE } from "@sharadox/micael-pires-web-library/nutrition-guidance";
import { RECIPE_LIST } from "@sharadox/micael-pires-web-library/recipe-list";
import { recipeDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing-list";
import { TRAINING_GUIDANCE } from "@sharadox/micael-pires-web-library/training-guidance";
import { TRAINING_PROGRAM } from "@sharadox/micael-pires-web-library/training-program";
import { TRAINING_SOURCES } from "@sharadox/micael-pires-web-library/training-source";

/**
 * The owner's whole plan, the same for everyone (Not Encrypted): the training program and its exercises, the meal
 * plan, recipes, foods, guidance and sources, as the application's pages take it.
 *
 * @example
 * <TrainingPage locale="en" plan={HEALTH_PLAN} />
 */
export const HEALTH_PLAN: HealthPlan = {
  program: TRAINING_PROGRAM,
  exercises: EXERCISES,
  trainingGuidance: TRAINING_GUIDANCE,
  trainingSources: TRAINING_SOURCES,
  mealPlan: MEAL_PLAN,
  recipes: RECIPE_LIST,
  foods: FOOD_LIST,
  nutritionGuidance: NUTRITION_GUIDANCE,
  nutritionSources: NUTRITION_SOURCES,
};

/**
 * The drawings of the plan's foods and recipes.
 *
 * @example
 * const Drawing = HEALTH_DRAWINGS.recipe("tofu-scramble");
 */
export const HEALTH_DRAWINGS: HealthDrawings = { food: foodDrawing, recipe: recipeDrawing };
