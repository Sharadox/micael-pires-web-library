import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Dried Oregano: added by the plan. Nutrients per 100 g dry, from USDA FoodData Central 171328.
 *
 * @example
 * import { OREGANO_FOOD } from "@sharadox/micael-pires-web-library/food/oregano";
 * OREGANO_FOOD.per100Grams.proteinGrams; // 9
 */
export const OREGANO_FOOD: Food<"en" | "pt"> = {
  identifier: "oregano",
  title: {
    en: "Dried Oregano",
    pt: "Orégãos Secos",
  },
  description: {
    en: "The Mediterranean herb of tomato sauces: rub it between your fingers into the pan to wake it up.",
    pt: "A erva mediterrânica dos molhos de tomate: esfregue-a entre os dedos para dentro do tacho para acordar o aroma.",
  },
  category: "condiment",
  picture: {
    kind: "drawing",
    source: "oregano",
    alternative: {
      en: "A drawing of a sprig of oregano.",
      pt: "Um desenho de um raminho de orégãos.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 265,
    proteinGrams: 9,
    carbohydrateGrams: 69,
    sugarGrams: 4.1,
    fiberGrams: 43,
    fatGrams: 4.3,
    saturatedFatGrams: 1.6,
    alphaLinolenicAcidGrams: 0.62,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.5,
    ironMilligrams: 37,
    zincMilligrams: 2.7,
    calciumMilligrams: 1597,
    magnesiumMilligrams: 270,
    potassiumMilligrams: 1260,
    sodiumMilligrams: 25,
    seleniumMicrograms: 4.5,
    vitaminCMilligrams: 2.3,
    vitaminDMicrograms: 0,
    folateMicrograms: 237,
    vitaminAMicrograms: 85,
    vitaminEMilligrams: 18,
    vitaminKMicrograms: 622,
    riboflavinMilligrams: 0.53,
    cholineMilligrams: 32,
  },
  portion: { grams: 1, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
  why: {
    en: "Added by the plan: the bolognese's herb, flavor without garlic.",
    pt: "Acrescentados pelo plano: a erva da bolonhesa, sabor sem alho.",
  },
  usual: false,
  source: "USDA FoodData Central 171328 (SR Legacy): Spices, oregano, dried",
};
