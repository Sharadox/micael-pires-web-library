import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The Copenhagen plank, short lever: a side plank with the top knee resting on a chair seat. Strengthens the inner
 * thigh (adductors), the muscles that keep groins and knees steady in quick changes of direction.
 *
 * @example
 * COPENHAGEN_PLANK.measure; // "seconds"
 */
export const COPENHAGEN_PLANK: TrainingExercise = {
  identifier: "copenhagen-plank",
  title: { en: "Copenhagen Plank (Short Lever)", pt: "Prancha de Copenhaga (Alavanca Curta)" },
  description: {
    en: "A side plank on your forearm with the inside of your top knee resting on a chair seat or sofa, the bottom leg free. The top leg's inner thigh holds you up, building the adductors that protect the groin and steady the knee in the side steps and pivots of boxing footwork.",
    pt: "Uma prancha lateral apoiada no antebraço, com a parte de dentro do joelho de cima pousada no assento de uma cadeira ou num sofá e a perna de baixo livre. É a parte de dentro da coxa de cima que te segura, o que fortalece os adutores que protegem a virilha e estabilizam o joelho nos passos laterais e nos pivôs do trabalho de pés do boxe.",
  },
  category: "legs",
  qualities: ["strength", "endurance", "balance"],
  muscles: { primary: ["adductors", "obliques"], secondary: ["abdominals", "abductors", "side-shoulder"] },
  equipment: ["chair", "floor"],
  measure: "seconds",
  perSide: true,
  steps: [
    {
      en: "Lie on your side beside a sturdy chair or sofa, propped on your forearm with the elbow under your shoulder.",
      pt: "Deita-te de lado junto a uma cadeira firme ou a um sofá, apoiado no antebraço com o cotovelo por baixo do ombro.",
    },
    {
      en: "Rest the inside of your top knee on the seat (a folded towel makes it comfortable), the bottom leg bent beneath.",
      pt: "Pousa a parte de dentro do joelho de cima no assento (uma toalha dobrada torna-o confortável), com a perna de baixo dobrada por baixo.",
    },
    {
      en: "Press the top knee down into the seat and lift your hips until your body is a straight line from head to knee.",
      pt: "Pressiona o joelho de cima contra o assento e sobe a anca até o corpo formar uma linha reta da cabeça ao joelho.",
    },
    {
      en: "Hold, breathing steadily, then lower your hips with control and switch sides.",
      pt: "Mantém a respirar com calma, depois desce a anca com controlo e troca de lado.",
    },
  ],
  mistakes: [
    {
      en: "Hips sagging toward the floor: shorten the hold and keep the line; quality beats seconds.",
      pt: "Anca a cair para o chão: encurta o tempo e mantém a linha; a qualidade vale mais do que os segundos.",
    },
    {
      en: "Shoulder sinking into the elbow: push the floor away so the shoulder stays strong over the elbow.",
      pt: "Ombro a afundar sobre o cotovelo: empurra o chão para o ombro ficar firme por cima do cotovelo.",
    },
    {
      en: "Putting the foot, not the knee, on the chair too soon: that long lever loads the knee's inner side; earn it over weeks.",
      pt: "Pôr o pé em vez do joelho na cadeira cedo demais: essa alavanca longa carrega a parte de dentro do joelho; conquista-a com as semanas.",
    },
  ],
  breathing: {
    en: "Breathe slowly and steadily throughout the hold; don't hold your breath.",
    pt: "Respira devagar e de forma regular durante todo o tempo; não prendas a respiração.",
  },
  easier: [
    { exercise: "side-plank" },
    {
      text: {
        en: "Keep the bottom knee lightly on the floor to share the load.",
        pt: "Mantém o joelho de baixo pousado levemente no chão para dividir a carga.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Long lever: the top foot (inside of the ankle) on the seat instead of the knee, only once the short lever is easy and pain-free.",
        pt: "Alavanca longa: o pé de cima (a parte de dentro do tornozelo) no assento em vez do joelho, só quando a alavanca curta for fácil e sem dor.",
      },
    },
    {
      text: {
        en: "Lift the bottom leg up to meet the seat during the hold.",
        pt: "Sobe a perna de baixo até ao assento durante a prancha.",
      },
    },
  ],
  kneeNote: {
    en: "The short lever (knee on the seat) keeps the load off the knee joint; pad the knee with a towel. Move to the foot on the seat only when the short version is comfortable. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp pain on the inside of the knee, or pain that grows, means stop.",
    pt: "A alavanca curta (joelho no assento) tira a carga da articulação do joelho; protege o joelho com uma toalha. Passa ao pé no assento só quando a versão curta for confortável. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda na parte de dentro do joelho, ou dor a aumentar, significa parar.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }, { kind: "chair", x: 60 }],
    highlight: ["hip", "near-knee"],
    poses: [
      poseReach(
        {
          hip: { x: 46, y: 73 },
          torso: -76,
          head: -76,
          arm: {
            near: { upper: 104, lower: 104 },
            far: { to: { x: 30, y: 89.5 }, bend: "counterclockwise" },
          },
          leg: {
            near: { upper: 104, lower: 90, foot: 180 },
            far: { upper: 100, lower: 40, foot: 90 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["lauersen-2014"],
};
