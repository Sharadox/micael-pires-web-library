import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Peanut Butter (100% Peanuts): added by the plan. Nutrients per 100 g as sold, from USDA FoodData Central 173806.
 *
 * @example
 * import { PEANUT_BUTTER_FOOD } from "@sharadox/micael-pires-web-library/food/peanut-butter";
 * PEANUT_BUTTER_FOOD.per100Grams.proteinGrams; // 24
 */
export const PEANUT_BUTTER_FOOD: Food<"en" | "pt"> = {
  identifier: "peanut-butter",
  title: {
    en: "Peanut Butter (100% Peanuts)",
    pt: "Manteiga de Amendoim (100% Amendoim)",
  },
  description: {
    en: "Roasted peanuts ground to a paste, nothing else: choose a jar whose only ingredient is peanuts (no sugar, no palm oil). Stir in the oil that rises.",
    pt: "Amendoim torrado moído até virar pasta, sem mais nada: escolha um frasco cujo único ingrediente é amendoim (sem açúcar, sem óleo de palma). Misture o óleo que sobe.",
  },
  category: "nut",
  picture: {
    kind: "drawing",
    source: "peanut-butter",
    alternative: {
      en: "A drawing of a jar of peanut butter with a peanut.",
      pt: "Um desenho de um frasco de manteiga de amendoim com um amendoim.",
    },
  },
  state: "as-sold",
  per100Grams: {
    energyKilocalories: 587,
    proteinGrams: 24,
    carbohydrateGrams: 21,
    sugarGrams: 4.9,
    fiberGrams: 8.4,
    fatGrams: 50,
    saturatedFatGrams: 7.7,
    alphaLinolenicAcidGrams: 0.03,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.85,
    ironMilligrams: 1.6,
    zincMilligrams: 2.8,
    calciumMilligrams: 58,
    magnesiumMilligrams: 178,
    potassiumMilligrams: 634,
    sodiumMilligrams: 6,
    seleniumMicrograms: 9.3,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 97,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 4.9,
    vitaminKMicrograms: 0,
    riboflavinMilligrams: 0.2,
    cholineMilligrams: 65,
  },
  portion: { grams: 16, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
  why: {
    en: "Added by the plan: cheap, dense energy for a lean person gaining slowly, with protein and lysine (peanuts are a legume).",
    pt: "Acrescentada pelo plano: energia barata e densa para quem é magro e quer ganhar devagar, com proteína e lisina (o amendoim é uma leguminosa).",
  },
  usual: false,
  source:
    "USDA FoodData Central 173806 (SR Legacy): Peanuts, all types, dry-roasted, without salt (100% peanut butter is these peanuts ground)",
  storage: {
    en: "Cupboard for 3 months once opened, or the fridge for longer.",
    pt: "Na despensa 3 meses depois de aberta, ou no frigorífico durante mais tempo.",
  },
};
