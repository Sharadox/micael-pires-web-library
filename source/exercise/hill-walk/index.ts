import type { Leg, Limb, Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

const stride = (front: "near" | "far", lean: number, reach: number): Pose => {
  const forward: Leg = { upper: reach, lower: reach / 3, foot: 105 };
  const back: Leg = { upper: -15, lower: -30, foot: 65 };
  const swingForward: Limb = { upper: 25, lower: 50 };
  const swingBack: Limb = { upper: -25, lower: -10 };
  return poseGround(
    {
      hip: { x: 50, y: 54 },
      torso: lean,
      head: 180,
      arm: front === "near" ? { near: swingBack, far: swingForward } : { near: swingForward, far: swingBack },
      leg: front === "near" ? { near: forward, far: back } : { near: back, far: forward },
    },
    "right",
  );
};

/**
 * Hill walk: walking briskly up a gentle hill, which raises the heart rate like running with far less impact.
 *
 * @example
 * HILL_WALK.equipment; // ["outdoors"]
 */
export const HILL_WALK: TrainingExercise = {
  identifier: "hill-walk",
  title: { en: "Hill Walk", pt: "Caminhada em Subida" },
  description: {
    en: "Brisk walking up a gentle hill or a long slope, walking back down slowly. Uphill raises the heart rate almost like running while the impact on the knees stays low, and it strengthens the calves and glutes.",
    pt: "Caminhar depressa numa subida suave ou numa rampa comprida e descer devagar. A subir, o coração acelera quase como a correr, enquanto o impacto nos joelhos fica baixo, e fortalece as barrigas das pernas e os glúteos.",
  },
  category: "cardio",
  qualities: ["cardio", "endurance", "strength"],
  muscles: { primary: ["heart-and-lungs", "glutes", "calves"], secondary: ["quadriceps", "hamstrings"] },
  equipment: ["outdoors"],
  measure: "minutes",
  perSide: false,
  steps: [
    {
      en: "Find a gentle hill or long ramp, ideally on a path or grass, that takes one to three minutes to walk up.",
      pt: "Encontra uma subida suave ou uma rampa comprida, de preferência em terra ou relva, que leve um a três minutos a subir.",
    },
    {
      en: "Warm up with five minutes of easy walking on the flat.",
      pt: "Aquece com cinco minutos de caminhada fácil em plano.",
    },
    {
      en: "Walk up briskly with short steps, leaning slightly forward from the ankles, pushing through the whole foot, arms swinging.",
      pt: "Sobe a caminhar depressa com passos curtos, ligeiramente inclinado para a frente a partir dos tornozelos, empurrando com o pé todo e os braços a balançar.",
    },
    {
      en: "Walk back down slowly with soft knees and short steps, then repeat, keeping the effort around 4 out of 10.",
      pt: "Desce devagar com os joelhos soltos e passos curtos e depois repete, mantendo o esforço à volta de 4 em 10.",
    },
  ],
  mistakes: [
    {
      en: "Bending over at the waist: lean from the ankles with a tall back.",
      pt: "Dobrar pela cintura: inclina-te a partir dos tornozelos, com as costas direitas.",
    },
    {
      en: "Long, heavy steps that grind the knees: shorten the steps and keep a quick rhythm.",
      pt: "Passos compridos e pesados que forçam os joelhos: encurta os passos e mantém um ritmo rápido.",
    },
    {
      en: "Rushing downhill: downhill loads the front of the knee most; walk it slowly, with short steps.",
      pt: "Descer à pressa: a descida é o que mais carrega a frente do joelho; desce devagar e com passos curtos.",
    },
  ],
  breathing: {
    en: "Breathe deeply in rhythm with your steps; slow down if you cannot speak a short sentence.",
    pt: "Respira fundo ao ritmo dos passos; abranda se não conseguires dizer uma frase curta.",
  },
  easier: [{ exercise: "brisk-walk" }],
  harder: [
    {
      text: {
        en: "A longer or slightly steeper hill, or more repeats, still walking, still able to talk.",
        pt: "Uma subida mais comprida ou um pouco mais inclinada, ou mais repetições, sempre a caminhar e a conseguir falar.",
      },
    },
    { exercise: "walk-run" },
  ],
  kneeNote: {
    en: "Uphill is gentle on the knees; downhill is the hard part: walk down slowly with short steps and soft knees, or take a flatter way down. Stop on sharp or growing knee pain; up to 3 out of 10 that settles by the next morning is fine.",
    pt: "A subida é suave para os joelhos; a descida é a parte difícil: desce devagar com passos curtos e joelhos soltos, ou escolhe um caminho mais plano para descer. Para se a dor no joelho for aguda ou aumentar; até 3 em 10 que passe até à manhã seguinte é aceitável.",
  },
  figure: {
    facing: "right",
    duration: 1.4,
    props: [{ kind: "path", from: { x: 10, y: 95 }, to: { x: 90, y: 85 } }],
    highlight: ["near-shoulder", "hip"],
    poses: [stride("near", 168, 38), stride("far", 168, 38)],
  },
  sources: ["world-health-organization-2020"],
};
