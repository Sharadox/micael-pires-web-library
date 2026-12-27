import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * 100% Cacao Bar: in the usual shopping. Nutrients per 100 g as sold, from USDA FoodData Central 167568.
 *
 * @example
 * import { CACAO_BAR_FOOD } from "@sharadox/micael-pires-web-library/food/cacao-bar";
 * CACAO_BAR_FOOD.per100Grams.proteinGrams; // 14
 */
export const CACAO_BAR_FOOD: Food<"en" | "pt"> = {
  identifier: "cacao-bar",
  title: {
    en: "100% Cacao Bar",
    pt: "Tablete de Cacau 100%",
  },
  description: {
    en: "Chocolate with nothing added: bitter, intense and satisfying in small pieces. Most of its fat is the saturated fat of cocoa butter, so a square or two is the right amount.",
    pt: "Chocolate sem nada adicionado: amargo, intenso e satisfatório em pequenos pedaços. A maior parte da gordura é a gordura saturada da manteiga de cacau, por isso um ou dois quadrados é a quantidade certa.",
  },
  category: "cacao",
  picture: {
    kind: "drawing",
    source: "cacao-bar",
    alternative: {
      en: "A drawing of a bar of pure chocolate with a square broken off.",
      pt: "Um desenho de uma tablete de chocolate puro com um quadrado partido.",
    },
  },
  state: "as-sold",
  per100Grams: {
    energyKilocalories: 642,
    proteinGrams: 14,
    carbohydrateGrams: 28,
    sugarGrams: 0.91,
    fiberGrams: 17,
    fatGrams: 52,
    saturatedFatGrams: 32,
    alphaLinolenicAcidGrams: 0.12,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.47,
    ironMilligrams: 17,
    zincMilligrams: 9.6,
    calciumMilligrams: 101,
    magnesiumMilligrams: 327,
    potassiumMilligrams: 830,
    sodiumMilligrams: 24,
    seleniumMicrograms: 8.1,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 28,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.4,
    vitaminKMicrograms: 9.7,
    riboflavinMilligrams: 0.1,
    cholineMilligrams: 46,
  },
  portion: { grams: 10, words: { en: "1 square", pt: "1 quadrado" } },
  why: {
    en: "A treat that brings iron, zinc and magnesium; the chocolate of the trail mix.",
    pt: "Um mimo que traz ferro, zinco e magnésio; o chocolate da mistura de sementes.",
  },
  usual: true,
  source: "USDA FoodData Central 167568 (SR Legacy): Baking chocolate, unsweetened, squares (100% cacao)",
  storage: {
    en: "Cool and dry, away from strong smells: a year.",
    pt: "Em local fresco e seco, longe de cheiros fortes: um ano.",
  },
};
