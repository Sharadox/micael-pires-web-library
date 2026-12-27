import type { Limb, Pose } from "@sharadox/training-web-library/movement-figure/type";
import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const lunge = (far: Limb, head: number): Pose =>
  poseReach(
    {
      hip: { x: 42, y: 74 },
      torso: 112,
      head,
      arm: { near: { to: { x: 60, y: 90 }, bend: "clockwise" }, far },
      leg: {
        near: { to: { x: 62, y: 90 }, bend: "counterclockwise", foot: 90 },
        far: { to: { x: 8.5, y: 86 }, bend: "counterclockwise", foot: 30 },
      },
    },
    "right",
  );

/**
 * The world's greatest stretch: a long lunge with one hand down and the other arm turning up to the ceiling, a hip,
 * hamstring and upper-back opener in one flow.
 *
 * @example
 * WORLDS_GREATEST_STRETCH.perSide; // true
 */
export const WORLDS_GREATEST_STRETCH: TrainingExercise = {
  identifier: "worlds-greatest-stretch",
  title: { en: "World's Greatest Stretch", pt: "O Melhor Alongamento do Mundo" },
  description: {
    en: "A flowing stretch from a long lunge: one hand on the floor, the other arm turning up toward the ceiling. It opens the front of the back hip, the inner thigh and the upper back in one move, a favorite warm-up and cool-down.",
    pt: "Um alongamento fluido a partir de um afundo comprido: uma mão no chão e o outro braço a rodar para o teto. Abre a frente da anca de trás, a parte interior da coxa e a parte de cima das costas num só movimento, um dos melhores para aquecer e para arrefecer.",
  },
  category: "mobility",
  qualities: ["mobility", "flexibility", "balance"],
  muscles: { primary: ["hip-flexors", "upper-back", "adductors"], secondary: ["hamstrings", "glutes", "obliques"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "From standing, take a long step forward with your right foot into a lunge, back leg long, back heel lifted.",
      pt: "De pé, dá um passo comprido à frente com o pé direito para um afundo, perna de trás comprida e calcanhar de trás levantado.",
    },
    {
      en: "Put both hands on the floor inside the front foot; if the floor is far, rest the back knee on a folded towel.",
      pt: "Põe as duas mãos no chão do lado de dentro do pé da frente; se o chão estiver longe, apoia o joelho de trás numa toalha dobrada.",
    },
    {
      en: "Keep the left hand down and turn your chest to the right, reaching the right arm up toward the ceiling, eyes following the hand.",
      pt: "Mantém a mão esquerda no chão e roda o peito para a direita, esticando o braço direito para o teto, com os olhos a seguir a mão.",
    },
    {
      en: "Bring the hand back down, repeat three to five times, then step back to standing and change legs.",
      pt: "Volta a pôr a mão no chão, repete três a cinco vezes, depois volta a ficar de pé e troca de perna.",
    },
  ],
  mistakes: [
    {
      en: "The front knee caving in or shooting far past the toes: keep it over the ankle and the second toe.",
      pt: "O joelho da frente a cair para dentro ou a passar muito à frente dos dedos: mantém-no por cima do tornozelo e alinhado com o segundo dedo.",
    },
    {
      en: "Turning only the arm, not the chest: rotate from the middle of the back so the chest faces the side.",
      pt: "Rodar só o braço e não o peito: roda a partir do meio das costas para o peito ficar virado para o lado.",
    },
    {
      en: "Rushing the reps: pause two breaths at the top of each turn.",
      pt: "Fazer as repetições à pressa: faz uma pausa de duas respirações no ponto mais alto de cada rotação.",
    },
  ],
  breathing: {
    en: "Breathe in as the arm reaches up, breathe out as it comes back down.",
    pt: "Inspira quando o braço sobe e expira quando volta a descer.",
  },
  easier: [
    { exercise: "open-book-rotation" },
    {
      text: {
        en: "Back knee down on a folded towel and the bottom hand on a low step or chair seat instead of the floor.",
        pt: "Joelho de trás apoiado numa toalha dobrada e a mão de baixo num degrau ou assento de cadeira em vez do chão.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Before turning, drop the inside elbow toward the front instep, and after it, straighten the front leg for a hamstring stretch.",
        pt: "Antes de rodar, leva o cotovelo de dentro em direção ao peito do pé da frente e, depois, estica a perna da frente para alongar os isquiotibiais.",
      },
    },
  ],
  kneeNote: {
    en: "The front knee is bent and loaded: keep it stacked over the ankle and the second toe, never past where it feels steady. Put the back knee down on padding whenever balance or the knee asks for it.",
    pt: "O joelho da frente está dobrado e com carga: mantém-no por cima do tornozelo e alinhado com o segundo dedo, nunca além de onde se sente estável. Apoia o joelho de trás numa almofada sempre que o equilíbrio ou o joelho o pedirem.",
  },
  figure: {
    facing: "right",
    duration: 4,
    props: [{ kind: "floor" }],
    highlight: ["hip", "near-shoulder"],
    poses: [lunge({ upper: 0, lower: 0 }, 110), lunge({ upper: 180, lower: 180 }, 150)],
  },
  sources: ["american-college-of-sports-medicine-2011"],
};
