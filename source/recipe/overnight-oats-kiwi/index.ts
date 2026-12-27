import type { Recipe } from "@sharadox/nutrition-web-library/recipe/type";

/**
 * Overnight Oats with Kiwi and Seeds: an Easy recipe for breakfast-after-training (1 serving, 5 minutes of work).
 *
 * @example
 * import { OVERNIGHT_OATS_KIWI_RECIPE } from "@sharadox/micael-pires-web-library/recipe/overnight-oats-kiwi";
 * OVERNIGHT_OATS_KIWI_RECIPE.minutes.active; // 5
 */
export const OVERNIGHT_OATS_KIWI_RECIPE: Recipe<"en" | "pt"> = {
  identifier: "overnight-oats-kiwi",
  title: {
    en: "Overnight Oats with Kiwi and Seeds",
    pt: "Papas de Aveia da Véspera com Kiwi e Sementes",
  },
  description: {
    en: "Thick oats soaked overnight in fortified soy drink with chia and ground flax, topped with two kiwis and pumpkin seeds: ready the moment you finish training.",
    pt: "Aveia grossa demolhada durante a noite em bebida de soja enriquecida com chia e linhaça moída, com dois kiwis e sementes de abóbora por cima: pronta no momento em que acaba de treinar.",
  },
  style: "easy",
  slots: ["breakfast-after-training"],
  picture: {
    kind: "drawing",
    source: "overnight-oats-kiwi",
    alternative: {
      en: "A drawing of a jar of overnight oats topped with kiwi slices.",
      pt: "Um desenho de um frasco de papas de aveia com rodelas de kiwi por cima.",
    },
  },
  servings: 1,
  minutes: { active: 5, waiting: 480 },
  ingredients: [
    { food: "oats", grams: 100, words: { en: "1 heaped cup", pt: "1 chávena bem cheia" } },
    { food: "soy-drink", grams: 300, words: { en: "A glass and a bit (300 ml)", pt: "Um copo e pouco (300 ml)" } },
    { food: "chia-seed", grams: 12, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    { food: "flax-seed", grams: 15, words: { en: "1½ tablespoons, ground", pt: "1½ colheres de sopa, moída" } },
    { food: "kiwi", grams: 150, words: { en: "2 kiwis, peeled and sliced", pt: "2 kiwis, descascados e às rodelas" } },
    { food: "pumpkin-seed", grams: 10, words: { en: "1 tablespoon", pt: "1 colher de sopa" } },
    { food: "iodized-salt", grams: 0.5, words: { en: "A small pinch", pt: "Uma pitada pequena" } },
  ],
  steps: [
    {
      en: "The evening before, stir the oats, chia, ground flax, salt and soy drink together in a jar or box.",
      pt: "Na véspera, misture a aveia, a chia, a linhaça moída, o sal e a bebida de soja num frasco ou caixa.",
    },
    {
      en: "Close it and leave it in the fridge overnight (at least 4 hours).",
      pt: "Feche e deixe no frigorífico durante a noite (pelo menos 4 horas).",
    },
    {
      en: "After training, stir, add a splash of soy drink if it is too thick, and top with the kiwi and pumpkin seeds.",
      pt: "Depois do treino, mexa, junte um pouco de bebida de soja se estiver muito espessa e cubra com o kiwi e as sementes de abóbora.",
    },
  ],
  why: {
    en: "The main recovery meal: carbohydrate to refill the muscles, about 35 g of protein, more than half the day's calcium, the day's ALA omega-3, and the kiwi's vitamin C right beside the oats' iron so more of it is absorbed.",
    pt: "A principal refeição de recuperação: hidratos de carbono para reabastecer os músculos, cerca de 35 g de proteína, mais de metade do cálcio do dia, o ómega-3 ALA do dia, e a vitamina C do kiwi mesmo ao lado do ferro da aveia, para que mais seja absorvido.",
  },
  tips: [
    {
      en: "Make three on Sunday and three on Wednesday; add the kiwi only when you eat it.",
      pt: "Faça três ao domingo e três à quarta-feira; junte o kiwi só quando comer.",
    },
    {
      en: "Cold is fine, but 90 seconds in the microwave makes a warm porridge on winter mornings.",
      pt: "Frias estão bem, mas 90 segundos no micro-ondas fazem papas quentes nas manhãs de inverno.",
    },
    {
      en: "Swap the kiwi for a mandarin or a handful of frozen berries: all three bring the vitamin C.",
      pt: "Troque o kiwi por uma tangerina ou uma mão-cheia de frutos vermelhos congelados: os três trazem a vitamina C.",
    },
  ],
  keepsDays: 3,
};
