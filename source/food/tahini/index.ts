import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Tahini: added by the plan. Nutrients per 100 g as sold, from USDA FoodData Central 170189.
 *
 * @example
 * import { TAHINI_FOOD } from "@sharadox/micael-pires-web-library/food/tahini";
 * TAHINI_FOOD.per100Grams.proteinGrams; // 17
 */
export const TAHINI_FOOD: Food<"en" | "pt"> = {
  identifier: "tahini",
  title: {
    en: "Tahini",
    pt: "Tahini",
  },
  description: {
    en: "Sesame seeds ground into a creamy paste. Whisked with lemon and water it becomes a sauce for any bowl.",
    pt: "Sementes de sésamo moídas até uma pasta cremosa. Batido com limão e água torna-se um molho para qualquer taça.",
  },
  category: "seed",
  picture: {
    kind: "drawing",
    source: "tahini",
    alternative: {
      en: "A drawing of a jar of tahini with a drip and sesame seeds.",
      pt: "Um desenho de um frasco de tahini com um pingo e sementes de sésamo.",
    },
  },
  state: "as-sold",
  per100Grams: {
    energyKilocalories: 595,
    proteinGrams: 17,
    carbohydrateGrams: 21,
    sugarGrams: 0.49,
    fiberGrams: 9.3,
    fatGrams: 54,
    saturatedFatGrams: 7.5,
    alphaLinolenicAcidGrams: 0.41,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.55,
    ironMilligrams: 8.9,
    zincMilligrams: 4.6,
    calciumMilligrams: 426,
    magnesiumMilligrams: 95,
    potassiumMilligrams: 414,
    sodiumMilligrams: 115,
    seleniumMicrograms: 34,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 98,
    vitaminAMicrograms: 3,
    vitaminEMilligrams: 0.25,
    vitaminKMicrograms: 0,
    riboflavinMilligrams: 0.47,
    cholineMilligrams: 26,
  },
  portion: { grams: 15, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
  why: {
    en: "Added by the plan: the sesame you already buy, in the form your body absorbs best, for calcium, iron and the hummus.",
    pt: "Acrescentado pelo plano: o sésamo que já compra, na forma que o corpo absorve melhor, para cálcio, ferro e o húmus.",
  },
  usual: false,
  source: "USDA FoodData Central 170189 (SR Legacy): Seeds, sesame butter, tahini, from roasted and toasted kernels",
  storage: {
    en: "Cupboard once opened, 3 months; stir in the oil that rises.",
    pt: "Na despensa depois de aberto, 3 meses; misture o óleo que sobe.",
  },
};
