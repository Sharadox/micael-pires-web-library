import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { FINISHER_BLOCK, MAIN_BLOCK } from "@sharadox/micael-pires-web-library/training-block-text";
import { phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";
import { UPPER_BODY_COOL_DOWN } from "@sharadox/micael-pires-web-library/training-block/upper-body-cool-down";
import { UPPER_BODY_WARM_UP } from "@sharadox/micael-pires-web-library/training-block/upper-body-warm-up";

/**
 * Monday's Push A: pressing strength (chest, shoulders, triceps) with fewer, harder repetitions and long rests.
 *
 * @example
 * PUSH_A.blocks.map((block) => block.identifier); // ["warm-up", "main", "finisher", "cool-down"]
 */
export const PUSH_A: Session<TrainingLocale> = {
  identifier: "push-a",
  kind: "push",
  title: { en: "Push A: Strength", pt: "Empurrar A: Força" },
  description: {
    en: "Pressing strength for the chest, shoulders and triceps: the hardest version you can do with good form, a few repetitions, long rests. Strong pressing is what lets you push yourself up, shove, carry overhead and, one day, punch.",
    pt: "Força de empurrar para peito, ombros e tríceps: a versão mais difícil que consegues fazer bem, poucas repetições, descansos longos. Empurrar com força é o que te deixa levantar do chão, empurrar, carregar acima da cabeça e, um dia, dar socos.",
  },
  startsAt: "05:00",
  minutes: 40,
  blocks: [
    UPPER_BODY_WARM_UP,
    {
      ...MAIN_BLOCK,
      items: [
        {
          exercise: "incline-push-up",
          dose: phaseDose({ foundation: { sets: 2, amount: [8, 12], rest: 90, reserve: 3 } }),
          note: {
            en: "Hands on a sturdy table; lower in two to three seconds.",
            pt: "Mãos numa mesa firme; desce em dois a três segundos.",
          },
        },
        {
          exercise: "push-up",
          dose: phaseDose({ build: { sets: 3, amount: [6, 10], rest: 120, reserve: 2 } }),
        },
        {
          exercise: "archer-push-up",
          dose: phaseDose({ strengthEndurance: { sets: 4, amount: [3, 5], rest: 120, reserve: 2 } }),
          note: {
            en: "If a full archer is not there yet, do push-ups with a three-second lowering instead, and try the archer again next week.",
            pt: "Se ainda não consegues a flexão de arqueiro completa, faz flexões a descer em três segundos e volta a tentar na semana seguinte.",
          },
        },
        {
          exercise: "pike-push-up",
          dose: phaseDose({
            foundation: { sets: 2, amount: [5, 8], rest: 90, reserve: 3 },
            build: { sets: 3, amount: [6, 10], rest: 120, reserve: 2 },
          }),
        },
        {
          exercise: "elevated-pike-push-up",
          dose: phaseDose({ strengthEndurance: { sets: 3, amount: [5, 8], rest: 120, reserve: 2 } }),
        },
        {
          exercise: "plank-shoulder-tap",
          dose: phaseDose({ foundation: { sets: 2, amount: [8, 10], rest: 60 } }),
        },
        {
          exercise: "chair-dip",
          dose: phaseDose({
            build: { sets: 3, amount: [6, 10], rest: 90, reserve: 3 },
            strengthEndurance: { sets: 3, amount: [10, 12], rest: 90, reserve: 2 },
          }),
          note: {
            en: "Shallow: stop when your upper arms are level with the floor, and skip it on any day the front of a shoulder hurts.",
            pt: "Pouco fundo: para quando os braços ficam paralelos ao chão, e salta-o em qualquer dia em que a frente de um ombro doa.",
          },
        },
        {
          exercise: "front-plank",
          dose: phaseDose({ foundation: { sets: 2, amount: [20, 30], rest: 60 } }),
        },
        {
          exercise: "side-plank",
          dose: phaseDose({ build: { sets: 3, amount: [20, 30], rest: 60 } }),
        },
        {
          exercise: "hollow-hold",
          dose: phaseDose({ strengthEndurance: { sets: 3, amount: [20, 30], rest: 60 } }),
        },
      ],
    },
    {
      ...FINISHER_BLOCK,
      items: [
        {
          exercise: "wall-push-up",
          dose: phaseDose({ foundation: { sets: 2, amount: [12, 15], rest: 15, reserve: 3 } }),
        },
        { exercise: "dead-bug", dose: phaseDose({ foundation: { sets: 2, amount: [6, 8], rest: 60 } }) },
        { exercise: "knee-push-up", dose: phaseDose({ build: { sets: 2, amount: [10, 12], rest: 15, reserve: 2 } }) },
        {
          exercise: "diamond-push-up",
          dose: phaseDose({ strengthEndurance: { sets: 3, amount: [6, 10], rest: 15, reserve: 2 } }),
        },
        {
          exercise: "bear-crawl-hold",
          dose: phaseDose({
            build: { sets: 2, amount: [20, 30], rest: 60 },
            strengthEndurance: { sets: 3, amount: [30, 40], rest: 60 },
          }),
        },
      ],
    },
    UPPER_BODY_COOL_DOWN,
  ],
};
