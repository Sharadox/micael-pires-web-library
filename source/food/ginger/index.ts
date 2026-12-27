import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Fresh Ginger: added by the plan. Nutrients per 100 g raw, from USDA FoodData Central 169231.
 *
 * @example
 * import { GINGER_FOOD } from "@sharadox/micael-pires-web-library/food/ginger";
 * GINGER_FOOD.per100Grams.proteinGrams; // 1.8
 */
export const GINGER_FOOD: Food<"en" | "pt"> = {
  identifier: "ginger",
  title: {
    en: "Fresh Ginger",
    pt: "Gengibre Fresco",
  },
  description: {
    en: "Root with a fresh, gentle heat. Grate it unpeeled (scrape the skin with a spoon if you like): it does the job of garlic in the dal and the tofu.",
    pt: "Raiz com um picante fresco e suave. Rale-a com casca (raspe a pele com uma colher, se quiser): faz o trabalho do alho no dal e no tofu.",
  },
  category: "condiment",
  picture: {
    kind: "drawing",
    source: "ginger",
    alternative: {
      en: "A drawing of a knobby ginger root.",
      pt: "Um desenho de uma raiz de gengibre com nós.",
    },
  },
  state: "raw",
  per100Grams: {
    energyKilocalories: 80,
    proteinGrams: 1.8,
    carbohydrateGrams: 18,
    sugarGrams: 1.7,
    fiberGrams: 2,
    fatGrams: 0.75,
    saturatedFatGrams: 0.2,
    alphaLinolenicAcidGrams: 0.03,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.06,
    ironMilligrams: 0.6,
    zincMilligrams: 0.34,
    calciumMilligrams: 16,
    magnesiumMilligrams: 43,
    potassiumMilligrams: 415,
    sodiumMilligrams: 13,
    seleniumMicrograms: 0.7,
    vitaminCMilligrams: 5,
    vitaminDMicrograms: 0,
    folateMicrograms: 11,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.26,
    vitaminKMicrograms: 0.1,
    riboflavinMilligrams: 0.03,
    cholineMilligrams: 29,
  },
  portion: { grams: 5, words: { en: "A thumb-tip, grated", pt: "A ponta de um polegar, ralado" } },
  why: {
    en: "Added by the plan: bright flavor without garlic, and it settles the stomach.",
    pt: "Acrescentado pelo plano: sabor vivo sem alho, e acalma o estômago.",
  },
  usual: false,
  source: "USDA FoodData Central 169231 (SR Legacy): Ginger root, raw",
  storage: {
    en: "Fridge for 3 weeks, or frozen whole: grate it straight from frozen.",
    pt: "Frigorífico 3 semanas, ou congelado inteiro: rale-o diretamente congelado.",
  },
};
