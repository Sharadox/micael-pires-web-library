import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";
import { FINISHER_BLOCK, MAIN_BLOCK } from "@sharadox/micael-pires-web-library/training-block-text";
import { LOWER_BODY_COOL_DOWN } from "@sharadox/micael-pires-web-library/training-block/lower-body-cool-down";
import { LOWER_BODY_WARM_UP } from "@sharadox/micael-pires-web-library/training-block/lower-body-warm-up";

/**
 * Saturday's Legs B: one leg at a time, balance, and the tendons running asks the most of (calves, shins, adductors).
 *
 * @example
 * LEGS_B.blocks[1]?.items[0]?.exercise; // "step-up"
 */
export const LEGS_B: Session<TrainingLocale> = {
  identifier: "legs-b",
  kind: "legs",
  title: { en: "Legs B: Single Leg and Tendons", pt: "Pernas B: Uma Perna e Tendões" },
  description: {
    en: "One leg at a time, to find and fix the differences between sides and train balance, then calves, shins and adductors: the tissues that take every running step. Strength and balance work like this cut sports injuries more than anything else studied.",
    pt: "Uma perna de cada vez, para encontrar e corrigir diferenças entre lados e treinar o equilíbrio, e depois gémeos, canelas e adutores: os tecidos que recebem cada passada. Trabalho de força e de equilíbrio como este reduz as lesões desportivas mais do que qualquer outra coisa estudada.",
  },
  startsAt: "05:00",
  minutes: 40,
  blocks: [
    LOWER_BODY_WARM_UP,
    {
      ...MAIN_BLOCK,
      items: [
        {
          exercise: "step-up",
          dose: phaseDose({
            foundation: { sets: 2, amount: [8, 10], rest: 60, reserve: 3 },
            build: { sets: 3, amount: [10, 12], rest: 60, reserve: 2 },
            strengthEndurance: { sets: 4, amount: [10, 12], rest: 60, reserve: 2 },
          }),
          note: {
            en: "A low step first; a higher one only once the knee stays quiet the next morning.",
            pt: "Um degrau baixo primeiro; um mais alto só quando o joelho ficar calmo na manhã seguinte.",
          },
        },
        {
          exercise: "single-leg-romanian-deadlift",
          dose: phaseDose({
            foundation: { sets: 2, amount: [6, 8], rest: 60, reserve: 3 },
            build: { sets: 3, amount: [8, 10], rest: 60, reserve: 2 },
            strengthEndurance: { sets: 4, amount: [10, 12], rest: 60, reserve: 2 },
          }),
          note: {
            en: "Foundation: fingertips on a wall for balance.",
            pt: "Base: a ponta dos dedos numa parede para o equilíbrio.",
          },
        },
        {
          exercise: "single-leg-glute-bridge",
          dose: phaseDose({
            foundation: { sets: 2, amount: [8, 10], rest: 60, reserve: 3 },
            build: { sets: 3, amount: [10, 12], rest: 60, reserve: 2 },
            strengthEndurance: { sets: 3, amount: [15, 20], rest: 60, reserve: 2 },
          }),
        },
        {
          exercise: "calf-raise",
          dose: phaseDose({ foundation: { sets: 2, amount: [12, 15], rest: 60, reserve: 3 } }),
          note: {
            en: "Three seconds up, one second at the top, three seconds down.",
            pt: "Três segundos a subir, um segundo em cima, três segundos a descer.",
          },
        },
        {
          exercise: "single-leg-calf-raise",
          dose: phaseDose({
            build: { sets: 3, amount: [8, 12], rest: 60, reserve: 2 },
            strengthEndurance: { sets: 4, amount: [12, 15], rest: 60, reserve: 2 },
          }),
        },
      ],
    },
    {
      ...FINISHER_BLOCK,
      items: [
        {
          exercise: "tibialis-raise",
          dose: phaseDose({
            foundation: { sets: 2, amount: [12, 15], rest: 15 },
            build: { sets: 2, amount: [15, 20], rest: 15 },
            strengthEndurance: { sets: 3, amount: [20, 25], rest: 15 },
          }),
        },
        {
          exercise: "copenhagen-plank",
          dose: phaseDose({
            foundation: { sets: 2, amount: [10, 15], rest: 60 },
            build: { sets: 2, amount: [15, 20], rest: 60 },
            strengthEndurance: { sets: 3, amount: [20, 30], rest: 60 },
          }),
          note: {
            en: "Short lever (knee on the chair) until 30 seconds a side feel easy.",
            pt: "Alavanca curta (joelho na cadeira) até 30 segundos de cada lado parecerem fáceis.",
          },
        },
      ],
    },
    LOWER_BODY_COOL_DOWN,
  ],
};
