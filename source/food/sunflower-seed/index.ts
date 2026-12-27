import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Sunflower Seeds: in the usual shopping. Nutrients per 100 g dry, from USDA FoodData Central 170562.
 *
 * @example
 * import { SUNFLOWER_SEED_FOOD } from "@sharadox/micael-pires-web-library/food/sunflower-seed";
 * SUNFLOWER_SEED_FOOD.per100Grams.proteinGrams; // 21
 */
export const SUNFLOWER_SEED_FOOD: Food<"en" | "pt"> = {
  identifier: "sunflower-seed",
  title: {
    en: "Sunflower Seeds",
    pt: "Sementes de Girassol",
  },
  description: {
    en: "Hulled sunflower kernels, mild and crunchy, the best vitamin E source in the shopping.",
    pt: "Miolo de girassol descascado, suave e estaladiço, a melhor fonte de vitamina E nas compras.",
  },
  category: "seed",
  picture: {
    kind: "drawing",
    source: "sunflower-seed",
    alternative: {
      en: "A drawing of striped sunflower kernels.",
      pt: "Um desenho de miolos de girassol às riscas.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 584,
    proteinGrams: 21,
    carbohydrateGrams: 20,
    sugarGrams: 2.6,
    fiberGrams: 8.6,
    fatGrams: 51,
    saturatedFatGrams: 4.5,
    alphaLinolenicAcidGrams: 0.06,
    longChainOmega3Milligrams: 14,
    lysineGrams: 0.94,
    ironMilligrams: 5.3,
    zincMilligrams: 5,
    calciumMilligrams: 78,
    magnesiumMilligrams: 325,
    potassiumMilligrams: 645,
    sodiumMilligrams: 9,
    seleniumMicrograms: 53,
    vitaminCMilligrams: 1.4,
    vitaminDMicrograms: 0,
    folateMicrograms: 227,
    vitaminAMicrograms: 3,
    vitaminEMilligrams: 35,
    vitaminKMicrograms: 0,
    riboflavinMilligrams: 0.35,
    cholineMilligrams: 55,
  },
  portion: { grams: 10, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
  why: {
    en: "Vitamin E, selenium, folate and zinc in a spoonful.",
    pt: "Vitamina E, selénio, folato e zinco numa colherada.",
  },
  usual: true,
  source: "USDA FoodData Central 170562 (SR Legacy): Seeds, sunflower seed kernels, dried",
  storage: {
    en: "Closed jar, cool and dark: 3 months (longer in the fridge).",
    pt: "Frasco fechado, fresco e escuro: 3 meses (mais no frigorífico).",
  },
};
