import type { Limb } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const GUARD = { near: { upper: 25, lower: 160 }, far: { upper: 12, lower: 168 } };

const stance = (hipX: number, torso: number, arm: { near: Limb; far: Limb }, rearFoot = 60) =>
  poseGround(
    poseReach(
      {
        hip: { x: hipX, y: 57 },
        torso,
        head: 180,
        arm,
        leg: {
          near: { to: { x: 59, y: 89 }, bend: "counterclockwise", foot: 90 },
          far: { to: { x: 37, y: 86 }, bend: "counterclockwise", foot: rearFoot },
        },
      },
      "right",
    ),
    "right",
  );

/**
 * Shadow boxing: boxing stance, guard, jab and cross thrown at the air, with light footwork, in timed rounds.
 *
 * @example
 * SHADOW_BOXING.measure; // "minutes"
 */
export const SHADOW_BOXING: TrainingExercise = {
  identifier: "shadow-boxing",
  title: { en: "Shadow Boxing", pt: "Boxe de Sombra" },
  description: {
    en: "Throw punches at the air from a boxing stance: guard up, jab with the front hand, cross with the back hand, and move your feet between combinations. Done in rounds, it is real cardio without impact, trains coordination, rhythm and shoulder endurance, and lays the groundwork if you take up boxing one day.",
    pt: "Dá socos ao ar a partir da posição de boxe: guarda em cima, direto com a mão da frente, cruzado com a mão de trás, e mexe os pés entre as combinações. Feito em assaltos, é cardio a sério sem impacto, treina a coordenação, o ritmo e a resistência dos ombros, e prepara o terreno se um dia começares a fazer boxe.",
  },
  category: "agility",
  qualities: ["cardio", "agility", "endurance", "balance"],
  muscles: {
    primary: ["heart-and-lungs", "front-shoulder", "obliques"],
    secondary: ["triceps", "chest", "calves", "glutes"],
  },
  equipment: ["floor"],
  measure: "minutes",
  perSide: false,
  steps: [
    {
      en: "Stance: feet a little wider than your hips, the left foot a step ahead (the right if you are left-handed), back heel slightly raised, knees soft.",
      pt: "Posição: pés um pouco mais afastados do que a anca, o pé esquerdo um passo à frente (o direito se fores canhoto), o calcanhar de trás ligeiramente levantado e os joelhos soltos.",
    },
    {
      en: "Guard: fists by your cheeks, elbows in front of your ribs, chin slightly down.",
      pt: "Guarda: punhos junto às bochechas, cotovelos à frente das costelas e queixo ligeiramente para baixo.",
    },
    {
      en: "Jab: shoot the front fist straight out at chin height, turning it palm down, and bring it straight back to the cheek; never lock the elbow hard.",
      pt: "Direto: lança o punho da frente a direito à altura do queixo, rodando-o com a palma para baixo, e trá-lo de volta à bochecha pelo mesmo caminho; nunca estiques o cotovelo com força até ao fim.",
    },
    {
      en: "Cross: turn the back hip and back foot as the back fist goes straight out, then return to guard.",
      pt: "Cruzado: roda a anca e o pé de trás enquanto o punho de trás vai a direito para a frente e depois volta à guarda.",
    },
    {
      en: "Between combinations, take small steps forward, back and to the sides, then rest between rounds as prescribed.",
      pt: "Entre combinações, dá pequenos passos para a frente, para trás e para os lados e descansa entre assaltos como estiver indicado.",
    },
  ],
  mistakes: [
    {
      en: "Snapping punches to a locked elbow: stop just short of full extension, so the elbow is never jarred.",
      pt: "Esticar os socos até trancar o cotovelo: para um pouco antes da extensão completa, para o cotovelo nunca levar um esticão.",
    },
    {
      en: "Dropping the other hand: whichever hand isn't punching stays at the cheek.",
      pt: "Baixar a outra mão: a mão que não está a dar o soco fica sempre junto à bochecha.",
    },
    {
      en: "Standing flat-footed and stiff: stay light, on soft knees, with the back heel slightly up.",
      pt: "Ficar parado com os pés colados e rígido: mantém-te leve, com os joelhos soltos e o calcanhar de trás um pouco levantado.",
    },
  ],
  breathing: {
    en: "Breathe out sharply through the nose with each punch; breathe in between them.",
    pt: "Expira de forma curta pelo nariz em cada soco; inspira entre eles.",
  },
  easier: [
    {
      text: {
        en: "Punch slowly from a still stance, without footwork, in shorter rounds.",
        pt: "Dá socos devagar a partir de uma posição parada, sem trabalho de pés, em assaltos mais curtos.",
      },
    },
    { exercise: "boxer-shuffle" },
  ],
  harder: [
    {
      text: {
        en: "Longer rounds with combinations (jab–jab–cross, jab–cross–hook) and constant footwork.",
        pt: "Assaltos mais longos, com combinações (direto–direto–cruzado, direto–cruzado–gancho) e trabalho de pés constante.",
      },
    },
    { exercise: "rope-free-skipping" },
  ],
  kneeNote: {
    en: "Turn the back foot with the hip on the cross so the knee never twists over a planted foot; keep both knees soft and over the toes. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "No cruzado, roda o pé de trás com a anca, para o joelho nunca torcer sobre um pé preso; mantém os dois joelhos soltos e por cima dos pés. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 2,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder", "hip"],
    poses: [
      stance(47, 178, GUARD),
      stance(48, 175, { near: { upper: 90, lower: 90 }, far: GUARD.far }),
      stance(47, 178, GUARD),
      stance(49, 172, { near: GUARD.near, far: { upper: 90, lower: 90 } }, 40),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011", "world-health-organization-2020"],
};
