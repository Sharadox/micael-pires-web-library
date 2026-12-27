import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Frozen Berries: added by the plan. Nutrients per 100 g frozen, from USDA FoodData Central 168173.
 *
 * @example
 * import { FROZEN_BERRIES_FOOD } from "@sharadox/micael-pires-web-library/food/frozen-berries";
 * FROZEN_BERRIES_FOOD.per100Grams.proteinGrams; // 0.43
 */
export const FROZEN_BERRIES_FOOD: Food<"en" | "pt"> = {
  identifier: "frozen-berries",
  title: {
    en: "Frozen Berries",
    pt: "Frutos Vermelhos Congelados",
  },
  description: {
    en: "Strawberries, raspberries or a forest-fruit mix, frozen without sugar: cheap all year, ready for smoothies and chia pudding. Strawberries bring the most vitamin C.",
    pt: "Morangos, framboesas ou uma mistura de frutos silvestres, congelados sem açúcar: baratos todo o ano, prontos para batidos e pudim de chia. Os morangos trazem mais vitamina C.",
  },
  category: "fruit",
  picture: {
    kind: "drawing",
    source: "frozen-berries",
    alternative: {
      en: "A drawing of a strawberry with a small snowflake.",
      pt: "Um desenho de um morango com um pequeno floco de neve.",
    },
  },
  state: "frozen",
  per100Grams: {
    energyKilocalories: 35,
    proteinGrams: 0.43,
    carbohydrateGrams: 9.1,
    sugarGrams: 4.6,
    fiberGrams: 2.1,
    fatGrams: 0.11,
    saturatedFatGrams: 0.01,
    alphaLinolenicAcidGrams: 0.02,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.02,
    ironMilligrams: 0.75,
    zincMilligrams: 0.13,
    calciumMilligrams: 16,
    magnesiumMilligrams: 11,
    potassiumMilligrams: 148,
    sodiumMilligrams: 2,
    seleniumMicrograms: 0.7,
    vitaminCMilligrams: 41,
    vitaminDMicrograms: 0,
    folateMicrograms: 17,
    vitaminAMicrograms: 2,
    vitaminEMilligrams: 0.29,
    vitaminKMicrograms: 2.2,
    riboflavinMilligrams: 0.04,
    cholineMilligrams: 5.7,
  },
  portion: { grams: 80, words: { en: "A handful", pt: "Uma mão-cheia" } },
  why: {
    en: "Added by the plan: vitamin C and color in the snacks, beside the kiwi and mandarin you already buy (they do the same job: berries are for variety).",
    pt: "Acrescentados pelo plano: vitamina C e cor nos lanches, ao lado do kiwi e da tangerina que já compra (fazem o mesmo trabalho: os frutos vermelhos são para variar).",
  },
  usual: false,
  source:
    "USDA FoodData Central 168173 (SR Legacy): Strawberries, frozen, unsweetened (counted as strawberries, the richest in vitamin C of the usual frozen berries)",
  storage: {
    en: "Frozen, up to a year.",
    pt: "Congelados, até um ano.",
  },
};
