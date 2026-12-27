import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";
import { FINISHER_BLOCK, MAIN_BLOCK } from "@sharadox/micael-pires-web-library/training-block-text";
import { LOWER_BODY_COOL_DOWN } from "@sharadox/micael-pires-web-library/training-block/lower-body-cool-down";
import { LOWER_BODY_WARM_UP } from "@sharadox/micael-pires-web-library/training-block/lower-body-warm-up";

/**
 * Wednesday's Legs A: knee-friendly leg strength, squatting to a chair first, hips and hamstrings sharing the work.
 *
 * @example
 * LEGS_A.title.en; // "Legs A: Knee-Friendly Strength"
 */
export const LEGS_A: Session<TrainingLocale> = {
  identifier: "legs-a",
  kind: "legs",
  title: { en: "Legs A: Knee-Friendly Strength", pt: "Pernas A: Força Amiga dos Joelhos" },
  description: {
    en: "Leg strength that protects the knees: squats to a chair before free squats, reverse lunges instead of forward ones, and as much work for the hips and hamstrings as for the thighs. Depth only as far as it stays pain-free; the pain rule applies to every set.",
    pt: "Força de pernas que protege os joelhos: agachamentos até uma cadeira antes dos livres, afundos para trás em vez de para a frente, e tanto trabalho para as ancas e os isquiotibiais como para as coxas. Profundidade só até onde não houver dor; a regra da dor vale para cada série.",
  },
  startsAt: "05:00",
  minutes: 40,
  blocks: [
    LOWER_BODY_WARM_UP,
    {
      ...MAIN_BLOCK,
      items: [
        {
          exercise: "box-squat",
          dose: phaseDose({
            foundation: { sets: 2, amount: [8, 12], rest: 90, reserve: 3 },
            build: { sets: 3, amount: [10, 12], rest: 90, reserve: 2 },
          }),
          note: {
            en: "Build: a lower seat (a cushion less) if the knees are happy.",
            pt: "Construção: um assento mais baixo (menos uma almofada) se os joelhos estiverem bem.",
          },
        },
        {
          exercise: "bodyweight-squat",
          dose: phaseDose({ strengthEndurance: { sets: 4, amount: [12, 15], rest: 90, reserve: 2 } }),
          note: {
            en: "Three seconds down, one second still at the bottom, up at a normal speed.",
            pt: "Três segundos a descer, um segundo parado em baixo, subida a velocidade normal.",
          },
        },
        {
          exercise: "glute-bridge",
          dose: phaseDose({ foundation: { sets: 2, amount: [12, 15], rest: 60, reserve: 3 } }),
        },
        {
          exercise: "hip-thrust",
          dose: phaseDose({
            build: { sets: 3, amount: [10, 15], rest: 75, reserve: 2 },
            strengthEndurance: { sets: 4, amount: [15, 20], rest: 75, reserve: 2 },
          }),
        },
        {
          exercise: "split-squat",
          dose: phaseDose({ foundation: { sets: 2, amount: [6, 8], rest: 75, reserve: 3 } }),
          note: {
            en: "A short range first: go down only a third of the way, deeper week by week while it stays pain-free.",
            pt: "Pouca amplitude primeiro: desce só um terço, mais fundo semana a semana enquanto não houver dor.",
          },
        },
        {
          exercise: "reverse-lunge",
          dose: phaseDose({
            build: { sets: 3, amount: [8, 10], rest: 75, reserve: 2 },
            strengthEndurance: { sets: 4, amount: [10, 12], rest: 75, reserve: 2 },
          }),
        },
        {
          exercise: "sliding-leg-curl",
          dose: phaseDose({
            foundation: { sets: 2, amount: [5, 8], rest: 75, reserve: 3 },
            build: { sets: 3, amount: [6, 10], rest: 75, reserve: 2 },
            strengthEndurance: { sets: 3, amount: [10, 12], rest: 75, reserve: 1 },
          }),
          note: {
            en: "Foundation: slide out slowly and walk the feet back in; curl back only once that is easy.",
            pt: "Base: desliza devagar para fora e volta com os pés a passos; só puxa de volta quando isso for fácil.",
          },
        },
      ],
    },
    {
      ...FINISHER_BLOCK,
      items: [
        {
          exercise: "wall-sit",
          dose: phaseDose({
            foundation: { sets: 2, amount: [20, 30], rest: 15 },
            build: { sets: 2, amount: [30, 45], rest: 15 },
            strengthEndurance: { sets: 3, amount: [45, 60], rest: 15 },
          }),
          note: {
            en: "At the angle that is pain-free today, even if it is high; tendons like this kind of steady hold.",
            pt: "No ângulo sem dor de hoje, mesmo que seja alto; os tendões gostam deste tipo de esforço parado.",
          },
        },
        {
          exercise: "side-lying-hip-abduction",
          dose: phaseDose({
            foundation: { sets: 2, amount: [10, 12], rest: 60 },
            build: { sets: 2, amount: [12, 15], rest: 60 },
            strengthEndurance: { sets: 3, amount: [15, 20], rest: 60 },
          }),
        },
      ],
    },
    LOWER_BODY_COOL_DOWN,
  ],
};
