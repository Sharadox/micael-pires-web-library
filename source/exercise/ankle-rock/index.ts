import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseGround } from "@sharadox/micael-pires-web-library/pose-ground";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const FRONT = { to: { x: 58, y: 88 }, bend: "counterclockwise", foot: 90 } as const;
const BACK = { to: { x: 22, y: 86 }, bend: "counterclockwise", foot: -90 } as const;

/**
 * Ankle rocks: half kneeling, rocking the front knee forward over the toes with the heel down, to free the ankle
 * before squats and runs.
 *
 * @example
 * ANKLE_ROCK.perSide; // true
 */
export const ANKLE_ROCK: TrainingExercise = {
  identifier: "ankle-rock",
  title: { en: "Ankle Rock", pt: "Balanço do Tornozelo" },
  description: {
    en: "Kneel on one knee and gently rock the front knee forward over the toes while the heel stays down, then back. Stiff ankles push the strain of squats and running up into the knees; a few easy rocks before training free the ankle so the knee doesn't have to compensate.",
    pt: "Ajoelha-te num joelho e balança suavemente o joelho da frente para a frente, por cima dos dedos, com o calcanhar sempre no chão, e depois para trás. Tornozelos presos passam o esforço dos agachamentos e da corrida para os joelhos; uns balanços fáceis antes do treino soltam o tornozelo para o joelho não ter de compensar.",
  },
  category: "warm-up",
  qualities: ["mobility"],
  muscles: { primary: ["calves", "foot"], secondary: ["tibialis", "quadriceps"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Kneel on a mat or folded towel with one knee down and the other foot flat in front, knee bent at about a right angle.",
      pt: "Ajoelha-te num tapete ou numa toalha dobrada, com um joelho no chão e o outro pé assente à frente, com o joelho dobrado em ângulo reto.",
    },
    {
      en: "Rest your hands on the front knee and keep your back tall.",
      pt: "Pousa as mãos no joelho da frente e mantém as costas direitas.",
    },
    {
      en: "Rock the front knee slowly forward over the second toe as far as the heel can stay on the floor; pause one second.",
      pt: "Leva devagar o joelho da frente para a frente, por cima do segundo dedo, até onde o calcanhar conseguir ficar no chão; faz uma pausa de um segundo.",
    },
    {
      en: "Rock back, repeat, then change legs.",
      pt: "Volta para trás, repete e depois troca de perna.",
    },
  ],
  mistakes: [
    {
      en: "The heel lifting: stop the rock just before the heel wants to rise.",
      pt: "O calcanhar a levantar: para o balanço logo antes de o calcanhar querer subir.",
    },
    {
      en: "The knee falling inward: aim it over the second toe every time.",
      pt: "O joelho a cair para dentro: aponta-o sempre por cima do segundo dedo.",
    },
    {
      en: "Bouncing into the end: rock slowly and pause.",
      pt: "Dar balanço até ao fim: vai devagar e faz uma pausa.",
    },
  ],
  breathing: {
    en: "Breathe out as you rock forward, breathe in as you come back.",
    pt: "Expira ao ir para a frente e inspira ao voltar.",
  },
  easier: [
    {
      text: {
        en: "Do it standing, one foot a step ahead, hands on a wall.",
        pt: "Faz de pé, com um pé um passo à frente e as mãos na parede.",
      },
    },
  ],
  harder: [{ exercise: "knee-to-wall" }],
  kneeNote: {
    en: "Pad the kneeling knee with a folded towel; the front knee travels over the second toe, never inward, and only as far as is comfortable. Mild discomfort up to 3 out of 10 that settles by the next morning is fine; sharp pain or pain that grows means stop.",
    pt: "Protege o joelho que está no chão com uma toalha dobrada; o joelho da frente avança por cima do segundo dedo, nunca para dentro, e só até onde for confortável. Um desconforto ligeiro até 3 em 10, que passa até à manhã seguinte, não faz mal; dor aguda ou que aumenta é sinal para parar.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["near-ankle"],
    poses: [
      poseGround(
        poseReach(
          {
            hip: { x: 35, y: 68 },
            torso: 180,
            head: 180,
            arm: { near: { upper: 40, lower: 80 }, far: { upper: 40, lower: 80 } },
            leg: { near: FRONT, far: BACK },
          },
          "right",
        ),
        "right",
      ),
      poseGround(
        poseReach(
          {
            hip: { x: 45, y: 67 },
            torso: 178,
            head: 178,
            arm: { near: { upper: 45, lower: 85 }, far: { upper: 45, lower: 85 } },
            leg: { near: FRONT, far: BACK },
          },
          "right",
        ),
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
