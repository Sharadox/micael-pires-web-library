import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Ground Turmeric: added by the plan. Nutrients per 100 g dry, from USDA FoodData Central 172231.
 *
 * @example
 * import { TURMERIC_FOOD } from "@sharadox/micael-pires-web-library/food/turmeric";
 * TURMERIC_FOOD.per100Grams.proteinGrams; // 9.7
 */
export const TURMERIC_FOOD: Food<"en" | "pt"> = {
  identifier: "turmeric",
  title: {
    en: "Ground Turmeric",
    pt: "Curcuma em Pó",
  },
  description: {
    en: "Golden, mild spice that colors the tofu scramble yellow like eggs and gives dal its warmth.",
    pt: "Especiaria dourada e suave que pinta o tofu mexido de amarelo como ovos e dá calor ao dal.",
  },
  category: "condiment",
  picture: {
    kind: "drawing",
    source: "turmeric",
    alternative: {
      en: "A drawing of a knobby turmeric root.",
      pt: "Um desenho de uma raiz de curcuma com nós.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 312,
    proteinGrams: 9.7,
    carbohydrateGrams: 67,
    sugarGrams: 3.2,
    fiberGrams: 23,
    fatGrams: 3.3,
    saturatedFatGrams: 1.8,
    alphaLinolenicAcidGrams: 0,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.38,
    ironMilligrams: 55,
    zincMilligrams: 4.5,
    calciumMilligrams: 168,
    magnesiumMilligrams: 208,
    potassiumMilligrams: 2080,
    sodiumMilligrams: 27,
    seleniumMicrograms: 6.2,
    vitaminCMilligrams: 0.7,
    vitaminDMicrograms: 0,
    folateMicrograms: 20,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 4.4,
    vitaminKMicrograms: 13,
    riboflavinMilligrams: 0.15,
    cholineMilligrams: 49,
  },
  portion: { grams: 1.5, words: { en: "Half a teaspoon", pt: "Meia colher de chá" } },
  why: {
    en: "Added by the plan: color and flavor for the scramble and the dal.",
    pt: "Acrescentada pelo plano: cor e sabor para o tofu mexido e o dal.",
  },
  usual: false,
  source: "USDA FoodData Central 172231 (SR Legacy): Spices, turmeric, ground",
};
