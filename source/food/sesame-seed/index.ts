import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Sesame Seeds: in the usual shopping. Nutrients per 100 g dry, from USDA FoodData Central 170150.
 *
 * @example
 * import { SESAME_SEED_FOOD } from "@sharadox/micael-pires-web-library/food/sesame-seed";
 * SESAME_SEED_FOOD.per100Grams.proteinGrams; // 18
 */
export const SESAME_SEED_FOOD: Food<"en" | "pt"> = {
  identifier: "sesame-seed",
  title: {
    en: "Sesame Seeds",
    pt: "Sementes de Sésamo",
  },
  description: {
    en: "Small seeds with a toasty taste, best lightly toasted in a dry pan for two minutes. Whole sesame is rich in calcium and iron; ground (or as tahini) your body absorbs more of it.",
    pt: "Pequenas sementes com sabor a tostado, melhores tostadas levemente numa frigideira seca durante dois minutos. O sésamo inteiro é rico em cálcio e ferro; moído (ou em tahini) o corpo absorve mais.",
  },
  category: "seed",
  picture: {
    kind: "drawing",
    source: "sesame-seed",
    alternative: {
      en: "A drawing of small scattered sesame seeds.",
      pt: "Um desenho de pequenas sementes de sésamo espalhadas.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 573,
    proteinGrams: 18,
    carbohydrateGrams: 23,
    sugarGrams: 0.3,
    fiberGrams: 12,
    fatGrams: 50,
    saturatedFatGrams: 7,
    alphaLinolenicAcidGrams: 0.38,
    longChainOmega3Milligrams: 0,
    lysineGrams: 0.57,
    ironMilligrams: 15,
    zincMilligrams: 7.8,
    calciumMilligrams: 975,
    magnesiumMilligrams: 351,
    potassiumMilligrams: 468,
    sodiumMilligrams: 11,
    seleniumMicrograms: 34,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 97,
    vitaminAMicrograms: 0,
    vitaminEMilligrams: 0.25,
    vitaminKMicrograms: 0,
    riboflavinMilligrams: 0.25,
    cholineMilligrams: 26,
  },
  portion: { grams: 9, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
  why: {
    en: "Calcium, iron and zinc, and the flavor that replaces garlic in the Asian-style dishes.",
    pt: "Cálcio, ferro e zinco, e o sabor que substitui o alho nos pratos de estilo asiático.",
  },
  usual: true,
  source: "USDA FoodData Central 170150 (SR Legacy): Seeds, sesame seeds, whole, dried",
  storage: {
    en: "Closed jar, cool and dark: 6 months.",
    pt: "Frasco fechado, fresco e escuro: 6 meses.",
  },
};
