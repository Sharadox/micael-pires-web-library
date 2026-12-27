import { expect, test } from "vitest";
import { MEAL_PLAN } from "@sharadox/micael-pires-web-library/meal-plan";
import { RECIPE_LIST } from "@sharadox/micael-pires-web-library/recipe-list";

const filled = (text: { en: string; pt: string }) => text.en.trim().length > 0 && text.pt.trim().length > 0;
const recipe = (identifier: string) => RECIPE_LIST.find((item) => item.identifier === identifier);

test("fits the day's meals around training at 05:00, work from 14:00 to 18:00 and sleep at 20:00", () => {
  expect(MEAL_PLAN.slots.map((slot) => [slot.identifier, slot.at])).toEqual([
    ["before-training", "04:15"],
    ["breakfast-after-training", "06:30"],
    ["morning-snack", "10:00"],
    ["lunch", "13:00"],
    ["afternoon-snack", "16:00"],
    ["dinner", "18:30"],
  ]);
  expect(filled(MEAL_PLAN.title) && filled(MEAL_PLAN.description)).toBe(true);
});

test("offers at least two Easy and two Special recipes at every meal, each made for that meal", () => {
  for (const slot of MEAL_PLAN.slots) {
    expect(filled(slot.title) && filled(slot.description), slot.identifier).toBe(true);
    expect(slot.easy.length, slot.identifier).toBeGreaterThanOrEqual(2);
    expect(slot.special.length, slot.identifier).toBeGreaterThanOrEqual(2);
    for (const identifier of slot.easy) {
      expect(recipe(identifier)?.style, `${slot.identifier}: ${identifier}`).toBe("easy");
      expect(recipe(identifier)?.slots, identifier).toContain(slot.identifier);
    }
    for (const identifier of slot.special) {
      expect(recipe(identifier)?.style, `${slot.identifier}: ${identifier}`).toBe("special");
      expect(recipe(identifier)?.slots, identifier).toContain(slot.identifier);
    }
  }
});

test("offers every recipe at every meal it is made for", () => {
  for (const item of RECIPE_LIST) {
    for (const slotIdentifier of item.slots) {
      const slot = MEAL_PLAN.slots.find((candidate) => candidate.identifier === slotIdentifier);
      expect(slot, `${item.identifier}: ${slotIdentifier}`).toBeDefined();
      expect([...slot!.easy, ...slot!.special], item.identifier).toContain(item.identifier);
    }
  }
});

test("keeps the daily habits, with the doctor's B12 and honest words about sunlight", () => {
  expect(MEAL_PLAN.habits.map((habit) => habit.identifier)).toEqual([
    "vitamin-b12",
    "iodized-salt",
    "sunlight",
    "water",
    "ground-flax-or-chia",
  ]);
  for (const habit of MEAL_PLAN.habits) {
    expect(filled(habit.title) && filled(habit.description), habit.identifier).toBe(true);
    if (habit.at) expect(habit.at).toMatch(/^\d\d:\d\d$/);
  }
  const habit = (identifier: string) => MEAL_PLAN.habits.find((item) => item.identifier === identifier)!;
  expect(habit("vitamin-b12").title.en).toBe("B12 (Your Doctor's Prescription)");
  expect(habit("vitamin-b12").description.en).not.toMatch(/\d+\s*(µg|mcg|mg)/);
  expect(habit("vitamin-b12").at).toBeDefined();
  expect(habit("sunlight").description.en).toMatch(/November/);
  expect(habit("water").description.en).toMatch(/2–2\.5 liters/);
});
