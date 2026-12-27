import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Firm Tofu: in the usual shopping. Nutrients per 100 g raw, from USDA FoodData Central 172475.
 *
 * @example
 * import { FIRM_TOFU_FOOD } from "@sharadox/micael-pires-web-library/food/firm-tofu";
 * FIRM_TOFU_FOOD.per100Grams.proteinGrams; // 17
 */
export const FIRM_TOFU_FOOD: Food<"en" | "pt"> = {
  identifier: "firm-tofu",
  title: {
    en: "Firm Tofu",
    pt: "Tofu Firme",
  },
  description: {
    en: "Soy milk curdled and pressed into a block: mild, firm and ready to eat. Labels vary (12–17 g of protein per 100 g); the firmer, the more protein. Look for calcium sulfate (E509) among the ingredients: calcium-set tofu is one of the best calcium sources of a vegan day.",
    pt: "Leite de soja coalhado e prensado num bloco: suave, firme e pronto a comer. Os rótulos variam (12–17 g de proteína por 100 g); quanto mais firme, mais proteína. Procure sulfato de cálcio (E509) nos ingredientes: o tofu coalhado com cálcio é uma das melhores fontes de cálcio de um dia vegano.",
  },
  category: "soy",
  picture: {
    kind: "drawing",
    source: "firm-tofu",
    alternative: {
      en: "A drawing of a block of tofu cut into cubes.",
      pt: "Um desenho de um bloco de tofu cortado em cubos.",
    },
  },
  state: "raw",
  per100Grams: {
    energyKilocalories: 144,
    proteinGrams: 17,
    carbohydrateGrams: 2.8,
    fiberGrams: 2.3,
    fatGrams: 8.7,
    saturatedFatGrams: 1.3,
    alphaLinolenicAcidGrams: 0.58,
    lysineGrams: 0.88,
    ironMilligrams: 2.7,
    zincMilligrams: 1.6,
    calciumMilligrams: 350,
    magnesiumMilligrams: 58,
    potassiumMilligrams: 237,
    sodiumMilligrams: 14,
    seleniumMicrograms: 17,
    vitaminCMilligrams: 0.2,
    vitaminDMicrograms: 0,
    folateMicrograms: 29,
    riboflavinMilligrams: 0.1,
  },
  portion: { grams: 150, words: { en: "Half a 300 g block", pt: "Meio bloco de 300 g" } },
  why: {
    en: "Complete protein with plenty of lysine, plus calcium and iron, in a food that needs no cooking.",
    pt: "Proteína completa com bastante lisina, mais cálcio e ferro, num alimento que não precisa de ser cozinhado.",
  },
  usual: true,
  source:
    "USDA FoodData Central 172475 (SR Legacy): Tofu, raw, firm, prepared with calcium sulfate; calcium counted at 350 mg, typical of European calcium-set labels (USDA's block lists 683 mg)",
  storage: {
    en: "Once opened, keep it covered in water in the fridge and change the water daily: it lasts 3–4 days.",
    pt: "Depois de aberto, guarde-o coberto de água no frigorífico e mude a água todos os dias: dura 3–4 dias.",
  },
};
