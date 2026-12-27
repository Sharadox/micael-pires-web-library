import type { MealPlan } from "@sharadox/nutrition-web-library/meal-plan/type";

/**
 * The day's eating, fitted to waking at 04:00, training at 05:00, working from 14:00 to 18:00 and sleeping at 20:00:
 * six meals, each with Easy choices (the first is the default) and Special ones, and the daily habits.
 *
 * @example
 * import { MEAL_PLAN } from "@sharadox/micael-pires-web-library/meal-plan";
 * MEAL_PLAN.slots.map((slot) => `${slot.at} ${slot.title.en}`); // ["04:15 Before Training", …]
 */
export const MEAL_PLAN: MealPlan<"en" | "pt"> = {
  identifier: "vegan-training-day",
  title: { en: "Vegan Training Day", pt: "Dia Vegano de Treino" },
  description: {
    en: "Six meals from waking at 04:00 to sleeping at 20:00, built on the foods you already buy. Every meal has Easy choices (minutes of work, mostly from a Sunday batch) and Special ones (longer, tastier, just as healthy): pick either, every day. Together they give a slight energy surplus for slow, lean gain, plenty of protein, and every nutrient food can reliably give a vegan.",
    pt: "Seis refeições desde o acordar às 04:00 até dormir às 20:00, feitas com os alimentos que já compra. Cada refeição tem escolhas Fáceis (minutos de trabalho, sobretudo a partir de um lote de domingo) e Especiais (mais demoradas, mais saborosas, igualmente saudáveis): escolha qualquer uma, todos os dias. Juntas dão um ligeiro excedente de energia para ganhar massa magra devagar, muita proteína, e todos os nutrientes que a comida consegue dar com segurança a um vegano.",
  },
  slots: [
    {
      identifier: "before-training",
      title: { en: "Before Training", pt: "Antes do Treino" },
      description: {
        en: "Small and easy to digest, 45 minutes before training: a little fast energy so the session starts strong after the night. Optional on light mobility days, if you feel fine training on an empty stomach.",
        pt: "Pequeno e fácil de digerir, 45 minutos antes do treino: um pouco de energia rápida para o treino começar forte depois da noite. Opcional nos dias de mobilidade leve, se se sentir bem a treinar em jejum.",
      },
      at: "04:15",
      easy: ["banana-before-training", "small-overnight-oats"],
      special: ["cacao-energy-balls", "banana-oat-cookies"],
    },
    {
      identifier: "breakfast-after-training",
      title: { en: "Breakfast After Training", pt: "Pequeno-Almoço Depois do Treino" },
      description: {
        en: "The main recovery meal, within an hour of finishing: carbohydrate to refill the muscles and 30–40 g of protein to rebuild them, with fruit whose vitamin C helps absorb the iron.",
        pt: "A principal refeição de recuperação, na hora a seguir ao treino: hidratos de carbono para reabastecer os músculos e 30–40 g de proteína para os reconstruir, com fruta cuja vitamina C ajuda a absorver o ferro.",
      },
      at: "06:30",
      easy: ["overnight-oats-kiwi", "chocolate-overnight-oats", "post-run-smoothie"],
      special: ["tofu-scramble-potatoes", "banana-cacao-baked-oats"],
    },
    {
      identifier: "morning-snack",
      title: { en: "Morning Snack", pt: "Lanche da Manhã" },
      description: {
        en: "Halfway through the long morning at the computer: seeds, nuts and fruit keep the energy steady and bring zinc, magnesium and vitamin E.",
        pt: "A meio da longa manhã ao computador: sementes, frutos secos e fruta mantêm a energia estável e trazem zinco, magnésio e vitamina E.",
      },
      at: "10:00",
      easy: ["seed-trail-mix", "banana-peanut-butter", "post-run-smoothie"],
      special: ["hummus-vegetable-sticks", "oat-seed-bars", "cacao-energy-balls"],
    },
    {
      identifier: "lunch",
      title: { en: "Lunch", pt: "Almoço" },
      description: {
        en: "The big meal of the day, an hour before work at Luis Pires Decor: grain, legumes or soy, vegetables and seeds, for the afternoon's energy and half the day's protein.",
        pt: "A grande refeição do dia, uma hora antes do trabalho na Luis Pires Decor: cereal, leguminosas ou soja, legumes e sementes, para a energia da tarde e metade da proteína do dia.",
      },
      at: "13:00",
      easy: ["usual-bowl", "textured-soy-rice-bowl", "pasta-black-beans-spinach"],
      special: ["spaghetti-soy-bolognese", "black-bean-sweet-potato-bowl", "crispy-sesame-tofu", "red-lentil-dal"],
    },
    {
      identifier: "afternoon-snack",
      title: { en: "Afternoon Snack", pt: "Lanche da Tarde" },
      description: {
        en: "During work, so it travels: nothing that needs a fridge or a knife. It keeps you from arriving starving at dinner, so dinner can stay light before sleep.",
        pt: "Durante o trabalho, por isso tem de viajar: nada que precise de frigorífico ou de faca. Evita chegar esfomeado ao jantar, para o jantar poder ser leve antes de dormir.",
      },
      at: "16:00",
      easy: ["banana-peanut-butter", "seed-trail-mix"],
      special: ["oat-seed-bars", "cacao-energy-balls", "banana-oat-cookies", "hummus-vegetable-sticks"],
    },
    {
      identifier: "dinner",
      title: { en: "Dinner", pt: "Jantar" },
      description: {
        en: "Early and lighter, an hour and a half before bed at 20:00, so digestion is done when you sleep: legumes and vegetables, with protein for the night's repair.",
        pt: "Cedo e mais leve, hora e meia antes de deitar às 20:00, para a digestão estar feita quando adormece: leguminosas e legumes, com proteína para a reparação durante a noite.",
      },
      at: "18:30",
      easy: ["red-lentil-soup", "pasta-black-beans-spinach", "usual-bowl", "textured-soy-rice-bowl"],
      special: ["red-lentil-dal", "chickpea-potato-stew", "crispy-sesame-tofu", "spaghetti-soy-bolognese"],
    },
  ],
  habits: [
    {
      identifier: "vitamin-b12",
      title: { en: "B12 (Your Doctor's Prescription)", pt: "B12 (a Receita do Seu Médico)" },
      description: {
        en: "Take it as your doctor prescribed, at the same time every day so it becomes automatic. It is the one nutrient no plant food gives reliably, which is why the plan never counts B12 from food.",
        pt: "Tome-a como o seu médico receitou, à mesma hora todos os dias para se tornar automático. É o único nutriente que nenhum alimento vegetal dá com segurança, e por isso o plano nunca conta a B12 dos alimentos.",
      },
      at: "06:30",
    },
    {
      identifier: "iodized-salt",
      title: { en: "Iodized Salt in Cooking", pt: "Sal Iodado na Cozinha" },
      description: {
        en: "Use only iodized salt, about one level teaspoon (5 g) across the whole day: that is the day's iodine, and also the most salt the World Health Organization advises. Check your salt's label for its iodine (the plan counts 30 mg per kilogram); if it has less, or you rarely salt, food alone falls short of iodine.",
        pt: "Use só sal iodado, cerca de uma colher de chá rasa (5 g) ao longo do dia inteiro: é o iodo do dia, e também o máximo de sal que a Organização Mundial da Saúde aconselha. Veja no rótulo o iodo do seu sal (o plano conta 30 mg por quilograma); se tiver menos, ou se raramente salgar, a comida sozinha não chega para o iodo.",
      },
    },
    {
      identifier: "sunlight",
      title: { en: "10–20 Minutes of Sunlight", pt: "10–20 Minutos de Sol" },
      description: {
        en: "Arms and face in the sun, without sunscreen and never until they redden: your skin makes vitamin D, which food barely gives. In summer, before 11:00 or after 16:00 (a run counts). Be honest with yourself: from about November to February the sun in Portugal is too low to make much vitamin D, so ask your doctor about a blood test (vitamin D, ferritin, B12, iodine).",
        pt: "Braços e cara ao sol, sem protetor e nunca até avermelhar: a pele produz vitamina D, que a comida quase não dá. No verão, antes das 11:00 ou depois das 16:00 (uma corrida conta). Seja honesto consigo: de novembro a fevereiro, mais ou menos, o sol em Portugal está demasiado baixo para produzir muita vitamina D, por isso fale com o seu médico sobre uma análise ao sangue (vitamina D, ferritina, B12, iodo).",
      },
    },
    {
      identifier: "water",
      title: { en: "Water", pt: "Água" },
      description: {
        en: "About 2–2.5 liters a day, more on run days and in summer (about half a liter more per hour of running). Start with a big glass at 04:00; pale yellow urine means you are drinking enough.",
        pt: "Cerca de 2–2,5 litros por dia, mais nos dias de corrida e no verão (cerca de meio litro a mais por hora de corrida). Comece com um copo grande às 04:00; urina amarelo-clara quer dizer que está a beber o suficiente.",
      },
      at: "04:00",
    },
    {
      identifier: "ground-flax-or-chia",
      title: { en: "Two Tablespoons of Ground Flax or Chia", pt: "Duas Colheres de Sopa de Linhaça Moída ou Chia" },
      description: {
        en: "The plant omega-3 (ALA) of the day, part of which your body turns into the EPA and DHA a vegan diet lacks. Most Easy breakfasts already have it: tick it when they do.",
        pt: "O ómega-3 vegetal (ALA) do dia, parte do qual o corpo transforma no EPA e DHA que faltam a uma alimentação vegana. A maioria dos pequenos-almoços Fáceis já o tem: marque-o quando for o caso.",
      },
    },
  ],
};
