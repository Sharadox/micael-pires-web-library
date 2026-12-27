import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Kiwi: in the usual shopping. Nutrients per 100 g raw, from USDA FoodData Central 168153.
 *
 * @example
 * import { KIWI_FOOD } from "@sharadox/micael-pires-web-library/food/kiwi";
 * KIWI_FOOD.per100Grams.proteinGrams; // 1.1
 */
export const KIWI_FOOD: Food<"en" | "pt"> = {
  identifier: "kiwi",
  title: {
    en: "Kiwi",
    pt: "Kiwi",
  },
  description: {
    en: "Green kiwi: one fruit holds more than the day's vitamin C. Portugal grows plenty of it in winter.",
    pt: "Kiwi verde: uma só fruta tem mais do que a vitamina C do dia. Portugal produz muito no inverno.",
  },
  category: "fruit",
  picture: {
    kind: "drawing",
    source: "kiwi",
    alternative: {
      en: "A drawing of a kiwi cut in half.",
      pt: "Um desenho de um kiwi cortado ao meio.",
    },
  },
  state: "raw",
  per100Grams: {
    energyKilocalories: 61,
    proteinGrams: 1.1,
    carbohydrateGrams: 15,
    sugarGrams: 9,
    fiberGrams: 3,
    fatGrams: 0.52,
    saturatedFatGrams: 0.03,
    alphaLinolenicAcidGrams: 0.04,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.06,
    ironMilligrams: 0.31,
    zincMilligrams: 0.14,
    calciumMilligrams: 34,
    magnesiumMilligrams: 17,
    potassiumMilligrams: 312,
    sodiumMilligrams: 3,
    seleniumMicrograms: 0.2,
    vitaminCMilligrams: 93,
    vitaminDMicrograms: 0,
    folateMicrograms: 25,
    vitaminAMicrograms: 4,
    vitaminEMilligrams: 1.5,
    vitaminKMicrograms: 40,
    riboflavinMilligrams: 0.03,
    cholineMilligrams: 7.8,
  },
  portion: { grams: 75, words: { en: "1 kiwi, peeled", pt: "1 kiwi, descascado" } },
  why: {
    en: "Vitamin C, which multiplies the iron you absorb from oats, beans and seeds eaten at the same meal.",
    pt: "Vitamina C, que multiplica o ferro absorvido da aveia, do feijão e das sementes comidos na mesma refeição.",
  },
  usual: true,
  source: "USDA FoodData Central 168153 (SR Legacy): Kiwifruit, green, raw",
  storage: {
    en: "Ripen at room temperature, then keep in the fridge for up to 2 weeks.",
    pt: "Amadureça à temperatura ambiente e depois guarde no frigorífico até 2 semanas.",
  },
};
