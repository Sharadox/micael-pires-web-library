import type { Limb, Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const lying = (near: Limb, head: number): Pose =>
  poseReach(
    {
      hip: { x: 56, y: 85 },
      torso: -90,
      head,
      arm: { near, far: { upper: 180, lower: 180 } },
      leg: {
        near: { to: { x: 76, y: 88 }, bend: "counterclockwise", foot: 90 },
        far: { to: { x: 76, y: 88 }, bend: "counterclockwise", foot: 90 },
      },
    },
    "right",
  );

/**
 * Open book: lying on one side with the knees bent, the top arm opens like a book cover to turn the upper back.
 *
 * @example
 * OPEN_BOOK_ROTATION.category; // "mobility"
 */
export const OPEN_BOOK_ROTATION: TrainingExercise = {
  identifier: "open-book-rotation",
  title: { en: "Open Book Rotation", pt: "Rotação em Livro Aberto" },
  description: {
    en: "Lying on your side with your knees bent, you open the top arm over to the other side like the cover of a book. It turns the upper back, which desk work stiffens, while the knees keep the lower back still.",
    pt: "Deitado de lado com os joelhos dobrados, abres o braço de cima para o outro lado como a capa de um livro. Roda a parte de cima das costas, que o trabalho à secretária deixa rígida, enquanto os joelhos mantêm a zona lombar quieta.",
  },
  category: "mobility",
  qualities: ["mobility", "flexibility"],
  muscles: { primary: ["upper-back", "chest"], secondary: ["obliques", "front-shoulder"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Lie on your left side, head on a cushion, hips and knees bent to about 90 degrees, arms straight out in front, palms together.",
      pt: "Deita-te sobre o lado esquerdo, cabeça numa almofada, anca e joelhos dobrados a cerca de 90 graus, braços esticados à frente e palmas juntas.",
    },
    {
      en: "Keeping the knees together and on the floor, lift the top arm up and over toward the floor behind you.",
      pt: "Com os joelhos juntos e no chão, levanta o braço de cima e leva-o por cima até ao chão atrás de ti.",
    },
    {
      en: "Let your head and chest turn with the hand, eyes following it, until you feel a stretch across the chest and upper back.",
      pt: "Deixa a cabeça e o peito rodar com a mão, com os olhos a segui-la, até sentires um alongamento no peito e na parte de cima das costas.",
    },
    {
      en: "Rest there for a breath, close the book back to the start, and repeat eight times before turning to the other side.",
      pt: "Fica aí durante uma respiração, fecha o livro de volta ao início e repete oito vezes antes de virar para o outro lado.",
    },
  ],
  mistakes: [
    {
      en: "The knees sliding apart as you turn: press the top knee down onto the bottom one, or hold it with the bottom hand.",
      pt: "Os joelhos a afastar-se quando rodas: pressiona o joelho de cima contra o de baixo, ou segura-o com a mão de baixo.",
    },
    {
      en: "Forcing the hand to the floor: go only as far as the stretch is comfortable; gravity does the rest over time.",
      pt: "Forçar a mão até ao chão: vai só até onde o alongamento for confortável; com o tempo, a gravidade faz o resto.",
    },
    {
      en: "Moving only the arm: let the ribs and chest turn with it.",
      pt: "Mexer só o braço: deixa as costelas e o peito rodar com ele.",
    },
  ],
  breathing: {
    en: "Breathe in as you open, and breathe out slowly at the end to sink a little further.",
    pt: "Inspira ao abrir e expira devagar no fim para descer um pouco mais.",
  },
  easier: [
    {
      text: {
        en: "A smaller opening, stopping with the arm pointing at the ceiling.",
        pt: "Uma abertura mais pequena, parando com o braço apontado para o teto.",
      },
    },
    { exercise: "arm-circle" },
  ],
  harder: [
    { exercise: "worlds-greatest-stretch" },
    {
      text: {
        en: "From hands and knees: one hand behind the head, turn that elbow down under the body, then up to the ceiling.",
        pt: "De gatas: uma mão atrás da cabeça, roda esse cotovelo para baixo do corpo e depois para o teto.",
      },
    },
  ],
  kneeNote: {
    en: "The knees only rest here; if lying with them stacked presses one on the other, put a cushion between them.",
    pt: "Aqui os joelhos só descansam; se estarem um sobre o outro fizer pressão, põe uma almofada entre eles.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder"],
    poses: [lying({ upper: 180, lower: 180 }, -90), lying({ upper: 268, lower: 268 }, -90)],
  },
};
