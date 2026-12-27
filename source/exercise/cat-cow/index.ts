import type { Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const kneeling = (torso: number, head: number): Pose =>
  poseReach(
    {
      hip: { x: 35, y: 72 },
      torso,
      head,
      arm: { near: { to: { x: 60, y: 90 }, bend: "clockwise" }, far: { to: { x: 60, y: 90 }, bend: "clockwise" } },
      leg: { near: { upper: 0, lower: -90, foot: -90 }, far: { upper: 0, lower: -90, foot: -90 } },
    },
    "right",
  );

/**
 * Cat-cow: on hands and knees, the spine rounds up and then arches down, slowly, to wake up the back.
 *
 * @example
 * CAT_COW.title.en; // "Cat-Cow"
 */
export const CAT_COW: TrainingExercise = {
  identifier: "cat-cow",
  title: { en: "Cat-Cow", pt: "Gato-Vaca" },
  description: {
    en: "On hands and knees, you round your back up like a cat and then let it sag gently like a cow. It moves every part of the spine and undoes hours of sitting at a desk.",
    pt: "De gatas, arredondas as costas para cima como um gato e depois deixas que desçam suavemente como uma vaca. Mexe toda a coluna e desfaz horas sentado à secretária.",
  },
  category: "mobility",
  qualities: ["mobility", "flexibility"],
  muscles: { primary: ["lower-back", "upper-back"], secondary: ["abdominals", "neck"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Kneel on all fours: hands under your shoulders, knees under your hips, a folded towel under the knees if the floor is hard.",
      pt: "Põe-te de gatas: mãos por baixo dos ombros, joelhos por baixo da anca e uma toalha dobrada sob os joelhos se o chão for duro.",
    },
    {
      en: "Cat: push the floor away and round your whole back toward the ceiling, tucking your tailbone and letting your head hang.",
      pt: "Gato: empurra o chão e arredonda as costas todas em direção ao teto, encaixando o cóccix e deixando a cabeça cair.",
    },
    {
      en: "Cow: slowly let your stomach drop toward the floor, tilt your tailbone up and lift your gaze a little, without cranking the neck.",
      pt: "Vaca: deixa a barriga descer devagar em direção ao chão, inclina o cóccix para cima e levanta um pouco o olhar, sem forçar o pescoço.",
    },
    {
      en: "Move between the two shapes for about four seconds each way, one vertebra at a time, in a range that feels easy.",
      pt: "Passa de uma forma à outra durante uns quatro segundos para cada lado, uma vértebra de cada vez, numa amplitude que pareça fácil.",
    },
  ],
  mistakes: [
    {
      en: "Moving only the neck while the back stays flat: start the movement from the pelvis and let the head follow last.",
      pt: "Mexer só o pescoço enquanto as costas ficam planas: começa o movimento pela bacia e deixa a cabeça seguir no fim.",
    },
    {
      en: "Rushing through it like an exercise for speed: slow down, a full breath for each shape.",
      pt: "Fazer à pressa, como se fosse um exercício de velocidade: abranda, uma respiração completa para cada forma.",
    },
    {
      en: "Sinking into the shoulders: keep pushing the floor away with straight arms the whole time.",
      pt: "Afundar nos ombros: continua a empurrar o chão com os braços esticados o tempo todo.",
    },
  ],
  breathing: {
    en: "Breathe out as you round into the cat, breathe in as you sink into the cow.",
    pt: "Expira ao arredondar para o gato e inspira ao descer para a vaca.",
  },
  easier: [
    {
      text: {
        en: "Seated cat-cow: sit on the front of a chair, hands on your knees, and round and arch the back from there.",
        pt: "Gato-vaca sentado: senta-te na ponta de uma cadeira, mãos nos joelhos, e arredonda e arqueia as costas daí.",
      },
    },
  ],
  harder: [{ exercise: "bird-dog" }, { exercise: "worlds-greatest-stretch" }],
  kneeNote: {
    en: "Kneeling presses on the kneecaps: always pad them with a folded towel or cushion. If kneeling still hurts above 3 out of 10, do the seated version instead.",
    pt: "Estar de joelhos faz pressão nas rótulas: almofada-as sempre com uma toalha dobrada ou uma almofada. Se mesmo assim doer acima de 3 em 10, faz a versão sentada.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["neck", "hip"],
    poses: [kneeling(104, 40), kneeling(107, 150)],
  },
};
