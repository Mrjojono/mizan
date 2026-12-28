/** Un prélèvement attendu, avec sa date. */
export type Upcoming = { label: string; category: string; amount: number; date: Date };
export type ForecastStep = Upcoming & { balance: number };

type Recurring = { description: string; category: string; averageAmount: number; nextExpectedDate: string };

const DAY = 24 * 3600 * 1000;
const startOfDay = (date: Date) => new Date(date.getFullYear(), date.getMonth(), date.getDate());

/** Prélèvements des `days` prochains jours, du plus proche au plus lointain. */
export function upcomingCharges(items: Recurring[], today: Date, days: number): Upcoming[] {
  const from = startOfDay(today).getTime();
  return items
    .map((item) => ({
      label: item.description,
      category: item.category,
      amount: Math.abs(item.averageAmount),
      date: new Date(item.nextExpectedDate),
    }))
    .filter(({ date }) => date.getTime() >= from && date.getTime() < from + (days + 1) * DAY)
    .sort((a, b) => a.date.getTime() - b.date.getTime());
}

/** Solde après chaque prélèvement, sans compter de nouveau revenu. */
export function forecast(balance: number, charges: Upcoming[]): ForecastStep[] {
  let left = balance;
  return charges.map((charge) => {
    left -= charge.amount;
    return { ...charge, balance: left };
  });
}

/** Premier jour où il manque de l'argent. null si tout passe, ou si le solde est déjà négatif. */
export const firstShortfall = (balance: number, steps: ForecastStep[]) =>
  balance < 0 ? null : (steps.find((step) => step.balance < 0) ?? null);
