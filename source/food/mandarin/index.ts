import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Mandarin: in the usual shopping. Nutrients per 100 g raw, from USDA FoodData Central 169105.
 *
 * @example
 * import { MANDARIN_FOOD } from "@sharadox/micael-pires-web-library/food/mandarin";
 * MANDARIN_FOOD.per100Grams.proteinGrams; // 0.81
 */
export const MANDARIN_FOOD: Food<"en" | "pt"> = {
  identifier: "mandarin",
  title: {
    en: "Mandarin",
    pt: "Tangerina",
  },
  description: {
    en: "Small, sweet and easy to peel: the portable fruit for the afternoon at work.",
    pt: "Pequena, doce e fácil de descascar: a fruta para levar para a tarde de trabalho.",
  },
  category: "fruit",
  picture: {
    kind: "drawing",
    source: "mandarin",
    alternative: {
      en: "A drawing of a mandarin with a leaf.",
      pt: "Um desenho de uma tangerina com uma folha.",
    },
  },
  state: "raw",
  per100Grams: {
    energyKilocalories: 53,
    proteinGrams: 0.81,
    carbohydrateGrams: 13,
    sugarGrams: 11,
    fiberGrams: 1.8,
    fatGrams: 0.31,
    saturatedFatGrams: 0.04,
    alphaLinolenicAcidGrams: 0.02,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.03,
    ironMilligrams: 0.15,
    zincMilligrams: 0.07,
    calciumMilligrams: 37,
    magnesiumMilligrams: 12,
    potassiumMilligrams: 166,
    sodiumMilligrams: 2,
    seleniumMicrograms: 0.1,
    vitaminCMilligrams: 27,
    vitaminDMicrograms: 0,
    folateMicrograms: 16,
    vitaminAMicrograms: 34,
    vitaminEMilligrams: 0.2,
    vitaminKMicrograms: 0,
    riboflavinMilligrams: 0.04,
    cholineMilligrams: 10,
  },
  portion: { grams: 75, words: { en: "1 mandarin, peeled", pt: "1 tangerina, descascada" } },
  why: {
    en: "Vitamin C beside iron-rich snacks, and vitamin A, with no knife needed.",
    pt: "Vitamina C ao lado de lanches ricos em ferro, e vitamina A, sem precisar de faca.",
  },
  usual: true,
  source: "USDA FoodData Central 169105 (SR Legacy): Tangerines (mandarin oranges), raw",
  storage: {
    en: "A cool place for a week, or the fridge for two.",
    pt: "Num sítio fresco uma semana, ou no frigorífico duas.",
  },
};
