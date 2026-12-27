import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const ARMS_ON_FLOOR = {
  near: { to: { x: 40, y: 89 }, bend: "counterclockwise" },
  far: { to: { x: 40, y: 89 }, bend: "counterclockwise" },
} as const;

/**
 * The sliding leg curl: in a bridge, heels on a towel on a smooth floor, slide the feet out and pull them back in.
 * The home way to load the hamstrings as knee benders.
 *
 * @example
 * SLIDING_LEG_CURL.equipment; // ["floor", "towel"]
 */
export const SLIDING_LEG_CURL: TrainingExercise = {
  identifier: "sliding-leg-curl",
  title: { en: "Sliding Leg Curl", pt: "Flexão de Pernas a Deslizar" },
  description: {
    en: "Lying on your back with your heels on a towel on a smooth floor, you lift your hips and slide your heels away and back toward you. It works the hamstrings both at the hip and at the knee, the way sprinting and kicking load them, and strong hamstrings help protect the knee.",
    pt: "Deitado de costas com os calcanhares numa toalha sobre um chão liso, sobes a anca e deslizas os calcanhares para longe e de volta para ti. Trabalha os isquiotibiais tanto na anca como no joelho, como a corrida rápida e os pontapés os carregam, e isquiotibiais fortes ajudam a proteger o joelho.",
  },
  category: "legs",
  qualities: ["strength", "endurance"],
  muscles: { primary: ["hamstrings"], secondary: ["glutes", "calves", "abdominals"] },
  equipment: ["floor", "towel"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Lie on your back on a smooth floor (wood or tiles) with your knees bent and both heels on a folded towel.",
      pt: "Deita-te de costas num chão liso (madeira ou mosaico) com os joelhos dobrados e os dois calcanhares numa toalha dobrada.",
    },
    {
      en: "Press your arms into the floor and lift your hips into a bridge.",
      pt: "Pressiona os braços contra o chão e sobe a anca para uma ponte.",
    },
    {
      en: "Keeping the hips up, slide your heels away slowly, for about three seconds, until your legs are almost straight.",
      pt: "Com a anca em cima, desliza os calcanhares para longe devagar, durante cerca de três segundos, até as pernas ficarem quase esticadas.",
    },
    {
      en: "Dig your heels down and pull them back toward your glutes to return to the bridge; lower the hips only at the end of the set.",
      pt: "Crava os calcanhares e puxa-os de volta para os glúteos para voltares à ponte; só baixas a anca no fim da série.",
    },
  ],
  mistakes: [
    {
      en: "Hips dropping as the legs straighten: slide out only as far as you can keep the hips lifted.",
      pt: "Anca a cair quando as pernas esticam: desliza só até onde consegues manter a anca levantada.",
    },
    {
      en: "Cramping in the back of the thigh: shorten the slide, rest, and build up the range over several weeks.",
      pt: "Cãibras na parte de trás da coxa: encurta o deslize, descansa e aumenta a amplitude ao longo de várias semanas.",
    },
    {
      en: "Rushing the slide out: the slow way out is where the hamstrings get strongest; take three seconds.",
      pt: "Deslizar para fora à pressa: é na saída lenta que os isquiotibiais ficam mais fortes; demora três segundos.",
    },
  ],
  breathing: {
    en: "Breathe in as the heels slide out, breathe out as you pull them back in.",
    pt: "Inspira enquanto os calcanhares deslizam para fora e expira ao puxá-los de volta.",
  },
  easier: [
    {
      text: {
        en: "Hamstring walkouts: from a bridge, walk your heels out in small steps and back in, without a towel.",
        pt: "Passos de isquiotibiais: a partir de uma ponte, leva os calcanhares para a frente em passos curtos e volta, sem toalha.",
      },
    },
    { exercise: "glute-bridge" },
  ],
  harder: [
    {
      text: {
        en: "Single-leg sliding curl: one heel on the towel, the other leg lifted.",
        pt: "Flexão a deslizar a uma perna: um calcanhar na toalha e a outra perna levantada.",
      },
    },
    { exercise: "nordic-hamstring-curl" },
  ],
  kneeNote: {
    en: "The knee bends and straightens with no body weight pressing down on it, which knees usually tolerate well. Don't let the legs snap fully straight; keep the knees in line with the second toes. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop.",
    pt: "O joelho dobra e estica sem o peso do corpo a carregar por cima, o que os joelhos costumam aguentar bem. Não deixes as pernas esticar de golpe até ao fim; mantém os joelhos alinhados com o segundo dedo do pé. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }, { kind: "path", from: { x: 60, y: 90 }, to: { x: 76, y: 90 } }],
    highlight: ["near-knee", "hip"],
    poses: [
      poseReach(
        {
          hip: { x: 40, y: 72 },
          torso: -62.5,
          head: -90,
          arm: ARMS_ON_FLOOR,
          leg: {
            near: { to: { x: 62, y: 89 }, bend: "counterclockwise", foot: 150 },
            far: { to: { x: 62, y: 89 }, bend: "counterclockwise", foot: 150 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 40, y: 78 },
          torso: -72,
          head: -90,
          arm: ARMS_ON_FLOOR,
          leg: {
            near: { to: { x: 75, y: 89 }, bend: "counterclockwise", foot: 170 },
            far: { to: { x: 75, y: 89 }, bend: "counterclockwise", foot: 170 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014"],
};
