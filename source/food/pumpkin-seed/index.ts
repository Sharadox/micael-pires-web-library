import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Pumpkin Seeds: in the usual shopping. Nutrients per 100 g dry, from USDA FoodData Central 170556.
 *
 * @example
 * import { PUMPKIN_SEED_FOOD } from "@sharadox/micael-pires-web-library/food/pumpkin-seed";
 * PUMPKIN_SEED_FOOD.per100Grams.proteinGrams; // 30
 */
export const PUMPKIN_SEED_FOOD: Food<"en" | "pt"> = {
  identifier: "pumpkin-seed",
  title: {
    en: "Pumpkin Seeds",
    pt: "Sementes de Abóbora",
  },
  description: {
    en: "Green hulled pumpkin seeds: the richest zinc and magnesium source among the seeds, and the most protein.",
    pt: "Sementes de abóbora verdes, descascadas: a fonte mais rica de zinco e magnésio entre as sementes, e a de mais proteína.",
  },
  category: "seed",
  picture: {
    kind: "drawing",
    source: "pumpkin-seed",
    alternative: {
      en: "A drawing of flat green pumpkin seeds.",
      pt: "Um desenho de sementes de abóbora achatadas.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 559,
    proteinGrams: 30,
    carbohydrateGrams: 11,
    sugarGrams: 1.4,
    fiberGrams: 6,
    fatGrams: 49,
    saturatedFatGrams: 8.7,
    alphaLinolenicAcidGrams: 0.12,
    longChainOmega3Milligrams: 0,
    lysineGrams: 1.2,
    ironMilligrams: 8.8,
    zincMilligrams: 7.8,
    calciumMilligrams: 46,
    magnesiumMilligrams: 592,
    potassiumMilligrams: 809,
    sodiumMilligrams: 7,
    seleniumMicrograms: 9.4,
    vitaminCMilligrams: 1.9,
    vitaminDMicrograms: 0,
    folateMicrograms: 58,
    vitaminAMicrograms: 1,
    vitaminEMilligrams: 2.2,
    vitaminKMicrograms: 7.3,
    riboflavinMilligrams: 0.15,
    cholineMilligrams: 63,
  },
  portion: { grams: 10, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
  why: {
    en: "Zinc, which vegans need more of, plus iron, magnesium and protein.",
    pt: "Zinco, de que os veganos precisam mais, mais ferro, magnésio e proteína.",
  },
  usual: true,
  source: "USDA FoodData Central 170556 (SR Legacy): Seeds, pumpkin and squash seed kernels, dried",
  storage: {
    en: "Closed jar, cool and dark: 3 months (longer in the fridge).",
    pt: "Frasco fechado, fresco e escuro: 3 meses (mais no frigorífico).",
  },
};
