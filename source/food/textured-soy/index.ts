import type { Food } from "@sharadox/nutrition-web-library/food/type";

/**
 * Textured Soy: in the usual shopping. Nutrients per 100 g dry, from USDA FoodData Central 174275.
 *
 * @example
 * import { TEXTURED_SOY_FOOD } from "@sharadox/micael-pires-web-library/food/textured-soy";
 * TEXTURED_SOY_FOOD.per100Grams.proteinGrams; // 51
 */
export const TEXTURED_SOY_FOOD: Food<"en" | "pt"> = {
  identifier: "textured-soy",
  title: {
    en: "Textured Soy",
    pt: "Soja Texturizada",
  },
  description: {
    en: "Dry, defatted soy flour pressed into flakes or chunks. Soaked for 10 minutes in hot water it triples in weight and takes any flavor you give it: the plant world's minced meat.",
    pt: "Farinha de soja desengordurada, prensada em flocos ou pedaços. Demolhada 10 minutos em água quente, triplica de peso e fica com o sabor que lhe der: a carne picada do mundo vegetal.",
  },
  category: "soy",
  picture: {
    kind: "drawing",
    source: "textured-soy",
    alternative: {
      en: "A drawing of a heap of textured soy chunks.",
      pt: "Um desenho de um monte de pedaços de soja texturizada.",
    },
  },
  state: "dry",
  per100Grams: {
    energyKilocalories: 327,
    proteinGrams: 51,
    carbohydrateGrams: 34,
    sugarGrams: 16,
    fiberGrams: 18,
    fatGrams: 1.2,
    saturatedFatGrams: 0.14,
    alphaLinolenicAcidGrams: 0.06,
    longChainOmega3Milligrams: 0,
    lysineGrams: 3.1,
    ironMilligrams: 9.2,
    zincMilligrams: 2.5,
    calciumMilligrams: 241,
    magnesiumMilligrams: 290,
    potassiumMilligrams: 2384,
    sodiumMilligrams: 20,
    seleniumMicrograms: 1.7,
    vitaminCMilligrams: 0,
    vitaminDMicrograms: 0,
    folateMicrograms: 305,
    vitaminAMicrograms: 2,
    vitaminEMilligrams: 0.12,
    vitaminKMicrograms: 4.1,
    riboflavinMilligrams: 0.25,
    cholineMilligrams: 11,
  },
  portion: {
    grams: 40,
    words: {
      en: "Half a cup, dry (about 120 g once soaked)",
      pt: "Meia chávena, seca (cerca de 120 g depois de demolhada)",
    },
  },
  why: {
    en: "The most protein per euro and per gram in the shopping, rich in lysine and iron, and it keeps for months.",
    pt: "A maior quantidade de proteína por euro e por grama nas compras, rica em lisina e ferro, e dura meses.",
  },
  usual: true,
  source:
    "USDA FoodData Central 174275 (SR Legacy): Soy flour, defatted, the flour textured soy is extruded from; labels of dry textured soy match it (about 50 g of protein per 100 g)",
  storage: {
    en: "Dry, in a closed jar, for months. Soaked and cooked, 3 days in the fridge.",
    pt: "Seca, num frasco fechado, durante meses. Demolhada e cozinhada, 3 dias no frigorífico.",
  },
};
