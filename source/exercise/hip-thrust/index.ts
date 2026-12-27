import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const FEET = {
  near: { to: { x: 60, y: 89 }, bend: "counterclockwise", foot: 90 },
  far: { to: { x: 60, y: 89 }, bend: "counterclockwise", foot: 90 },
} as const;

/**
 * The hip thrust: a glute bridge with the upper back on a sofa or a sturdy chair, so the hips travel further and the
 * glutes work harder.
 *
 * @example
 * HIP_THRUST.equipment; // ["chair"]
 */
export const HIP_THRUST: TrainingExercise = {
  identifier: "hip-thrust",
  title: { en: "Hip Thrust", pt: "Elevação de Anca" },
  description: {
    en: "With your upper back resting on the edge of a sofa or a sturdy chair against the wall, you drive your hips up until your body is level from shoulders to knees. The longer range makes it the strongest bodyweight exercise for the glutes, the muscles that protect the knees and power running and punching.",
    pt: "Com a parte de cima das costas apoiada na beira de um sofá ou de uma cadeira firme encostada à parede, empurras a anca para cima até o corpo ficar nivelado dos ombros aos joelhos. A amplitude maior faz dele o exercício com o peso do corpo mais forte para os glúteos, os músculos que protegem os joelhos e dão força à corrida e aos socos.",
  },
  category: "legs",
  qualities: ["strength", "muscle-growth", "power"],
  muscles: { primary: ["glutes"], secondary: ["hamstrings", "quadriceps", "abdominals"] },
  equipment: ["chair"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Sit on the floor with your back to a sofa or a chair pushed against the wall, the edge just under your shoulder blades.",
      pt: "Senta-te no chão de costas para um sofá ou uma cadeira encostada à parede, com a beira mesmo por baixo das omoplatas.",
    },
    {
      en: "Plant your feet hip-width apart, far enough forward that your shins are vertical at the top.",
      pt: "Apoia os pés à largura da anca, suficientemente à frente para as canelas ficarem na vertical lá em cima.",
    },
    {
      en: "Tuck your chin a little, brace your stomach and drive through your heels to lift your hips until your thighs and torso are level.",
      pt: "Encolhe um pouco o queixo, firma a barriga e empurra com os calcanhares para subir a anca até as coxas e o tronco ficarem nivelados.",
    },
    {
      en: "Squeeze your glutes for one second at the top, then lower for two to three seconds until your hips nearly touch the floor.",
      pt: "Contrai os glúteos um segundo em cima e depois desce durante dois a três segundos até a anca quase tocar no chão.",
    },
  ],
  mistakes: [
    {
      en: "Arching the lower back at the top: keep the ribs down and the chin tucked; the movement ends when the hips are level.",
      pt: "Arquear a zona lombar lá em cima: mantém as costelas em baixo e o queixo encolhido; o movimento acaba quando a anca fica nivelada.",
    },
    {
      en: "A chair that slides or tips: use a sofa, or put the chair's back against a wall before you start.",
      pt: "Uma cadeira que escorrega ou tomba: usa um sofá, ou encosta as costas da cadeira a uma parede antes de começar.",
    },
    {
      en: "Feet too close, so the knees take over: move them forward until the shins are vertical at the top.",
      pt: "Pés demasiado perto, o que põe os joelhos a trabalhar em vez dos glúteos: afasta-os até as canelas ficarem na vertical lá em cima.",
    },
  ],
  breathing: {
    en: "Breathe out as you drive up, breathe in as you lower.",
    pt: "Expira ao empurrar para cima e inspira ao descer.",
  },
  easier: [{ exercise: "glute-bridge" }],
  harder: [
    {
      text: {
        en: "Single-leg hip thrust: the same movement on one foot, the other knee pulled up toward the chest.",
        pt: "Elevação de anca a uma perna: o mesmo movimento apoiado num só pé, com o outro joelho puxado para o peito.",
      },
    },
    {
      text: {
        en: "Pause for three seconds at the top of every repetition.",
        pt: "Faz uma pausa de três segundos lá em cima em cada repetição.",
      },
    },
  ],
  kneeNote: {
    en: "The knees stay at about a right angle and barely move, so this builds the hips without stressing the knees. Keep them over the second toe; mild discomfort up to 3 out of 10 that settles by the next morning is acceptable, sharp or growing pain means stop.",
    pt: "Os joelhos ficam mais ou menos em ângulo reto e quase não se mexem, por isso fortalece a anca sem forçar os joelhos. Mantém-nos sobre o segundo dedo do pé; um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável, dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }, { kind: "chair", x: 2 }],
    highlight: ["hip"],
    poses: [
      poseReach(
        {
          hip: { x: 36, y: 82 },
          torso: -125,
          head: -100,
          arm: {
            near: { to: { x: 32, y: 78 }, bend: "counterclockwise" },
            far: { to: { x: 32, y: 78 }, bend: "counterclockwise" },
          },
          leg: FEET,
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 41.8, y: 71 },
          torso: -96.6,
          head: -110,
          arm: {
            near: { to: { x: 37, y: 68 }, bend: "counterclockwise" },
            far: { to: { x: 37, y: 68 }, bend: "counterclockwise" },
          },
          leg: FEET,
        },
        "right",
      ),
    ],
  },
  sources: ["schoenfeld-2017", "crossley-2016"],
};
