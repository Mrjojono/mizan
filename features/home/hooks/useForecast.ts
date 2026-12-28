import { useBalanceAverage, useExpensesRecurring } from "@/queries/useAnalysis";
import { currentMonth } from "@/lib/dates";
import { alertOf } from "../alert";
import { forecast, upcomingCharges } from "../forecast";

/** Au-delà, une paie est probablement tombée : l'alerte serait fausse. */
const ALERT_DAYS = 14;
const LIST_DAYS = 31;

/** Solde du jour, prélèvements à venir et alerte éventuelle. */
export function useForecast() {
  const balances = useBalanceAverage(currentMonth());
  const recurring = useExpensesRecurring();

  const days = balances.data?.dailyBalances ?? [];
  const balance = days.at(-1)?.balance ?? null;
  const items = recurring.data?.recurringExpenses ?? [];
  const today = new Date();
  const steps = balance === null ? [] : forecast(balance, upcomingCharges(items, today, ALERT_DAYS));

  return {
    balance,
    days,
    steps,
    alert: balance === null ? null : alertOf(balance, steps),
    upcoming: upcomingCharges(items, today, LIST_DAYS),
    isLoading: balances.isLoading || recurring.isLoading,
  };
}
