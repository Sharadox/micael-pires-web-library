import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const hold = (hip: { x: number; y: number }, torso: number): Pose =>
  poseReach(
    {
      hip,
      torso,
      head: 180,
      arm: { near: { to: { x: 60, y: 52 }, bend: "clockwise" }, far: { to: { x: 60, y: 52 }, bend: "clockwise" } },
      leg: {
        near: { to: { x: 46, y: 90 }, bend: "counterclockwise", foot: 90 },
        far: { to: { x: 46, y: 90 }, bend: "counterclockwise", foot: 90 },
      },
    },
    "right",
  );

/**
 * Supported deep squat: holding a table, sinking slowly into a deep squat and resting there, to keep the hips, knees
 * and ankles able to reach the floor.
 *
 * @example
 * SUPPORTED_DEEP_SQUAT.equipment; // ["floor", "table"]
 */
export const SUPPORTED_DEEP_SQUAT: TrainingExercise = {
  identifier: "supported-deep-squat",
  title: { en: "Supported Deep Squat", pt: "Agachamento Profundo Apoiado" },
  description: {
    en: "Holding the edge of a sturdy table, you lower into a deep squat as far as is comfortable and rest there. It keeps the hips, ankles and back able to get down to the floor and up again, a skill that fades with age if unused.",
    pt: "Agarrado à borda de uma mesa firme, desces para um agachamento profundo até onde for confortável e ficas aí. Mantém a anca, os tornozelos e as costas capazes de descer ao chão e voltar a subir, uma capacidade que se perde com a idade se não for usada.",
  },
  category: "mobility",
  qualities: ["mobility", "flexibility"],
  muscles: { primary: ["hip-flexors", "adductors", "calves"], secondary: ["quadriceps", "glutes", "lower-back"] },
  equipment: ["floor", "table"],
  measure: "seconds",
  perSide: false,
  steps: [
    {
      en: "Stand facing a sturdy table that won't slide, feet a little wider than your hips, toes turned slightly out, and hold its edge.",
      pt: "Fica de frente para uma mesa firme que não deslize, pés um pouco mais afastados do que a anca, pontas ligeiramente para fora, e agarra a borda.",
    },
    {
      en: "Sit your hips down and back slowly, using your arms as much as you need, heels staying on the floor.",
      pt: "Baixa a anca devagar, para baixo e para trás, usando os braços o quanto precisares, com os calcanhares sempre no chão.",
    },
    {
      en: "Stop at the depth that feels comfortable for your knees, with the knees following the line of the toes.",
      pt: "Para na profundidade que for confortável para os joelhos, com os joelhos a seguir a linha dos dedos dos pés.",
    },
    {
      en: "Rest there 20 to 45 seconds, shifting gently side to side, then push through the heels and use the table to stand up.",
      pt: "Fica aí 20 a 45 segundos, mexendo-te suavemente de um lado para o outro, depois empurra pelos calcanhares e usa a mesa para te levantares.",
    },
  ],
  mistakes: [
    {
      en: "Heels lifting off the floor: widen the stance, turn the toes out a little more, or put a folded towel under the heels.",
      pt: "Calcanhares a levantar do chão: afasta mais os pés, vira as pontas um pouco mais para fora ou põe uma toalha dobrada debaixo dos calcanhares.",
    },
    {
      en: "Knees caving toward each other: push them gently out over the second toes.",
      pt: "Joelhos a cair um para o outro: empurra-os suavemente para fora, alinhados com o segundo dedo.",
    },
    {
      en: "Dropping into the bottom fast: lower over three or four seconds, holding the table.",
      pt: "Cair para o fundo depressa: desce durante três ou quatro segundos, agarrado à mesa.",
    },
  ],
  breathing: {
    en: "Breathe slowly and deeply in the bottom; let each breath out sink you a little lower if it feels good.",
    pt: "Respira devagar e fundo em baixo; deixa que cada expiração te faça descer um pouco mais, se souber bem.",
  },
  easier: [
    { exercise: "box-squat" },
    {
      text: {
        en: "Stop higher, with a cushion or low stool under the hips to sit on.",
        pt: "Para mais acima, com uma almofada ou banco baixo debaixo da anca para te sentares.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Let go of the table one hand at a time, and later hold the deep squat with no support at all.",
        pt: "Larga a mesa uma mão de cada vez e, mais tarde, mantém o agachamento profundo sem apoio nenhum.",
      },
    },
    { exercise: "bodyweight-squat" },
  ],
  kneeNote: {
    en: "Deep knee bending is safe for healthy knees when it is slow and supported, but it is the position knees that hurt easily notice first: go only as deep as stays below 3 out of 10, keep the knees over the second toes, and stay higher (on a cushion) for weeks if needed.",
    pt: "Dobrar muito o joelho é seguro para joelhos saudáveis quando é lento e apoiado, mas é a posição que joelhos sensíveis notam primeiro: desce só até onde a dor fica abaixo de 3 em 10, mantém os joelhos alinhados com o segundo dedo e fica mais acima (numa almofada) durante semanas se for preciso.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }, { kind: "table", x: 58, width: 30, height: 38 }],
    highlight: ["hip", "near-ankle"],
    poses: [hold({ x: 45, y: 54.5 }, 165), hold({ x: 38, y: 80 }, 145)],
  },
};
