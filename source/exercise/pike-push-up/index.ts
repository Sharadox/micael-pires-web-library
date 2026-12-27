import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The pike push-up: hips high, pressing the head toward the floor to train the shoulders overhead.
 *
 * @example
 * PIKE_PUSH_UP.title.en; // "Pike Push-Up"
 */
export const PIKE_PUSH_UP: TrainingExercise = {
  identifier: "pike-push-up",
  title: { en: "Pike Push-Up", pt: "Flexão em Pique" },
  description: {
    en: "A push-up with your hips high in an upside-down V, lowering the top of your head toward the floor. It trains pressing overhead, for strong shoulders, without any weights.",
    pt: "Uma flexão com a anca alta, num V invertido, a levar o topo da cabeça em direção ao chão. Treina o empurrar acima da cabeça, para ombros fortes, sem pesos nenhuns.",
  },
  category: "push",
  qualities: ["strength", "muscle-growth", "mobility"],
  muscles: {
    primary: ["front-shoulder", "side-shoulder", "triceps"],
    secondary: ["upper-back", "abdominals", "hamstrings"],
  },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Start in a plank, then walk your feet toward your hands until your hips are high and your body makes an upside-down V.",
      pt: "Começa numa prancha e depois aproxima os pés das mãos até a anca ficar alta e o corpo fazer um V invertido.",
    },
    {
      en: "Hands shoulder-width apart, arms straight, head between your arms; bend your knees a little if your hamstrings are tight.",
      pt: "Mãos à largura dos ombros, braços esticados, cabeça entre os braços; dobra um pouco os joelhos se tiveres os isquiotibiais rígidos.",
    },
    {
      en: "Bend your elbows to lower the top of your head toward a point just in front of your hands, over two to three seconds.",
      pt: "Dobra os cotovelos para levar o topo da cabeça a um ponto logo à frente das mãos, durante dois a três segundos.",
    },
    {
      en: "Stop a few centimeters above the floor, then press back up until your arms are straight.",
      pt: "Para a poucos centímetros do chão e depois empurra de volta até os braços ficarem esticados.",
    },
  ],
  mistakes: [
    {
      en: "Hips dropping into a push-up: keep the hips high so the press goes overhead.",
      pt: "Anca a descer para uma flexão normal: mantém a anca alta para o empurrar ser acima da cabeça.",
    },
    {
      en: "Head going straight down between the hands: aim slightly ahead of them, making a triangle with your hands and head.",
      pt: "Cabeça a descer mesmo entre as mãos: aponta um pouco à frente delas, a formar um triângulo com as mãos e a cabeça.",
    },
    {
      en: "Elbows flaring wide: keep them pointing back, at about 45 degrees.",
      pt: "Cotovelos muito abertos: mantém-nos virados para trás, a uns 45 graus.",
    },
  ],
  breathing: {
    en: "Breathe in as you lower, breathe out as you press up.",
    pt: "Inspira ao descer e expira ao empurrar para cima.",
  },
  easier: [
    {
      text: {
        en: "Keep the feet further back, so the hips are lower.",
        pt: "Mantém os pés mais atrás, para a anca ficar mais baixa.",
      },
    },
    { exercise: "push-up" },
  ],
  harder: [{ exercise: "elevated-pike-push-up" }],
  kneeNote: {
    en: "The knees take little load; bend them a little if your hamstrings pull. Stop if the knees, or anything else, hurt sharply, or if pain grows past 3 out of 10.",
    pt: "Os joelhos levam pouca carga; dobra-os um pouco se os isquiotibiais puxarem. Para se sentires uma dor aguda nos joelhos, ou noutro lado, ou se a dor passar de 3 em 10.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder"],
    poses: [
      poseReach(
        {
          hip: { x: 42, y: 50 },
          torso: 55,
          head: 55,
          arm: { near: { to: { x: 66, y: 90 }, bend: "clockwise" }, far: { to: { x: 66, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 34, y: 85 }, bend: "counterclockwise", foot: 20 },
            far: { to: { x: 34, y: 85 }, bend: "counterclockwise", foot: 20 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 45, y: 54 },
          torso: 38,
          head: 38,
          arm: { near: { to: { x: 66, y: 90 }, bend: "clockwise" }, far: { to: { x: 66, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 34, y: 85 }, bend: "counterclockwise", foot: 20 },
            far: { to: { x: 34, y: 85 }, bend: "counterclockwise", foot: 20 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
