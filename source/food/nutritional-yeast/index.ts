import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Nutritional Yeast Flakes: added by the plan. Nutrients per 100 g dry, from USDA FoodData Central 175043.
 *
 * @example
 * import { NUTRITIONAL_YEAST_FOOD } from "@sharadox/micael-pires-web-library/food/nutritional-yeast";
 * NUTRITIONAL_YEAST_FOOD.per100Grams.proteinGrams; // 40
 */
export const NUTRITIONAL_YEAST_FOOD: Food<"en" | "pt"> = {
  identifier: "nutritional-yeast",
  title: {
    en: "Nutritional Yeast Flakes",
    pt: "Levedura Nutricional em Flocos",
  },
  description: {
    en: "Deactivated yeast in golden flakes, with a cheesy, savory taste: sprinkled on pasta, scrambled tofu or soup it gives the depth that garlic and cheese usually give. Most are fortified with B vitamins (often B12 too: your prescription already covers B12).",
    pt: "Levedura inativa em flocos dourados, com sabor salgado a queijo: polvilhada na massa, no tofu mexido ou na sopa dá a profundidade que o alho e o queijo costumam dar. A maioria é enriquecida com vitaminas B (muitas vezes também B12: a sua receita já cobre a B12).",
  },
  category: "condiment",
  picture: {
    kind: "drawing",
    source: "nutritional-yeast",
    alternative: {
      en: "A drawing of a jar of golden yeast flakes.",
      pt: "Um desenho de um frasco de flocos de levedura dourados.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 325,
    proteinGrams: 40,
    carbohydrateGrams: 41,
    sugarGrams: 0,
    fiberGrams: 27,
    fatGrams: 7.6,
    saturatedFatGrams: 1,
    alphaLinolenicAcidGrams: 0,
    longChainOmega3Milligrams: 0,
    lysineGrams: 3.3,
    ironMilligrams: 2.2,
    zincMilligrams: 7.9,
    calciumMilligrams: 30,
    magnesiumMilligrams: 54,
    potassiumMilligrams: 955,
    sodiumMilligrams: 51,
    seleniumMicrograms: 7.9,
    vitaminCMilligrams: 0.3,
    vitaminDMicrograms: 0,
    folateMicrograms: 2340,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0,
    vitaminKMicrograms: 0.4,
    riboflavinMilligrams: 4,
    cholineMilligrams: 32,
  },
  portion: { grams: 5, words: { en: "1 heaped tablespoon", pt: "1 colher de sopa cheia" } },
  why: {
    en: "Added by the plan: flavor without garlic or onion, with protein, zinc, folate and riboflavin.",
    pt: "Acrescentada pelo plano: sabor sem alho nem cebola, com proteína, zinco, folato e riboflavina.",
  },
  usual: false,
  source:
    "USDA FoodData Central 175043 (SR Legacy): Leavening agents, yeast, baker's, active dry (the same Saccharomyces yeast nutritional yeast is made of, before it is deactivated); fortification differs by brand and is not counted",
  storage: {
    en: "Closed jar, dry and dark: a year.",
    pt: "Frasco fechado, seco e escuro: um ano.",
  },
};
