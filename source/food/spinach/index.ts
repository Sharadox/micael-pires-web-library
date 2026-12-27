import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Frozen Spinach: in the usual shopping. Nutrients per 100 g frozen, from USDA FoodData Central 169287.
 *
 * @example
 * import { SPINACH_FOOD } from "@sharadox/micael-pires-web-library/food/spinach";
 * SPINACH_FOOD.per100Grams.proteinGrams; // 3.6
 */
export const SPINACH_FOOD: Food<"en" | "pt"> = {
  identifier: "spinach",
  title: {
    en: "Frozen Spinach",
    pt: "Espinafres Congelados",
  },
  description: {
    en: "Chopped spinach frozen in small portions: a handful melts into rice, pasta, soup or a tofu scramble in two minutes.",
    pt: "Espinafres picados congelados em pequenas porções: uma mão-cheia derrete no arroz, na massa, na sopa ou no tofu mexido em dois minutos.",
  },
  category: "vegetable",
  picture: {
    kind: "drawing",
    source: "spinach",
    alternative: {
      en: "A drawing of a spinach leaf with its veins.",
      pt: "Um desenho de uma folha de espinafre com as nervuras.",
    },
  },
  state: "frozen",
  per100Grams: {
    energyKilocalories: 29,
    proteinGrams: 3.6,
    carbohydrateGrams: 4.2,
    sugarGrams: 0.65,
    fiberGrams: 2.9,
    fatGrams: 0.57,
    saturatedFatGrams: 0.04,
    alphaLinolenicAcidGrams: 0.08,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.25,
    ironMilligrams: 1.9,
    zincMilligrams: 0.56,
    calciumMilligrams: 129,
    magnesiumMilligrams: 75,
    potassiumMilligrams: 346,
    sodiumMilligrams: 74,
    seleniumMicrograms: 6,
    vitaminCMilligrams: 5.5,
    vitaminDMicrograms: 0,
    folateMicrograms: 145,
    vitaminAMicrograms: 586,
    vitaminEMilligrams: 2.9,
    vitaminKMicrograms: 372,
    riboflavinMilligrams: 0.22,
    cholineMilligrams: 22,
  },
  portion: { grams: 100, words: { en: "About 4 frozen portions", pt: "Cerca de 4 porções congeladas" } },
  why: {
    en: "Folate, vitamin K, vitamin A, magnesium and some iron and calcium (spinach's calcium is poorly absorbed, so the plan counts on tofu and soy drink for that).",
    pt: "Folato, vitamina K, vitamina A, magnésio e algum ferro e cálcio (o cálcio dos espinafres é mal absorvido, por isso o plano conta com o tofu e a bebida de soja para isso).",
  },
  usual: true,
  source: "USDA FoodData Central 169287 (SR Legacy): Spinach, frozen, chopped or leaf, unprepared",
  storage: {
    en: "Frozen, up to a year.",
    pt: "Congelados, até um ano.",
  },
};
