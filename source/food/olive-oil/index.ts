import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Extra-Virgin Olive Oil: added by the plan. Nutrients per 100 g as sold, from USDA FoodData Central 171413.
 *
 * @example
 * import { OLIVE_OIL_FOOD } from "@sharadox/micael-pires-web-library/food/olive-oil";
 * OLIVE_OIL_FOOD.per100Grams.proteinGrams; // 0
 */
export const OLIVE_OIL_FOOD: Food<"en" | "pt"> = {
  identifier: "olive-oil",
  title: {
    en: "Extra-Virgin Olive Oil",
    pt: "Azeite Virgem Extra",
  },
  description: {
    en: "Portugal's own fat, cold-pressed: for cooking at medium heat and for dressing. The best-studied fat for heart health.",
    pt: "A gordura de Portugal, extraída a frio: para cozinhar em lume médio e para temperar. A gordura mais estudada para a saúde do coração.",
  },
  category: "condiment",
  picture: {
    kind: "drawing",
    source: "olive-oil",
    alternative: {
      en: "A drawing of an olive oil bottle and an olive.",
      pt: "Um desenho de uma garrafa de azeite e uma azeitona.",
    },
  },
  state: "as-sold",
  per100Grams: {
    energyKilocalories: 884,
    proteinGrams: 0,
    carbohydrateGrams: 0,
    sugarGrams: 0,
    fiberGrams: 0,
    fatGrams: 100,
    saturatedFatGrams: 14,
    alphaLinolenicAcidGrams: 0.76,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0,
    ironMilligrams: 0.56,
    zincMilligrams: 0,
    calciumMilligrams: 1,
    magnesiumMilligrams: 0,
    potassiumMilligrams: 1,
    sodiumMilligrams: 2,
    seleniumMicrograms: 0,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 0,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 14,
    vitaminKMicrograms: 60,
    riboflavinMilligrams: 0,
    cholineMilligrams: 0.3,
  },
  portion: { grams: 10, words: { en: "2 teaspoons", pt: "2 colheres de chá" } },
  why: {
    en: "Added by the plan: energy for a lean person gaining slowly, vitamin E, and it helps absorb the vitamins A and K of the vegetables.",
    pt: "Acrescentado pelo plano: energia para quem é magro e quer ganhar devagar, vitamina E, e ajuda a absorver as vitaminas A e K dos legumes.",
  },
  usual: false,
  source: "USDA FoodData Central 171413 (SR Legacy): Oil, olive, salad or cooking",
  storage: {
    en: "Closed, dark and away from the stove: a year.",
    pt: "Fechado, no escuro e longe do fogão: um ano.",
  },
};
