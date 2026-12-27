import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Lemon: added by the plan. Nutrients per 100 g raw, from USDA FoodData Central 167747.
 *
 * @example
 * import { LEMON_FOOD } from "@sharadox/micael-pires-web-library/food/lemon";
 * LEMON_FOOD.per100Grams.proteinGrams; // 0.35
 */
export const LEMON_FOOD: Food<"en" | "pt"> = {
  identifier: "lemon",
  title: {
    en: "Lemon",
    pt: "Limão",
  },
  description: {
    en: "Fresh lemon: its juice and grated peel brighten every dish and do the job garlic does in most recipes.",
    pt: "Limão fresco: o sumo e a raspa dão vida a qualquer prato e fazem o trabalho do alho na maioria das receitas.",
  },
  category: "fruit",
  picture: {
    kind: "drawing",
    source: "lemon",
    alternative: {
      en: "A drawing of a lemon and a lemon slice.",
      pt: "Um desenho de um limão e uma rodela de limão.",
    },
  },
  state: "raw",
  per100Grams: {
    energyKilocalories: 22,
    proteinGrams: 0.35,
    carbohydrateGrams: 6.9,
    sugarGrams: 2.5,
    fiberGrams: 0.3,
    fatGrams: 0.24,
    saturatedFatGrams: 0.04,
    alphaLinolenicAcidGrams: 0.01,
    longChainOmega3Milligrams: 0,
    ironMilligrams: 0.08,
    zincMilligrams: 0.05,
    calciumMilligrams: 6,
    magnesiumMilligrams: 6,
    potassiumMilligrams: 103,
    sodiumMilligrams: 1,
    seleniumMicrograms: 0.1,
    vitaminCMilligrams: 39,
    vitaminDMicrograms: 0,
    folateMicrograms: 20,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.15,
    vitaminKMicrograms: 0,
    riboflavinMilligrams: 0.01,
    cholineMilligrams: 5.1,
  },
  portion: { grams: 15, words: { en: "Juice of half a lemon", pt: "Sumo de meio limão" } },
  why: {
    en: "Added by the plan: flavor without garlic, and vitamin C at the table to help absorb the meal's iron.",
    pt: "Acrescentado pelo plano: sabor sem alho, e vitamina C à mesa para ajudar a absorver o ferro da refeição.",
  },
  usual: false,
  source: "USDA FoodData Central 167747 (SR Legacy): Lemon juice, raw (the 100 g are juice)",
  storage: {
    en: "Fridge: 3 weeks.",
    pt: "Frigorífico: 3 semanas.",
  },
};
