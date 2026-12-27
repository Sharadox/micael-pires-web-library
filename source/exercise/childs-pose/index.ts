import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * Child's pose: kneeling, sitting back toward the heels with the arms stretched forward, a restful stretch for the
 * back, hips and shoulders.
 *
 * @example
 * CHILDS_POSE.measure; // "seconds"
 */
export const CHILDS_POSE: TrainingExercise = {
  identifier: "childs-pose",
  title: { en: "Child's Pose", pt: "Postura da Criança" },
  description: {
    en: "A resting stretch: kneel, sit back toward your heels and lay your arms and chest forward on the floor. It lengthens the back, hips and shoulders and calms the breathing at the end of a session.",
    pt: "Um alongamento de descanso: ajoelha-te, senta-te para trás em direção aos calcanhares e deita os braços e o peito para a frente no chão. Alonga as costas, a anca e os ombros e acalma a respiração no fim de uma sessão.",
  },
  category: "mobility",
  qualities: ["flexibility", "mobility"],
  muscles: { primary: ["lower-back", "lats"], secondary: ["glutes", "rear-shoulder"] },
  equipment: ["floor"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Kneel on a soft surface, big toes touching and knees about hip-width apart or a little wider.",
      pt: "Ajoelha-te numa superfície macia, com os dedões dos pés a tocar e os joelhos à largura da anca ou um pouco mais afastados.",
    },
    {
      en: "Sit your hips back toward your heels only as far as your knees are comfortable.",
      pt: "Leva a anca para trás em direção aos calcanhares só até onde os joelhos estão confortáveis.",
    },
    {
      en: "Walk your hands forward and lower your chest toward the floor, arms long, forehead resting on the floor or on a cushion.",
      pt: "Avança com as mãos e baixa o peito em direção ao chão, braços compridos, testa apoiada no chão ou numa almofada.",
    },
    {
      en: "Stay 30 to 60 seconds, letting your back widen with each breath; walk the hands back to come up.",
      pt: "Fica 30 a 60 segundos, deixando as costas alargar a cada respiração; recua com as mãos para te levantares.",
    },
  ],
  mistakes: [
    {
      en: "Forcing the hips down onto the heels while the knees complain: put a pillow between your calves and thighs.",
      pt: "Forçar a anca até aos calcanhares com os joelhos a queixar-se: põe uma almofada entre as barrigas das pernas e as coxas.",
    },
    {
      en: "Shrugging the shoulders up to the ears: let them melt down and away from your head.",
      pt: "Encolher os ombros até às orelhas: deixa-os descer e afastar-se da cabeça.",
    },
    {
      en: "Holding your breath: breathe slowly into your back and sides; this is a rest.",
      pt: "Prender a respiração: respira devagar para as costas e para os lados; isto é um descanso.",
    },
  ],
  breathing: {
    en: "Slow breaths through the nose, feeling the back rise as you breathe in.",
    pt: "Respirações lentas pelo nariz, a sentir as costas subir quando inspiras.",
  },
  easier: [
    {
      text: {
        en: "A pillow between calves and thighs and another under the chest, so the knees bend less.",
        pt: "Uma almofada entre as barrigas das pernas e as coxas e outra debaixo do peito, para os joelhos dobrarem menos.",
      },
    },
    { exercise: "cat-cow" },
  ],
  harder: [
    { exercise: "downward-dog" },
    {
      text: {
        en: "Walk both hands to one side to stretch the side of the back, then the other.",
        pt: "Leva as duas mãos para um lado para alongar a parte lateral das costas, depois para o outro.",
      },
    },
  ],
  kneeNote: {
    en: "This is a deep knee bend: never force the hips down. Pad the knees, use a pillow behind them, and if the knees still hurt above 3 out of 10, rest on your back with your knees bent instead.",
    pt: "Aqui o joelho dobra muito: nunca forces a anca para baixo. Almofada os joelhos, usa uma almofada por trás deles e, se mesmo assim doerem acima de 3 em 10, descansa deitado de costas com os joelhos dobrados.",
  },
  figure: {
    facing: "right",
    duration: 30,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder", "hip"],
    poses: [
      poseReach(
        {
          hip: { x: 29.1, y: 81.5 },
          torso: 99,
          head: 110,
          arm: {
            near: { to: { x: 77, y: 89 }, bend: "counterclockwise" },
            far: { to: { x: 77, y: 89 }, bend: "counterclockwise" },
          },
          leg: { near: { upper: 62, lower: -90, foot: -90 }, far: { upper: 62, lower: -90, foot: -90 } },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
