import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";
import { FINISHER_BLOCK, MAIN_BLOCK } from "@sharadox/micael-pires-web-library/training-block-text";
import { UPPER_BODY_COOL_DOWN } from "@sharadox/micael-pires-web-library/training-block/upper-body-cool-down";
import { UPPER_BODY_WARM_UP } from "@sharadox/micael-pires-web-library/training-block/upper-body-warm-up";

/**
 * Thursday's Push B: pressing endurance and volume, more repetitions of easier versions, and shadow boxing to finish.
 *
 * @example
 * PUSH_B.minutes; // 40
 */
export const PUSH_B: Session<TrainingLocale> = {
  identifier: "push-b",
  kind: "push",
  title: { en: "Push B: Endurance", pt: "Empurrar B: Resistência" },
  description: {
    en: "Pressing endurance: more repetitions, shorter rests, and three to five rounds of shadow boxing to finish. Being able to keep pushing when tired matters as much as a strong single effort, in daily life and in boxing.",
    pt: "Resistência a empurrar: mais repetições, descansos mais curtos, e três a cinco assaltos de boxe na sombra para acabar. Conseguir continuar a empurrar cansado conta tanto como um esforço forte isolado, no dia a dia e no boxe.",
  },
  startsAt: "05:00",
  minutes: 40,
  blocks: [
    UPPER_BODY_WARM_UP,
    {
      ...MAIN_BLOCK,
      items: [
        {
          exercise: "knee-push-up",
          dose: phaseDose({ foundation: { sets: 2, amount: [10, 15], rest: 60, reserve: 3 } }),
        },
        { exercise: "wide-push-up", dose: phaseDose({ build: { sets: 3, amount: [8, 15], rest: 75, reserve: 2 } }) },
        {
          exercise: "push-up",
          dose: phaseDose({ strengthEndurance: { sets: 4, amount: [12, 20], rest: 75, reserve: 2 } }),
        },
        {
          exercise: "wall-push-up",
          dose: phaseDose({ foundation: { sets: 2, amount: [15, 20], rest: 45, reserve: 3 } }),
          note: {
            en: "Hands close together, elbows brushing your ribs: the triceps version.",
            pt: "Mãos juntas e cotovelos a roçar as costelas: a versão para os tríceps.",
          },
        },
        {
          exercise: "diamond-push-up",
          dose: phaseDose({ build: { sets: 3, amount: [5, 10], rest: 75, reserve: 2 } }),
          note: {
            en: "From your knees until full ones reach five clean repetitions.",
            pt: "De joelhos até conseguires cinco repetições limpas das completas.",
          },
        },
        {
          exercise: "pseudo-planche-lean",
          dose: phaseDose({ strengthEndurance: { sets: 3, amount: [15, 25], rest: 60 } }),
        },
        { exercise: "bird-dog", dose: phaseDose({ foundation: { sets: 2, amount: [6, 8], rest: 45 } }) },
        { exercise: "dead-bug", dose: phaseDose({ build: { sets: 3, amount: [8, 10], rest: 45 } }) },
        {
          exercise: "bear-crawl-hold",
          dose: phaseDose({ strengthEndurance: { sets: 3, amount: [30, 40], rest: 45 } }),
        },
      ],
    },
    {
      ...FINISHER_BLOCK,
      items: [
        {
          exercise: "shadow-boxing",
          dose: phaseDose({
            foundation: { sets: 3, amount: 2, rest: 15 },
            build: { sets: 4, amount: 2, rest: 15 },
            strengthEndurance: { sets: 5, amount: 2, rest: 15 },
          }),
          note: {
            en: "Two-minute rounds at a pace you could keep talking at; relaxed shoulders, light feet, no jumping.",
            pt: "Assaltos de dois minutos a um ritmo em que ainda consegues falar; ombros soltos, pés leves, sem saltos.",
          },
        },
        {
          exercise: "boxer-shuffle",
          dose: phaseDose({
            foundation: { sets: 3, amount: 20, rest: 45 },
            build: { sets: 4, amount: 30, rest: 45 },
            strengthEndurance: { sets: 5, amount: 30, rest: 45 },
          }),
        },
      ],
    },
    UPPER_BODY_COOL_DOWN,
  ],
};
