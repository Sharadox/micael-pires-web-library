import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Spiral Pasta (Fusilli): in the usual shopping. Nutrients per 100 g cooked, from USDA FoodData Central 168928.
 *
 * @example
 * import { SPIRAL_PASTA_FOOD } from "@sharadox/micael-pires-web-library/food/spiral-pasta";
 * SPIRAL_PASTA_FOOD.per100Grams.proteinGrams; // 5.8
 */
export const SPIRAL_PASTA_FOOD: Food<"en" | "pt"> = {
  identifier: "spiral-pasta",
  title: {
    en: "Spiral Pasta (Fusilli)",
    pt: "Massa Espiral (Fusilli)",
  },
  description: {
    en: "Durum wheat pasta in spirals that hold sauce and seeds well. Ready in 10 minutes. Whole-wheat fusilli is the better swap: about twice the fiber and three times the iron, zinc and magnesium.",
    pt: "Massa de trigo duro em espiral, que agarra bem o molho e as sementes. Fica pronta em 10 minutos. O fusilli integral é a melhor troca: cerca do dobro da fibra e o triplo do ferro, zinco e magnésio.",
  },
  category: "grain",
  picture: {
    kind: "drawing",
    source: "spiral-pasta",
    alternative: {
      en: "A drawing of two pieces of spiral fusilli pasta.",
      pt: "Um desenho de dois fusilli em espiral.",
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
  portion: { grams: 220, words: { en: "About 90 g dry, cooked", pt: "Cerca de 90 g crua, cozida" } },
  why: {
    en: "Cheap, fast energy with some protein; with beans or soy it becomes a full meal.",
    pt: "Energia barata e rápida, com alguma proteína; com feijão ou soja torna-se uma refeição completa.",
  },
  usual: true,
  source:
    "USDA FoodData Central 168928 (SR Legacy): Pasta, cooked, unenriched, without added salt (durum wheat, as European pasta is)",
  storage: {
    en: "Dry, in the cupboard for a year. Cooked, 3 days in the fridge.",
    pt: "Crua, um ano na despensa. Cozida, 3 dias no frigorífico.",
  },
};
