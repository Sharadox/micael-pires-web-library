import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";
import { FINISHER_BLOCK, MAIN_BLOCK } from "@sharadox/micael-pires-web-library/training-block-text";
import { UPPER_BODY_COOL_DOWN } from "@sharadox/micael-pires-web-library/training-block/upper-body-cool-down";
import { UPPER_BODY_WARM_UP } from "@sharadox/micael-pires-web-library/training-block/upper-body-warm-up";

/**
 * Friday's Pull B: pulling volume and grip, shorter than Pull A because the week's longest run follows it.
 *
 * @example
 * PULL_B.minutes; // 35
 */
export const PULL_B: Session<TrainingLocale> = {
  identifier: "pull-b",
  kind: "pull",
  title: { en: "Pull B: Volume", pt: "Puxar B: Volume" },
  description: {
    en: "More pulling repetitions near the end of what you can do (with light loads, sets that end close to failure still build muscle), plus grip and trunk work. Shorter than Pull A, because the week's longest run comes right after.",
    pt: "Mais repetições a puxar, perto do fim do que consegues (com cargas leves, séries que acabam perto da falha também fazem crescer o músculo), mais trabalho de pega e de tronco. Mais curto do que o Puxar A, porque logo a seguir vem a corrida mais longa da semana.",
  },
  startsAt: "05:00",
  minutes: 35,
  blocks: [
    UPPER_BODY_WARM_UP,
    {
      ...MAIN_BLOCK,
      items: [
        {
          exercise: "door-frame-row",
          dose: phaseDose({ foundation: { sets: 2, amount: [8, 12], rest: 60, reserve: 3 } }),
        },
        {
          exercise: "table-row",
          dose: phaseDose({
            build: { sets: 3, amount: [10, 15], rest: 75, reserve: 2 },
            strengthEndurance: { sets: 4, amount: [12, 15], rest: 75, reserve: 1 },
          }),
          note: { en: "Three seconds down on every repetition.", pt: "Três segundos a descer em cada repetição." },
        },
        { exercise: "table-scapular-pull", dose: phaseDose({ foundation: { sets: 2, amount: [8, 12], rest: 45 } }) },
        { exercise: "towel-isometric-pull", dose: phaseDose({ build: { sets: 3, amount: [20, 30], rest: 45 } }) },
        {
          exercise: "one-arm-table-row",
          dose: phaseDose({ strengthEndurance: { sets: 3, amount: [5, 8], rest: 90, reserve: 2 } }),
        },
        { exercise: "superman", dose: phaseDose({ foundation: { sets: 2, amount: [8, 10], rest: 45 } }) },
        { exercise: "prone-y-t-w-raise", dose: phaseDose({ build: { sets: 3, amount: [8, 10], rest: 45 } }) },
        {
          exercise: "reverse-snow-angel",
          dose: phaseDose({ strengthEndurance: { sets: 3, amount: [12, 15], rest: 45 } }),
        },
        { exercise: "reverse-crunch", dose: phaseDose({ foundation: { sets: 2, amount: [8, 10], rest: 45 } }) },
        { exercise: "hollow-hold", dose: phaseDose({ build: { sets: 3, amount: [15, 25], rest: 45 } }) },
        { exercise: "side-plank", dose: phaseDose({ strengthEndurance: { sets: 3, amount: [30, 40], rest: 45 } }) },
      ],
    },
    {
      ...FINISHER_BLOCK,
      items: [
        {
          exercise: "towel-biceps-curl-isometric",
          dose: phaseDose({
            foundation: { sets: 2, amount: [15, 20], rest: 15 },
            build: { sets: 2, amount: [20, 30], rest: 15 },
            strengthEndurance: { sets: 3, amount: [30, 40], rest: 15 },
          }),
        },
        { exercise: "bird-dog", dose: phaseDose({ foundation: { sets: 2, amount: [6, 8], rest: 60 } }) },
        { exercise: "dead-bug", dose: phaseDose({ build: { sets: 2, amount: [8, 10], rest: 60 } }) },
        {
          exercise: "bear-crawl-hold",
          dose: phaseDose({ strengthEndurance: { sets: 3, amount: [30, 40], rest: 60 } }),
        },
      ],
    },
    UPPER_BODY_COOL_DOWN,
  ],
};
