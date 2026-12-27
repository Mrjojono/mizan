/** Score, conseils et objectifs du faux serveur. Les objectifs vivent en mémoire : ils repartent à chaque lancement. */
const part = (score) => ({ score, weight: 0.25, contribution: score / 4 });
const said = (level, message, ...priorities) => ({ level, label: "", message, priorities });

const months = Array.from({ length: 6 }, (_, i) => {
  const date = new Date();
  date.setUTCDate(1);
  date.setUTCMonth(date.getUTCMonth() - 5 + i);
  return date.toISOString().slice(0, 7);
});

const SCORE = {
  globalScore: 29,
  label: "Situation fragile",
  components: { C1_expenses: part(5), C2_debt: part(65), C3_savings: part(8), C4_stability: part(36) },
  interpretations: {
    C1_expenses: said(
      "CRITIQUE",
      "Vos dépenses égalent presque vos revenus. La moindre baisse vous met en difficulté.",
      "Réduire les dépenses non essentielles",
      "Négocier vos abonnements",
      "Suivre un budget chaque mois",
    ),
    C2_debt: said(
      "BON",
      "Vos crédits sont sous contrôle et vos remboursements réguliers.",
      "Garder les crédits sous un tiers des revenus",
      "Éviter un nouveau crédit à la consommation",
    ),
    C3_savings: said(
      "CRITIQUE",
      "Vous mettez trop peu de côté pour tenir un mois sans revenu.",
      "Programmer un virement le jour de la paie",
      "Commencer petit, entre 5 et 10 % des revenus",
    ),
    C4_stability: said("FAIBLE", "Vos revenus changent d’un mois à l’autre.", "Activer l’alerte de solde bas"),
  },
  methodology: "",
};

const advice = (priority, component, trigger, title, message, actionAmount) => ({
  priority,
  component,
  trigger,
  title,
  message,
  actionAmount,
  source: "",
});

const analytics = [
  [/score.history/, { history: months.map((month, i) => ({ month, score: [38, 42, 35, 33, 29, 29][i], label: "" })), trend: "DOWN" }],
  [
    /score.recommendations/,
    {
      recommendations: [
        advice("MEDIUM", "C4_stability", "overdraft", "Activez l’alerte de solde bas", "Vous avez été à découvert 8 jours ce mois-ci."),
        advice("HIGH", "C1_expenses", "ratio", "Dépensez un peu moins", "Vous dépensez 76 % de ce qui entre.", 50000),
        advice("HIGH", "C3_savings", "rate", "Mettez de côté le jour de la paie", "10 % de vos revenus suffisent pour commencer.", 51500),
      ],
    },
  ],
  [/score$/, SCORE],
  [/savings.rate/, { monthlyIncome: 513000, monthlyExpenses: 390000, monthlyDebtPayments: 0, netSavings: 123000, savingsRate: 24, label: "", score: 50 }],
  [/savings.frequency/, { monthsWithSavings: 4, totalMonths: 6, regularityRate: 67, score: 55, averageDepositAmount: 35000, depositsByMonth: [] }],
  [/savings.retention/, { averageRetentionDays: 18, label: "", score: 40, retentionByMonth: [], interpretation: "" }],
];

/** Réponse d'analyse, ou undefined si l'adresse n'est pas de ce fichier. */
export const scoreAnswer = (url) => analytics.find(([path]) => path.test(url.split("?")[0]))?.[1];

let goals = [
  { id: "g1", title: "Fonds d’urgence", targetAmount: 500000, currentAmount: 150000, monthlyContribution: 50000 },
  { id: "g2", title: "Voyage", targetAmount: 1000000, currentAmount: 200000, monthlyContribution: 75000 },
  { id: "g3", title: "Téléphone", targetAmount: 300000, currentAmount: 280000, monthlyContribution: 20000 },
];

/** [statut, corps] */
export function goalsAnswer(method, url, body) {
  const id = url.match(/goals\/([^/?]+)/)?.[1];
  if (method === "POST") {
    const goal = { currentAmount: 0, ...body, id: `g${Date.now()}` };
    goals.push(goal);
    return [201, goal];
  }
  if (!id) return [200, goals];
  const goal = goals.find((item) => item.id === id);
  if (!goal) return [404, { message: "Objectif introuvable." }];
  if (method === "DELETE") goals = goals.filter((item) => item !== goal);
  if (method === "PATCH") Object.assign(goal, body);
  return [200, goal];
}
