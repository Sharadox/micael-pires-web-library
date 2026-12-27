import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Lemon Hummus with Pepper Sticks: a Special recipe for morning-snack, afternoon-snack (4 servings, 20 minutes of work).
 *
 * @example
 * import { HUMMUS_VEGETABLE_STICKS_RECIPE } from "@sharadox/micael-pires-web-library/recipe/hummus-vegetable-sticks";
 * HUMMUS_VEGETABLE_STICKS_RECIPE.minutes.active; // 20
 */
export const HUMMUS_VEGETABLE_STICKS_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "hummus-vegetable-sticks",
  title: {
    en: "Lemon Hummus with Pepper Sticks",
    pt: "Húmus de Limão com Palitos de Pimento",
  },
  description: {
    en: "Creamy hummus made with chickpeas, tahini, lemon, cumin and olive oil, bright with lemon peel instead of the usual sharp flavor, with crunchy red pepper sticks to dip.",
    pt: "Húmus cremoso de grão-de-bico, tahini, limão, cominhos e azeite, fresco com raspa de limão em vez do habitual sabor forte, com palitos estaladiços de pimento vermelho para molhar.",
  },
  style: "special",
  slots: ["morning-snack", "afternoon-snack"],
  picture: {
    kind: "drawing",
    source: "hummus-vegetable-sticks",
    alternative: {
      en: "A drawing of a bowl of hummus with pepper sticks standing in it.",
      pt: "Um desenho de uma taça de húmus com palitos de pimento espetados.",
    },
  },
  servings: 4,
  minutes: { active: 20, waiting: 0 },
  ingredients: [
    {
      food: "chickpeas",
      grams: 480,
      words: { en: "2 cans, drained and rinsed", pt: "2 latas, escorridas e passadas por água" },
    },
    { food: "tahini", grams: 60, words: { en: "4 tablespoons", pt: "4 colheres de sopa" } },
    {
      food: "lemon",
      grams: 60,
      words: { en: "Juice of 2 lemons, plus the grated peel of one", pt: "Sumo de 2 limões, mais a raspa de um" },
    },
    { food: "olive-oil", grams: 30, words: { en: "2 tablespoons", pt: "2 colheres de sopa" } },
    { food: "cumin", grams: 4, words: { en: "2 teaspoons", pt: "2 colheres de chá" } },
    { food: "iodized-salt", grams: 3, words: { en: "Half a teaspoon", pt: "Meia colher de chá" } },
    {
      food: "red-pepper",
      grams: 400,
      words: { en: "3 red peppers, in sticks", pt: "3 pimentos vermelhos, em palitos" },
    },
  ],
  steps: [
    {
      en: "Blend the tahini and lemon juice for 1 minute until pale and thick.",
      pt: "Bata o tahini com o sumo de limão durante 1 minuto até ficar claro e espesso.",
    },
    {
      en: "Add the chickpeas, cumin, salt, lemon peel and 4–6 tablespoons of ice-cold water; blend 3–4 minutes, scraping down, until silky.",
      pt: "Junte o grão, os cominhos, o sal, a raspa de limão e 4–6 colheres de sopa de água gelada; bata 3–4 minutos, raspando as paredes, até ficar sedoso.",
    },
    {
      en: "Spoon it into a box, make a well and pour the olive oil in.",
      pt: "Passe para uma caixa, faça uma cova e deite o azeite lá dentro.",
    },
    {
      en: "Cut the peppers in sticks and keep them in a separate box; take a quarter of each to work.",
      pt: "Corte os pimentos em palitos e guarde-os noutra caixa; leve um quarto de cada para o trabalho.",
    },
  ],
  why: {
    en: "Protein and lysine from chickpeas, calcium and iron from tahini, and the pepper's vitamin C in the same bite, which makes that iron much easier to absorb.",
    pt: "Proteína e lisina do grão, cálcio e ferro do tahini, e a vitamina C do pimento na mesma dentada, o que torna esse ferro muito mais fácil de absorver.",
  },
  tips: [
    {
      en: "Ice-cold water and a long blend are what make it smooth: don't skip them.",
      pt: "A água gelada e bater bastante tempo é o que o torna liso: não salte esses passos.",
    },
    {
      en: "Smoked paprika on top, or a handful of spinach blended in, are good changes.",
      pt: "Pimentão-doce fumado por cima, ou uma mão-cheia de espinafres batidos lá dentro, são boas variações.",
    },
  ],
  keepsDays: 4,
};
