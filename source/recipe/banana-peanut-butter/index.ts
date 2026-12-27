import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Banana with Peanut Butter and Sesame: an Easy recipe for morning-snack, afternoon-snack (1 serving, 2 minutes of work).
 *
 * @example
 * import { BANANA_PEANUT_BUTTER_RECIPE } from "@sharadox/micael-pires-web-library/recipe/banana-peanut-butter";
 * BANANA_PEANUT_BUTTER_RECIPE.minutes.active; // 2
 */
export const BANANA_PEANUT_BUTTER_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "banana-peanut-butter",
  title: {
    en: "Banana with Peanut Butter and Sesame",
    pt: "Banana com Manteiga de Amendoim e Sésamo",
  },
  description: {
    en: "A banana sliced lengthwise, spread with peanut butter and sprinkled with sesame, with a glass of soy drink: no bread needed.",
    pt: "Uma banana cortada ao comprido, barrada com manteiga de amendoim e polvilhada com sésamo, com um copo de bebida de soja: sem pão.",
  },
  style: "easy",
  slots: ["morning-snack", "afternoon-snack"],
  picture: {
    kind: "drawing",
    source: "banana-peanut-butter",
    alternative: {
      en: "A drawing of a banana cut lengthwise, spread with peanut butter, beside a glass.",
      pt: "Um desenho de uma banana cortada ao comprido, barrada com manteiga de amendoim, ao lado de um copo.",
    },
  },
  servings: 1,
  minutes: { active: 2, waiting: 0 },
  ingredients: [
    { food: "banana", grams: 120, words: { en: "1 banana", pt: "1 banana" } },
    { food: "peanut-butter", grams: 24, words: { en: "1½ tablespoons", pt: "1½ colheres de sopa" } },
    { food: "sesame-seed", grams: 5, words: { en: "1 teaspoon", pt: "1 colher de chá" } },
    { food: "soy-drink", grams: 250, words: { en: "1 glass (250 ml)", pt: "1 copo (250 ml)" } },
  ],
  steps: [
    {
      en: "Peel the banana and cut it in half lengthwise.",
      pt: "Descasque a banana e corte-a ao meio ao comprido.",
    },
    {
      en: "Spread the peanut butter on the cut sides and sprinkle the sesame over.",
      pt: "Barre a manteiga de amendoim nas faces cortadas e polvilhe com o sésamo.",
    },
    {
      en: "Eat it with the glass of soy drink. At work: take the peanut butter in a small jar and the soy drink in a 250 ml carton.",
      pt: "Coma com o copo de bebida de soja. No trabalho: leve a manteiga de amendoim num frasquinho e a bebida de soja num pacote de 250 ml.",
    },
  ],
  why: {
    en: "Energy, about 15 g of protein, lysine from the peanuts and a quarter of the day's calcium from the soy drink, in two minutes.",
    pt: "Energia, cerca de 15 g de proteína, lisina do amendoim e um quarto do cálcio do dia da bebida de soja, em dois minutos.",
  },
  tips: [
    {
      en: "A pinch of cinnamon or cacao powder on top makes it taste like dessert.",
      pt: "Uma pitada de canela ou de cacau em pó por cima sabe a sobremesa.",
    },
    {
      en: "Small 200–250 ml cartons of fortified soy drink keep in a bag all day without a fridge.",
      pt: "Os pacotes pequenos de 200–250 ml de bebida de soja enriquecida aguentam o dia inteiro na mala sem frigorífico.",
    },
  ],
};
