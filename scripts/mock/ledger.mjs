/** Six mois d'opérations. Tous les totaux du faux serveur en sont tirés : ils tombent toujours juste. */
const LAST_DAY = 28;
const DAY = 864e5;

const at = (year, month, day) => new Date(Date.UTC(year, month - 1, day, 9)).toISOString();
export const inDays = (days) => new Date(Date.now() + days * DAY).toISOString();
const round = (amount) => Math.round(amount / 500) * 500;

function monthBack(back) {
  const now = new Date();
  const total = now.getFullYear() * 12 + now.getMonth() - back;
  return { year: Math.floor(total / 12), month: (total % 12) + 1 };
}

/** Opérations d'un mois, `back` mois en arrière. */
function operationsOf(person, back) {
  const { year, month } = monthBack(back);
  const [share, income] = back === 0 ? [1, person.income] : person.past[back - 1];
  const today = new Date().getDate();
  // Le mois en cours tient déjà entier : l'exemple reste parlant même un 2 du mois.
  const dated = (day) => at(year, month, back === 0 ? 1 + Math.floor(((day - 1) * (today - 1)) / (LAST_DAY - 1)) : day);
  return [
    ...income.map(([label, amount, category, day]) => ({ label, amount, category, date: dated(day), kind: "in" })),
    ...person.bills.map(([label, amount, , category], i) => ({ label, amount, category, date: dated(2 + i * 3), kind: "bill" })),
    ...person.spending.map(([label, amount, category, day]) => ({ label, amount: round(amount * share), category, date: dated(day), kind: "out" })),
  ];
}

/** Opérations arrivées pendant l'essai : elles s'ajoutent au mois en cours. */
const live = new Map();
export function addLive(person, operation) {
  live.set(person.id, [...(live.get(person.id) ?? []), { ...operation, date: new Date().toISOString() }]);
}

/** `back` : 0 pour ce mois-ci. null hors des six mois connus. */
export function ledger(person, back) {
  if (back < 0 || back > person.past.length) return null;
  return [...operationsOf(person, back), ...(back === 0 ? (live.get(person.id) ?? []) : [])].sort((a, b) => a.date.localeCompare(b.date));
}

export const isIn = ({ kind }) => kind === "in";
export const sum = (operations) => operations.reduce((total, { amount }) => total + amount, 0);

/** [{ category, amount, percent, count }], du plus gros au plus petit. */
export function byCategory(operations) {
  const total = sum(operations);
  const groups = Map.groupBy(operations, ({ category }) => category);
  return [...groups]
    .map(([category, items]) => ({ category, amount: sum(items), percent: Math.round((sum(items) / total) * 1000) / 10, count: items.length }))
    .sort((a, b) => b.amount - a.amount);
}

const signed = (operation) => (isIn(operation) ? operation.amount : -operation.amount);

/** Le solde de chaque jour du mois, remonté depuis le solde d'aujourd'hui. */
export function dailyBalances(person) {
  const operations = ledger(person, 0);
  const lived = (live.get(person.id) ?? []).reduce((total, operation) => total + signed(operation), 0);
  let balance = person.balance + lived;
  const now = new Date();
  const days = [];
  for (let day = now.getDate(); day >= 1; day--) {
    const date = at(now.getFullYear(), now.getMonth() + 1, day);
    days.unshift({ date, balance });
    balance -= operations.filter((operation) => operation.date.slice(0, 10) === date.slice(0, 10)).reduce((total, operation) => total + signed(operation), 0);
  }
  return days;
}
