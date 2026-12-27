import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";

/**
 * Saturday's agility after Legs B: a boxer's stance and footwork, low impact, building quick, light feet.
 *
 * @example
 * BOXING_FOOTWORK.title.en; // "Agility: Boxing Footwork"
 */
export const BOXING_FOOTWORK: Session<TrainingLocale> = {
  identifier: "boxing-footwork",
  kind: "run",
  title: { en: "Agility: Boxing Footwork", pt: "Agilidade: Trabalho de Pés do Boxe" },
  description: {
    en: "Quick, light feet without jumping: the boxer's shuffle, side steps and shadow boxing in rounds. It trains coordination, balance and reaction, which keep you steady on your feet for life, and lays the ground for boxing one day.",
    pt: "Pés rápidos e leves sem saltos: o deslocamento do boxeur, passos laterais e boxe na sombra em assaltos. Treina coordenação, equilíbrio e reação, que te mantêm firme nos pés a vida toda, e prepara o terreno para o boxe um dia.",
  },
  startsAt: "05:45",
  minutes: 25,
  blocks: [
    {
      identifier: "warm-up",
      title: { en: "Warm-Up", pt: "Aquecimento" },
      description: {
        en: "Two easy minutes to wake the feet, ankles and shoulders after the leg session.",
        pt: "Dois minutos fáceis para acordar pés, tornozelos e ombros depois da sessão de pernas.",
      },
      format: "straight",
      items: [
        { exercise: "marching", dose: { sets: 1, amount: 60, rest: 0 } },
        { exercise: "ankle-rock", dose: { sets: 1, amount: 10, rest: 0 } },
        { exercise: "arm-circle", dose: { sets: 1, amount: 10, rest: 0 } },
      ],
    },
    {
      identifier: "rounds",
      title: { en: "Rounds", pt: "Assaltos" },
      description: {
        en: "A circuit: shuffle, side steps, then a round of shadow boxing, rest, repeat. Stay on the balls of your feet with soft knees; stop if a knee or shin complains.",
        pt: "Um circuito: deslocamento, passos laterais e um assalto de boxe na sombra, descanso, repetir. Fica na parte da frente dos pés com os joelhos soltos; para se um joelho ou uma canela se queixar.",
      },
      format: "circuit",
      items: [
        {
          exercise: "boxer-shuffle",
          dose: phaseDose({
            foundation: { sets: 3, amount: [20, 30], rest: 15 },
            build: { sets: 4, amount: 30, rest: 15 },
            strengthEndurance: { sets: 5, amount: [30, 40], rest: 15 },
          }),
        },
        {
          exercise: "lateral-shuffle",
          dose: phaseDose({
            foundation: { sets: 3, amount: [15, 20], rest: 15 },
            build: { sets: 4, amount: 20, rest: 15 },
            strengthEndurance: { sets: 5, amount: [20, 30], rest: 15 },
          }),
        },
        {
          exercise: "rope-free-skipping",
          dose: phaseDose({ strengthEndurance: { sets: 5, amount: [20, 30], rest: 15 } }),
          note: {
            en: "Only if the knees have been pain-free for two weeks: tiny, quiet hops; otherwise march in place instead.",
            pt: "Só se os joelhos estiverem sem dor há duas semanas: saltinhos pequenos e silenciosos; se não, marcha no lugar.",
          },
        },
        {
          exercise: "shadow-boxing",
          dose: phaseDose({
            foundation: { sets: 3, amount: 2, rest: 60 },
            build: { sets: 4, amount: 2, rest: 60 },
            strengthEndurance: { sets: 5, amount: 2, rest: 60 },
          }),
        },
      ],
    },
    {
      identifier: "cool-down",
      title: { en: "Cool-Down", pt: "Retorno à Calma" },
      description: {
        en: "Calves, ankles and back, while your breathing settles.",
        pt: "Gémeos, tornozelos e costas, enquanto a respiração acalma.",
      },
      format: "straight",
      items: [
        { exercise: "knee-to-wall", dose: { sets: 1, amount: 10, rest: 0 } },
        { exercise: "childs-pose", dose: { sets: 1, amount: 45, rest: 0 } },
      ],
    },
  ],
};
