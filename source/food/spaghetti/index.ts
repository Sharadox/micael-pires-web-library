import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Spaghetti: in the usual shopping. Nutrients per 100 g cooked, from USDA FoodData Central 168928.
 *
 * @example
 * import { SPAGHETTI_FOOD } from "@sharadox/micael-pires-web-library/food/spaghetti";
 * SPAGHETTI_FOOD.per100Grams.proteinGrams; // 5.8
 */
export const SPAGHETTI_FOOD: Food<"en" | "pt"> = {
  identifier: "spaghetti",
  title: {
    en: "Spaghetti",
    pt: "Esparguete",
  },
  description: {
    en: "Long durum wheat pasta, the base of the textured soy bolognese. Whole-wheat spaghetti is the better swap: about twice the fiber and three times the iron, zinc and magnesium.",
    pt: "Massa comprida de trigo duro, a base da bolonhesa de soja texturizada. O esparguete integral é a melhor troca: cerca do dobro da fibra e o triplo do ferro, zinco e magnésio.",
  },
  category: "grain",
  picture: {
    kind: "drawing",
    source: "spaghetti",
    alternative: {
      en: "A drawing of a bundle of dry spaghetti tied with a band.",
      pt: "Um desenho de um molho de esparguete cru preso com uma fita.",
    },
  },
  state: "cooked",
  per100Grams: {
    energyKilocalories: 158,
    proteinGrams: 5.8,
    carbohydrateGrams: 31,
    sugarGrams: 0.56,
    fiberGrams: 1.8,
    fatGrams: 0.93,
    saturatedFatGrams: 0.18,
    alphaLinolenicAcidGrams: 0.02,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.13,
    ironMilligrams: 0.5,
    zincMilligrams: 0.51,
    calciumMilligrams: 7,
    magnesiumMilligrams: 18,
    potassiumMilligrams: 44,
    sodiumMilligrams: 1,
    seleniumMicrograms: 26,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 7,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.06,
    vitaminKMicrograms: 0,
    riboflavinMilligrams: 0.02,
    cholineMilligrams: 6.4,
  },
  portion: { grams: 220, words: { en: "About 90 g dry, cooked", pt: "Cerca de 90 g cru, cozido" } },
  why: {
    en: "Fast energy for the days with a run or a hard session.",
    pt: "Energia rápida para os dias de corrida ou de treino duro.",
  },
  usual: true,
  source:
    "USDA FoodData Central 168928 (SR Legacy): Pasta, cooked, unenriched, without added salt (durum wheat, as European pasta is)",
  storage: {
    en: "Dry, in the cupboard for a year. Cooked, 3 days in the fridge.",
    pt: "Cru, um ano na despensa. Cozido, 3 dias no frigorífico.",
  },
};
