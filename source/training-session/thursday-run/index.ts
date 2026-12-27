import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";
import { WALK_COOL_DOWN } from "@sharadox/micael-pires-web-library/training-block/walk-cool-down";
import { WALK_WARM_UP } from "@sharadox/micael-pires-web-library/training-block/walk-warm-up";

/**
 * Thursday's easy run, after Push B, with a few strides from the Build phase on.
 *
 * @example
 * THURSDAY_RUN.minutes; // 35
 */
export const THURSDAY_RUN: Session<TrainingLocale> = {
  identifier: "thursday-run",
  kind: "run",
  title: { en: "Easy Run and Strides", pt: "Corrida Fácil e Acelerações" },
  description: {
    en: "Another easy run at a talking pace. From the Build phase it ends with a few strides: short, smooth speed-ups that teach good running form without the strain of sprinting.",
    pt: "Mais uma corrida fácil, a ritmo de conversa. A partir da Construção acaba com algumas acelerações: arranques curtos e suaves que ensinam a boa técnica de corrida sem o esforço de um sprint.",
  },
  startsAt: "05:45",
  minutes: 35,
  blocks: [
    WALK_WARM_UP,
    {
      identifier: "main",
      title: { en: "Run", pt: "Corrida" },
      description: {
        en: "Run easy, walk when the plan says so, then do the strides on flat, soft ground, walking back slowly between them.",
        pt: "Corre fácil, anda quando o plano diz e depois faz as acelerações em piso plano e macio, a voltar devagar a andar entre elas.",
      },
      format: "straight",
      items: [
        {
          exercise: "walk-run",
          dose: phaseDose({
            foundation: { sets: 8, amount: 3, rest: 0, runShare: 1 / 3 },
            build: { sets: 6, amount: 4, rest: 0, runShare: 0.375 },
          }),
        },
        { exercise: "easy-run", dose: phaseDose({ strengthEndurance: { sets: 1, amount: 9, rest: 0 } }) },
        {
          exercise: "strides",
          dose: phaseDose({
            build: { sets: 4, amount: 15, rest: 60 },
            strengthEndurance: { sets: 4, amount: 20, rest: 60 },
          }),
          note: {
            en: "Smooth, to about 80% of your top speed, never a sprint. Skip them on any day a knee is sore.",
            pt: "Suaves, até cerca de 80% da velocidade máxima, nunca um sprint. Salta-as em qualquer dia em que um joelho esteja dorido.",
          },
        },
      ],
    },
    WALK_COOL_DOWN,
  ],
};
