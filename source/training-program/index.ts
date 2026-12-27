import type { Program } from "@sharadox/training-web-library/program/type";
import type { TrainingLocale } from "@sharadox/micael-pires-web-library/exercise/type";
import { TRAINING_PHASES } from "@sharadox/micael-pires-web-library/training-phase";
import { BOXING_FOOTWORK } from "@sharadox/micael-pires-web-library/training-session/boxing-footwork";
import { FRIDAY_LONG_RUN } from "@sharadox/micael-pires-web-library/training-session/friday-long-run";
import { LEG_MOBILITY } from "@sharadox/micael-pires-web-library/training-session/leg-mobility";
import { LEGS_A } from "@sharadox/micael-pires-web-library/training-session/legs-a";
import { LEGS_B } from "@sharadox/micael-pires-web-library/training-session/legs-b";
import { MOBILITY_FLOW } from "@sharadox/micael-pires-web-library/training-session/mobility-flow";
import { MONDAY_RUN } from "@sharadox/micael-pires-web-library/training-session/monday-run";
import { PULL_A } from "@sharadox/micael-pires-web-library/training-session/pull-a";
import { PULL_B } from "@sharadox/micael-pires-web-library/training-session/pull-b";
import { PUSH_A } from "@sharadox/micael-pires-web-library/training-session/push-a";
import { PUSH_B } from "@sharadox/micael-pires-web-library/training-session/push-b";
import { SATURDAY_WALK } from "@sharadox/micael-pires-web-library/training-session/saturday-walk";
import { SUNDAY_REST } from "@sharadox/micael-pires-web-library/training-session/sunday-rest";
import { THURSDAY_RUN } from "@sharadox/micael-pires-web-library/training-session/thursday-run";
import { TUESDAY_WALK } from "@sharadox/micael-pires-web-library/training-session/tuesday-walk";
import { WEDNESDAY_WALK } from "@sharadox/micael-pires-web-library/training-session/wednesday-walk";

/**
 * The owner's training program: push, pull and legs twice a week at 05:00, at home with no equipment, each strength
 * session paired with running, mobility or agility, and Sunday free. Fifteen weeks in three phases with a deload
 * after each, then it starts again one version harder.
 *
 * @example
 * TRAINING_PROGRAM.week[0]?.sessions.map((session) => session.title.en); // ["Push A: Strength", "Easy Run (Walk–Run)"]
 */
export const TRAINING_PROGRAM: Program<TrainingLocale> = {
  identifier: "home-push-pull-legs",
  title: { en: "Home Push, Pull, Legs and Running", pt: "Empurrar, Puxar, Pernas e Corrida em Casa" },
  description: {
    en: "Six strength sessions a week with no equipment (push, pull and legs, twice each), easy running three times a week, mobility, agility and daily walks, built for health, endurance and strength for everything life asks, with knees that hurt easily in mind. Every session starts at 05:00, an hour after waking, and the mornings stay around an hour. After week 15 the program starts again from week 1 with each exercise's harder version, and running keeps rising by no more than 10% a week.",
    pt: "Seis sessões de força por semana sem material (empurrar, puxar e pernas, duas vezes cada), corrida fácil três vezes por semana, mobilidade, agilidade e caminhadas diárias, feitas para a saúde, a resistência e a força para tudo o que a vida pede, a pensar em joelhos que se magoam com facilidade. Cada sessão começa às 05:00, uma hora depois de acordar, e as manhãs ficam à volta de uma hora. Depois da semana 15 o programa recomeça na semana 1 com a versão mais difícil de cada exercício, e a corrida continua a subir no máximo 10% por semana.",
  },
  phases: TRAINING_PHASES,
  week: [
    {
      weekday: 1,
      title: { en: "Push A and Easy Run", pt: "Empurrar A e Corrida Fácil" },
      sessions: [PUSH_A, MONDAY_RUN],
    },
    {
      weekday: 2,
      title: { en: "Pull A and Mobility", pt: "Puxar A e Mobilidade" },
      sessions: [PULL_A, MOBILITY_FLOW, TUESDAY_WALK],
    },
    {
      weekday: 3,
      title: { en: "Legs A and Mobility", pt: "Pernas A e Mobilidade" },
      sessions: [LEGS_A, LEG_MOBILITY, WEDNESDAY_WALK],
    },
    { weekday: 4, title: { en: "Push B and Run", pt: "Empurrar B e Corrida" }, sessions: [PUSH_B, THURSDAY_RUN] },
    {
      weekday: 5,
      title: { en: "Pull B and Long Run", pt: "Puxar B e Corrida Longa" },
      sessions: [PULL_B, FRIDAY_LONG_RUN],
    },
    {
      weekday: 6,
      title: { en: "Legs B and Agility", pt: "Pernas B e Agilidade" },
      sessions: [LEGS_B, BOXING_FOOTWORK, SATURDAY_WALK],
    },
    { weekday: 7, title: { en: "Rest", pt: "Descanso" }, sessions: [SUNDAY_REST] },
  ],
};
