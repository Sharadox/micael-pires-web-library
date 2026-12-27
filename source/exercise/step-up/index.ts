import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const ON_STEP = { to: { x: 60, y: 78 }, bend: "counterclockwise", foot: 90 } as const;

/**
 * The step-up: one foot on a low step, stand up onto it and step down with control. Real-life stair strength for
 * each leg, without impact.
 *
 * @example
 * STEP_UP.equipment; // ["step"]
 */
export const STEP_UP: TrainingExercise = {
  identifier: "step-up",
  title: { en: "Step-Up", pt: "Subida ao Degrau" },
  description: {
    en: "With one foot on a low, stable step, you stand up onto it using that leg and lower back down slowly. It builds the single-leg strength for stairs, hills and getting up from the floor, and the slow step down trains the knee to control load, which is what protects it.",
    pt: "Com um pé num degrau baixo e estável, sobes usando essa perna e desces devagar. Dá a força de cada perna para escadas, subidas e levantar do chão, e a descida lenta ensina o joelho a controlar a carga, que é o que o protege.",
  },
  category: "legs",
  qualities: ["strength", "balance", "endurance"],
  muscles: { primary: ["quadriceps", "glutes"], secondary: ["hamstrings", "calves", "adductors", "abductors"] },
  equipment: ["step"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Stand facing a stable step or the bottom stair, about 15–20 centimeters high, and put one whole foot on it.",
      pt: "Fica de frente para um degrau estável ou o primeiro degrau de uma escada, com uns 15 a 20 centímetros de altura, e pousa um pé inteiro em cima.",
    },
    {
      en: "Lean slightly forward and push through the heel on the step to stand up straight on it, the other foot joining.",
      pt: "Inclina-te ligeiramente para a frente e empurra com o calcanhar que está no degrau para subir bem direito, com o outro pé a juntar-se.",
    },
    {
      en: "Step the same trailing foot back down slowly, for two to three seconds, with the working knee controlling the way down.",
      pt: "Desce devagar o mesmo pé que veio atrás, durante dois a três segundos, com o joelho que trabalha a controlar a descida.",
    },
    {
      en: "Keep the working foot on the step for every repetition on that side, then switch legs.",
      pt: "Mantém o pé que trabalha no degrau em todas as repetições desse lado e depois troca de perna.",
    },
  ],
  mistakes: [
    {
      en: "Pushing off the bottom foot: let the trailing foot be light; the leg on the step does the lifting.",
      pt: "Impulsionar com o pé de baixo: deixa o pé de trás leve; é a perna que está no degrau que faz a subida.",
    },
    {
      en: "Knee wobbling inward on the step: keep it over the second toe; use a lower step until you can.",
      pt: "Joelho a fugir para dentro no degrau: mantém-no sobre o segundo dedo do pé; usa um degrau mais baixo até conseguires.",
    },
    {
      en: "Dropping down off the step: lower slowly; the controlled step down is half the exercise.",
      pt: "Cair do degrau: desce devagar; a descida controlada é metade do exercício.",
    },
  ],
  breathing: {
    en: "Breathe out as you step up, breathe in as you step down.",
    pt: "Expira ao subir e inspira ao descer.",
  },
  easier: [
    {
      text: {
        en: "Use a lower step (10 centimeters) and hold a wall or banister.",
        pt: "Usa um degrau mais baixo (10 centímetros) e apoia-te numa parede ou num corrimão.",
      },
    },
    { exercise: "box-squat" },
  ],
  harder: [
    {
      text: {
        en: "A higher step, or a four-second step down touching only the heel to the floor.",
        pt: "Um degrau mais alto, ou uma descida de quatro segundos a tocar no chão só com o calcanhar.",
      },
    },
    { exercise: "reverse-lunge" },
  ],
  kneeNote: {
    en: "Keep the step low at first: the higher the step, the more the knee bends under load. Keep the knee over the second toe and the step-down slow. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop and lower the step.",
    pt: "Começa com um degrau baixo: quanto mais alto o degrau, mais o joelho dobra com carga. Mantém o joelho sobre o segundo dedo do pé e a descida lenta. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar e baixar o degrau.",
  },
  figure: {
    facing: "right",
    duration: 3.5,
    props: [{ kind: "floor" }, { kind: "step", x: 52, width: 28, height: 12 }],
    highlight: ["near-knee", "hip"],
    poses: [
      poseReach(
        {
          hip: { x: 43, y: 57 },
          torso: 170,
          head: 175,
          arm: { near: { upper: 10, lower: 10 }, far: { upper: 0, lower: 0 } },
          leg: { near: ON_STEP, far: { to: { x: 37, y: 90 }, bend: "counterclockwise", foot: 90 } },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 60, y: 42 },
          torso: 180,
          head: 180,
          arm: { near: { upper: 5, lower: 5 }, far: { upper: 5, lower: 5 } },
          leg: { near: ON_STEP, far: { to: { x: 58, y: 78 }, bend: "counterclockwise", foot: 90 } },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014", "crossley-2016"],
};
