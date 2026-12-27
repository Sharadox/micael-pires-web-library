import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Thick Whole-Grain Oats: in the usual shopping. Nutrients per 100 g dry, from USDA FoodData Central 169705.
 *
 * @example
 * import { OATS_FOOD } from "@sharadox/micael-pires-web-library/food/oats";
 * OATS_FOOD.per100Grams.proteinGrams; // 17
 */
export const OATS_FOOD: Food<"en" | "pt"> = {
  identifier: "oats",
  title: {
    en: "Thick Whole-Grain Oats",
    pt: "Flocos de Aveia Integral Grossos",
  },
  description: {
    en: "Whole oat grains rolled thick: they keep a bite in overnight oats and digest slowly. Oats have more protein than any other grain in the shopping, and beta-glucan, the fiber that lowers cholesterol.",
    pt: "Grãos inteiros de aveia em flocos grossos: ficam com textura nas papas da véspera e digerem-se devagar. A aveia tem mais proteína do que qualquer outro cereal das compras, e beta-glucano, a fibra que baixa o colesterol.",
  },
  category: "grain",
  picture: {
    kind: "drawing",
    source: "oats",
    alternative: {
      en: "A drawing of a heap of thick rolled oat flakes.",
      pt: "Um desenho de um monte de flocos de aveia grossos.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 389,
    proteinGrams: 17,
    carbohydrateGrams: 66,
    fiberGrams: 11,
    fatGrams: 6.9,
    saturatedFatGrams: 1.2,
    alphaLinolenicAcidGrams: 0.11,
    lysineGrams: 0.7,
    ironMilligrams: 4.7,
    zincMilligrams: 4,
    calciumMilligrams: 54,
    magnesiumMilligrams: 177,
    potassiumMilligrams: 429,
    sodiumMilligrams: 2,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 56,
    vitaminAMicrograms: 0,
    riboflavinMilligrams: 0.14,
  },
  portion: { grams: 60, words: { en: "Two-thirds of a cup", pt: "Dois terços de chávena" } },
  why: {
    en: "The breakfast base: slow energy, protein, iron, zinc, magnesium and heart-healthy fiber.",
    pt: "A base do pequeno-almoço: energia lenta, proteína, ferro, zinco, magnésio e fibra boa para o coração.",
  },
  usual: true,
  source: "USDA FoodData Central 169705 (SR Legacy): Oats",
  storage: {
    en: "Closed jar or bag, dry place: a year.",
    pt: "Frasco ou saco fechado, em local seco: um ano.",
  },
};
