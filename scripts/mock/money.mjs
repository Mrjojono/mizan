/** Totaux, catégories, prélèvements et soldes, calculés depuis les opérations. */
import { byCategory, dailyBalances, inDays, isIn, ledger, sum } from "./ledger.mjs";

/** Le mois demandé, en nombre de mois avant aujourd'hui. Sans mois demandé : ce mois-ci. */
function monthsBack(url) {
  const query = new URL(url, "http://mock").searchParams;
  if (!query.has("month")) return 0;
  const now = new Date();
  return now.getFullYear() * 12 + now.getMonth() + 1 - (Number(query.get("year")) * 12 + Number(query.get("month")));
}

const total = (operations) => ({ count: operations.length, amount: sum(operations) });

const recurring = ({ bills }) => ({
  totalRecurringAmount: bills.reduce((all, [, amount]) => all + amount, 0),
  totalRecurringCount: bills.length,
  recurringExpenses: bills.map(([description, averageAmount, days, category]) => ({
    description,
    averageAmount,
    category,
    frequency: "MONTHLY",
    occurrences: 6,
    nextExpectedDate: inDays(days),
  })),
});

/** Réponse d'analyse, null pour un mois inconnu, undefined si l'adresse n'est pas de ce fichier. */
export function moneyAnswer(person, url) {
  const path = url.split("?")[0];
  if (/expenses.recurring/.test(path)) return recurring(person);
  if (!/overview|expenses.(categories|variable)|balance.average|savings.rate/.test(path)) return undefined;

  const operations = ledger(person, monthsBack(url));
  if (!operations) return null;
  const incoming = operations.filter(isIn);
  const outgoing = operations.filter((operation) => !isIn(operation));

  if (/overview/.test(path))
    return {
      cashFlow: { period: {}, totalCredits: total(incoming), totalDebits: total(outgoing), netFlow: sum(incoming) - sum(outgoing) },
      revenueSources: { source: byCategory(incoming), totalAmount: sum(incoming), dominantSource: byCategory(incoming)[0]?.category },
    };
  if (/categories/.test(path)) return { totalExpenses: sum(outgoing), categories: byCategory(outgoing) };
  if (/variable/.test(path)) {
    const variable = outgoing.filter(({ kind }) => kind === "out");
    return {
      variableExpenses: sum(variable),
      variableTransactions: variable.map(({ label, amount, date }) => ({ description: label, amount, date })),
    };
  }
  if (/savings/.test(path)) {
    const net = sum(incoming) - sum(outgoing);
    return { monthlyIncome: sum(incoming), monthlyExpenses: sum(outgoing), monthlyDebtPayments: 0, netSavings: net, savingsRate: Math.round((net / sum(incoming)) * 100), label: "", score: 50 };
  }
  const days = dailyBalances(person);
  return { month: "", averageBalance: Math.round(days.reduce((all, { balance }) => all + balance, 0) / days.length), dailyBalances: days };
}
