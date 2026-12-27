import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";
import { FINISHER_BLOCK, MAIN_BLOCK } from "@sharadox/micael-pires-web-library/training-block-text";
import { UPPER_BODY_COOL_DOWN } from "@sharadox/micael-pires-web-library/training-block/upper-body-cool-down";
import { UPPER_BODY_WARM_UP } from "@sharadox/micael-pires-web-library/training-block/upper-body-warm-up";

/**
 * Tuesday's Pull A: pulling strength for the back and arms with what a home offers: a table, a door and a towel.
 *
 * @example
 * PULL_A.kind; // "pull"
 */
export const PULL_A: Session<TrainingLocale> = {
  identifier: "pull-a",
  kind: "pull",
  title: { en: "Pull A: Strength", pt: "Puxar A: Força" },
  description: {
    en: "Pulling strength for the upper back, lats and biceps. Without a bar the loads are light, so every repetition is slow, with a pause at the top, and the isometric holds are pulled as hard as you can. Pulling balances all the pushing and a day bent over a keyboard.",
    pt: "Força de puxar para a parte de cima das costas, os dorsais e os bíceps. Sem barra as cargas são leves, por isso cada repetição é lenta, com uma pausa em cima, e as isometrias são puxadas com toda a força. Puxar equilibra todo o empurrar e um dia curvado sobre o teclado.",
  },
  startsAt: "05:00",
  minutes: 40,
  blocks: [
    UPPER_BODY_WARM_UP,
    {
      ...MAIN_BLOCK,
      items: [
        {
          exercise: "table-row",
          dose: phaseDose({
            foundation: { sets: 2, amount: [6, 10], rest: 90, reserve: 3 },
            build: { sets: 3, amount: [8, 12], rest: 90, reserve: 2 },
          }),
          note: {
            en: "Foundation: knees bent, feet flat. Build: legs straight. A one-second squeeze at the top every time.",
            pt: "Base: joelhos dobrados, pés no chão. Construção: pernas esticadas. Um segundo de contração em cima, sempre.",
          },
        },
        {
          exercise: "one-arm-table-row",
          dose: phaseDose({ strengthEndurance: { sets: 4, amount: [4, 8], rest: 90, reserve: 2 } }),
        },
        {
          exercise: "door-towel-row",
          dose: phaseDose({
            foundation: { sets: 2, amount: [10, 15], rest: 60, reserve: 3 },
            build: { sets: 3, amount: [12, 15], rest: 60, reserve: 2 },
          }),
          note: {
            en: "Door closed and locked; lower yourself in three seconds.",
            pt: "Porta fechada e trancada; desce em três segundos.",
          },
        },
        {
          exercise: "door-frame-row",
          dose: phaseDose({ strengthEndurance: { sets: 3, amount: [8, 12], rest: 60, reserve: 2 } }),
        },
        {
          exercise: "prone-y-t-w-raise",
          dose: phaseDose({
            foundation: { sets: 2, amount: [6, 8], rest: 45 },
            strengthEndurance: { sets: 3, amount: [10, 12], rest: 45 },
          }),
          note: {
            en: "Strength and Endurance: a two-second pause at the top of each letter.",
            pt: "Força e Resistência: uma pausa de dois segundos em cima em cada letra.",
          },
        },
        { exercise: "reverse-snow-angel", dose: phaseDose({ build: { sets: 3, amount: [8, 12], rest: 45 } }) },
        {
          exercise: "towel-isometric-pull",
          dose: phaseDose({
            foundation: { sets: 2, amount: [15, 20], rest: 45 },
            strengthEndurance: { sets: 4, amount: [20, 30], rest: 45 },
          }),
        },
        {
          exercise: "towel-biceps-curl-isometric",
          dose: phaseDose({ build: { sets: 3, amount: [20, 30], rest: 45 } }),
        },
      ],
    },
    {
      ...FINISHER_BLOCK,
      items: [
        {
          exercise: "superman",
          dose: phaseDose({
            foundation: { sets: 2, amount: [8, 10], rest: 15 },
            build: { sets: 2, amount: [10, 12], rest: 15 },
            strengthEndurance: { sets: 3, amount: [12, 15], rest: 15 },
          }),
        },
        {
          exercise: "table-scapular-pull",
          dose: phaseDose({
            foundation: { sets: 2, amount: [8, 12], rest: 60 },
            strengthEndurance: { sets: 3, amount: [12, 15], rest: 60 },
          }),
        },
        { exercise: "reverse-crunch", dose: phaseDose({ build: { sets: 2, amount: [8, 12], rest: 60 } }) },
      ],
    },
    UPPER_BODY_COOL_DOWN,
  ],
};
