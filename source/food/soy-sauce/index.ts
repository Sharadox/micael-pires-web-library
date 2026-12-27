import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Soy Sauce or Tamari: added by the plan. Nutrients per 100 g as sold, from USDA FoodData Central 174278.
 *
 * @example
 * import { SOY_SAUCE_FOOD } from "@sharadox/micael-pires-web-library/food/soy-sauce";
 * SOY_SAUCE_FOOD.per100Grams.proteinGrams; // 11
 */
export const SOY_SAUCE_FOOD: Food<"en" | "pt"> = {
  identifier: "soy-sauce",
  title: {
    en: "Soy Sauce or Tamari",
    pt: "Molho de Soja ou Tamari",
  },
  description: {
    en: "Fermented soy sauce: the quickest umami (savory depth) there is. Tamari is the wheat-free kind. It is very salty: one tablespoon holds about a third of the day's salt, so use it instead of salt, not on top of it.",
    pt: "Molho de soja fermentado: o umami (sabor profundo) mais rápido que há. O tamari é o que não leva trigo. É muito salgado: uma colher de sopa tem cerca de um terço do sal do dia, por isso use-o em vez de sal, não além dele.",
  },
  category: "condiment",
  picture: {
    kind: "drawing",
    source: "soy-sauce",
    alternative: {
      en: "A drawing of a soy sauce bottle with a drop.",
      pt: "Um desenho de uma garrafa de molho de soja com uma gota.",
    },
  },
  state: "as-sold",
  per100Grams: {
    energyKilocalories: 60,
    proteinGrams: 11,
    carbohydrateGrams: 5.6,
    sugarGrams: 1.7,
    fiberGrams: 0.8,
    fatGrams: 0.1,
    saturatedFatGrams: 0.01,
    alphaLinolenicAcidGrams: 0.01,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.73,
    ironMilligrams: 2.4,
    zincMilligrams: 0.43,
    calciumMilligrams: 20,
    magnesiumMilligrams: 40,
    potassiumMilligrams: 212,
    sodiumMilligrams: 5586,
    seleniumMicrograms: 0.8,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 18,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0,
    vitaminKMicrograms: 0,
    riboflavinMilligrams: 0.15,
    cholineMilligrams: 38,
  },
  portion: { grams: 15, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
  why: {
    en: "Added by the plan: savory flavor without onion or garlic in the soy and tofu dishes.",
    pt: "Acrescentado pelo plano: sabor salgado e profundo sem cebola nem alho nos pratos de soja e tofu.",
  },
  usual: false,
  source: "USDA FoodData Central 174278 (SR Legacy): Soy sauce made from soy (tamari)",
  storage: {
    en: "Fridge once opened: months.",
    pt: "Frigorífico depois de aberto: meses.",
  },
};
