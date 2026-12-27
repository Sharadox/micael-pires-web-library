import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const lean = (hip: { x: number; y: number }): Pose =>
  poseReach(
    {
      hip,
      torso: 172,
      head: 178,
      arm: { near: { to: { x: 82, y: 42 }, bend: "clockwise" }, far: { to: { x: 82, y: 42 }, bend: "clockwise" } },
      leg: {
        near: { to: { x: 73, y: 90 }, bend: "counterclockwise", foot: 90 },
        far: { to: { x: 40, y: 90 }, bend: "counterclockwise", foot: 90 },
      },
    },
    "right",
  );

/**
 * Knee to wall: the front knee glides toward a wall with the heel down, to train ankle bend (dorsiflexion), which
 * squats, lunges, stairs and running all need.
 *
 * @example
 * KNEE_TO_WALL.title.en; // "Knee to Wall Ankle Mobility"
 */
export const KNEE_TO_WALL: TrainingExercise = {
  identifier: "knee-to-wall",
  title: { en: "Knee to Wall Ankle Mobility", pt: "Joelho à Parede (Mobilidade do Tornozelo)" },
  description: {
    en: "Standing in a short lunge facing a wall, you glide the front knee to the wall while the heel stays down. Stiff ankles push the strain of squats, stairs and running up into the knee; this frees them.",
    pt: "Num pequeno afundo de frente para uma parede, levas o joelho da frente até à parede sem levantar o calcanhar. Tornozelos rígidos passam o esforço dos agachamentos, das escadas e da corrida para o joelho; isto solta-os.",
  },
  category: "mobility",
  qualities: ["mobility", "flexibility"],
  muscles: { primary: ["calves"], secondary: ["foot", "tibialis"] },
  equipment: ["wall"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Face a wall with your hands on it, front foot about a hand's width from the wall, back foot a step behind.",
      pt: "Fica de frente para uma parede com as mãos apoiadas, o pé da frente a cerca de um palmo da parede e o de trás um passo atrás.",
    },
    {
      en: "Keeping the front heel pressed into the floor, slowly bend the front knee forward toward the wall.",
      pt: "Com o calcanhar da frente bem assente no chão, dobra devagar o joelho da frente em direção à parede.",
    },
    {
      en: "Aim the knee over the second toe; touch the wall if you can, or go as far as the heel stays down.",
      pt: "Aponta o joelho para o segundo dedo do pé; toca na parede se conseguires, ou vai até onde o calcanhar fica no chão.",
    },
    {
      en: "Pause a second, come back, and repeat ten times; move the foot back a little as it gets easy.",
      pt: "Faz uma pausa de um segundo, volta e repete dez vezes; recua um pouco o pé quando ficar fácil.",
    },
  ],
  mistakes: [
    {
      en: "The heel lifting as the knee goes forward: move the foot closer to the wall until the heel stays down.",
      pt: "O calcanhar a levantar quando o joelho avança: aproxima o pé da parede até o calcanhar ficar no chão.",
    },
    {
      en: "The knee drifting inward and the arch collapsing: aim the knee over the second toe and keep the arch lifted.",
      pt: "O joelho a fugir para dentro e o arco do pé a abater: aponta o joelho para o segundo dedo e mantém o arco levantado.",
    },
    {
      en: "Bouncing to reach the wall: glide slowly and pause at the end.",
      pt: "Dar balanço para chegar à parede: avança devagar e faz uma pausa no fim.",
    },
  ],
  breathing: {
    en: "Breathe out as the knee glides forward, breathe in as it comes back.",
    pt: "Expira quando o joelho avança e inspira quando volta.",
  },
  easier: [
    { exercise: "ankle-rock" },
    {
      text: {
        en: "Half-kneeling on a padded floor, pushing the front knee forward over the toes with your hands on it.",
        pt: "Meio ajoelhado num chão almofadado, empurrando o joelho da frente por cima dos dedos com as mãos nele.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Foot farther from the wall (track the distance: about 10 cm is a good target), holding 5 seconds at the end.",
        pt: "Pé mais longe da parede (regista a distância: cerca de 10 cm é um bom objetivo), mantendo 5 segundos no fim.",
      },
    },
    { exercise: "tibialis-raise" },
  ],
  kneeNote: {
    en: "The knee travels forward but carries little weight, so this is kind to sensitive knees. Keep it tracking over the second toe; a stretch in the calf is the goal, pain in the front of the knee above 3 out of 10 is not.",
    pt: "O joelho avança mas suporta pouco peso, por isso este exercício é amigo dos joelhos sensíveis. Mantém-no alinhado com o segundo dedo; o objetivo é alongar a barriga da perna, não ter dor à frente do joelho acima de 3 em 10.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }, { kind: "wall", x: 82 }],
    highlight: ["near-ankle"],
    poses: [lean({ x: 58, y: 55 }), lean({ x: 63, y: 60 })],
  },
};
