import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The wide push-up: a push-up with the hands set wide, putting more of the work on the chest.
 *
 * @example
 * WIDE_PUSH_UP.title.en; // "Wide Push-Up"
 */
export const WIDE_PUSH_UP: TrainingExercise = {
  identifier: "wide-push-up",
  title: { en: "Wide Push-Up", pt: "Flexão com Mãos Afastadas" },
  description: {
    en: "A push-up with your hands about one and a half shoulder-widths apart. The wider hands shift more of the work to the chest and shorten the range for the triceps, a useful variation for chest endurance.",
    pt: "Uma flexão com as mãos a cerca de uma vez e meia a largura dos ombros. As mãos mais afastadas passam mais trabalho para o peito e encurtam a amplitude para os tríceps, uma variante útil para a resistência do peito.",
  },
  category: "push",
  qualities: ["strength", "endurance", "muscle-growth"],
  muscles: { primary: ["chest", "front-shoulder"], secondary: ["triceps", "abdominals"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Set your hands about one and a half shoulder-widths apart, fingers pointing forward or slightly out.",
      pt: "Coloca as mãos a cerca de uma vez e meia a largura dos ombros, com os dedos para a frente ou ligeiramente para fora.",
    },
    {
      en: "Step back into a straight plank, glutes and stomach tight.",
      pt: "Recua para uma prancha direita, com os glúteos e a barriga firmes.",
    },
    {
      en: "Lower your chest between your hands over two to three seconds, elbows bending out and slightly back.",
      pt: "Desce o peito entre as mãos durante dois a três segundos, com os cotovelos a dobrar para fora e ligeiramente para trás.",
    },
    {
      en: "Stop when your elbows reach about shoulder height, then press back up to straight arms.",
      pt: "Para quando os cotovelos chegarem mais ou menos à altura dos ombros e empurra de volta até esticar os braços.",
    },
  ],
  mistakes: [
    {
      en: "Hands so wide that the shoulders pinch at the front: bring them in until the bottom feels comfortable.",
      pt: "Mãos tão afastadas que os ombros apertam à frente: aproxima-as até o fundo do movimento ser confortável.",
    },
    {
      en: "Dropping below elbow height and hanging on the shoulders: stop when the upper arms are level with the body.",
      pt: "Descer abaixo da altura dos cotovelos e ficar pendurado nos ombros: para quando os braços estiverem ao nível do corpo.",
    },
    {
      en: "Sagging hips: squeeze the glutes, or do it from the knees.",
      pt: "Anca a cair: contrai os glúteos, ou faz a partir dos joelhos.",
    },
  ],
  breathing: {
    en: "Breathe in as you lower, breathe out as you push up.",
    pt: "Inspira ao descer e expira ao empurrar para cima.",
  },
  easier: [
    { exercise: "push-up" },
    { text: { en: "Do it from the knees, on a folded towel.", pt: "Faz a partir dos joelhos, numa toalha dobrada." } },
  ],
  harder: [{ exercise: "archer-push-up" }],
  kneeNote: {
    en: "The knees stay straight and only hold the line, so this is usually kind to them. If you do it from the knees, kneel on a folded towel. If anything hurts sharply, or pain grows past 3 out of 10, stop.",
    pt: "Os joelhos ficam esticados e só ajudam a manter a linha, por isso costuma ser suave para eles. Se a fizeres de joelhos, ajoelha-te numa toalha dobrada. Se sentires uma dor aguda, ou se a dor passar de 3 em 10, para.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder"],
    poses: [
      poseReach(
        {
          hip: { x: 48.4, y: 73.7 },
          torso: 107,
          head: 112,
          arm: { near: { to: { x: 71, y: 90 }, bend: "clockwise" }, far: { to: { x: 74, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 49.9, y: 82.3 },
          torso: 93,
          head: 98,
          arm: { near: { to: { x: 71, y: 90 }, bend: "clockwise" }, far: { to: { x: 74, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009", "schoenfeld-2017"],
};
