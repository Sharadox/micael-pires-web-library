import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Sweet Potato: added by the plan. Nutrients per 100 g cooked, from USDA FoodData Central 168483.
 *
 * @example
 * import { SWEET_POTATO_FOOD } from "@sharadox/micael-pires-web-library/food/sweet-potato";
 * SWEET_POTATO_FOOD.per100Grams.proteinGrams; // 2
 */
export const SWEET_POTATO_FOOD: Food<"en" | "pt"> = {
  identifier: "sweet-potato",
  title: {
    en: "Sweet Potato",
    pt: "Batata-Doce",
  },
  description: {
    en: "Orange sweet potato, baked or steamed: sweet, filling and full of vitamin A. Portugal grows it (Aljezur's is famous).",
    pt: "Batata-doce de polpa laranja, assada ou ao vapor: doce, saciante e cheia de vitamina A. Portugal produz (a de Aljezur é famosa).",
  },
  category: "vegetable",
  picture: {
    kind: "drawing",
    source: "sweet-potato",
    alternative: {
      en: "A drawing of a long sweet potato.",
      pt: "Um desenho de uma batata-doce comprida.",
    },
  },
  state: "cooked",
  per100Grams: {
    energyKilocalories: 90,
    proteinGrams: 2,
    carbohydrateGrams: 21,
    sugarGrams: 6.5,
    fiberGrams: 3.3,
    fatGrams: 0.15,
    saturatedFatGrams: 0.05,
    alphaLinolenicAcidGrams: 0.01,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.08,
    ironMilligrams: 0.69,
    zincMilligrams: 0.32,
    calciumMilligrams: 38,
    magnesiumMilligrams: 27,
    potassiumMilligrams: 475,
    sodiumMilligrams: 36,
    seleniumMicrograms: 0.2,
    vitaminCMilligrams: 20,
    vitaminDMicrograms: 0,
    folateMicrograms: 6,
    vitaminAMicrograms: 961,
    vitaminEMilligrams: 0.71,
    vitaminKMicrograms: 2.3,
    riboflavinMilligrams: 0.11,
    cholineMilligrams: 13,
  },
  portion: { grams: 150, words: { en: "1 medium, baked", pt: "1 média, assada" } },
  why: {
    en: "Added by the plan: cheap energy and the day's vitamin A, as a change from rice and pasta.",
    pt: "Acrescentada pelo plano: energia barata e a vitamina A do dia, para variar do arroz e da massa.",
  },
  usual: false,
  source: "USDA FoodData Central 168483 (SR Legacy): Sweet potato, cooked, baked in skin, flesh, without salt",
  storage: {
    en: "Raw, in a cool dark place (not the fridge): 3 weeks. Cooked, 4 days in the fridge.",
    pt: "Crua, num sítio fresco e escuro (não no frigorífico): 3 semanas. Cozinhada, 4 dias no frigorífico.",
  },
};
