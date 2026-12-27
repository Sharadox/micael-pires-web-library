import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Smoked Paprika: added by the plan. Nutrients per 100 g dry, from USDA FoodData Central 171329.
 *
 * @example
 * import { SMOKED_PAPRIKA_FOOD } from "@sharadox/micael-pires-web-library/food/smoked-paprika";
 * SMOKED_PAPRIKA_FOOD.per100Grams.proteinGrams; // 14
 */
export const SMOKED_PAPRIKA_FOOD: Food<"en" | "pt"> = {
  identifier: "smoked-paprika",
  title: {
    en: "Smoked Paprika",
    pt: "Pimentão-Doce Fumado",
  },
  description: {
    en: "Sweet paprika dried over oak smoke: one teaspoon makes beans, potatoes and soy taste slow-cooked.",
    pt: "Pimentão-doce seco ao fumo de carvalho: uma colher de chá faz o feijão, as batatas e a soja saberem a cozinhado lento.",
  },
  category: "condiment",
  picture: {
    kind: "drawing",
    source: "smoked-paprika",
    alternative: {
      en: "A drawing of a spice tin with wisps of smoke.",
      pt: "Um desenho de uma lata de especiaria com fios de fumo.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 282,
    proteinGrams: 14,
    carbohydrateGrams: 54,
    sugarGrams: 10,
    fiberGrams: 35,
    fatGrams: 13,
    saturatedFatGrams: 2.1,
    alphaLinolenicAcidGrams: 0.45,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.69,
    ironMilligrams: 21,
    zincMilligrams: 4.3,
    calciumMilligrams: 229,
    magnesiumMilligrams: 178,
    potassiumMilligrams: 2280,
    sodiumMilligrams: 68,
    seleniumMicrograms: 6.3,
    vitaminCMilligrams: 0.9,
    vitaminDMicrograms: 0,
    folateMicrograms: 49,
    vitaminAMicrograms: 2463,
    vitaminEMilligrams: 29,
    vitaminKMicrograms: 80,
    riboflavinMilligrams: 1.2,
    cholineMilligrams: 52,
  },
  portion: { grams: 2, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
  why: {
    en: "Added by the plan: the savory, smoky depth of the bolognese and the stew, without onion or garlic.",
    pt: "Acrescentado pelo plano: a profundidade salgada e fumada da bolonhesa e do guisado, sem cebola nem alho.",
  },
  usual: false,
  source: "USDA FoodData Central 171329 (SR Legacy): Spices, paprika",
};
