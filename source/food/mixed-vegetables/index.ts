import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Frozen Mixed Vegetables: in the usual shopping. Nutrients per 100 g frozen, from USDA FoodData Central.
 *
 * @example
 * import { MIXED_VEGETABLES_FOOD } from "@sharadox/micael-pires-web-library/food/mixed-vegetables";
 * MIXED_VEGETABLES_FOOD.per100Grams.proteinGrams; // 1.6
 */
export const MIXED_VEGETABLES_FOOD: Food<"en" | "pt"> = {
  identifier: "mixed-vegetables",
  title: {
    en: "Frozen Mixed Vegetables",
    pt: "Mistura de Legumes Congelados",
  },
  description: {
    en: "A bag of mostly green beans, some carrot and a little broccoli, frozen right after picking (frozen vegetables keep their vitamins as well as fresh ones). The mix has onion too: pick it out, as you already do; nothing in the plan counts on it.",
    pt: "Um saco sobretudo de feijão-verde, alguma cenoura e um pouco de brócolos, congelados logo após a colheita (os legumes congelados conservam as vitaminas tão bem como os frescos). A mistura também tem cebola: retire-a, como já faz; nada no plano conta com ela.",
  },
  category: "vegetable",
  picture: {
    kind: "drawing",
    source: "mixed-vegetables",
    alternative: {
      en: "A drawing of green beans, carrot rounds and a small broccoli floret.",
      pt: "Um desenho de feijão-verde, rodelas de cenoura e um pequeno raminho de brócolos.",
    },
  },
  state: "frozen",
  per100Grams: {
    energyKilocalories: 33,
    proteinGrams: 1.6,
    carbohydrateGrams: 7.4,
    sugarGrams: 2.9,
    fiberGrams: 2.8,
    fatGrams: 0.29,
    saturatedFatGrams: 0.05,
    alphaLinolenicAcidGrams: 0.06,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.08,
    ironMilligrams: 0.72,
    zincMilligrams: 0.3,
    calciumMilligrams: 42,
    magnesiumMilligrams: 19,
    potassiumMilligrams: 203,
    sodiumMilligrams: 25,
    seleniumMicrograms: 0.85,
    vitaminCMilligrams: 14,
    vitaminDMicrograms: 0,
    folateMicrograms: 19,
    vitaminAMicrograms: 234,
    vitaminEMilligrams: 0.54,
    vitaminKMicrograms: 40,
    riboflavinMilligrams: 0.08,
  },
  portion: { grams: 150, words: { en: "A big handful", pt: "Uma mão-cheia grande" } },
  why: {
    en: "Fiber, vitamin A from the carrot, vitamin K and potassium, with zero preparation.",
    pt: "Fibra, vitamina A da cenoura, vitamina K e potássio, sem preparação nenhuma.",
  },
  usual: true,
  source:
    "Composite of USDA FoodData Central (SR Legacy) frozen, unprepared: 60% green beans (169962), 30% carrots (169983), 10% broccoli (169968); the onion is picked out and not counted",
  storage: {
    en: "Frozen, up to a year. Cook straight from frozen: no thawing.",
    pt: "Congelada, até um ano. Cozinhe diretamente do congelador: sem descongelar.",
  },
};
