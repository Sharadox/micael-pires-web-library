import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Red Lentils: added by the plan. Nutrients per 100 g dry, from USDA FoodData Central 174284.
 *
 * @example
 * import { RED_LENTILS_FOOD } from "@sharadox/micael-pires-web-library/food/red-lentils";
 * RED_LENTILS_FOOD.per100Grams.proteinGrams; // 24
 */
export const RED_LENTILS_FOOD: Food<"en" | "pt"> = {
  identifier: "red-lentils",
  title: {
    en: "Red Lentils",
    pt: "Lentilhas Vermelhas",
  },
  description: {
    en: "Split lentils that need no soaking and cook to a soft purée in 15 minutes: the fastest legume there is.",
    pt: "Lentilhas partidas que não precisam de demolha e se desfazem num puré macio em 15 minutos: a leguminosa mais rápida que existe.",
  },
  category: "legume",
  picture: {
    kind: "drawing",
    source: "red-lentils",
    alternative: {
      en: "A drawing of a small heap of split red lentils.",
      pt: "Um desenho de um pequeno monte de lentilhas vermelhas.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 358,
    proteinGrams: 24,
    carbohydrateGrams: 63,
    fiberGrams: 11,
    fatGrams: 2.2,
    saturatedFatGrams: 0.38,
    alphaLinolenicAcidGrams: 0.25,
    lysineGrams: 1.7,
    ironMilligrams: 7.4,
    zincMilligrams: 3.6,
    calciumMilligrams: 48,
    magnesiumMilligrams: 59,
    potassiumMilligrams: 668,
    sodiumMilligrams: 7,
    seleniumMicrograms: 0,
    vitaminCMilligrams: 1.7,
    vitaminDMicrograms: 0,
    folateMicrograms: 204,
    vitaminAMicrograms: 3,
    riboflavinMilligrams: 0.11,
  },
  portion: { grams: 60, words: { en: "A third of a cup, dry", pt: "Um terço de chávena, cruas" } },
  why: {
    en: "Added by the plan: the richest lysine source per euro after soy, with iron and folate, cooked in 15 minutes for soups and dal.",
    pt: "Acrescentadas pelo plano: a fonte de lisina mais rica por euro depois da soja, com ferro e folato, cozinhadas em 15 minutos para sopas e dal.",
  },
  usual: false,
  source: "USDA FoodData Central 174284 (SR Legacy): Lentils, pink or red, raw",
  storage: {
    en: "Dry, in a closed jar: a year. Cooked, 4 days in the fridge or 3 months frozen.",
    pt: "Cruas, num frasco fechado: um ano. Cozinhadas, 4 dias no frigorífico ou 3 meses congeladas.",
  },
};
