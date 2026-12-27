import type { TrainingSource } from "@sharadox/micael-pires-web-library/training-source/type";

const source = (entry: Omit<TrainingSource, "address">): TrainingSource => ({
  ...entry,
  address: `https://doi.org/${entry.doi}`,
});

/**
 * The studies and guidelines behind the training plan, each with what the plan takes from it. Every DOI was checked
 * against its publisher's record (Crossref) on 2026-12-27.
 *
 * @example
 * TRAINING_SOURCES.find((entry) => entry.identifier === "nielsen-2014")?.address;
 */
export const TRAINING_SOURCES: readonly TrainingSource[] = [
  source({
    identifier: "world-health-organization-2020",
    title: "World Health Organization 2020 guidelines on physical activity and sedentary behaviour",
    authors: "Bull FC, Al-Ansari SS, Biddle S, et al.",
    publication: "British Journal of Sports Medicine",
    year: 2020,
    doi: "10.1136/bjsports-2020-102955",
    finding: {
      en: "Adults should do 150–300 minutes of moderate aerobic activity a week (or 75–150 vigorous), muscle-strengthening activity on two or more days, and less sitting; more is better for health. The plan's weekly minutes are counted against this.",
      pt: "Os adultos devem fazer 150 a 300 minutos de atividade aeróbia moderada por semana (ou 75 a 150 vigorosa), exercícios de força em dois ou mais dias e passar menos tempo sentados; mais é melhor para a saúde. Os minutos semanais do plano são contados face a isto.",
    },
  }),
  source({
    identifier: "american-college-of-sports-medicine-2009",
    title: "Progression Models in Resistance Training for Healthy Adults",
    authors: "American College of Sports Medicine",
    publication: "Medicine & Science in Sports & Exercise",
    year: 2009,
    doi: "10.1249/MSS.0b013e3181915670",
    finding: {
      en: "Strength grows by progressive overload: start with easier variations and moderate volume, then raise the difficulty a little at a time; novices do well with one to three sets, two to three days a week per muscle group.",
      pt: "A força cresce com sobrecarga progressiva: começar com variantes mais fáceis e volume moderado e depois aumentar a dificuldade pouco a pouco; quem começa progride bem com uma a três séries, dois a três dias por semana para cada grupo muscular.",
    },
  }),
  source({
    identifier: "american-college-of-sports-medicine-2011",
    title:
      "Quantity and Quality of Exercise for Developing and Maintaining Cardiorespiratory, Musculoskeletal, and Neuromotor Fitness in Apparently Healthy Adults",
    authors: "Garber CE, Blissmer B, Deschenes MR, et al.",
    publication: "Medicine & Science in Sports & Exercise",
    year: 2011,
    doi: "10.1249/MSS.0b013e318213fefb",
    finding: {
      en: "A complete program has aerobic work, strength work, flexibility (each stretch held 10–30 seconds, two or more days a week) and neuromotor work (balance, agility, coordination) two or three days a week.",
      pt: "Um programa completo tem treino aeróbio, de força, de flexibilidade (cada alongamento mantido 10 a 30 segundos, dois ou mais dias por semana) e neuromotor (equilíbrio, agilidade, coordenação) dois ou três dias por semana.",
    },
  }),
  source({
    identifier: "lauersen-2014",
    title:
      "The effectiveness of exercise interventions to prevent sports injuries: a systematic review and meta-analysis of randomised controlled trials",
    authors: "Lauersen JB, Bertelsen DM, Andersen LB",
    publication: "British Journal of Sports Medicine",
    year: 2014,
    doi: "10.1136/bjsports-2013-092538",
    finding: {
      en: "Strength training cut sports injuries to less than a third, and balance (proprioception) training roughly halved them, while stretching alone showed no protective effect. That is why every week has strength and balance work for the legs.",
      pt: "O treino de força reduziu as lesões desportivas para menos de um terço e o treino de equilíbrio (propriocepção) reduziu-as para cerca de metade, enquanto o alongamento sozinho não mostrou efeito protetor. Por isso todas as semanas têm trabalho de força e de equilíbrio para as pernas.",
    },
  }),
  source({
    identifier: "crossley-2016",
    title:
      "2016 Patellofemoral pain consensus statement from the 4th International Patellofemoral Pain Research Retreat, Manchester. Part 2: recommended physical interventions (exercise, taping, bracing, foot orthoses and combined interventions)",
    authors: "Crossley KM, van Middelkoop M, Callaghan MJ, et al.",
    publication: "British Journal of Sports Medicine",
    year: 2016,
    doi: "10.1136/bjsports-2016-096268",
    finding: {
      en: "For pain around the kneecap, exercise therapy is recommended, and combining hip and knee exercises works better than knee exercises alone. The leg days pair hip work (bridges, side-lying abduction, clamshells) with knee work.",
      pt: "Para a dor à volta da rótula recomenda-se exercício terapêutico, e juntar exercícios para a anca e para o joelho resulta melhor do que só exercícios para o joelho. Os dias de pernas juntam trabalho da anca (pontes, abdução deitado de lado, conchas) com trabalho do joelho.",
    },
  }),
  source({
    identifier: "nielsen-2014",
    title:
      "Excessive Progression in Weekly Running Distance and Risk of Running-Related Injuries: An Association Which Varies According to Type of Injury",
    authors: "Nielsen RO, Parner ET, Nohr EA, et al.",
    publication: "Journal of Orthopaedic & Sports Physical Therapy",
    year: 2014,
    doi: "10.2519/jospt.2014.5164",
    finding: {
      en: "Novice runners who raised their weekly distance by more than 30% over two weeks had more distance-related injuries (such as pain around the kneecap, the iliotibial band on the outside of the knee and the patellar tendon) than those who raised it by less than 10%. The plan never raises weekly running by more than 10%.",
      pt: "Corredores principiantes que aumentaram a distância semanal mais de 30% em duas semanas tiveram mais lesões ligadas à distância (como dor à volta da rótula, na banda iliotibial do lado de fora do joelho e no tendão rotuliano) do que os que a aumentaram menos de 10%. O plano nunca aumenta a corrida semanal mais de 10%.",
    },
  }),
  source({
    identifier: "buist-2008",
    title:
      "No Effect of a Graded Training Program on the Number of Running-Related Injuries in Novice Runners: A Randomized Controlled Trial",
    authors: "Buist I, Bredeweg SW, van Mechelen W, et al.",
    publication: "The American Journal of Sports Medicine",
    year: 2008,
    doi: "10.1177/0363546507307505",
    finding: {
      en: "A slower, graded program did not by itself prevent injuries in novice runners: about one in five got hurt either way, and earlier injuries raised the risk. So the plan adds what else helps: walk–run, soft surfaces, strength for the legs, the pain rule and deload weeks.",
      pt: "Um programa mais lento e gradual, por si só, não evitou lesões em corredores principiantes: cerca de um em cada cinco lesionou-se de qualquer forma, e lesões anteriores aumentavam o risco. Por isso o plano junta o resto que ajuda: andar e correr alternado, pisos macios, força para as pernas, a regra da dor e semanas de descarga.",
    },
  }),
  source({
    identifier: "schoenfeld-2017",
    title:
      "Strength and Hypertrophy Adaptations Between Low- vs. High-Load Resistance Training: A Systematic Review and Meta-analysis",
    authors: "Schoenfeld BJ, Grgic J, Ogborn D, Krieger JW",
    publication: "Journal of Strength and Conditioning Research",
    year: 2017,
    doi: "10.1519/JSC.0000000000002200",
    finding: {
      en: "Light loads taken close to failure grow muscle about as well as heavy loads, though heavy loads build more maximal strength. Bodyweight work therefore builds muscle when sets end near failure, and harder variations stand in for heavier weights.",
      pt: "Cargas leves levadas perto da falha fazem crescer o músculo quase tanto como cargas pesadas, embora as pesadas deem mais força máxima. Por isso o treino com o peso do corpo faz crescer o músculo quando as séries acabam perto da falha, e as variantes mais difíceis fazem o papel de pesos maiores.",
    },
  }),
  source({
    identifier: "silbernagel-2007",
    title:
      "Continued Sports Activity, Using a Pain-Monitoring Model, during Rehabilitation in Patients with Achilles Tendinopathy: A Randomized Controlled Study",
    authors: "Silbernagel KG, Thomeé R, Eriksson BI, Karlsson J",
    publication: "The American Journal of Sports Medicine",
    year: 2007,
    doi: "10.1177/0363546506298279",
    finding: {
      en: "Training on with some pain did no harm when pain stayed low during exercise and was back to normal by the next morning. The plan uses a stricter version of this pain-monitoring rule: up to 3 out of 10, settled by the next morning.",
      pt: "Continuar a treinar com alguma dor não fez mal quando a dor se manteve baixa durante o exercício e voltou ao normal na manhã seguinte. O plano usa uma versão mais rigorosa desta regra de vigilância da dor: até 3 em 10, e passada na manhã seguinte.",
    },
  }),
  source({
    identifier: "watson-2015",
    title:
      "Recommended Amount of Sleep for a Healthy Adult: A Joint Consensus Statement of the American Academy of Sleep Medicine and Sleep Research Society",
    authors: "Watson NF, Badr MS, Belenky G, et al.",
    publication: "SLEEP",
    year: 2015,
    doi: "10.5665/sleep.4716",
    finding: {
      en: "Adults should sleep 7 or more hours a night, regularly; less is linked to worse health and performance. The 20:00–04:00 schedule gives 8 hours.",
      pt: "Os adultos devem dormir 7 ou mais horas por noite, com regularidade; menos está associado a pior saúde e rendimento. O horário das 20:00 às 04:00 dá 8 horas.",
    },
  }),
];
