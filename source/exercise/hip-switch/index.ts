import type { Leg, Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

type LegDraft = { to: { x: number; y: number }; bend: "counterclockwise"; foot: number } | Leg;

const seated = (near: LegDraft, far: LegDraft): Pose =>
  poseReach(
    {
      hip: { x: 42, y: 86 },
      torso: 172,
      head: 180,
      arm: { near: { to: { x: 28, y: 90 }, bend: "clockwise" }, far: { to: { x: 28, y: 90 }, bend: "clockwise" } },
      leg: {
        near,
        far,
      },
    },
    "right",
  );

/**
 * The 90/90 hip switch: seated with both knees bent at right angles, the knees swing from one side to the other,
 * turning each hip in and out.
 *
 * @example
 * HIP_SWITCH.title.en; // "90/90 Hip Switch"
 */
export const HIP_SWITCH: TrainingExercise = {
  identifier: "hip-switch",
  title: { en: "90/90 Hip Switch", pt: "Troca de Anca 90/90" },
  description: {
    en: "Seated on the floor with both knees bent at right angles, you let the knees swing over to one side and then the other. It rotates each hip inward and outward, a range that sitting and running never use and that the hips lose with age.",
    pt: "Sentado no chão com os dois joelhos dobrados em ângulo reto, deixas os joelhos tombar para um lado e depois para o outro. Roda cada anca para dentro e para fora, uma amplitude que estar sentado e correr nunca usam e que a anca perde com a idade.",
  },
  category: "mobility",
  qualities: ["mobility", "flexibility"],
  muscles: { primary: ["glutes", "hip-flexors"], secondary: ["adductors", "abductors", "lower-back"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Sit on the floor with your feet flat, a bit wider than your hips, knees bent, hands on the floor behind you.",
      pt: "Senta-te no chão com os pés assentes, um pouco mais afastados do que a anca, joelhos dobrados e mãos no chão atrás de ti.",
    },
    {
      en: "Let both knees fall slowly to the right until they rest near the floor: the right leg turned out in front, the left turned in to the side.",
      pt: "Deixa os dois joelhos tombar devagar para a direita até ficarem perto do chão: a perna direita rodada para fora à frente e a esquerda rodada para dentro ao lado.",
    },
    {
      en: "Sit tall for a breath, then lift both knees back through the middle.",
      pt: "Endireita-te durante uma respiração e depois levanta os dois joelhos de volta ao meio.",
    },
    {
      en: "Let them fall to the left; keep switching side to side, eight to ten switches, as smoothly as you can.",
      pt: "Deixa-os tombar para a esquerda; continua a trocar de um lado para o outro, oito a dez trocas, o mais suave que conseguires.",
    },
  ],
  mistakes: [
    {
      en: "Forcing the inward-turning knee down to the floor: let it rest wherever it stops; the range grows with weeks.",
      pt: "Forçar o joelho que roda para dentro até ao chão: deixa-o ficar onde parar; a amplitude cresce com as semanas.",
    },
    {
      en: "Collapsing the back into a slump: sit tall, leaning on your hands as much as you need.",
      pt: "Deixar as costas afundar: senta-te direito, apoiado nas mãos o quanto precisares.",
    },
    {
      en: "Throwing the knees over with momentum: move slowly, about two seconds each way.",
      pt: "Atirar os joelhos com balanço: mexe-te devagar, cerca de dois segundos para cada lado.",
    },
  ],
  breathing: {
    en: "Breathe out as the knees fall to a side, breathe in as they come back up.",
    pt: "Expira quando os joelhos tombam para um lado e inspira quando voltam a subir.",
  },
  easier: [
    {
      text: {
        en: "Feet wider apart and a smaller swing, leaning back on your hands, stopping well before any pinch.",
        pt: "Pés mais afastados e um movimento mais pequeno, inclinado para trás sobre as mãos, parando bem antes de qualquer aperto.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Hands off the floor, arms folded in front, switching with the trunk tall the whole time.",
        pt: "Mãos fora do chão, braços cruzados à frente, a trocar com o tronco direito o tempo todo.",
      },
    },
    {
      text: {
        en: "At each side, lean the chest gently over the front shin for a 20-second glute stretch.",
        pt: "Em cada lado, inclina suavemente o peito sobre a canela da frente para alongar o glúteo durante 20 segundos.",
      },
    },
  ],
  kneeNote: {
    en: "The hips do the turning here, not the knees: if the inside of a knee feels pinched or twisted, widen the feet and make the swing smaller. Never press a knee down with your hands.",
    pt: "Aqui quem roda é a anca, não o joelho: se a parte de dentro de um joelho sentir aperto ou torção, afasta mais os pés e faz o movimento mais pequeno. Nunca empurres um joelho para baixo com as mãos.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["hip"],
    poses: [
      seated(
        { to: { x: 62, y: 89 }, bend: "counterclockwise", foot: 90 },
        { to: { x: 62, y: 89 }, bend: "counterclockwise", foot: 90 },
      ),
      seated({ upper: 85, lower: -95, foot: -60 }, { upper: 80, lower: -100, foot: -60 }),
    ],
  },
};
