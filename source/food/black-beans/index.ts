import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Canned Black Beans: in the usual shopping. Nutrients per 100 g drained, from USDA FoodData Central 173735.
 *
 * @example
 * import { BLACK_BEANS_FOOD } from "@sharadox/micael-pires-web-library/food/black-beans";
 * BLACK_BEANS_FOOD.per100Grams.proteinGrams; // 8.9
 */
export const BLACK_BEANS_FOOD: Food<"en" | "pt"> = {
  identifier: "black-beans",
  title: {
    en: "Canned Black Beans",
    pt: "Feijão Preto em Lata",
  },
  description: {
    en: "Black beans already cooked: drain them in a sieve and rinse under the tap for 10 seconds. Rinsing takes away the starchy liquid and some of the salt (canned beans carry about 0.5–1 g of salt per 100 g: check the label), and makes them easier on the gut.",
    pt: "Feijão preto já cozido: escorra-o num passador e passe-o por água da torneira 10 segundos. Passar por água tira o líquido espesso e parte do sal (o feijão em lata traz cerca de 0,5–1 g de sal por 100 g: veja o rótulo) e torna-o mais fácil de digerir.",
  },
  category: "legume",
  picture: {
    kind: "drawing",
    source: "black-beans",
    alternative: {
      en: "A drawing of an open can with black beans in front of it.",
      pt: "Um desenho de uma lata aberta com feijão preto à frente.",
    },
  },
  state: "drained",
  per100Grams: {
    energyKilocalories: 132,
    proteinGrams: 8.9,
    carbohydrateGrams: 24,
    sugarGrams: 0.32,
    fiberGrams: 8.7,
    fatGrams: 0.54,
    saturatedFatGrams: 0.14,
    alphaLinolenicAcidGrams: 0.1,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.61,
    ironMilligrams: 2.1,
    zincMilligrams: 1.1,
    calciumMilligrams: 27,
    magnesiumMilligrams: 70,
    potassiumMilligrams: 355,
    sodiumMilligrams: 300,
    seleniumMicrograms: 1.2,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 149,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.87,
    vitaminKMicrograms: 3.3,
    riboflavinMilligrams: 0.06,
    cholineMilligrams: 33,
  },
  portion: { grams: 120, words: { en: "Half a can, drained", pt: "Meia lata, escorrida" } },
  why: {
    en: "Protein, lysine, iron, folate and a lot of fiber, ready in the time it takes to open a can.",
    pt: "Proteína, lisina, ferro, folato e muita fibra, prontos no tempo de abrir uma lata.",
  },
  usual: true,
  source:
    "USDA FoodData Central 173735 (SR Legacy): Beans, black, mature seeds, cooked, boiled (drained canned beans are the same cooked beans); sodium 300 mg from 175188 (canned), less a little for rinsing",
  storage: {
    en: "Once opened, move them to a closed box in the fridge: 3 days.",
    pt: "Depois de aberta, passe-o para uma caixa fechada no frigorífico: 3 dias.",
  },
};
