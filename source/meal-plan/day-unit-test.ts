import { expect, test } from "vitest";
import type { NutrientName, Nutrients } from "@sharadox/nutrition-web-library/nutrient/type";
import type { NutritionProfile, NutritionTargets } from "@sharadox/nutrition-web-library/nutrition-target/type";
import { addNutrients, servingNutrients } from "@sharadox/nutrition-web-library/nutrient-sum";
import { nutritionTargets } from "@sharadox/nutrition-web-library/nutrition-target";
import { FOOD_LIST } from "@sharadox/micael-pires-web-library/food-list";
import { MEAL_PLAN } from "@sharadox/micael-pires-web-library/meal-plan";
import { RECIPE_LIST } from "@sharadox/micael-pires-web-library/recipe-list";

/**
 * Generic profiles bracketing a lean, active young man (ages 22–35, 175–190 cm, 62–78 kg, activity 1.4, 450 training
 * kilocalories a day, gaining slowly). The person's own numbers live only in the application, end-to-end encrypted.
 */
const BRACKET: readonly NutritionProfile[] = [
  ["2004-03-15", 175, 62],
  ["2000-09-15", 178, 68],
  ["1998-03-15", 182, 70],
  ["1991-03-15", 190, 78],
].map(([birthDate, heightCentimeters, weightKilograms]) => ({
  birthDate: birthDate as string,
  sex: "male",
  heightCentimeters: heightCentimeters as number,
  weightKilograms: weightKilograms as number,
  activityFactor: 1.4,
  trainingKilocalories: 450,
  goal: "gain-slowly",
  proteinPerKilogram: 1.6,
  diet: "vegan",
}));
const TODAY = "2026-12-27";
const BRACKET_TARGETS = BRACKET.map((profile) => nutritionTargets(profile, TODAY));
/** The middle of the bracket (28 years, 182 cm, 70 kg). */
const TARGETS = BRACKET_TARGETS[2]!;

/** The day made of one recipe per meal slot, chosen by `pick` from the slot's Easy and Special lists. */
function day(pick: (easy: readonly string[], special: readonly string[]) => string): Nutrients {
  return addNutrients(
    ...MEAL_PLAN.slots.map((slot) => {
      const recipe = RECIPE_LIST.find((item) => item.identifier === pick(slot.easy, slot.special))!;
      return servingNutrients(recipe, FOOD_LIST);
    }),
  );
}
const limit = (targets: NutritionTargets, nutrient: NutrientName) =>
  targets.targets.find((target) => target.nutrient === nutrient)!;
const minimum = (nutrient: NutrientName, targets = TARGETS) => limit(targets, nutrient).minimum!;
const maximum = (nutrient: NutrientName, targets = TARGETS) => limit(targets, nutrient).maximum!;
const amount = (nutrients: Nutrients, nutrient: NutrientName) => nutrients[nutrient] ?? 0;

const DEFAULT_DAY = day((easy) => easy[0]!);

test("aims the middle of the bracket at a slight surplus for slow lean gain", () => {
  expect(TARGETS.dailyKilocalories).toBeGreaterThan(3000);
  expect(TARGETS.dailyKilocalories).toBeLessThan(3200);
});

test("meets the day's energy (±10%) and protein with the default (first Easy) recipe of every meal, across the bracket", () => {
  const energy = amount(DEFAULT_DAY, "energyKilocalories");
  for (const targets of BRACKET_TARGETS) {
    expect(Math.abs(energy - targets.dailyKilocalories) / targets.dailyKilocalories).toBeLessThanOrEqual(0.1);
    expect(amount(DEFAULT_DAY, "proteinGrams")).toBeGreaterThanOrEqual(minimum("proteinGrams", targets));
  }
});

test("meets fiber, plant omega-3, lysine, iron, zinc, calcium and iodine (with iodized salt) from food alone, across the bracket", () => {
  for (const targets of BRACKET_TARGETS) {
    for (const nutrient of [
      "fiberGrams",
      "alphaLinolenicAcidGrams",
      "lysineGrams",
      "ironMilligrams",
      "zincMilligrams",
      "calciumMilligrams",
      "iodineMicrograms",
    ] as const) {
      expect(amount(DEFAULT_DAY, nutrient), nutrient).toBeGreaterThanOrEqual(minimum(nutrient, targets));
    }
    for (const nutrient of ["ironMilligrams", "zincMilligrams", "calciumMilligrams", "iodineMicrograms"] as const) {
      expect(amount(DEFAULT_DAY, nutrient), nutrient).toBeLessThanOrEqual(maximum(nutrient, targets));
    }
  }
});

test("documents what food alone leaves short: vitamin D, EPA and DHA, and B12 (the prescription covers B12)", () => {
  // Fortified soy drink brings some vitamin D; the rest is sunlight (and, in winter, a question for the doctor).
  expect(amount(DEFAULT_DAY, "vitaminDMicrograms")).toBeLessThan(minimum("vitaminDMicrograms"));
  // Plants have no EPA or DHA (only algae do): the body makes a little from the ALA, which the day has plenty of.
  expect(amount(DEFAULT_DAY, "longChainOmega3Milligrams")).toBeLessThan(minimum("longChainOmega3Milligrams"));
  // Food B12 is never counted: the doctor's prescription covers it.
  expect(amount(DEFAULT_DAY, "vitaminB12Micrograms")).toBe(0);
});

test("documents the salt trade-off: the day's iodine comes from 5 g of iodized salt, which puts sodium near 3 g", () => {
  // The WHO's 2 g of sodium leaves no room once 5 g of iodized salt (about 1.9 g of sodium) gives the iodine; the
  // rest is the sodium canned beans, tomato and soy drink carry. An hour's training sweat loses roughly 0.5–1 g.
  const sodium = amount(DEFAULT_DAY, "sodiumMilligrams");
  expect(sodium).toBeGreaterThan(maximum("sodiumMilligrams"));
  expect(sodium).toBeLessThanOrEqual(3100);
});

test("keeps every all-Easy and all-Special day within 15% of the energy target", () => {
  const longest = Math.max(...MEAL_PLAN.slots.flatMap((slot) => [slot.easy.length, slot.special.length]));
  for (let index = 0; index < longest; index++) {
    for (const [name, pick] of [
      ["easy", (easy: readonly string[]) => easy[Math.min(index, easy.length - 1)]!],
      ["special", (_: readonly string[], special: readonly string[]) => special[Math.min(index, special.length - 1)]!],
    ] as const) {
      const energy = amount(day(pick), "energyKilocalories");
      expect(
        Math.abs(energy - TARGETS.dailyKilocalories) / TARGETS.dailyKilocalories,
        `${name} ${index}`,
      ).toBeLessThanOrEqual(0.15);
    }
  }
});
