import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The diamond push-up: a push-up with the hands close together, the hardest on the triceps.
 *
 * @example
 * DIAMOND_PUSH_UP.title.en; // "Diamond Push-Up"
 */
export const DIAMOND_PUSH_UP: TrainingExercise = {
  identifier: "diamond-push-up",
  title: { en: "Diamond Push-Up", pt: "Flexão Diamante" },
  description: {
    en: "A push-up with your hands close together under your chest, thumbs and index fingers almost forming a diamond. Keeping the elbows close makes the triceps do much more of the work.",
    pt: "Uma flexão com as mãos juntas por baixo do peito, com os polegares e os indicadores quase a formar um diamante. Com os cotovelos junto ao corpo, os tríceps fazem muito mais trabalho.",
  },
  category: "push",
  qualities: ["strength", "muscle-growth"],
  muscles: { primary: ["triceps", "chest"], secondary: ["front-shoulder", "abdominals"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Put your hands close together under your chest; start with them a hand's width apart if the full diamond hurts your wrists.",
      pt: "Põe as mãos juntas por baixo do peito; começa com elas a um palmo de distância se o diamante completo te doer nos pulsos.",
    },
    {
      en: "Step back into a straight plank, glutes and stomach tight.",
      pt: "Recua para uma prancha direita, com os glúteos e a barriga firmes.",
    },
    {
      en: "Lower your chest toward your hands over two to three seconds, elbows brushing your sides and pointing back.",
      pt: "Desce o peito em direção às mãos durante dois a três segundos, com os cotovelos a roçar o corpo e virados para trás.",
    },
    {
      en: "Stop just above your hands, then press back up to straight arms.",
      pt: "Para logo acima das mãos e depois empurra de volta até esticar os braços.",
    },
  ],
  mistakes: [
    {
      en: "Elbows flaring out to the sides: keep them close to your ribs, pointing back.",
      pt: "Cotovelos a abrir para os lados: mantém-nos junto às costelas, virados para trás.",
    },
    {
      en: "Wrists hurting from the angle: widen the hands a little or turn the fingers slightly out.",
      pt: "Pulsos a doer pelo ângulo: afasta um pouco as mãos ou roda os dedos ligeiramente para fora.",
    },
    {
      en: "Losing the plank on the last repetitions: stop the set, or finish on the knees.",
      pt: "Perder a prancha nas últimas repetições: termina a série, ou acaba de joelhos.",
    },
  ],
  breathing: {
    en: "Breathe in as you lower, breathe out as you push up.",
    pt: "Inspira ao descer e expira ao empurrar para cima.",
  },
  easier: [
    { text: { en: "Do it with the hands on a table, close together.", pt: "Faz com as mãos juntas numa mesa." } },
    { text: { en: "Do it from the knees, on a folded towel.", pt: "Faz a partir dos joelhos, numa toalha dobrada." } },
    { exercise: "push-up" },
  ],
  harder: [{ exercise: "archer-push-up" }, { exercise: "pseudo-planche-lean" }],
  kneeNote: {
    en: "The knees stay straight and only hold the line, so this is usually kind to them. From the knees, kneel on a folded towel. If anything hurts sharply, or pain grows past 3 out of 10, stop.",
    pt: "Os joelhos ficam esticados e só ajudam a manter a linha, por isso costuma ser suave para eles. De joelhos, ajoelha-te numa toalha dobrada. Se sentires uma dor aguda, ou se a dor passar de 3 em 10, para.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["near-elbow"],
    poses: [
      poseReach(
        {
          hip: { x: 48.6, y: 74.4 },
          torso: 105.9,
          head: 111,
          arm: { near: { to: { x: 66, y: 90 }, bend: "clockwise" }, far: { to: { x: 66, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 50, y: 83.7 },
          torso: 90.8,
          head: 96,
          arm: { near: { to: { x: 66, y: 90 }, bend: "clockwise" }, far: { to: { x: 66, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["schoenfeld-2017"],
};
