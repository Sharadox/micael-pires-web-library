import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Banana: in the usual shopping. Nutrients per 100 g raw, from USDA FoodData Central 173944.
 *
 * @example
 * import { BANANA_FOOD } from "@sharadox/micael-pires-web-library/food/banana";
 * BANANA_FOOD.per100Grams.proteinGrams; // 1.1
 */
export const BANANA_FOOD: Food<"en" | "pt"> = {
  identifier: "banana",
  title: {
    en: "Banana",
    pt: "Banana",
  },
  description: {
    en: "The fruit that comes in its own wrapper: easy to digest, quick energy before training and the sweetness of smoothies and baked oats.",
    pt: "A fruta que traz a sua própria embalagem: fácil de digerir, energia rápida antes do treino e a doçura dos batidos e da aveia no forno.",
  },
  category: "fruit",
  picture: {
    kind: "drawing",
    source: "banana",
    alternative: {
      en: "A drawing of a ripe banana.",
      pt: "Um desenho de uma banana madura.",
    },
  },
  state: "raw",
  per100Grams: {
    energyKilocalories: 89,
    proteinGrams: 1.1,
    carbohydrateGrams: 23,
    sugarGrams: 12,
    fiberGrams: 2.6,
    fatGrams: 0.33,
    saturatedFatGrams: 0.11,
    alphaLinolenicAcidGrams: 0.03,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.05,
    ironMilligrams: 0.26,
    zincMilligrams: 0.15,
    calciumMilligrams: 5,
    magnesiumMilligrams: 27,
    potassiumMilligrams: 358,
    sodiumMilligrams: 1,
    seleniumMicrograms: 1,
    vitaminCMilligrams: 8.7,
    vitaminDMicrograms: 0,
    folateMicrograms: 20,
    vitaminAMicrograms: 3,
    vitaminEMilligrams: 0.1,
    vitaminKMicrograms: 0.5,
    riboflavinMilligrams: 0.07,
    cholineMilligrams: 9.8,
  },
  portion: { grams: 120, words: { en: "1 medium banana, peeled", pt: "1 banana média, descascada" } },
  why: {
    en: "Fast carbohydrate and potassium around training, with almost no fiber to upset a running stomach.",
    pt: "Hidratos de carbono rápidos e potássio à volta do treino, quase sem fibra que incomode o estômago a correr.",
  },
  usual: true,
  source: "USDA FoodData Central 173944 (SR Legacy): Bananas, raw",
  storage: {
    en: "At room temperature, away from other fruit. Very ripe ones: peel, slice and freeze for smoothies.",
    pt: "À temperatura ambiente, longe de outras frutas. As muito maduras: descasque, corte e congele para batidos.",
  },
};
