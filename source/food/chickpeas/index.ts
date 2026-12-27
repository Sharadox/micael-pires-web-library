import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Canned Chickpeas: added by the plan. Nutrients per 100 g drained, from USDA FoodData Central 173801.
 *
 * @example
 * import { CHICKPEAS_FOOD } from "@sharadox/micael-pires-web-library/food/chickpeas";
 * CHICKPEAS_FOOD.per100Grams.proteinGrams; // 7
 */
export const CHICKPEAS_FOOD: Food<"en" | "pt"> = {
  identifier: "chickpeas",
  title: {
    en: "Canned Chickpeas",
    pt: "Grão-de-Bico em Lata",
  },
  description: {
    en: "Chickpeas already cooked: drain and rinse, then roast, mash into hummus or add to a stew.",
    pt: "Grão-de-bico já cozido: escorra e passe por água, depois asse, faça húmus ou junte a um guisado.",
  },
  category: "legume",
  picture: {
    kind: "drawing",
    source: "chickpeas",
    alternative: {
      en: "A drawing of round chickpeas with their little beak.",
      pt: "Um desenho de grãos-de-bico redondos com o seu pequeno bico.",
    },
  },
  state: "drained",
  per100Grams: {
    energyKilocalories: 138,
    proteinGrams: 7,
    carbohydrateGrams: 23,
    sugarGrams: 4,
    fiberGrams: 6.3,
    fatGrams: 2.5,
    saturatedFatGrams: 0.21,
    alphaLinolenicAcidGrams: 0.04,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.47,
    ironMilligrams: 0.98,
    zincMilligrams: 0.59,
    calciumMilligrams: 43,
    magnesiumMilligrams: 24,
    potassiumMilligrams: 109,
    sodiumMilligrams: 212,
    seleniumMicrograms: 3.1,
    vitaminCMilligrams: 0.1,
    vitaminDMicrograms: 0,
    folateMicrograms: 41,
    vitaminAMicrograms: 1,
    vitaminEMilligrams: 0.29,
    vitaminKMicrograms: 3.4,
    riboflavinMilligrams: 0.01,
  },
  portion: { grams: 120, words: { en: "Half a can, drained", pt: "Meia lata, escorrido" } },
  why: {
    en: "Added by the plan: a second ready legume beside black beans, for variety, lysine and the garlic-free hummus.",
    pt: "Acrescentado pelo plano: uma segunda leguminosa pronta ao lado do feijão preto, para variar, pela lisina e para o húmus sem alho.",
  },
  usual: false,
  source: "USDA FoodData Central 173801 (SR Legacy): Chickpeas, mature seeds, canned, drained, rinsed in tap water",
  storage: {
    en: "Once opened, a closed box in the fridge: 3 days.",
    pt: "Depois de aberto, numa caixa fechada no frigorífico: 3 dias.",
  },
};
