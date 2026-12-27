import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

const pose = (foot: number) =>
  poseReach(
    {
      hip: { x: 25, y: 57 },
      torso: 184,
      head: 180,
      arm: { near: { upper: 3, lower: 3 }, far: { upper: 3, lower: 3 } },
      leg: {
        near: { to: { x: 42, y: 90 }, bend: "counterclockwise", foot },
        far: { to: { x: 42, y: 90 }, bend: "counterclockwise", foot },
      },
    },
    "right",
  );

/**
 * The tibialis raise: back against the wall, feet forward, lift the toes toward the shins. Strengthens the front of
 * the shin, the muscle that slows each foot strike.
 *
 * @example
 * TIBIALIS_RAISE.muscles.primary; // ["tibialis"]
 */
export const TIBIALIS_RAISE: TrainingExercise = {
  identifier: "tibialis-raise",
  title: { en: "Tibialis Raise", pt: "Elevação do Tibial" },
  description: {
    en: "Leaning with your back on a wall and your feet a step forward, you lift your toes toward your shins and lower them slowly. It strengthens the muscle on the front of the shin, which controls the foot as it lands, helping against shin pain and steadying the knee and ankle for running and footwork.",
    pt: "Encostado à parede com os pés um passo à frente, levantas as pontas dos pés em direção às canelas e desces devagar. Fortalece o músculo da frente da canela, que controla o pé quando aterra, o que ajuda contra a dor na canela e estabiliza o joelho e o tornozelo para correr e para o trabalho de pés.",
  },
  category: "prehab",
  qualities: ["strength", "endurance"],
  muscles: { primary: ["tibialis"], secondary: ["foot"] },
  equipment: ["wall"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Stand with your back and hips against a wall, feet hip-width apart, about one foot-length or more in front of you.",
      pt: "Encosta as costas e a anca a uma parede, com os pés à largura da anca, a um pé de distância ou mais à tua frente.",
    },
    {
      en: "Keep your legs straight and your weight on your heels.",
      pt: "Mantém as pernas esticadas e o peso nos calcanhares.",
    },
    {
      en: "Lift your toes and the front of your feet as high as you can toward your shins, for about one second.",
      pt: "Levanta os dedos e a frente dos pés o mais alto que conseguires em direção às canelas, durante cerca de um segundo.",
    },
    {
      en: "Lower them slowly for two seconds until they almost touch the floor, then lift again.",
      pt: "Desce-os devagar durante dois segundos até quase tocarem no chão e volta a subir.",
    },
  ],
  mistakes: [
    {
      en: "Bending the knees or bouncing the hips off the wall: keep the legs straight and still so only the ankles move.",
      pt: "Dobrar os joelhos ou afastar a anca da parede aos solavancos: mantém as pernas esticadas e paradas para só os tornozelos se mexerem.",
    },
    {
      en: "Tapping the toes down fast: lower slowly; the controlled lowering is what trains landing.",
      pt: "Bater com os dedos no chão depressa: desce devagar; é a descida controlada que treina a aterragem.",
    },
    {
      en: "Feet too close to the wall, so it feels too easy: walk them further out to make it harder.",
      pt: "Pés demasiado perto da parede, o que torna o exercício fácil demais: afasta-os mais para ficar mais difícil.",
    },
  ],
  breathing: {
    en: "Breathe naturally, out as the toes rise and in as they lower.",
    pt: "Respira de forma natural: expira quando os dedos sobem e inspira quando descem.",
  },
  easier: [
    {
      text: {
        en: "Feet closer to the wall, or seated on a chair lifting the toes.",
        pt: "Pés mais perto da parede, ou sentado numa cadeira a levantar os dedos.",
      },
    },
  ],
  harder: [
    {
      text: {
        en: "Feet further from the wall, or one foot at a time.",
        pt: "Pés mais longe da parede, ou um pé de cada vez.",
      },
    },
  ],
  kneeNote: {
    en: "The knees stay straight and unloaded; only the ankles move. A strong front shin helps control each foot strike, which takes stress off the knees when you run. Mild discomfort up to 3 out of 10 that settles by the next morning is acceptable; sharp or growing pain means stop.",
    pt: "Os joelhos ficam esticados e sem carga; só os tornozelos se mexem. Uma canela forte ajuda a controlar cada aterragem do pé, o que tira esforço aos joelhos quando corres. Um desconforto ligeiro até 3 em 10 que passa até à manhã seguinte é aceitável; dor aguda ou a aumentar significa parar.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }, { kind: "wall", x: 19 }],
    highlight: ["near-ankle"],
    poses: [pose(95), pose(140)],
  },
  sources: ["lauersen-2014"],
};
