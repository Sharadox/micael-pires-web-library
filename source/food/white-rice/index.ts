import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * White Rice: in the usual shopping. Nutrients per 100 g cooked, from USDA FoodData Central 169757.
 *
 * @example
 * import { WHITE_RICE_FOOD } from "@sharadox/micael-pires-web-library/food/white-rice";
 * WHITE_RICE_FOOD.per100Grams.proteinGrams; // 2.7
 */
export const WHITE_RICE_FOOD: Food<"en" | "pt"> = {
  identifier: "white-rice",
  title: {
    en: "White Rice",
    pt: "Arroz Branco",
  },
  description: {
    en: "Polished rice: quick, soft and easy to digest. It brings energy and little else, so it shines next to beans, tofu and vegetables.",
    pt: "Arroz polido: rápido, macio e fácil de digerir. Traz energia e pouco mais, por isso brilha ao lado de feijão, tofu e legumes.",
  },
  category: "grain",
  picture: {
    kind: "drawing",
    source: "white-rice",
    alternative: {
      en: "A drawing of a bowl heaped with white rice.",
      pt: "Um desenho de uma taça cheia de arroz branco.",
    },
  },
  state: "cooked",
  per100Grams: {
    energyKilocalories: 130,
    proteinGrams: 2.7,
    carbohydrateGrams: 28,
    sugarGrams: 0.05,
    fiberGrams: 0.4,
    fatGrams: 0.28,
    saturatedFatGrams: 0.08,
    alphaLinolenicAcidGrams: 0.01,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.1,
    ironMilligrams: 0.2,
    zincMilligrams: 0.49,
    calciumMilligrams: 10,
    magnesiumMilligrams: 12,
    potassiumMilligrams: 35,
    sodiumMilligrams: 1,
    seleniumMicrograms: 7.5,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 3,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.04,
    vitaminKMicrograms: 0,
    riboflavinMilligrams: 0.01,
    cholineMilligrams: 2.1,
  },
  portion: {
    grams: 200,
    words: { en: "A cup and a half, cooked (about 70 g dry)", pt: "Uma chávena e meia, cozido (cerca de 70 g cru)" },
  },
  why: {
    en: "Fast energy that is gentle on the stomach: the best grain for the meal right before or after a hard session.",
    pt: "Energia rápida e suave para o estômago: o melhor cereal para a refeição mesmo antes ou depois de um treino duro.",
  },
  usual: true,
  source: "USDA FoodData Central 169757 (SR Legacy): Rice, white, long-grain, regular, unenriched, cooked without salt",
  storage: {
    en: "Cool cooked rice fast (spread it on a plate) and keep it in the fridge for up to 3 days.",
    pt: "Arrefeça o arroz cozido depressa (espalhado num prato) e guarde-o no frigorífico até 3 dias.",
  },
};
