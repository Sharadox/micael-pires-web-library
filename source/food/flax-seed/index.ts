import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Flax Seeds (Ground): in the usual shopping. Nutrients per 100 g dry, from USDA FoodData Central 169414.
 *
 * @example
 * import { FLAX_SEED_FOOD } from "@sharadox/micael-pires-web-library/food/flax-seed";
 * FLAX_SEED_FOOD.per100Grams.proteinGrams; // 18
 */
export const FLAX_SEED_FOOD: Food<"en" | "pt"> = {
  identifier: "flax-seed",
  title: {
    en: "Flax Seeds (Ground)",
    pt: "Sementes de Linhaça (Moídas)",
  },
  description: {
    en: "Small brown seeds, the richest plant source of the omega-3 ALA. Eat them ground: whole flax seeds pass through the gut undigested, so their omega-3 is lost. Grind a week's worth in a coffee or spice grinder.",
    pt: "Pequenas sementes castanhas, a fonte vegetal mais rica do ómega-3 ALA. Coma-as moídas: as sementes inteiras atravessam o intestino sem serem digeridas e o ómega-3 perde-se. Moa a quantidade de uma semana num moinho de café ou de especiarias.",
  },
  category: "seed",
  picture: {
    kind: "drawing",
    source: "flax-seed",
    alternative: {
      en: "A drawing of glossy teardrop flax seeds.",
      pt: "Um desenho de sementes de linhaça brilhantes em forma de gota.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 534,
    proteinGrams: 18,
    carbohydrateGrams: 29,
    sugarGrams: 1.6,
    fiberGrams: 27,
    fatGrams: 42,
    saturatedFatGrams: 3.7,
    alphaLinolenicAcidGrams: 23,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.86,
    ironMilligrams: 5.7,
    zincMilligrams: 4.3,
    calciumMilligrams: 255,
    magnesiumMilligrams: 392,
    potassiumMilligrams: 813,
    sodiumMilligrams: 30,
    seleniumMicrograms: 25,
    vitaminCMilligrams: 0.6,
    vitaminDMicrograms: 0,
    folateMicrograms: 87,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.31,
    vitaminKMicrograms: 4.3,
    riboflavinMilligrams: 0.16,
    cholineMilligrams: 79,
  },
  portion: { grams: 10, words: { en: "1 tablespoon, ground", pt: "1 colher de sopa, moída" } },
  why: {
    en: "One tablespoon ground covers the day's ALA, with fiber and magnesium.",
    pt: "Uma colher de sopa moída cobre o ALA do dia, com fibra e magnésio.",
  },
  usual: true,
  source: "USDA FoodData Central 169414 (SR Legacy): Seeds, flaxseed",
  storage: {
    en: "Whole, in a dark cupboard for a year. Ground, in a closed jar in the fridge for up to a week (its oil goes stale).",
    pt: "Inteiras, num armário escuro durante um ano. Moídas, num frasco fechado no frigorífico até uma semana (o óleo ganha ranço).",
  },
};
