import { expect, test } from "vitest";
import { HEALTH_DRAWINGS, HEALTH_PLAN } from "@sharadox/micael-pires-web-library/health-plan-content";

test("the whole plan, from the content modules, every reference resolving", () => {
  expect(HEALTH_PLAN.exercises.length).toBeGreaterThan(50);
  expect(HEALTH_PLAN.recipes.length).toBeGreaterThan(10);
  expect(HEALTH_PLAN.mealPlan.slots.length).toBeGreaterThan(3);
  expect(HEALTH_PLAN.nutritionSources.length).toBeGreaterThan(5);
  const exercises = new Set(HEALTH_PLAN.exercises.map((exercise) => exercise.identifier));
  for (const item of HEALTH_PLAN.program.week.flatMap((day) =>
    day.sessions.flatMap((session) => session.blocks.flatMap((block) => block.items)),
  )) {
    expect(exercises.has(item.exercise), item.exercise).toBe(true);
  }
  for (const recipe of HEALTH_PLAN.recipes)
    expect(HEALTH_DRAWINGS.recipe(recipe.identifier), recipe.identifier).toBeDefined();
  for (const food of HEALTH_PLAN.foods) expect(HEALTH_DRAWINGS.food(food.identifier), food.identifier).toBeDefined();
});
