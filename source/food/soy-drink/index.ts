import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Fortified Soy Drink: added by the plan. Nutrients per 100 g as sold, from USDA FoodData Central 173768.
 *
 * @example
 * import { SOY_DRINK_FOOD } from "@sharadox/micael-pires-web-library/food/soy-drink";
 * SOY_DRINK_FOOD.per100Grams.proteinGrams; // 2.6
 */
export const SOY_DRINK_FOOD: Food<"en" | "pt"> = {
  identifier: "soy-drink",
  title: {
    en: "Fortified Soy Drink",
    pt: "Bebida de Soja Enriquecida",
  },
  description: {
    en: 'Soy drink with no sugar added and with calcium (and usually vitamin D) added. Read the label: "sem açúcar" (no sugar) and "cálcio" (calcium, about 120 mg per 100 ml). Organic ones are often not fortified.',
    pt: 'Bebida de soja sem açúcar adicionado e com cálcio (e normalmente vitamina D) adicionado. Leia o rótulo: "sem açúcar" e "cálcio" (cerca de 120 mg por 100 ml). As biológicas muitas vezes não são enriquecidas.',
  },
  category: "drink",
  picture: {
    kind: "drawing",
    source: "soy-drink",
    alternative: {
      en: "A drawing of a carton of soy drink beside a soybean pod.",
      pt: "Um desenho de um pacote de bebida de soja ao lado de uma vagem de soja.",
    },
  },
  state: "as-sold",
  per100Grams: {
    energyKilocalories: 34,
    proteinGrams: 2.6,
    carbohydrateGrams: 3.9,
    sugarGrams: 0.41,
    fiberGrams: 0.6,
    fatGrams: 0.85,
    saturatedFatGrams: 0.08,
    ironMilligrams: 0.46,
    zincMilligrams: 0.1,
    calciumMilligrams: 123,
    magnesiumMilligrams: 13,
    potassiumMilligrams: 117,
    sodiumMilligrams: 63,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 1,
    folateMicrograms: 7,
    riboflavinMilligrams: 0.17,
  },
  portion: { grams: 250, words: { en: "1 glass (250 ml)", pt: "1 copo (250 ml)" } },
  why: {
    en: "Added by the plan: the simplest way to reach the day's calcium as a vegan, with a little vitamin D and protein.",
    pt: "Acrescentada pelo plano: a forma mais simples de chegar ao cálcio do dia sendo vegano, com um pouco de vitamina D e proteína.",
  },
  usual: false,
  source:
    "USDA FoodData Central 173768 (SR Legacy): Soymilk, original, unsweetened, with added calcium, vitamins A and D (European fortified unsweetened soy drinks carry the same 120 mg of calcium per 100 ml)",
  storage: {
    en: "Closed, in the cupboard; once opened, 5 days in the fridge. Shake before pouring: the calcium settles.",
    pt: "Fechada, na despensa; depois de aberta, 5 dias no frigorífico. Agite antes de servir: o cálcio deposita-se.",
  },
};
