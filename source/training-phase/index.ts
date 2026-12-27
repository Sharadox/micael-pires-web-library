import type { Phase } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";

/**
 * The fifteen weeks of the plan: three training phases of four weeks, each followed by a lighter deload week. After
 * week 15 the program starts again from week 1 with each exercise's harder versions.
 *
 * @example
 * TRAINING_PHASES.find((phase) => phase.deload)?.weeks; // [5, 5]
 */
export const TRAINING_PHASES: readonly Phase<TrainingLocale>[] = [
  {
    identifier: "foundation",
    title: { en: "Foundation", pt: "Base" },
    description: {
      en: "Weeks 1–4: the easiest versions, two or three sets, stopping with two or three repetitions in reserve. Running is walk–run, about a third of the time running. The goal is to learn the movements and let tendons and knees get used to training again.",
      pt: "Semanas 1 a 4: as versões mais fáceis, duas ou três séries, parando com duas ou três repetições de reserva. A corrida é andar e correr alternado, com cerca de um terço do tempo a correr. O objetivo é aprender os movimentos e deixar os tendões e os joelhos habituarem-se outra vez ao treino.",
    },
    weeks: [1, 4],
    deload: false,
  },
  {
    identifier: "foundation-deload",
    title: { en: "Deload", pt: "Descarga" },
    description: {
      en: "Week 5: the same exercises at about 60% of the volume, easier effort. The body adapts while it recovers, so this week makes the next phase work.",
      pt: "Semana 5: os mesmos exercícios com cerca de 60% do volume e menos esforço. O corpo adapta-se enquanto recupera, por isso esta semana é o que faz a fase seguinte resultar.",
    },
    weeks: [5, 5],
    deload: true,
  },
  {
    identifier: "build",
    title: { en: "Build", pt: "Construção" },
    description: {
      en: "Weeks 6–9: the next versions of each exercise, three sets, two repetitions in reserve. A little more of each run is running, and strides start once a week.",
      pt: "Semanas 6 a 9: as versões seguintes de cada exercício, três séries, duas repetições de reserva. Uma parte um pouco maior de cada corrida é a correr, e as acelerações começam uma vez por semana.",
    },
    weeks: [6, 9],
    deload: false,
  },
  {
    identifier: "build-deload",
    title: { en: "Deload", pt: "Descarga" },
    description: {
      en: "Week 10: the Build exercises at about 60% of the volume, easier effort, to recover before the hardest phase.",
      pt: "Semana 10: os exercícios da Construção com cerca de 60% do volume e menos esforço, para recuperar antes da fase mais exigente.",
    },
    weeks: [10, 10],
    deload: true,
  },
  {
    identifier: "strength-endurance",
    title: { en: "Strength and Endurance", pt: "Força e Resistência" },
    description: {
      en: "Weeks 11–14: harder versions, three or four sets, one or two repetitions in reserve. The short runs become continuous easy running if your knees are pain-free; otherwise keep the Build walk–run.",
      pt: "Semanas 11 a 14: versões mais difíceis, três ou quatro séries, uma ou duas repetições de reserva. As corridas curtas passam a corrida contínua e fácil se os joelhos estiverem sem dor; se não, mantém o andar e correr da Construção.",
    },
    weeks: [11, 14],
    deload: false,
  },
  {
    identifier: "strength-endurance-deload",
    title: { en: "Deload", pt: "Descarga" },
    description: {
      en: "Week 15: about 60% of the volume, easier effort. Then the program starts again from week 1, each exercise one version harder, and running keeps rising by no more than 10% a week.",
      pt: "Semana 15: cerca de 60% do volume e menos esforço. Depois o programa recomeça na semana 1, cada exercício uma versão mais difícil, e a corrida continua a subir no máximo 10% por semana.",
    },
    weeks: [15, 15],
    deload: true,
  },
];
