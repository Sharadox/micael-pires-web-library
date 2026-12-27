import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";

const pose = (angle: number) =>
  poseGround(
    {
      hip: { x: 50, y: 54 },
      torso: 180,
      head: 180,
      arm: { near: { upper: angle, lower: angle }, far: { upper: angle, lower: angle } },
      leg: { near: { upper: 0, lower: 0, foot: 90 }, far: { upper: 0, lower: 0, foot: 90 } },
    },
    "right",
  );

/**
 * Arm circles: big, slow circles with straight arms, forward and then backward, to warm the shoulders.
 *
 * @example
 * ARM_CIRCLE.measure; // "repetitions"
 */
export const ARM_CIRCLE: TrainingExercise = {
  identifier: "arm-circle",
  title: { en: "Arm Circle", pt: "Círculos de Braços" },
  description: {
    en: "Draw big, slow circles with straight arms, first forward and then backward. It takes the shoulders through their whole range and warms them before push and pull days, boxing, and the hours of keyboard work that keep the arms forward.",
    pt: "Desenha círculos grandes e lentos com os braços esticados, primeiro para a frente e depois para trás. Leva os ombros por toda a sua amplitude e aquece-os antes dos dias de empurrar e de puxar, do boxe e das horas ao teclado que deixam os braços sempre à frente.",
  },
  category: "warm-up",
  qualities: ["mobility"],
  muscles: { primary: ["front-shoulder", "side-shoulder", "rear-shoulder"], secondary: ["upper-back", "chest"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Stand tall with your feet hip-width apart and your arms by your sides.",
      pt: "Fica de pé e direito, com os pés à largura da anca e os braços ao lado do corpo.",
    },
    {
      en: "Raise your straight arms forward and up, past your ears, and back down behind you in one smooth circle.",
      pt: "Levanta os braços esticados para a frente e para cima, passando pelas orelhas, e desce-os por trás num círculo suave.",
    },
    {
      en: "Start with small circles and make them bigger, keeping the ribs down and the stomach lightly braced.",
      pt: "Começa com círculos pequenos e vai aumentando, com as costelas em baixo e a barriga ligeiramente firme.",
    },
    {
      en: "After the forward circles, do the same number backward.",
      pt: "Depois dos círculos para a frente, faz o mesmo número para trás.",
    },
  ],
  mistakes: [
    {
      en: "Arching the lower back as the arms go overhead: brace the stomach and keep the ribs down.",
      pt: "Arquear a zona lombar quando os braços passam acima da cabeça: firma a barriga e mantém as costelas em baixo.",
    },
    {
      en: "Shrugging the shoulders up: keep the neck long and the shoulders relaxed.",
      pt: "Encolher os ombros: mantém o pescoço comprido e os ombros descontraídos.",
    },
    {
      en: "Fast, flailing circles: slow, controlled circles warm the joint better.",
      pt: "Círculos rápidos e descontrolados: círculos lentos e controlados aquecem melhor a articulação.",
    },
  ],
  breathing: {
    en: "Breathe in as the arms rise, breathe out as they come down.",
    pt: "Inspira quando os braços sobem e expira quando descem.",
  },
  easier: [
    {
      text: {
        en: "Small circles with bent elbows, fingertips on the shoulders.",
        pt: "Círculos pequenos com os cotovelos dobrados e as pontas dos dedos nos ombros.",
      },
    },
  ],
  harder: [{ exercise: "towel-shoulder-dislocate" }],
  kneeNote: {
    en: "Stand on soft, unlocked knees; the knees don't work in this exercise. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Fica de pé com os joelhos soltos, sem os trancar; os joelhos não trabalham neste exercício. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder"],
    poses: [pose(0), pose(90), pose(180), pose(270)],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
