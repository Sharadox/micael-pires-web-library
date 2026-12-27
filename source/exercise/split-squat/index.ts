import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const FRONT = { to: { x: 64, y: 90 }, bend: "counterclockwise", foot: 90 } as const;
const BACK = { to: { x: 28, y: 85 }, bend: "counterclockwise", foot: 30 } as const;

/**
 * The split squat: feet staggered, lower straight down and come back up, without stepping. Single-leg strength with
 * both feet on the floor, started in a short range.
 *
 * @example
 * SPLIT_SQUAT.perSide; // true
 */
export const SPLIT_SQUAT: TrainingExercise = {
  identifier: "split-squat",
  title: { en: "Split Squat", pt: "Agachamento Dividido" },
  description: {
    en: "Standing in a long stride, you lower your back knee toward the floor and rise again, the feet staying where they are. It trains each leg on its own, evens out left and right, and builds the balance a boxer's stance and every stair need, starting with a short, comfortable range.",
    pt: "Numa passada longa, desces o joelho de trás em direção ao chão e voltas a subir, sem mexer os pés. Treina cada perna sozinha, equilibra o lado esquerdo e o direito e dá o equilíbrio de que precisam a guarda de um pugilista e qualquer escada, a começar com uma amplitude curta e confortável.",
  },
  category: "legs",
  qualities: ["strength", "balance", "endurance", "muscle-growth"],
  muscles: { primary: ["quadriceps", "glutes"], secondary: ["adductors", "hamstrings", "calves", "hip-flexors"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Take a long step forward, about one leg's length; lift the back heel so you stand on the ball of the back foot.",
      pt: "Dá um passo longo para a frente, mais ou menos o comprimento de uma perna; levanta o calcanhar de trás para ficares na planta do pé de trás.",
    },
    {
      en: "Keep your torso upright and your feet hip-width apart, like standing on two rails, not a tightrope.",
      pt: "Mantém o tronco direito e os pés à largura da anca, como se estivesses em dois carris e não numa corda bamba.",
    },
    {
      en: "Bend both knees and lower straight down for two to three seconds; start with a short range and go deeper over the weeks.",
      pt: "Dobra os dois joelhos e desce a direito durante dois a três segundos; começa com uma amplitude curta e vai mais fundo com as semanas.",
    },
    {
      en: "Push through the front foot's whole sole to rise; do every repetition on this side, then switch legs.",
      pt: "Empurra com a planta inteira do pé da frente para subir; faz todas as repetições deste lado e depois troca de perna.",
    },
  ],
  mistakes: [
    {
      en: "Front knee collapsing inward: keep it over the second toe; slow down and shorten the range until you can.",
      pt: "Joelho da frente a cair para dentro: mantém-no sobre o segundo dedo do pé; abranda e encurta a amplitude até conseguires.",
    },
    {
      en: "Feet in one line, so you wobble: widen them to hip width, or hold a table with one hand.",
      pt: "Pés na mesma linha, o que faz cambalear: afasta-os à largura da anca, ou segura uma mesa com uma mão.",
    },
    {
      en: "Leaning forward and pushing off the back toes: stay tall and let the front leg do most of the work.",
      pt: "Inclinar para a frente e empurrar com os dedos de trás: fica direito e deixa a perna da frente fazer a maior parte do trabalho.",
    },
  ],
  breathing: {
    en: "Breathe in as you lower, breathe out as you rise.",
    pt: "Inspira ao descer e expira ao subir.",
  },
  easier: [
    {
      text: {
        en: "Hold a table or the wall with one hand and lower only a hand's width.",
        pt: "Segura uma mesa ou a parede com uma mão e desce só um palmo.",
      },
    },
    { exercise: "bodyweight-squat" },
  ],
  harder: [
    { exercise: "reverse-lunge" },
    {
      text: {
        en: "Rear-foot-elevated split squat: the back foot on a chair or sofa, later, once the full range is pain-free.",
        pt: "Agachamento búlgaro: o pé de trás numa cadeira ou num sofá, mais tarde, quando a amplitude completa não doer.",
      },
    },
  ],
  kneeNote: {
    en: "The range is yours to set: start a hand's width down and go deeper only while the front knee stays quiet. Keep it over the second toe, never caving in, and put a folded towel under the back knee if it ever touches the floor. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop.",
    pt: "A amplitude decides tu: começa a descer um palmo e só vai mais fundo enquanto o joelho da frente estiver tranquilo. Mantém-no sobre o segundo dedo do pé, sem cair para dentro, e põe uma toalha dobrada por baixo do joelho de trás se alguma vez tocar no chão. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["near-knee", "hip"],
    poses: [
      poseReach(
        {
          hip: { x: 46, y: 58 },
          torso: 178,
          head: 180,
          arm: { near: { upper: 5, lower: 5 }, far: { upper: 5, lower: 5 } },
          leg: { near: FRONT, far: BACK },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 45, y: 67 },
          torso: 178,
          head: 180,
          arm: { near: { upper: 5, lower: 5 }, far: { upper: 5, lower: 5 } },
          leg: { near: FRONT, far: BACK },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014", "crossley-2016"],
};
