import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Potatoes: added by the plan. Nutrients per 100 g cooked, from USDA FoodData Central 170438.
 *
 * @example
 * import { POTATO_FOOD } from "@sharadox/micael-pires-web-library/food/potato";
 * POTATO_FOOD.per100Grams.proteinGrams; // 1.9
 */
export const POTATO_FOOD: Food<"en" | "pt"> = {
  identifier: "potato",
  title: {
    en: "Potatoes",
    pt: "Batatas",
  },
  description: {
    en: "Boiled or roasted potatoes, best with their skin. Cheaper than any grain and more potassium than a banana.",
    pt: "Batatas cozidas ou assadas, de preferência com pele. Mais baratas do que qualquer cereal e com mais potássio do que uma banana.",
  },
  category: "vegetable",
  picture: {
    kind: "drawing",
    source: "potato",
    alternative: {
      en: "A drawing of a potato with its eyes.",
      pt: "Um desenho de uma batata com os seus olhos.",
    },
  },
  state: "cooked",
  per100Grams: {
    energyKilocalories: 87,
    proteinGrams: 1.9,
    carbohydrateGrams: 20,
    sugarGrams: 0.91,
    fiberGrams: 1.8,
    fatGrams: 0.1,
    saturatedFatGrams: 0.03,
    alphaLinolenicAcidGrams: 0.01,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.11,
    ironMilligrams: 0.31,
    zincMilligrams: 0.3,
    calciumMilligrams: 5,
    magnesiumMilligrams: 22,
    potassiumMilligrams: 379,
    sodiumMilligrams: 4,
    seleniumMicrograms: 0.3,
    vitaminCMilligrams: 13,
    vitaminDMicrograms: 0,
    folateMicrograms: 10,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.01,
    vitaminKMicrograms: 2.2,
    riboflavinMilligrams: 0.02,
    cholineMilligrams: 14,
  },
  portion: { grams: 150, words: { en: "1 medium, boiled", pt: "1 média, cozida" } },
  why: {
    en: "Added by the plan: cheap energy, potassium and vitamin C for the stew and the tofu scramble.",
    pt: "Acrescentadas pelo plano: energia barata, potássio e vitamina C para o guisado e o tofu mexido.",
  },
  usual: false,
  source: "USDA FoodData Central 170438 (SR Legacy): Potatoes, boiled, cooked in skin, flesh, without salt",
  storage: {
    en: "Cool, dark and dry (not the fridge), away from onions: a month.",
    pt: "Em local fresco, escuro e seco (não no frigorífico), longe das cebolas: um mês.",
  },
};
