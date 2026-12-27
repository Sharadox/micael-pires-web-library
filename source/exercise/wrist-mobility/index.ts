import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const rock = (hipX: number, torso: number): Pose =>
  poseReach(
    {
      hip: { x: hipX, y: 72 },
      torso,
      head: torso + 5,
      arm: { near: { to: { x: 60, y: 90 }, bend: "clockwise" }, far: { to: { x: 60, y: 90 }, bend: "clockwise" } },
      leg: { near: { upper: 0, lower: -90, foot: -90 }, far: { upper: 0, lower: -90, foot: -90 } },
    },
    "right",
  );

/**
 * Wrist mobility: on hands and knees, rocking gently over the hands to keep the wrists supple for typing and push-ups.
 *
 * @example
 * WRIST_MOBILITY.title.pt; // "Mobilidade dos Pulsos"
 */
export const WRIST_MOBILITY: TrainingExercise = {
  identifier: "wrist-mobility",
  title: { en: "Wrist Mobility", pt: "Mobilidade dos Pulsos" },
  description: {
    en: "Gentle rocks over the hands and wrist circles that keep the wrists supple. They balance hours of keyboard and mouse work and prepare the wrists for push-ups and planks.",
    pt: "Balanços suaves sobre as mãos e círculos com os pulsos que os mantêm flexíveis. Equilibram horas de teclado e rato e preparam os pulsos para as flexões e as pranchas.",
  },
  category: "mobility",
  qualities: ["mobility", "flexibility"],
  muscles: { primary: ["forearm"], secondary: ["front-shoulder"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Start with ten slow wrist circles each way, fingers loosely interlaced, standing or sitting.",
      pt: "Começa com dez círculos lentos dos pulsos para cada lado, com os dedos entrelaçados sem força, de pé ou sentado.",
    },
    {
      en: "Kneel on all fours on a padded floor, hands under your shoulders, fingers spread and pointing forward.",
      pt: "Põe-te de gatas num chão almofadado, mãos por baixo dos ombros, dedos abertos e virados para a frente.",
    },
    {
      en: "Keeping your palms flat, slowly rock your shoulders forward past your hands until you feel a gentle stretch in the forearms.",
      pt: "Com as palmas bem assentes, leva devagar os ombros para a frente das mãos até sentires um alongamento suave nos antebraços.",
    },
    {
      en: "Rock back toward your heels, then forward again: ten slow rocks, then turn the fingers out to the sides and do ten more.",
      pt: "Balança para trás em direção aos calcanhares e de novo para a frente: dez balanços lentos, depois vira os dedos para os lados e faz mais dez.",
    },
  ],
  mistakes: [
    {
      en: "Letting the heel of the hand lift off the floor: rock only as far as the whole palm stays down.",
      pt: "Deixar a base da mão levantar do chão: balança só até onde a palma toda fica assente.",
    },
    {
      en: "Pushing into a sharp or tingling feeling: back off to a mild stretch; tingling fingers mean stop.",
      pt: "Forçar até sentir uma dor aguda ou formigueiro: recua para um alongamento suave; dedos a formigar significam parar.",
    },
    {
      en: "Bending the elbows to go further: keep the arms straight and move from the shoulders.",
      pt: "Dobrar os cotovelos para ir mais longe: mantém os braços esticados e mexe-te a partir dos ombros.",
    },
  ],
  breathing: {
    en: "Breathe slowly and evenly; breathe out as you rock forward into the stretch.",
    pt: "Respira devagar e de forma regular; expira ao balançar para a frente, para o alongamento.",
  },
  easier: [
    {
      text: {
        en: "Standing, with your hands flat on a table instead of the floor, so less weight goes through the wrists.",
        pt: "De pé, com as mãos assentes numa mesa em vez do chão, para que passe menos peso pelos pulsos.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Fingers pointing back toward the knees, rocking gently back to stretch the front of the forearms.",
        pt: "Dedos virados para trás, em direção aos joelhos, a balançar suavemente para trás para alongar a frente dos antebraços.",
      },
    },
    { exercise: "plank-shoulder-tap" },
  ],
  kneeNote: {
    en: "Pad the knees with a folded towel, as for any kneeling work; if kneeling bothers them, do the standing version at a table.",
    pt: "Almofada os joelhos com uma toalha dobrada, como em qualquer trabalho de joelhos; se estar de joelhos os incomodar, faz a versão de pé numa mesa.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["near-hand"],
    poses: [rock(33, 106), rock(38, 103)],
  },
};
