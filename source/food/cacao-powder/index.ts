import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * 100% Cacao Powder: in the usual shopping. Nutrients per 100 g dry, from USDA FoodData Central 169593.
 *
 * @example
 * import { CACAO_POWDER_FOOD } from "@sharadox/micael-pires-web-library/food/cacao-powder";
 * CACAO_POWDER_FOOD.per100Grams.proteinGrams; // 20
 */
export const CACAO_POWDER_FOOD: Food<"en" | "pt"> = {
  identifier: "cacao-powder",
  title: {
    en: "100% Cacao Powder",
    pt: "Cacau em Pó 100%",
  },
  description: {
    en: "Pure, unsweetened cacao powder: deep chocolate taste with no sugar, and surprisingly rich in fiber, iron and magnesium.",
    pt: "Cacau em pó puro, sem açúcar: sabor intenso a chocolate sem açúcar nenhum e surpreendentemente rico em fibra, ferro e magnésio.",
  },
  category: "cacao",
  picture: {
    kind: "drawing",
    source: "cacao-powder",
    alternative: {
      en: "A drawing of a spoon heaped with cacao powder.",
      pt: "Um desenho de uma colher cheia de cacau em pó.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 228,
    proteinGrams: 20,
    carbohydrateGrams: 58,
    sugarGrams: 1.8,
    fiberGrams: 37,
    fatGrams: 14,
    saturatedFatGrams: 8.1,
    alphaLinolenicAcidGrams: 0,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.98,
    ironMilligrams: 14,
    zincMilligrams: 6.8,
    calciumMilligrams: 128,
    magnesiumMilligrams: 499,
    potassiumMilligrams: 1524,
    sodiumMilligrams: 21,
    seleniumMicrograms: 14,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 32,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.1,
    vitaminKMicrograms: 2.5,
    riboflavinMilligrams: 0.24,
    cholineMilligrams: 12,
  },
  portion: { grams: 5, words: { en: "1 heaped teaspoon", pt: "1 colher de chá cheia" } },
  why: {
    en: "It turns oats and smoothies into chocolate, adding iron, magnesium and fiber instead of sugar.",
    pt: "Transforma a aveia e os batidos em chocolate, acrescentando ferro, magnésio e fibra em vez de açúcar.",
  },
  usual: true,
  source: "USDA FoodData Central 169593 (SR Legacy): Cocoa, dry powder, unsweetened",
  storage: {
    en: "Closed tin, dry place: a year or more.",
    pt: "Lata fechada, em local seco: um ano ou mais.",
  },
};
