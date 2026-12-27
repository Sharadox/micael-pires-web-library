import type { TrainingExercise } from "@sharadox/micael-pires-web-library/exercise/type";
import { poseReach } from "@sharadox/micael-pires-web-library/pose-reach";

/**
 * The push-up: a moving plank that trains the chest, shoulders and triceps with the whole trunk braced.
 *
 * @example
 * PUSH_UP.title.en; // "Push-Up"
 */
export const PUSH_UP: TrainingExercise = {
  identifier: "push-up",
  title: { en: "Push-Up", pt: "Flexão" },
  description: {
    en: "The classic bodyweight press: lower your straight body to the floor and push it back up. It builds pressing strength and endurance in the chest, shoulders and triceps while the trunk works as a plank.",
    pt: "O exercício clássico de empurrar com o peso do corpo: desce o corpo direito até ao chão e volta a empurrá-lo para cima. Dá força e resistência ao peito, aos ombros e aos tríceps, enquanto o tronco trabalha como numa prancha.",
  },
  category: "push",
  qualities: ["strength", "endurance", "muscle-growth"],
  muscles: { primary: ["chest", "triceps", "front-shoulder"], secondary: ["abdominals", "upper-back", "glutes"] },
  equipment: ["floor"],
  measure: "repetitions",
  perSide: false,
  steps: [
    {
      en: "Put your hands on the floor a little wider than your shoulders, fingers spread and pointing forward.",
      pt: "Põe as mãos no chão um pouco mais afastadas do que os ombros, com os dedos abertos e virados para a frente.",
    },
    {
      en: "Step your feet back until your body is one straight line from head to heels; squeeze your glutes and brace your stomach.",
      pt: "Leva os pés atrás até o corpo formar uma linha reta da cabeça aos calcanhares; contrai os glúteos e firma a barriga.",
    },
    {
      en: "Bend your elbows to lower your chest toward the floor, elbows about 45 degrees from your body, for two to three seconds.",
      pt: "Dobra os cotovelos para levar o peito em direção ao chão, com os cotovelos a uns 45 graus do corpo, durante dois a três segundos.",
    },
    {
      en: "Stop with your chest a fist's width above the floor, then push the floor away until your arms are straight, keeping the line.",
      pt: "Para com o peito a um punho do chão e depois empurra o chão até os braços ficarem esticados, sem perder a linha.",
    },
  ],
  mistakes: [
    {
      en: "Hips sagging toward the floor: squeeze your glutes and pull your belly button in, or go back to the knee push-up.",
      pt: "Anca a cair para o chão: contrai os glúteos e puxa o umbigo para dentro, ou volta à flexão de joelhos.",
    },
    {
      en: "Elbows flared straight out to the sides, which strains the shoulders: tuck them to about 45 degrees.",
      pt: "Cotovelos abertos para os lados, o que força os ombros: aproxima-os do corpo, a uns 45 graus.",
    },
    {
      en: "Half repetitions that only bob the head: lower the whole body together, as deep as you can control.",
      pt: "Repetições a meio, em que só a cabeça desce: desce o corpo todo de uma vez, tão fundo quanto consegues controlar.",
    },
  ],
  breathing: {
    en: "Breathe in as you lower, breathe out as you push up.",
    pt: "Inspira ao descer e expira ao empurrar para cima.",
  },
  easier: [{ exercise: "knee-push-up" }, { exercise: "incline-push-up" }],
  harder: [{ exercise: "diamond-push-up" }, { exercise: "archer-push-up" }],
  kneeNote: {
    en: "The knees only hold the line here; if kneeling versions bother them, put a folded towel under them. Stop if anything hurts sharply.",
    pt: "Aqui os joelhos só ajudam a manter a linha; se as versões de joelhos os incomodarem, põe uma toalha dobrada por baixo. Para se sentires uma dor aguda.",
  },
  figure: {
    facing: "right",
    duration: 3,
    props: [{ kind: "floor" }],
    highlight: ["near-shoulder", "near-elbow"],
    poses: [
      poseReach(
        {
          hip: { x: 48.3, y: 73.1 },
          torso: 108,
          head: 112,
          arm: { near: { to: { x: 71, y: 90 }, bend: "clockwise" }, far: { to: { x: 71, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
      poseReach(
        {
          hip: { x: 49.9, y: 82.3 },
          torso: 93,
          head: 98,
          arm: { near: { to: { x: 71, y: 90 }, bend: "clockwise" }, far: { to: { x: 71, y: 90 }, bend: "clockwise" } },
          leg: {
            near: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
            far: { to: { x: 14, y: 84.2 }, bend: "counterclockwise", foot: 15 },
          },
        },
        "right",
      ),
    ],
  },
  sources: ["american-college-of-sports-medicine-2009"],
};
