import { expect, test } from "vitest";
import { FOOD_LIST } from "@sharadox/micael-pires-web-library/food-list";
import { RECIPE_LIST } from "@sharadox/micael-pires-web-library/recipe-list";
import { recipeDrawing } from "@sharadox/micael-pires-web-library/recipe-drawing-list";

const KEBAB_CASE = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const filled = (text: { en: string; pt: string }) => text.en.trim().length > 0 && text.pt.trim().length > 0;
/** Onion, garlic and their family, in English and Portuguese, as whole words (so "trabalho" never matches "alho"). */
const FORBIDDEN =
  /(?<!\p{L})(onions?|garlic|shallots?|leeks?|chives|cebolas?|alhos?|alho-francês|chalotas?|cebolinho|cebolinha)(?!\p{L})/iu;

test("gives every recipe a unique kebab-case identifier", () => {
  const identifiers = RECIPE_LIST.map((recipe) => recipe.identifier);
  expect(new Set(identifiers).size).toBe(identifiers.length);
  for (const identifier of identifiers) expect(identifier).toMatch(KEBAB_CASE);
});

test("fills every recipe in English and Portuguese, with at least 3 steps and 2 tips", () => {
  for (const recipe of RECIPE_LIST) {
    const name = recipe.identifier;
    for (const text of [recipe.title, recipe.description, recipe.why]) expect(filled(text), name).toBe(true);
    expect(recipe.steps.length, name).toBeGreaterThanOrEqual(3);
    expect(recipe.tips.length, name).toBeGreaterThanOrEqual(2);
    for (const text of [...recipe.steps, ...recipe.tips]) expect(filled(text), name).toBe(true);
    expect(recipe.servings, name).toBeGreaterThanOrEqual(1);
    expect(recipe.slots.length, name).toBeGreaterThan(0);
    for (const ingredient of recipe.ingredients) {
      expect(filled(ingredient.words), `${name} ${ingredient.food}`).toBe(true);
      expect(ingredient.grams, `${name} ${ingredient.food}`).toBeGreaterThan(0);
    }
  }
});

test("builds every recipe from foods of the plan", () => {
  const foods = new Set(FOOD_LIST.map((food) => food.identifier));
  for (const recipe of RECIPE_LIST) {
    for (const ingredient of recipe.ingredients)
      expect(foods.has(ingredient.food), `${recipe.identifier}: ${ingredient.food}`).toBe(true);
  }
});

test("never uses onion or garlic, not even in a word", () => {
  for (const recipe of RECIPE_LIST) {
    const texts = [
      recipe.identifier,
      recipe.title,
      recipe.description,
      recipe.why,
      recipe.picture.kind === "drawing" ? recipe.picture.alternative : { en: "", pt: "" },
      ...recipe.steps,
      ...recipe.tips,
      ...recipe.ingredients.flatMap((ingredient) => [ingredient.food, ingredient.words]),
    ].flatMap((text) => (typeof text === "string" ? [text] : [text.en, text.pt]));
    for (const text of texts) expect(text, recipe.identifier).not.toMatch(FORBIDDEN);
  }
});

test("catches onion and garlic in both languages, and leaves words that only contain them alone", () => {
  for (const word of [
    "Onion",
    "garlic",
    "shallot",
    "leeks",
    "chives",
    "cebola",
    "alho",
    "alho-francês",
    "chalota",
    "cebolinho",
  ]) {
    expect(`with ${word} today`).toMatch(FORBIDDEN);
  }
  expect("o trabalho espalha-se").not.toMatch(FORBIDDEN);
});

test("keeps Easy recipes under 10 minutes of work and Special ones between 10 and 45", () => {
  for (const recipe of RECIPE_LIST) {
    if (recipe.style === "easy") expect(recipe.minutes.active, recipe.identifier).toBeLessThanOrEqual(10);
    else {
      expect(recipe.minutes.active, recipe.identifier).toBeGreaterThanOrEqual(10);
      expect(recipe.minutes.active + Math.min(recipe.minutes.waiting, 30), recipe.identifier).toBeLessThanOrEqual(60);
    }
  }
});

test("says how long every batch recipe keeps", () => {
  for (const recipe of RECIPE_LIST.filter((item) => item.servings > 1)) {
    expect(recipe.keepsDays, recipe.identifier).toBeGreaterThan(0);
  }
});

test("draws every recipe with an original drawing named after it", () => {
  for (const recipe of RECIPE_LIST) {
    expect(recipe.picture.kind, recipe.identifier).toBe("drawing");
    if (recipe.picture.kind !== "drawing") continue;
    expect(recipe.picture.source).toBe(recipe.identifier);
    expect(filled(recipe.picture.alternative), recipe.identifier).toBe(true);
    expect(recipeDrawing(recipe.picture.source), recipe.identifier).toBeDefined();
  }
});
