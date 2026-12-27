import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Canned Crushed Tomato: added by the plan. Nutrients per 100 g as sold, from USDA FoodData Central 170501.
 *
 * @example
 * import { CRUSHED_TOMATO_FOOD } from "@sharadox/micael-pires-web-library/food/crushed-tomato";
 * CRUSHED_TOMATO_FOOD.per100Grams.proteinGrams; // 1.6
 */
export const CRUSHED_TOMATO_FOOD: Food<"en" | "pt"> = {
  identifier: "crushed-tomato",
  title: {
    en: "Canned Crushed Tomato",
    pt: "Tomate Triturado em Lata",
  },
  description: {
    en: 'Ripe tomatoes crushed and canned ("tomate pelado triturado"): the base of the bolognese, the dal and the stew in one can.',
    pt: "Tomates maduros triturados e enlatados: a base da bolonhesa, do dal e do guisado numa só lata.",
  },
  category: "vegetable",
  picture: {
    kind: "drawing",
    source: "crushed-tomato",
    alternative: {
      en: "A drawing of a can of crushed tomato with a tomato on top.",
      pt: "Um desenho de uma lata de tomate triturado com um tomate em cima.",
    },
  },
  state: "as-sold",
  per100Grams: {
    energyKilocalories: 32,
    proteinGrams: 1.6,
    carbohydrateGrams: 7.3,
    sugarGrams: 4.4,
    fiberGrams: 1.9,
    fatGrams: 0.28,
    saturatedFatGrams: 0.04,
    alphaLinolenicAcidGrams: 0.01,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.06,
    ironMilligrams: 1.3,
    zincMilligrams: 0.27,
    calciumMilligrams: 34,
    magnesiumMilligrams: 20,
    potassiumMilligrams: 293,
    sodiumMilligrams: 186,
    seleniumMicrograms: 0.6,
    vitaminCMilligrams: 9.2,
    vitaminDMicrograms: 0,
    folateMicrograms: 13,
    vitaminAMicrograms: 11,
    vitaminEMilligrams: 1.3,
    vitaminKMicrograms: 5.3,
    riboflavinMilligrams: 0.05,
    cholineMilligrams: 13,
  },
  portion: { grams: 200, words: { en: "Half a 400 g can", pt: "Meia lata de 400 g" } },
  why: {
    en: "Added by the plan: the sauces' base, with vitamin C and lycopene, and no chopping.",
    pt: "Acrescentado pelo plano: a base dos molhos, com vitamina C e licopeno, e sem nada para cortar.",
  },
  usual: false,
  source: "USDA FoodData Central 170501 (SR Legacy): Tomatoes, crushed, canned",
  storage: {
    en: "Once opened, a glass jar in the fridge: 4 days, or freeze it.",
    pt: "Depois de aberto, num frasco de vidro no frigorífico: 4 dias, ou congele-o.",
  },
};
