import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Ground Cumin: added by the plan. Nutrients per 100 g dry, from USDA FoodData Central 170923.
 *
 * @example
 * import { CUMIN_FOOD } from "@sharadox/micael-pires-web-library/food/cumin";
 * CUMIN_FOOD.per100Grams.proteinGrams; // 18
 */
export const CUMIN_FOOD: Food<"en" | "pt"> = {
  identifier: "cumin",
  title: {
    en: "Ground Cumin",
    pt: "Cominhos em Pó",
  },
  description: {
    en: "Warm, earthy spice, the soul of dal, beans and hummus. Toast it for 30 seconds in the oil before the rest.",
    pt: "Especiaria quente e terrosa, a alma do dal, do feijão e do húmus. Toste-a 30 segundos no azeite antes do resto.",
  },
  category: "condiment",
  picture: {
    kind: "drawing",
    source: "cumin",
    alternative: {
      en: "A drawing of ridged cumin seeds beside a little heap.",
      pt: "Um desenho de sementes de cominho estriadas ao lado de um pequeno monte.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 375,
    proteinGrams: 18,
    carbohydrateGrams: 44,
    sugarGrams: 2.3,
    fiberGrams: 11,
    fatGrams: 22,
    saturatedFatGrams: 1.5,
    alphaLinolenicAcidGrams: 0.18,
    longChainOmega3Milligrams: 0,
    ironMilligrams: 66,
    zincMilligrams: 4.8,
    calciumMilligrams: 931,
    magnesiumMilligrams: 366,
    potassiumMilligrams: 1788,
    sodiumMilligrams: 168,
    seleniumMicrograms: 5.2,
    vitaminCMilligrams: 7.7,
    vitaminDMicrograms: 0,
    folateMicrograms: 10,
    vitaminAMicrograms: 64,
    vitaminEMilligrams: 3.3,
    vitaminKMicrograms: 5.4,
    riboflavinMilligrams: 0.33,
    cholineMilligrams: 25,
  },
  portion: { grams: 2, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
  why: {
    en: "Added by the plan: deep flavor without onion or garlic, and it is surprisingly rich in iron.",
    pt: "Acrescentados pelo plano: sabor profundo sem cebola nem alho, e são surpreendentemente ricos em ferro.",
  },
  usual: false,
  source: "USDA FoodData Central 170923 (SR Legacy): Spices, cumin seed",
};
