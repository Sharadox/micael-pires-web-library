import type { Session } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { phaseDose } from "@sharadox/micael-pires-web-library/phase-dose";
import { WALK_COOL_DOWN } from "@sharadox/micael-pires-web-library/training-block/walk-cool-down";
import { WALK_WARM_UP } from "@sharadox/micael-pires-web-library/training-block/walk-warm-up";

/**
 * Friday's longest run of the week, after Pull B: always 30 minutes, with more of them spent running phase by phase.
 *
 * @example
 * FRIDAY_LONG_RUN.title.en; // "Long Easy Run"
 */
export const FRIDAY_LONG_RUN: Session<TrainingLocale> = {
  identifier: "friday-long-run",
  kind: "run",
  title: { en: "Long Easy Run", pt: "Corrida Longa e Fácil" },
  description: {
    en: "The week's longest run: 30 minutes of walk–run at a talking pace. Endurance grows from time on your feet, not from speed, so this one stays easy all the way.",
    pt: "A corrida mais longa da semana: 30 minutos de andar e correr a ritmo de conversa. A resistência cresce com o tempo em movimento, não com a velocidade, por isso esta é sempre fácil do princípio ao fim.",
  },
  startsAt: "05:40",
  minutes: 40,
  blocks: [
    WALK_WARM_UP,
    {
      identifier: "main",
      title: { en: "Run", pt: "Corrida" },
      description: {
        en: "Thirty minutes of rounds, running a part of each one. If it feels too easy, keep it easy anyway: the plan raises running by no more than 10% a week to protect your knees.",
        pt: "Trinta minutos em voltas, a correr uma parte de cada uma. Se parecer fácil demais, mantém-na fácil na mesma: o plano aumenta a corrida no máximo 10% por semana para proteger os joelhos.",
      },
      format: "straight",
      items: [
        {
          exercise: "walk-run",
          dose: phaseDose({
            foundation: { sets: 10, amount: 3, rest: 0, runShare: 1 / 3 },
            build: { sets: 6, amount: 5, rest: 0, runShare: 0.35 },
            strengthEndurance: { sets: 6, amount: 5, rest: 0, runShare: 0.4 },
          }),
          note: {
            en: "Foundation: 1 minute running, 2 walking. Build: 1¾ minutes running, 3¼ walking. Strength and Endurance: 2 running, 3 walking.",
            pt: "Base: 1 minuto a correr e 2 a andar. Construção: 1 minuto e três quartos a correr e 3 e um quarto a andar. Força e Resistência: 2 a correr e 3 a andar.",
          },
        },
      ],
    },
    WALK_COOL_DOWN,
  ],
};
