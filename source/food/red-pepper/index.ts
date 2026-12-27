import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Red Pepper: added by the plan. Nutrients per 100 g raw, from USDA FoodData Central 170108.
 *
 * @example
 * import { RED_PEPPER_FOOD } from "@sharadox/micael-pires-web-library/food/red-pepper";
 * RED_PEPPER_FOOD.per100Grams.proteinGrams; // 0.99
 */
export const RED_PEPPER_FOOD: Food<"en" | "pt"> = {
  identifier: "red-pepper",
  title: {
    en: "Red Pepper",
    pt: "Pimento Vermelho",
  },
  description: {
    en: "Sweet red (or orange) pepper: raw in sticks, roasted, or in the pan with the vegetables. Half a pepper has the vitamin C of a day.",
    pt: "Pimento vermelho (ou laranja) doce: cru em palitos, assado, ou na frigideira com os legumes. Meio pimento tem a vitamina C de um dia.",
  },
  category: "vegetable",
  picture: {
    kind: "drawing",
    source: "red-pepper",
    alternative: {
      en: "A drawing of a sweet red pepper.",
      pt: "Um desenho de um pimento vermelho doce.",
    },
  },
  state: "raw",
  per100Grams: {
    energyKilocalories: 26,
    proteinGrams: 0.99,
    carbohydrateGrams: 6,
    sugarGrams: 4.2,
    fiberGrams: 2.1,
    fatGrams: 0.3,
    saturatedFatGrams: 0.06,
    alphaLinolenicAcidGrams: 0.06,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.04,
    ironMilligrams: 0.43,
    zincMilligrams: 0.25,
    calciumMilligrams: 7,
    magnesiumMilligrams: 12,
    potassiumMilligrams: 211,
    sodiumMilligrams: 4,
    seleniumMicrograms: 0.1,
    vitaminCMilligrams: 128,
    vitaminDMicrograms: 0,
    folateMicrograms: 46,
    vitaminAMicrograms: 157,
    vitaminEMilligrams: 1.6,
    vitaminKMicrograms: 4.9,
    riboflavinMilligrams: 0.09,
    cholineMilligrams: 5.6,
  },
  portion: { grams: 75, words: { en: "Half a pepper", pt: "Meio pimento" } },
  why: {
    en: "Added by the plan: vitamin C inside the savory meals, where it helps the iron of beans and lentils the most.",
    pt: "Acrescentado pelo plano: vitamina C dentro das refeições salgadas, onde mais ajuda o ferro do feijão e das lentilhas.",
  },
  usual: false,
  source: "USDA FoodData Central 170108 (SR Legacy): Peppers, sweet, red, raw",
  storage: {
    en: "Fridge drawer: a week. Sliced, it freezes well for cooking.",
    pt: "Gaveta do frigorífico: uma semana. Cortado, congela bem para cozinhar.",
  },
};
