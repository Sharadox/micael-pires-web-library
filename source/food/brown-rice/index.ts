import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Whole (Brown) Rice: in the usual shopping. Nutrients per 100 g cooked, from USDA FoodData Central 169704.
 *
 * @example
 * import { BROWN_RICE_FOOD } from "@sharadox/micael-pires-web-library/food/brown-rice";
 * BROWN_RICE_FOOD.per100Grams.proteinGrams; // 2.7
 */
export const BROWN_RICE_FOOD: Food<"en" | "pt"> = {
  identifier: "brown-rice",
  title: {
    en: "Whole (Brown) Rice",
    pt: "Arroz Integral",
  },
  description: {
    en: "Rice with its bran: chewier and nuttier than white, with four times the fiber and three times the magnesium. It takes about 30 minutes, so cook it in batches.",
    pt: "Arroz com o farelo: mais firme e com sabor a fruto seco do que o branco, com quatro vezes a fibra e três vezes o magnésio. Demora cerca de 30 minutos, por isso coza-o em quantidade.",
  },
  category: "grain",
  picture: {
    kind: "drawing",
    source: "brown-rice",
    alternative: {
      en: "A drawing of a bowl of whole brown rice with plump grains.",
      pt: "Um desenho de uma taça de arroz integral com grãos cheios.",
    },
  },
  state: "cooked",
  per100Grams: {
    energyKilocalories: 123,
    proteinGrams: 2.7,
    carbohydrateGrams: 26,
    sugarGrams: 0.24,
    fiberGrams: 1.6,
    fatGrams: 0.97,
    saturatedFatGrams: 0.26,
    alphaLinolenicAcidGrams: 0.01,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.1,
    ironMilligrams: 0.56,
    zincMilligrams: 0.71,
    calciumMilligrams: 3,
    magnesiumMilligrams: 39,
    potassiumMilligrams: 86,
    sodiumMilligrams: 4,
    seleniumMicrograms: 5.8,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 9,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.17,
    vitaminKMicrograms: 0.2,
    riboflavinMilligrams: 0.07,
    cholineMilligrams: 9.2,
  },
  portion: {
    grams: 200,
    words: { en: "A cup and a half, cooked (about 70 g dry)", pt: "Uma chávena e meia, cozido (cerca de 70 g cru)" },
  },
  why: {
    en: "The everyday grain: fiber, magnesium and B vitamins for steady energy through the working day.",
    pt: "O cereal de todos os dias: fibra, magnésio e vitaminas B para uma energia estável ao longo do dia de trabalho.",
  },
  usual: true,
  source: "USDA FoodData Central 169704 (SR Legacy): Rice, brown, long-grain, cooked",
  storage: {
    en: "Cooked, up to 3 days in the fridge or 1 month frozen in portions.",
    pt: "Cozido, até 3 dias no frigorífico ou 1 mês congelado em porções.",
  },
};
