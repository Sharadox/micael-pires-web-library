import { expect, test } from "vitest";
import { FOOD_LIST } from "@sharadox/micael-pires-web-library/food-list";
import { foodDrawing } from "@sharadox/micael-pires-web-library/food-drawing-list";

const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const filled = (text: { en: string; pt: string }) => text.en.trim().length > 0 && text.pt.trim().length > 0;

test("lists every food the owner buys and every food the plan adds", () => {
  const usual = FOOD_LIST.filter((food) => food.usual).map((food) => food.identifier);
  expect(usual).toEqual([
    "firm-tofu",
    "textured-soy",
    "white-rice",
    "brown-rice",
    "spiral-pasta",
    "spaghetti",
    "mixed-vegetables",
    "spinach",
    "black-beans",
    "flax-seed",
    "sunflower-seed",
    "chia-seed",
    "pumpkin-seed",
    "sesame-seed",
    "banana",
    "kiwi",
    "mandarin",
    "cacao-powder",
    "cacao-bar",
    "oats",
  ]);
  const added = FOOD_LIST.filter((food) => !food.usual).map((food) => food.identifier);
  expect(added).toEqual(
    expect.arrayContaining(["red-lentils", "chickpeas", "soy-drink", "iodized-salt", "nutritional-yeast", "walnuts"]),
  );
  expect(added.length).toBeGreaterThanOrEqual(18);
});

test("gives every food unique kebab-case identifiers", () => {
  const identifiers = FOOD_LIST.map((food) => food.identifier);
  expect(new Set(identifiers).size).toBe(identifiers.length);
  for (const identifier of identifiers) expect(identifier).toMatch(KEBAB_CASE);
});

test("fills every food's texts in English and Portuguese", () => {
  for (const food of FOOD_LIST) {
    for (const text of [food.title, food.description, food.why, food.portion.words]) {
      expect(filled(text), `${food.identifier}: ${JSON.stringify(text)}`).toBe(true);
    }
    if (food.storage) expect(filled(food.storage), food.identifier).toBe(true);
    expect(food.source.length, food.identifier).toBeGreaterThan(10);
    expect(food.portion.grams, food.identifier).toBeGreaterThan(0);
  }
});

test("draws every food with an original drawing named after it", () => {
  for (const food of FOOD_LIST) {
    expect(food.picture.kind, food.identifier).toBe("drawing");
    if (food.picture.kind !== "drawing") continue;
    expect(food.picture.source).toBe(food.identifier);
    expect(filled(food.picture.alternative), food.identifier).toBe(true);
    expect(foodDrawing(food.picture.source), food.identifier).toBeDefined();
  }
});

test("gives every food its energy and main nutrients per 100 grams, none negative", () => {
  for (const food of FOOD_LIST) {
    const values = food.per100Grams;
    for (const name of [
      "energyKilocalories",
      "proteinGrams",
      "fiberGrams",
      "ironMilligrams",
      "calciumMilligrams",
    ] as const) {
      expect(values[name], `${food.identifier} ${name}`).toBeTypeOf("number");
    }
    for (const value of Object.values(values)) expect(value).toBeGreaterThanOrEqual(0);
    // Energy matches the macronutrients within reason (4 kcal/g protein and digestible carbohydrate, 2 kcal/g fiber,
    // 9 kcal/g fat). Cacao powder
    // is the exception: the tables use cocoa's own, much lower energy factors (its carbohydrate is mostly fiber).
    if (food.identifier === "cacao-powder") continue;
    const fiber = values.fiberGrams ?? 0;
    const estimate =
      4 * (values.proteinGrams ?? 0) +
      4 * ((values.carbohydrateGrams ?? 0) - fiber) +
      2 * fiber +
      9 * (values.fatGrams ?? 0);
    expect(Math.abs(estimate - (values.energyKilocalories ?? 0)), food.identifier).toBeLessThanOrEqual(
      Math.max(15, 0.25 * estimate),
    );
  }
});

test("never counts food B12: the doctor's prescription covers it", () => {
  for (const food of FOOD_LIST) expect(food.per100Grams.vitaminB12Micrograms, food.identifier).toBeUndefined();
});

test("keeps the key values close to the food tables", () => {
  const value = (identifier: string) => FOOD_LIST.find((food) => food.identifier === identifier)!.per100Grams;
  expect(value("flax-seed").alphaLinolenicAcidGrams).toBe(23);
  expect(value("textured-soy").proteinGrams).toBe(51);
  expect(value("chia-seed").fiberGrams).toBe(34);
  expect(value("pumpkin-seed").zincMilligrams).toBe(7.8);
  expect(value("firm-tofu").calciumMilligrams).toBe(350);
  expect(value("soy-drink").calciumMilligrams).toBe(123);
  expect(value("iodized-salt").iodineMicrograms).toBe(3000);
});

test("tells the owner the practical details they asked for", () => {
  const food = (identifier: string) => FOOD_LIST.find((item) => item.identifier === identifier)!;
  expect(food("mixed-vegetables").description.en).toMatch(/pick it out/);
  expect(food("mixed-vegetables").description.pt).toMatch(/retire-a/);
  expect(food("firm-tofu").description.en).toMatch(/E509/);
  expect(food("flax-seed").description.en).toMatch(/ground/);
  expect(food("black-beans").description.en).toMatch(/rinse/);
  expect(food("spaghetti").description.en).toMatch(/[Ww]hole-wheat/);
  expect(food("spiral-pasta").description.en).toMatch(/[Ww]hole-wheat/);
  for (const added of FOOD_LIST.filter((item) => !item.usual)) expect(added.why.en, added.identifier).toMatch(/plan/);
});
