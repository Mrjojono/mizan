/** Score, conseils et objectifs du faux serveur. Les objectifs vivent en mémoire : ils repartent à chaque lancement. */
const WORDS = {
  C1_expenses: {
    weak: ["Vos dépenses prennent presque tout ce qui entre. La moindre baisse vous met en difficulté.", ["Réduire les dépenses non essentielles", "Négocier vos abonnements", "Suivre un budget chaque mois"]],
    good: ["Vos dépenses laissent de la place chaque mois.", ["Garder ce rythme les mois chargés"]],
  },
  C2_debt: {
    weak: ["Vos remboursements pèsent lourd face à ce qui entre.", ["Ne pas prendre de nouveau crédit", "Demander à étaler le crédit en cours"]],
    good: ["Vos crédits sont sous contrôle et vos remboursements réguliers.", ["Garder les crédits sous un tiers des revenus", "Éviter un nouveau crédit à la consommation"]],
  },
  C3_savings: {
    weak: ["Vous mettez trop peu de côté pour tenir un mois sans revenu.", ["Programmer un virement le jour de la paie", "Commencer petit, entre 5 et 10 % des revenus"]],
    good: ["Vous mettez de côté tous les mois.", ["Garder trois mois de dépenses en réserve"]],
  },
  C4_stability: {
    weak: ["Vos revenus changent d’un mois à l’autre.", ["Garder une réserve pour les mois creux"]],
    good: ["Vos revenus tombent chaque mois, au même moment.", ["Caler vos prélèvements juste après la paie"]],
  },
};
const ADVICE = {
  C1_expenses: ["Dépensez un peu moins", "Vos dépenses prennent trop de place ce mois-ci.", 50000],
  C2_debt: ["N’ajoutez pas de crédit", "Finissez d’abord celui en cours."],
  C3_savings: ["Mettez de côté le jour de la paie", "10 % de vos revenus suffisent pour commencer.", 50000],
  C4_stability: ["Gardez une réserve pour les mois creux", "Vos revenus varient : un mois de dépenses d’avance vous protège."],
};
const levelOf = (score) => (score < 25 ? "CRITIQUE" : score < 50 ? "FAIBLE" : score < 70 ? "BON" : "EXCELLENT");
const mapParts = ({ scores }, make) => Object.fromEntries(Object.entries(scores).map(([id, score]) => [id, make(id, score)]));
const globalScore = ({ scores }) => Math.round(Object.values(scores).reduce((all, score) => all + score / 4, 0));

const scoreOf = (person) => ({
  globalScore: globalScore(person),
  label: "",
  components: mapParts(person, (_, score) => ({ score, weight: 0.25, contribution: score / 4 })),
  interpretations: mapParts(person, (id, score) => {
    const [message, priorities] = WORDS[id][score < 50 ? "weak" : "good"];
    return { level: levelOf(score), label: "", message, priorities };
  }),
  methodology: "",
});

function historyOf(person) {
  const scores = [...person.history, globalScore(person)];
  const now = new Date();
  const history = scores.map((score, i) => {
    const month = new Date(Date.UTC(now.getFullYear(), now.getMonth() - scores.length + 1 + i, 1));
    return { month: month.toISOString().slice(0, 7), score, label: "" };
  });
  return { history, trend: scores.at(-1) < scores[0] ? "DOWN" : "UP" };
}

const adviceOf = ({ scores }) => ({
  recommendations: Object.entries(scores)
    .filter(([, score]) => score < 50)
    .map(([component, score]) => {
      const [title, message, actionAmount] = ADVICE[component];
      return { priority: score < 25 ? "HIGH" : "MEDIUM", component, trigger: component, title, message, actionAmount, source: "" };
    }),
});

/** Réponse d'analyse, ou undefined si l'adresse n'est pas de ce fichier. */
export function scoreAnswer(person, url) {
  const path = url.split("?")[0];
  const { habits } = person;
  if (/score.history/.test(path)) return historyOf(person);
  if (/score.recommendations/.test(path)) return adviceOf(person);
  if (/score$/.test(path)) return scoreOf(person);
  if (/savings.frequency/.test(path))
    return { monthsWithSavings: habits.months, totalMonths: 6, regularityRate: Math.round((habits.months / 6) * 100), score: 55, averageDepositAmount: habits.average, depositsByMonth: [] };
  if (/savings.retention/.test(path)) return { averageRetentionDays: habits.days, label: "", score: 40, retentionByMonth: [], interpretation: "" };
  return undefined;
}

const goalsById = new Map();
function goalsOf(person) {
  if (!goalsById.has(person.id))
    goalsById.set(person.id, person.goals.map(([title, targetAmount, currentAmount, monthlyContribution], i) => ({ id: `g${i + 1}`, title, targetAmount, currentAmount, monthlyContribution })));
  return goalsById.get(person.id);
}

/** [statut, corps] */
export function goalsAnswer(person, method, url, body) {
  const goals = goalsOf(person);
  const id = url.match(/goals\/([^/?]+)/)?.[1];
  if (method === "POST") {
    const goal = { currentAmount: 0, ...body, id: `g${Date.now()}` };
    goals.push(goal);
    return [201, goal];
  }
  if (!id) return [200, goals];
  const goal = goals.find((item) => item.id === id);
  if (!goal) return [404, { message: "Objectif introuvable." }];
  if (method === "DELETE") goals.splice(goals.indexOf(goal), 1);
  if (method === "PATCH") Object.assign(goal, body);
  return [200, goal];
}
