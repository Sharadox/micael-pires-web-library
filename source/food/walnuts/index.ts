import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Walnuts: added by the plan. Nutrients per 100 g dry, from USDA FoodData Central 170187.
 *
 * @example
 * import { WALNUTS_FOOD } from "@sharadox/micael-pires-web-library/food/walnuts";
 * WALNUTS_FOOD.per100Grams.proteinGrams; // 15
 */
export const WALNUTS_FOOD: Food<"en" | "pt"> = {
  identifier: "walnuts",
  title: {
    en: "Walnuts",
    pt: "Nozes",
  },
  description: {
    en: "The only common nut rich in the omega-3 ALA. A small handful is enough.",
    pt: "O único fruto seco comum rico no ómega-3 ALA. Uma pequena mão-cheia chega.",
  },
  category: "nut",
  picture: {
    kind: "drawing",
    source: "walnuts",
    alternative: {
      en: "A drawing of a walnut half and a whole walnut.",
      pt: "Um desenho de meia noz e uma noz inteira.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 654,
    proteinGrams: 15,
    carbohydrateGrams: 14,
    sugarGrams: 2.6,
    fiberGrams: 6.7,
    fatGrams: 65,
    saturatedFatGrams: 6.1,
    alphaLinolenicAcidGrams: 9.1,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.42,
    ironMilligrams: 2.9,
    zincMilligrams: 3.1,
    calciumMilligrams: 98,
    magnesiumMilligrams: 158,
    potassiumMilligrams: 441,
    sodiumMilligrams: 2,
    seleniumMicrograms: 4.9,
    vitaminCMilligrams: 1.3,
    vitaminDMicrograms: 0,
    folateMicrograms: 98,
    vitaminAMicrograms: 1,
    vitaminEMilligrams: 0.7,
    vitaminKMicrograms: 2.7,
    riboflavinMilligrams: 0.15,
    cholineMilligrams: 39,
  },
  portion: { grams: 15, words: { en: "3 walnuts (6 halves)", pt: "3 nozes (6 metades)" } },
  why: {
    en: "Added by the plan: ALA omega-3 and healthy fats in the snacks, backed by strong evidence for the heart.",
    pt: "Acrescentadas pelo plano: ómega-3 ALA e gorduras saudáveis nos lanches, com forte evidência de benefício para o coração.",
  },
  usual: false,
  source: "USDA FoodData Central 170187 (SR Legacy): Nuts, walnuts, English",
  storage: {
    en: "Shelled, in a closed jar in the fridge: 6 months.",
    pt: "Descascadas, num frasco fechado no frigorífico: 6 meses.",
  },
};
