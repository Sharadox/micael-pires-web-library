import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const FRONT = { to: { x: 60, y: 90 }, bend: "counterclockwise", foot: 90 } as const;

/**
 * The reverse lunge: step back into a lunge and return. Stepping back keeps the weight on the front heel, which is
 * kinder to the knees than lunging forward.
 *
 * @example
 * REVERSE_LUNGE.perSide; // true
 */
export const REVERSE_LUNGE: TrainingExercise = {
  identifier: "reverse-lunge",
  title: { en: "Reverse Lunge", pt: "Afundo Atrás" },
  description: {
    en: "From standing, you step one foot back, lower into a lunge and push back to standing. Because the front foot stays planted and the body moves backward, the knee meets far less braking force than in a forward lunge, while the legs train balance, strength and the quick changes of stance that boxing needs.",
    pt: "De pé, dás um passo atrás com um pé, desces num afundo e voltas a empurrar até ficares de pé. Como o pé da frente fica parado e o corpo vai para trás, o joelho apanha muito menos travagem do que num afundo à frente, enquanto as pernas treinam equilíbrio, força e as mudanças rápidas de posição de que o boxe precisa.",
  },
  category: "legs",
  qualities: ["strength", "balance", "endurance", "agility"],
  muscles: { primary: ["quadriceps", "glutes"], secondary: ["hamstrings", "adductors", "calves", "abdominals"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: true,
  steps: [
    {
      en: "Stand tall with your feet hip-width apart and your hands on your hips or in front of your chest.",
      pt: "Fica bem direito com os pés à largura da anca e as mãos na cintura ou à frente do peito.",
    },
    {
      en: "Step one foot back about one leg's length, landing softly on the ball of that foot.",
      pt: "Dá um passo atrás com um pé, mais ou menos o comprimento de uma perna, a pousar suavemente na planta desse pé.",
    },
    {
      en: "Lower both knees for two seconds until the front thigh is as low as stays comfortable, torso upright.",
      pt: "Dobra os dois joelhos durante dois segundos até a coxa da frente descer até onde for confortável, com o tronco direito.",
    },
    {
      en: "Push through the front heel to bring the back foot forward and stand tall; finish one side, then the other.",
      pt: "Empurra com o calcanhar da frente para trazer o pé de trás para a frente e ficar direito; acaba um lado e depois o outro.",
    },
  ],
  mistakes: [
    {
      en: "Stepping back in a straight line and wobbling: step back on your own track, hip-width from the front foot.",
      pt: "Dar o passo atrás na mesma linha e cambalear: recua pelo teu próprio carril, à largura da anca do pé da frente.",
    },
    {
      en: "Front knee caving in as you push up: keep it over the second toe and slow the movement down.",
      pt: "Joelho da frente a cair para dentro ao empurrar: mantém-no sobre o segundo dedo do pé e abranda o movimento.",
    },
    {
      en: "Dropping the back knee onto the floor: stop a few centimeters above it, or go less deep.",
      pt: "Deixar cair o joelho de trás no chão: para uns centímetros acima, ou desce menos.",
    },
  ],
  breathing: {
    en: "Breathe in as you step back and lower, breathe out as you push back up.",
    pt: "Inspira ao recuar e descer e expira ao empurrar para cima.",
  },
  easier: [{ exercise: "split-squat" }],
  harder: [
    {
      text: {
        en: "Three seconds down and a one-second pause at the bottom, without touching the floor.",
        pt: "Três segundos a descer e uma pausa de um segundo em baixo, sem tocar no chão.",
      },
    },
    {
      text: {
        en: "Alternate legs continuously, staying light and balanced like footwork.",
        pt: "Alterna as pernas sem parar, leve e equilibrado como num trabalho de pés.",
      },
    },
  ],
  kneeNote: {
    en: "Chosen over the forward lunge because stepping back loads the front knee more gently. Keep the front knee over the second toe and the depth controlled; a folded towel protects the back knee. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop and go back to the split squat.",
    pt: "Escolhido em vez do afundo à frente porque recuar carrega o joelho da frente com mais suavidade. Mantém o joelho da frente sobre o segundo dedo do pé e a profundidade controlada; uma toalha dobrada protege o joelho de trás. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar e voltar ao agachamento dividido.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["near-knee", "hip"],
    poses: [
      poseReach(
        {
          hip: { x: 58, y: 54.1 },
          torso: 180,
          head: 180,
          arm: { near: { upper: 30, lower: 150 }, far: { upper: 30, lower: 150 } },
          leg: { near: FRONT, far: { to: { x: 56, y: 90 }, bend: "counterclockwise", foot: 90 } },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 48, y: 66 },
          torso: 178,
          head: 180,
          arm: { near: { upper: 30, lower: 150 }, far: { upper: 30, lower: 150 } },
          leg: { near: FRONT, far: { to: { x: 26, y: 85 }, bend: "counterclockwise", foot: 30 } },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014", "crossley-2016"],
};
