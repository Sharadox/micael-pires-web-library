import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Chia Seeds: in the usual shopping. Nutrients per 100 g dry, from USDA FoodData Central 170554.
 *
 * @example
 * import { CHIA_SEED_FOOD } from "@sharadox/micael-pires-web-library/food/chia-seed";
 * CHIA_SEED_FOOD.per100Grams.proteinGrams; // 17
 */
export const CHIA_SEED_FOOD: Food<"en" | "pt"> = {
  identifier: "chia-seed",
  title: {
    en: "Chia Seeds",
    pt: "Sementes de Chia",
  },
  description: {
    en: "Tiny seeds that soak up ten times their weight in liquid and turn it into a gel: the thickener of overnight oats and puddings. Unlike flax, they release their omega-3 whole.",
    pt: "Sementes minúsculas que absorvem dez vezes o seu peso em líquido e o transformam num gel: o espessante das papas de aveia da véspera e dos pudins. Ao contrário da linhaça, libertam o ómega-3 inteiras.",
  },
  category: "seed",
  picture: {
    kind: "drawing",
    source: "chia-seed",
    alternative: {
      en: "A drawing of a spoonful of tiny chia seeds.",
      pt: "Um desenho de uma colher de sementes de chia minúsculas.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 486,
    proteinGrams: 17,
    carbohydrateGrams: 42,
    fiberGrams: 34,
    fatGrams: 31,
    saturatedFatGrams: 3.3,
    alphaLinolenicAcidGrams: 18,
    lysineGrams: 0.97,
    ironMilligrams: 7.7,
    zincMilligrams: 4.6,
    calciumMilligrams: 631,
    magnesiumMilligrams: 335,
    potassiumMilligrams: 407,
    sodiumMilligrams: 16,
    seleniumMicrograms: 55,
    vitaminCMilligrams: 1.6,
    folateMicrograms: 49,
    vitaminEMilligrams: 0.5,
    riboflavinMilligrams: 0.17,
  },
  portion: { grams: 12, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
  why: {
    en: "ALA omega-3, calcium and the most fiber per spoonful in the plan.",
    pt: "Ómega-3 ALA, cálcio e a maior quantidade de fibra por colherada do plano.",
  },
  usual: true,
  source: "USDA FoodData Central 170554 (SR Legacy): Seeds, chia seeds, dried",
  storage: {
    en: "Closed jar, cool and dark: a year.",
    pt: "Frasco fechado, fresco e escuro: um ano.",
  },
};
