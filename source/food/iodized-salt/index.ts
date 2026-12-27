import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Iodized Salt: added by the plan. Nutrients per 100 g as sold, from USDA FoodData Central 173468.
 *
 * @example
 * import { IODIZED_SALT_FOOD } from "@sharadox/micael-pires-web-library/food/iodized-salt";
 * IODIZED_SALT_FOOD.per100Grams.proteinGrams; // 0
 */
export const IODIZED_SALT_FOOD: Food<"en" | "pt"> = {
  identifier: "iodized-salt",
  title: {
    en: "Iodized Salt",
    pt: "Sal Iodado",
  },
  description: {
    en: "Ordinary salt with iodine added. Without fish, dairy or seaweed, a vegan diet in Portugal has almost no iodine unless the salt is iodized. Use it for all your cooking, but no more than before: about one level teaspoon (5 g) is the whole day's salt, and that also brings the day's iodine.",
    pt: "Sal comum com iodo adicionado. Sem peixe, lacticínios ou algas, uma alimentação vegana em Portugal quase não tem iodo, a não ser que o sal seja iodado. Use-o em toda a cozinha, mas não mais do que antes: cerca de uma colher de chá rasa (5 g) é o sal do dia inteiro, e traz também o iodo do dia.",
  },
  category: "condiment",
  picture: {
    kind: "drawing",
    source: "iodized-salt",
    alternative: {
      en: "A drawing of a salt shaker.",
      pt: "Um desenho de um saleiro.",
    },
  },
  state: "as-sold",
  per100Grams: {
    energyKilocalories: 0,
    proteinGrams: 0,
    carbohydrateGrams: 0,
    sugarGrams: 0,
    fiberGrams: 0,
    fatGrams: 0,
    saturatedFatGrams: 0,
    alphaLinolenicAcidGrams: 0,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0,
    ironMilligrams: 0.33,
    zincMilligrams: 0.1,
    calciumMilligrams: 24,
    magnesiumMilligrams: 1,
    potassiumMilligrams: 8,
    sodiumMilligrams: 38758,
    iodineMicrograms: 3000,
    seleniumMicrograms: 0.1,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 0,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0,
    vitaminKMicrograms: 0,
    riboflavinMilligrams: 0,
    cholineMilligrams: 0,
  },
  portion: { grams: 1, words: { en: "A pinch (1 g)", pt: "Uma pitada (1 g)" } },
  why: {
    en: "Added by the plan: the simplest iodine source there is (the thyroid needs it), just by changing the salt you buy.",
    pt: "Acrescentado pelo plano: a fonte de iodo mais simples que há (a tiroide precisa dele), só mudando o sal que compra.",
  },
  usual: false,
  source:
    "USDA FoodData Central 173468 (SR Legacy): Salt, table; iodine counted at 30 mg per kilogram, the middle of the World Health Organization's 20–40 mg/kg for iodized salt (check your label)",
  storage: {
    en: "Closed and dry: iodine fades slowly in open, damp salt.",
    pt: "Fechado e seco: o iodo perde-se devagar em sal aberto e húmido.",
  },
};
