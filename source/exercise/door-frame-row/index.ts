import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const ANKLE = { x: 71, y: 89 };
const LEG = { to: ANKLE, bend: "counterclockwise", foot: 90 } as const;
const HAND = { x: 77, y: 40 };

/**
 * The door-frame row: holding the edge of a door frame with one hand and rowing the body toward it.
 *
 * @example
 * DOOR_FRAME_ROW.title.en; // "Door-Frame Row"
 */
export const DOOR_FRAME_ROW: TrainingExercise = {
  identifier: "door-frame-row",
  title: { en: "Door-Frame Row", pt: "Remada no Aro da Porta" },
  description: {
    en: "Hold the edge of a door frame with one hand, lean back and pull yourself in. It needs nothing but a doorway and trains the upper back and biceps one side at a time, which also asks the trunk to stop you from twisting. It stays light, so slow repetitions, a pause and high repetitions near failure do the work a weight would.",
    pt: "Agarra a aresta do aro de uma porta com uma mão, inclina-te para trás e puxa-te para dentro. Só precisa de uma porta aberta e trabalha a parte de cima das costas e os bíceps de um lado de cada vez, o que também obriga o tronco a não rodar. A carga fica leve, por isso repetições lentas, uma pausa e muitas repetições perto da falha fazem o trabalho que um peso faria.",
  },
  category: "pull",
  qualities: ["strength", "endurance"],
  muscles: { primary: ["upper-back", "lats", "biceps"], secondary: ["rear-shoulder", "forearm", "obliques"] },
  equipment: ["door"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Stand in an open doorway, side-on or facing the frame, feet close to its base, and grip the edge of the frame at chest height with one hand.",
      pt: "Fica numa porta aberta, de lado ou de frente para o aro, com os pés perto da base, e agarra a aresta do aro à altura do peito com uma mão.",
    },
    {
      en: "Lean back until your arm is straight, body in one line from heels to head, the free hand on your stomach.",
      pt: "Inclina-te para trás até o braço ficar esticado, com o corpo numa linha dos calcanhares à cabeça e a mão livre na barriga.",
    },
    {
      en: "Pull your shoulder blade back first, then bend the elbow and pull your chest toward the frame without twisting; pause one second.",
      pt: "Leva primeiro a omoplata para trás, depois dobra o cotovelo e puxa o peito em direção ao aro sem rodar; faz uma pausa de um segundo.",
    },
    {
      en: "Lean back slowly over three seconds; finish all repetitions, then change hands.",
      pt: "Volta para trás devagar, durante três segundos; faz todas as repetições e depois troca de mão.",
    },
  ],
  mistakes: [
    {
      en: "Twisting the chest open to reach the frame: keep both shoulders facing the door, as if the free hand held a cup of water.",
      pt: "Rodar o peito para chegar ao aro: mantém os dois ombros virados para a porta, como se a mão livre segurasse um copo de água.",
    },
    {
      en: "Gripping a slippery painted edge with sweaty hands: dry your hands, grip with the whole hand and keep the lean small until it feels secure.",
      pt: "Agarrar uma aresta pintada e escorregadia com as mãos suadas: seca as mãos, agarra com a mão toda e inclina-te pouco até te sentires seguro.",
    },
    {
      en: "Bending at the hips: squeeze your glutes and stay straight like a plank.",
      pt: "Dobrar pela anca: contrai os glúteos e fica direito como numa prancha.",
    },
  ],
  breathing: {
    en: "Breathe out as you pull in, breathe in as you lean back.",
    pt: "Expira ao puxar e inspira ao voltar para trás.",
  },
  easier: [
    {
      text: {
        en: "Stand more upright, with your feet farther from the frame.",
        pt: "Fica mais direito, com os pés mais longe do aro.",
      },
    },
    { exercise: "towel-isometric-pull" },
  ],
  harder: [{ exercise: "door-towel-row" }, { exercise: "table-row" }],
  kneeNote: {
    en: "The knees stay soft and the feet flat; nothing bends the knees under load here. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Os joelhos ficam soltos e os pés assentes; aqui nada dobra os joelhos com carga. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }, { kind: "door", x: 79 }],
    highlight: ["near-shoulder", "near-elbow"],
    poses: [
      poseReach(
        {
          hip: { x: 58.7, y: 55.2 },
          torso: -160,
          head: -165,
          arm: { near: { to: HAND, bend: "clockwise" }, far: { upper: 40, lower: 110 } },
          leg: { near: LEG, far: LEG },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 66, y: 53.3 },
          torso: -172,
          head: -176,
          arm: { near: { to: HAND, bend: "clockwise" }, far: { upper: 20, lower: 100 } },
          leg: { near: LEG, far: LEG },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
